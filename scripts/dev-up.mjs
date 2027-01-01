// I0-04 开发环境拓扑（ADR-031：全链路无 Docker）：
//   1) 内嵌 PostgreSQL（embedded-postgres，数据目录 .dev/pgdata）
//   2) Temporal 官方单二进制开发服务器（temporal server start-dev，持久化指向内嵌 PG）
// 说明：本脚本固化进程拓扑；端到端连通验证在 I0-05/I0-06 落地（NOT_TESTED）。
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const PG_PORT = 5433;
const TEMPORAL_PORT = 7233;

async function main() {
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
