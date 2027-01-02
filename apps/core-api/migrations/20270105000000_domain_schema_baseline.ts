import type { MigrationBuilder } from "node-pg-migrate";

import { DOMAIN_SCHEMA_SQL } from "../src/schema/domain-schema.sql";

// I0-05 领域模型与 Schema 基线：17 实体 + 版本化/关系支撑表 + 事件 Outbox。
// SCHEMA-BAN-01～06 通过「不创建禁止列/外键」实现，负向测试见
// src/schema/schema-bans.spec.ts。示例表 schema_baseline（I0-04）保留不动。
export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.sql(DOMAIN_SCHEMA_SQL);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.sql(`
    DROP TABLE IF EXISTS domain_events;
    DROP TABLE IF EXISTS knowledge_entries;
    DROP TABLE IF EXISTS artifacts;
    DROP TABLE IF EXISTS collaboration_rooms;
    DROP TABLE IF EXISTS provider_sessions;
    DROP TABLE IF EXISTS maestro_sessions;
    DROP TABLE IF EXISTS execution_attempts;
    DROP TABLE IF EXISTS execution_assignments;
    DROP TABLE IF EXISTS node_runs;
    DROP TABLE IF EXISTS workflow_runs;
    DROP TABLE IF EXISTS execution_plan_snapshots;
    DROP TABLE IF EXISTS workflow_nodes;
    DROP TABLE IF EXISTS workflow_versions;
    DROP TABLE IF EXISTS workflows;
    DROP TABLE IF EXISTS work_items;
    DROP TABLE IF EXISTS projects;
    DROP TABLE IF EXISTS team_members;
    DROP TABLE IF EXISTS team_versions;
    DROP TABLE IF EXISTS teams;
    DROP TABLE IF EXISTS employees;
    DROP TABLE IF EXISTS roles;
    DROP TABLE IF EXISTS organizations;
  `);
}
