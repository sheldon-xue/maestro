import { describe, expect, it } from "vitest";

import { DOMAIN_SCHEMA_SQL } from "./domain-schema.sql";

// I0-05 SCHEMA-BAN 禁令静态结构测试（任何环境可跑，含管理员 CI runner）：
// 直接解析 domain-schema.sql.ts 的 SQL 文本——
// 1) 22 张表全部声明；
// 2) 逐表禁止列零命中（与动态测试同一作用域口径）；
// 3) cli/runtime 快照列仅出现在 execution_assignments。
// 动态负向测试（真实 PG）见 schema-bans.spec.ts；两者互补，互不替代。

const REQUIRED_TABLES = [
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

const UNIVERSAL_BANS = [
  "cli_id",
  "runtime_id",
  "session_id",
  "provider_session_id",
  "maestro_session_id",
  "agent_installation_id",
];

// 与动态测试一致的逐表作用域（team_members 是归属合法落点）
const SCOPED_BANS: Array<[string, string[]]> = [
  ["employees", [...UNIVERSAL_BANS, "team_id", "workflow_id"]],
  ["teams", [...UNIVERSAL_BANS, "workflow_id"]],
  ["team_versions", [...UNIVERSAL_BANS, "workflow_id"]],
  ["team_members", UNIVERSAL_BANS],
  ["workflows", [...UNIVERSAL_BANS, "team_id", "employee_id"]],
  ["workflow_versions", [...UNIVERSAL_BANS, "team_id", "employee_id"]],
  ["workflow_nodes", [...UNIVERSAL_BANS, "team_id", "employee_id"]],
];

interface TableBlock {
  name: string;
  body: string;
}

function extractTableBlocks(sql: string): Map<string, string> {
  const blocks = new Map<string, string>();
  const re = /CREATE TABLE (\w+)\s*\(/g;
  const starts: Array<{ name: string; from: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(sql)) !== null) {
    starts.push({ name: m[1], from: m.index });
  }
  for (let i = 0; i < starts.length; i++) {
    const close = sql.indexOf(");", starts[i].from);
    const end = i + 1 < starts.length ? Math.min(close, starts[i + 1].from) : close;
    blocks.set(starts[i].name, sql.slice(starts[i].from, end));
  }
  return blocks;
}

const blocks = extractTableBlocks(DOMAIN_SCHEMA_SQL);

describe("I0-05 schema static structure (SCHEMA-BAN, runs on any host)", () => {
  it("declares all 22 tables (17 entities + support/outbox)", () => {
    const missing = REQUIRED_TABLES.filter((t) => !blocks.has(t));
    expect(missing, `missing CREATE TABLE: ${missing.join(", ")}`).toEqual([]);
  });

  it.each(SCOPED_BANS)("declares NO banned columns on %s", (table, banned) => {
    const body = blocks.get(table);
    expect(body, `table ${table} must exist`).toBeDefined();
    const hits = banned.filter((col) => new RegExp(`\\b${col}\\b`).test(body as string));
    expect(hits, `banned columns in ${table}: ${hits.join(", ")}`).toEqual([]);
  });

  it("keeps cli_snapshot/runtime_snapshot ONLY on execution_assignments", () => {
    for (const col of ["cli_snapshot", "runtime_snapshot"]) {
      const owners = [...blocks.entries()]
        .filter(([, body]) => new RegExp(`\\b${col}\\b`).test(body))
        .map(([name]) => name);
      expect(owners).toEqual(["execution_assignments"]);
    }
  });

  it("keeps provider binding append-only direction: only provider_sessions references maestro_sessions", () => {
    const refs = [...blocks.entries()]
      .filter(([name, body]) => name !== "domain_events" && /REFERENCES\s+maestro_sessions/.test(body))
      .map(([name]) => name);
    expect(refs).toEqual(["provider_sessions"]);
  });
});
