import { spawnSync } from "node:child_process";
import EmbeddedPostgres from "embedded-postgres";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Client } from "pg";

import { DOMAIN_SCHEMA_SQL } from "./domain-schema.sql";

// I0-05 SCHEMA-BAN-01～06 负向测试（动态，真实 embedded-postgres）：
// 1) 17 实体 + 支撑表全部建成；
// 2) 禁止列在 information_schema 中不存在；
// 3) 违例 INSERT（携带禁止字段）必须以 42703 (undefined column) 失败；
// 4) 合法路径（Team Member 归属、Assignment 快照、Provider Binding 追加、
//    事件 envelope roundtrip）正常工作。
//
// 环境边界：PostgreSQL initdb 拒绝以管理员权限执行（如 GitHub Actions
// windows-latest 的 runneradmin）。该环境下本套件显式 SKIPPED，禁令断言由
// schema-static.spec.ts（静态结构测试，任何环境可跑）与 Windows 本机非管理员
// 实测 + mac CI 实证共同承载，证据状态如实标注，不静默降级为 PASS。
function isWindowsAdmin(): boolean {
  if (process.platform !== "win32") return false;
  // net session 仅管理员可成功执行
  const r = spawnSync("net.exe", ["session"], { stdio: "ignore" });
  return r.status === 0;
}

const SKIP_LIVE_PG = isWindowsAdmin();
if (SKIP_LIVE_PG) {
  console.warn(
    "[schema-bans] live embedded-postgres suite SKIPPED: running with Windows admin privileges (initdb refuses). Static structure tests still enforce SCHEMA-BAN assertions.",
  );
}

const PORT = 55432;

