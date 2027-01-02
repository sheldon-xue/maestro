// I0-04 开发环境拓扑（ADR-031：全链路无 Docker）：
//   1) 内嵌 PostgreSQL（embedded-postgres，数据目录 .dev/pgdata）
//   2) Temporal 官方单二进制开发服务器（temporal server start-dev，持久化指向内嵌 PG）
// 说明：本脚本固化进程拓扑；端到端连通验证在 I0-05/I0-06 落地（NOT_TESTED）。
//
// R-06（I0-10 报告）：Temporal CLI 版本固定 ——
//   固定版本：Temporal CLI v1.11.0（2026-12-17 发布，内嵌 Temporal Server v1.33.0 /
//   UI Server v2.61.0；https://github.com/temporalio/cli/releases）。
//   启动前校验 PATH 上的 `temporal` 存在且版本匹配；不匹配则拒绝启动并给出安装指引。
//   端到端连通性（start-dev + 内嵌 PG）：NOT_TESTED（待安装固定版本后实测）。
import { spawn, execFile } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const PG_PORT = 5433;
const TEMPORAL_PORT = 7233;

// 固定的 Temporal CLI 版本（与 README「工具链版本」同口径；升级须同步修改此处与 README）。
const TEMPORAL_CLI_VERSION = "v1.11.0";

function checkTemporalCli() {
  return new Promise((resolve) => {
    execFile("temporal", ["version"], { timeout: 10_000 }, (err, stdout, stderr) => {
      if (err) {
        resolve({ ok: false, reason: "not-found" });
        return;
      }
      const out = `${stdout}\n${stderr}`;
      if (!out.includes(TEMPORAL_CLI_VERSION)) {
        resolve({ ok: false, reason: "version-mismatch", found: out.trim().split("\n")[0] });
        return;
      }
      resolve({ ok: true });
    });
  });
}

function printTemporalInstallHint(reason) {
  console.error(`[dev-up] Temporal CLI 校验失败（${reason}）。`);
  console.error(`[dev-up] 本仓库固定使用 Temporal CLI ${TEMPORAL_CLI_VERSION}（内嵌 Server v1.33.0）。`);
  console.error("[dev-up] 安装方式（任选其一）：");
  console.error("  1) 官方安装脚本：curl -sSf https://temporal.download/cli.sh | sh");
  console.error(`  2) GitHub Releases：https://github.com/temporalio/cli/releases/tag/${TEMPORAL_CLI_VERSION}`);
  console.error("  安装后确认 `temporal version` 输出包含 " + TEMPORAL_CLI_VERSION + "，再重跑本脚本。");
}

async function main() {
  console.log(`[dev-up] checking Temporal CLI (pinned ${TEMPORAL_CLI_VERSION}) ...`);
  const check = await checkTemporalCli();
  if (!check.ok) {
    printTemporalInstallHint(check.reason === "not-found" ? "PATH 上未找到 temporal" : `版本不匹配：${check.found}`);
    process.exit(1);
  }
  console.log(`[dev-up] temporal CLI ok (${TEMPORAL_CLI_VERSION})`);

  console.log(`[dev-up] starting embedded PostgreSQL on :${PG_PORT} ...`);
  const { default: EmbeddedPostgres } = await import("embedded-postgres");
  const pg = new EmbeddedPostgres({
    databaseDir: path.join(repoRoot, ".dev", "pgdata"),
    user: "maestro",
    password: "maestro",
    port: PG_PORT,
    persistent: true,
  });
  await pg.initialise();
  await pg.start();
  await pg.createDatabase("maestro");
  console.log("[dev-up] postgres ready (db: maestro)");

  console.log(`[dev-up] starting temporal server start-dev on :${TEMPORAL_PORT} ...`);
  const temporal = spawn(
    "temporal",
    [
      "server",
      "start-dev",
      "--port",
      String(TEMPORAL_PORT),
      "--db",
      "postgres",
      "--db-postgres-host",
      "127.0.0.1",
      "--db-postgres-port",
      String(PG_PORT),
      "--db-postgres-user",
      "maestro",
      "--db-postgres-password",
      "maestro",
    ],
    { stdio: "inherit" },
  );

  temporal.on("exit", async (code) => {
    console.log(`[dev-up] temporal exited (${code}), stopping postgres`);
    await pg.stop();
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error("[dev-up] failed:", err);
  process.exit(1);
});
