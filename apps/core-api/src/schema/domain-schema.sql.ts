// I0-05 领域模型与 Schema 基线（单一事实源）
//
// 依据：
// - 《迭代路线图》I0 工作流 3「模型与契约」：17 实体 = Organization / Project /
//   Work Item / Team / Role / Employee / Workflow / Execution Plan / Run /
//   NodeRun / Assignment / Attempt / Maestro Session / Provider Binding /
//   Room / Artifact / Knowledge（Organization…Knowledge）。
// - 《技术架构》§1.3 核心实体表、§10.3 事件 envelope、§8 数据归属。
// - 《全局字段字典》SCHEMA-BAN-01～06（Schema 级禁令）。
//
// 纪律：
// - 稳定 ID：一律系统生成、全局唯一、不以名称字符串作主键（字段字典 §1.4）。
//   具体 ID 格式 NOT_FROZEN（→03，待 I0-07 冻结评审），本基线以 UUID 文本落地。
// - 仅落 grounded 字段（关系外键 + 版本化 + 少量自然字段）；字段级冻结在 I0-07。
// - SCHEMA-BAN 禁令通过「不创建禁止列/外键」实现，并由 schema-bans.spec.ts
//   负向测试实证（information_schema 断言 + 违例 INSERT 必须 42703 失败）。
export const DOMAIN_SCHEMA_SQL = `
-- ============================================================
-- 17 实体（路线图 I0 工作流 3，Organization…Knowledge）
-- ============================================================

-- 1/17 Organization
CREATE TABLE organizations (
  id         text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name       text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2/17 Role（先于 Employee/Team 落表以满足 FK 顺序）
CREATE TABLE roles (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  organization_id text NOT NULL REFERENCES organizations(id),
  name            text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- 3/17 Employee（稳定 AI 工作成员档案）
-- SCHEMA-BAN-01：禁止 cli_id/runtime_id/session_id/team_id/workflow_id；
-- SCHEMA-BAN-06：禁止 provider_session_id。
CREATE TABLE employees (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  organization_id text NOT NULL REFERENCES organizations(id),
  display_name    text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE employees IS 'SCHEMA-BAN-01/06：无 CLI/Runtime/ProviderSession/Team/Workflow 永久外键；团队归属经 team_members 查询；CLI/Runtime 仅在 execution_assignments 不可变快照中出现。';

-- ============================================================
-- 支撑表：版本化与关系（Team Member 是 Employee↔Team 唯一归属通道）
-- ============================================================

-- Team Definition（可复用团队定义，版本化）
CREATE TABLE teams (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  organization_id text NOT NULL REFERENCES organizations(id),
  name            text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE teams IS 'Team Definition。SCHEMA-BAN-03：禁止 teamId 自引用绑定 Workflow、禁止 cli_id/employeeId；Team↔Workflow 仅在 execution_plan_snapshots 按版本组合。';

CREATE TABLE team_versions (
  id         text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  team_id    text NOT NULL REFERENCES teams(id),
  version    integer NOT NULL,
  spec       jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (team_id, version)
);

-- Team Member：Employee↔Team 多对多（SCHEMA-BAN-01：归属唯一查询通道）
CREATE TABLE team_members (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  team_id     text NOT NULL REFERENCES teams(id),
  employee_id text NOT NULL REFERENCES employees(id),
  role_id     text NOT NULL REFERENCES roles(id),
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (team_id, employee_id)
);
COMMENT ON TABLE team_members IS 'SCHEMA-BAN-02：禁止 cli_id/runtime_id/session_id；资格不得超出 Employee Qualification 子集（资格绑定 role_id，XDR-16）。';

-- 4/17 Project
CREATE TABLE projects (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  organization_id text NOT NULL REFERENCES organizations(id),
  name            text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- 5/17 Work Item
CREATE TABLE work_items (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  project_id  text NOT NULL REFERENCES projects(id),
  title       text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- 6/17 Workflow Definition（版本化；Node 声明 roleRequirementRef）
-- SCHEMA-BAN-03：禁止 teamId/employeeId/cliId/agentInstallationId 与永久
-- Workflow→Team 绑定；不写运行时状态。
CREATE TABLE workflows (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  organization_id text NOT NULL REFERENCES organizations(id),
  name            text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE workflows IS 'SCHEMA-BAN-03：与 Team 在 execution_plan_snapshots 按版本组合；Node 仅声明 role_requirement_ref。';

CREATE TABLE workflow_versions (
  id           text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  workflow_id  text NOT NULL REFERENCES workflows(id),
  version      integer NOT NULL,
  graph        jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (workflow_id, version)
);

CREATE TABLE workflow_nodes (
  id                   text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  workflow_version_id  text NOT NULL REFERENCES workflow_versions(id),
  node_key             text NOT NULL,
  role_requirement_ref text REFERENCES roles(id),
  UNIQUE (workflow_version_id, node_key)
);
COMMENT ON TABLE workflow_nodes IS 'SCHEMA-BAN-03：禁止 employeeId/cliId/agentInstallationId。';

-- 7/17 Execution Plan（Work Item 上固化 Team/Workflow 版本组合）
CREATE TABLE execution_plan_snapshots (
  id                  text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  work_item_id        text NOT NULL REFERENCES work_items(id),
  team_version_id     text NOT NULL REFERENCES team_versions(id),
  workflow_version_id text NOT NULL REFERENCES workflow_versions(id),
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- 8/17 Run（WorkflowRun：某 WorkItem 的一次流程运行）
CREATE TABLE workflow_runs (
  id                  text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  work_item_id        text NOT NULL REFERENCES work_items(id),
  workflow_version_id text NOT NULL REFERENCES workflow_versions(id),
  started_at          timestamptz NOT NULL DEFAULT now()
);

-- 9/17 NodeRun（流程节点的实际运行实例）
CREATE TABLE node_runs (
  id               text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  workflow_run_id  text NOT NULL REFERENCES workflow_runs(id),
  node_key         text NOT NULL,
  started_at       timestamptz NOT NULL DEFAULT now()
);

-- 10/17 Assignment（唯一持有不可变 CLI/Runtime/权限快照）
-- SCHEMA-BAN-01/04：CLI/Runtime 外键仅允许出现在本表快照中。
CREATE TABLE execution_assignments (
  id                text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  node_run_id       text NOT NULL REFERENCES node_runs(id),
  employee_id       text NOT NULL REFERENCES employees(id),
  cli_snapshot      jsonb NOT NULL DEFAULT '{}'::jsonb,
  runtime_snapshot  jsonb NOT NULL DEFAULT '{}'::jsonb,
  permission_policy jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at        timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE execution_assignments IS '唯一持有不可变 CLI/Runtime/权限快照（SCHEMA-BAN-01～04 的合法落点，字段字典 EX ASN-009）。';

-- 11/17 Attempt（attemptId + fenceToken；进程/Host Binding 与 termination proof）
CREATE TABLE execution_attempts (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  assignment_id text NOT NULL REFERENCES execution_assignments(id),
  fence_token   text NOT NULL UNIQUE,
  workspace_ref text,
  started_at    timestamptz NOT NULL DEFAULT now()
);

-- 12/17 Maestro Session（绑 Employee × Work Item × Workspace × 安全上下文）
CREATE TABLE maestro_sessions (
  id               text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  employee_id      text NOT NULL REFERENCES employees(id),
  work_item_id     text NOT NULL REFERENCES work_items(id),
  workspace_ref    text,
  security_context jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at       timestamptz NOT NULL DEFAULT now()
);

-- 13/17 Provider Binding（外部 Agent 提供方 Session ID；追加历史，XDR-12）
-- SCHEMA-BAN-06：Provider Session ID 不作全局员工 ID；仅本表回指 MaestroSession。
CREATE TABLE provider_sessions (
  id                 text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  maestro_session_id text NOT NULL REFERENCES maestro_sessions(id),
  provider           text NOT NULL,
  external_session_id text NOT NULL,
  created_at         timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE provider_sessions IS 'XDR-12：追加式历史（append-only），不 UPDATE 历史 Provider Binding；SCHEMA-BAN-06：external_session_id 不作全局员工 ID。';

-- 14/17 Room（仅 Work Item 级公共协作空间）
CREATE TABLE collaboration_rooms (
  id           text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  work_item_id text NOT NULL REFERENCES work_items(id),
  created_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (work_item_id)
);

-- 15/17 Artifact（09 登记质量证据锚点，10 拥有全局目录）
CREATE TABLE artifacts (
  id           text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  work_item_id text NOT NULL REFERENCES work_items(id),
  attempt_id   text REFERENCES execution_attempts(id),
  version      integer NOT NULL DEFAULT 1,
  storage_ref  text,
  created_at   timestamptz NOT NULL DEFAULT now()
);

-- 16/17 Knowledge（Artifact/Knowledge 同源，技术架构 §11.4）
CREATE TABLE knowledge_entries (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  project_id  text NOT NULL REFERENCES projects(id),
  artifact_id text REFERENCES artifacts(id),
  title       text NOT NULL,
  content_ref text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- 17/17 事件 Outbox（技术架构 §10.2/§10.3 envelope；PG Outbox 幂等投递）
CREATE TABLE domain_events (
  event_id        uuid PRIMARY KEY,
  event_type      text NOT NULL,
  schema_version  integer NOT NULL,
  occurred_at     timestamptz NOT NULL DEFAULT now(),
  organization_id text NOT NULL,
  project_id      text,
  work_item_id    text,
  workflow_run_id text,
  node_run_id     text,
  assignment_id   text,
  attempt_id      text,
  runtime_node_id text,
  session_id      text,
  correlation_id  text NOT NULL,
  causation_id    text,
  payload         jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX idx_domain_events_correlation ON domain_events(correlation_id);
COMMENT ON TABLE domain_events IS '§10.3 MaestroEvent envelope；消费端须校验 schemaVersion、幂等去重；敏感日志/密钥持久化前过滤（XDR-20：11 通知只读订阅）。';
`;
