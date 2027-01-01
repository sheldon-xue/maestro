import type { MigrationBuilder } from "node-pg-migrate";

// I0-04 示例迁移：仅证明迁移框架可用，不代表领域模型（领域模型基线见 I0-05）。
export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("schema_baseline", {
    id: { type: "serial", primaryKey: true },
    baseline: { type: "text", notNull: true },
    created_at: { type: "timestamp", notNull: true, default: pgm.func("now()") },
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable("schema_baseline");
}