describe.skipIf(SKIP_LIVE_PG)("I0-05 domain schema baseline (SCHEMA-BAN-01~06)", () => {
  let pg: InstanceType<typeof EmbeddedPostgres>;
  let client: Client;
  let dataDir: string;

  const organizationId = "org-00000000-0000-4000-8000-000000000001";
  const roleId = "role-00000000-0000-4000-8000-000000000001";
  const employeeId = "emp-00000000-0000-4000-8000-000000000001";
  const teamId = "team-00000000-0000-4000-8000-000000000001";
  const projectId = "proj-00000000-0000-4000-8000-000000000001";
  const workItemId = "wi-00000000-0000-4000-8000-000000000001";

  beforeAll(async () => {
    dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "maestro-i0-05-"));
    pg = new EmbeddedPostgres({
      databaseDir: dataDir,
      user: "postgres",
      password: "i0-05-test",
      port: PORT,
      persistent: false,
    });
    await pg.initialise();
    await pg.start();
    await pg.createDatabase("maestro_i0_05");
    client = pg.getPgClient("maestro_i0_05");
    await client.connect();
    await client.query(DOMAIN_SCHEMA_SQL);

    // 合法基线数据（供违例 INSERT 引用合法 FK）
    await client.query(
      `INSERT INTO organizations (id, name) VALUES ($1, 'Maestro Org')`,
      [organizationId],
    );
    await client.query(`INSERT INTO roles (id, organization_id, name) VALUES ($1, $2, 'Dev')`, [
      roleId,
      organizationId,
    ]);
    await client.query(
      `INSERT INTO employees (id, organization_id, display_name) VALUES ($1, $2, 'AI Employee A')`,
      [employeeId, organizationId],
    );
    await client.query(`INSERT INTO teams (id, organization_id, name) VALUES ($1, $2, 'Team A')`, [
      teamId,
      organizationId,
    ]);
    await client.query(
      `INSERT INTO projects (id, organization_id, name) VALUES ($1, $2, 'Maestro')`,
      [projectId, organizationId],
    );
    await client.query(`INSERT INTO work_items (id, project_id, title) VALUES ($1, $2, 'WI-1')`, [
      workItemId,
      projectId,
    ]);
  }, 120_000);

  afterAll(async () => {
    await client?.end();
    await pg?.stop();
    fs.rmSync(dataDir, { recursive: true, force: true });
  });

  it("creates the 17 entity tables plus version/relation/outbox support tables", async () => {
    const required = [
      "organizations",
      "roles",
      "employees",
      "teams",
      "team_versions",
      "team_members",
      "projects",
      "work_items",
      "workflows",
      "workflow_versions",
      "workflow_nodes",
      "execution_plan_snapshots",
      "workflow_runs",
      "node_runs",
      "execution_assignments",
      "execution_attempts",
      "maestro_sessions",
      "provider_sessions",
      "collaboration_rooms",
      "artifacts",
      "knowledge_entries",
      "domain_events",
    ];
    const res = await client.query<{ table_name: string }>(
      `SELECT table_name FROM information_schema.tables
       WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`,
    );
    const existing = new Set(res.rows.map((r) => r.table_name));
    const missing = required.filter((t) => !existing.has(t));
    expect(missing, `missing tables: ${missing.join(", ")}`).toEqual([]);
  });

  it("has NO banned columns anywhere in the baseline (SCHEMA-BAN-01/02/03/04/06)", async () => {
    // 通用禁令列（任何基线表都不得出现）
    const universal = [
      "cli_id",
      "runtime_id",
      "session_id",
      "provider_session_id",
      "maestro_session_id",
      "agent_installation_id",
    ];
    // 作用域禁令：team_members 是归属合法落点，本就持有 employee_id/team_id
    const scoped: Array<[string, string[]]> = [
      ["employees", [...universal, "team_id", "workflow_id"]],
      ["teams", [...universal, "workflow_id"]],
      ["team_versions", [...universal, "workflow_id"]],
      ["team_members", universal],
      ["workflows", [...universal, "team_id", "employee_id"]],
      ["workflow_versions", [...universal, "team_id", "employee_id"]],
      ["workflow_nodes", [...universal, "team_id", "employee_id"]],
    ];
    for (const [table, banned] of scoped) {
      const res = await client.query<{ column_name: string }>(
        `SELECT column_name FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = $1 AND column_name = ANY($2)`,
        [table, banned],
      );
      expect(
        res.rows.map((r) => r.column_name),
        `banned columns on ${table}`,
      ).toEqual([]);
    }
  });

  it("keeps CLI/Runtime snapshots ONLY on execution_assignments (SCHEMA-BAN-01/04)", async () => {
    const res = await client.query<{ table_name: string }>(
      `SELECT DISTINCT table_name FROM information_schema.columns
       WHERE table_schema = 'public'
         AND column_name IN ('cli_snapshot', 'runtime_snapshot')`,
    );
    expect(res.rows.map((r) => r.table_name).sort()).toEqual(["execution_assignments"]);
  });

  const violationCases: Array<[string, string]> = [
    ["employees with cli_id", `INSERT INTO employees (id, organization_id, display_name, cli_id) VALUES ('x1', '${organizationId}', 'X', 'cli-x')`],
    ["employees with provider_session_id", `INSERT INTO employees (id, organization_id, display_name, provider_session_id) VALUES ('x2', '${organizationId}', 'X', 'ps-x')`],
    ["employees with team_id (belongs via team_members)", `INSERT INTO employees (id, organization_id, display_name, team_id) VALUES ('x3', '${organizationId}', 'X', '${teamId}')`],
    ["teams with workflow_id (combine via execution_plan_snapshots)", `INSERT INTO teams (id, organization_id, name, workflow_id) VALUES ('x4', '${organizationId}', 'X', 'wf-x')`],
    ["workflows with team_id (SCHEMA-BAN-03)", `INSERT INTO workflows (id, organization_id, name, team_id) VALUES ('x5', '${organizationId}', 'X', '${teamId}')`],
    ["workflows with cli_id", `INSERT INTO workflows (id, organization_id, name, cli_id) VALUES ('x6', '${organizationId}', 'X', 'cli-x')`],
    ["team_members with session_id", `INSERT INTO team_members (id, team_id, employee_id, role_id, session_id) VALUES ('x7', '${teamId}', '${employeeId}', '${roleId}', 's-x')`],
  ];

  it.each(violationCases)("rejects %s with 42703", async (_label, sql) => {
    await expect(client.query(sql)).rejects.toMatchObject({ code: "42703" });
  });

  it("expresses Employee↔Team membership only via team_members (legal path)", async () => {
    await client.query(
      `INSERT INTO team_members (id, team_id, employee_id, role_id)
       VALUES ('tm-1', $1, $2, $3)`,
      [teamId, employeeId, roleId],
    );
    const res = await client.query<{ employee_id: string }>(
      `SELECT employee_id FROM team_members WHERE team_id = $1`,
      [teamId],
    );
    expect(res.rows.map((r) => r.employee_id)).toEqual([employeeId]);
  });

  it("allows appending provider bindings to a MaestroSession (XDR-12, no UPDATE)", async () => {
    const sessionId = "ms-00000000-0000-4000-8000-000000000001";
    await client.query(
      `INSERT INTO maestro_sessions (id, employee_id, work_item_id) VALUES ($1, $2, $3)`,
      [sessionId, employeeId, workItemId],
    );
    await client.query(
      `INSERT INTO provider_sessions (id, maestro_session_id, provider, external_session_id)
       VALUES ('ps-1', $1, 'claude', 'ext-1')`,
      [sessionId],
    );
    await client.query(
      `INSERT INTO provider_sessions (id, maestro_session_id, provider, external_session_id)
       VALUES ('ps-2', $1, 'codex', 'ext-2')`,
      [sessionId],
    );
    const res = await client.query<{ external_session_id: string }>(
      `SELECT external_session_id FROM provider_sessions WHERE maestro_session_id = $1 ORDER BY created_at`,
      [sessionId],
    );
    expect(res.rows.map((r) => r.external_session_id)).toEqual(["ext-1", "ext-2"]);
  });

  it("round-trips a MaestroEvent envelope into domain_events (§10.3)", async () => {
    const envelope = {
      eventId: "0e000000-0000-4000-8000-000000000001",
      eventType: "workitem.created",
      schemaVersion: 1,
      occurredAt: new Date().toISOString(),
      organizationId,
      projectId,
      workItemId,
      correlationId: "corr-1",
      payload: { title: "WI-1" },
    };
    await client.query(
      `INSERT INTO domain_events
         (event_id, event_type, schema_version, occurred_at, organization_id,
          project_id, work_item_id, correlation_id, payload)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        envelope.eventId,
        envelope.eventType,
        envelope.schemaVersion,
        envelope.occurredAt,
        envelope.organizationId,
        envelope.projectId,
        envelope.workItemId,
        envelope.correlationId,
        JSON.stringify(envelope.payload),
      ],
    );
    const res = await client.query<{
      event_type: string;
      correlation_id: string;
      payload: Record<string, unknown>;
    }>(`SELECT event_type, correlation_id, payload FROM domain_events WHERE event_id = $1`, [
      envelope.eventId,
    ]);
    expect(res.rows).toHaveLength(1);
    expect(res.rows[0].event_type).toBe("workitem.created");
    expect(res.rows[0].correlation_id).toBe("corr-1");
    expect(res.rows[0].payload).toEqual({ title: "WI-1" });
    // event_id 主键幂等：重复投递必须被主键约束拒绝
    await expect(
      client.query(
        `INSERT INTO domain_events (event_id, event_type, schema_version, organization_id, correlation_id, payload)
         VALUES ($1,'dup',1,$2,'corr-1','{}')`,
        [envelope.eventId, envelope.organizationId],
      ),
    ).rejects.toMatchObject({ code: "23505" });
  });
});
