# I0-05 领域模型与 Schema 基线 — 评审记录

- 日期：2027-01-02
- 任务：I0-05（看板 r1RZ5x）｜迭代 I0｜里程碑 M1
- 执行平台：Windows（ROT-4：纯后端单平台执行；CI 双平台矩阵覆盖 mac 侧）
- 分支：`feat/i0-05-domain-schema`

## 1. 范围与依据

| 项 | 依据锚点 |
|-|-|
| 17 实体清单 | 《迭代路线图》I0 工作流 3「模型与契约」：Organization / Project / Work Item / Team / Role / Employee / Workflow / Execution Plan / Run / NodeRun / Assignment / Attempt / Maestro Session / Provider Binding / Room / Artifact / Knowledge |
| 实体关系 | 《技术架构》§1.3 核心实体表（36 行含 09 六组，本任务仅落 17 实体骨架） |
| 事件 envelope | 《技术架构》§10.2（PG Outbox）/ §10.3（MaestroEvent 字段） |
| Schema 级禁令 | 《全局字段字典》SCHEMA-BAN-01～06、VAL-01、NEG-01 |
| 稳定 ID 规则 | 《全局字段字典》§1.4：系统生成、全局唯一、不以名称字符串作主键 |

## 2. 实体 → 表映射

| # | 实体 | 表 | 关键关系/约束 |
|-|-|-|-|
| 1 | Organization | `organizations` | 根 |
| 2 | Role | `roles` | → organization |
| 3 | Employee | `employees` | SCHEMA-BAN-01/06：无 CLI/Runtime/Session/Team/Workflow/ProviderSession 外键 |
| 4 | Team | `teams` + `team_versions`（版本化） | SCHEMA-BAN-03 |
| — | Team Member（支撑） | `team_members` | Employee↔Team 多对多唯一归属通道；SCHEMA-BAN-02 |
| 5 | Project | `projects` | → organization |
| 6 | Work Item | `work_items` | → project |
| 7 | Workflow | `workflows` + `workflow_versions` + `workflow_nodes`（`role_requirement_ref`） | SCHEMA-BAN-03：无 teamId/employeeId/cliId |
| 8 | Execution Plan | `execution_plan_snapshots` | 固化 team_version × workflow_version 组合 |
| 9 | Run | `workflow_runs` | → work_item + workflow_version |
| 10 | NodeRun | `node_runs` | → workflow_run |
| 11 | Assignment | `execution_assignments` | **唯一**持有 `cli_snapshot`/`runtime_snapshot`/`permission_policy` 不可变快照（SCHEMA-BAN-01/04 合法落点） |
| 12 | Attempt | `execution_attempts` | `fence_token` UNIQUE |
| 13 | Maestro Session | `maestro_sessions` | Employee × Work Item × Workspace(ref) × 安全上下文 |
| 14 | Provider Binding | `provider_sessions` | 回指 maestro_session；append-only（XDR-12）；external_session_id 不作全局员工 ID |
| 15 | Room | `collaboration_rooms` | 仅 Work Item 级（UNIQUE work_item_id） |
| 16 | Artifact | `artifacts` | → work_item / attempt |
| 17 | Knowledge | `knowledge_entries` | → project / artifact |
| — | 事件 Outbox（支撑） | `domain_events` | §10.3 envelope 全字段；event_id PK 幂等 |

## 3. 禁令落实方式与负向测试

- 禁令通过**不创建禁止列/外键**实现（Schema 级），无运行时白名单依赖。
- 负向测试 `apps/core-api/src/schema/schema-bans.spec.ts`（真实 embedded-postgres）：
  1. 22 张表全部建成断言；
  2. `information_schema.columns` 断言 employees/teams/team_versions/team_members/workflows/workflow_versions/workflow_nodes 上 `cli_id`/`runtime_id`/`session_id`/`provider_session_id`/`maestro_session_id`/`agent_installation_id`/`workflow_id`/`employee_id`/`team_id` 零命中；
  3. `cli_snapshot`/`runtime_snapshot` 仅存在于 `execution_assignments`；
  4. 7 组违例 INSERT 全部以 `42703` 失败（Employee+cli_id / Employee+provider_session_id / Employee+team_id / Team+workflow_id / Workflow+team_id / Workflow+cli_id / TeamMember+session_id）；
  5. 合法路径实证：team_members 归属、provider_sessions 追加两条（XDR-12）、domain_events envelope roundtrip + 主键幂等拒绝重复投递（23505）。

## 4. NOT_FROZEN 与边界声明（如实）

| 项 | 状态 |
|-|-|
| 稳定 ID 具体格式（前缀+UUID 文本仅为基线实现） | NOT_FROZEN（→03，待 I0-07 冻结评审） |
| 各实体业务字段级冻结（status 枚举、必填集、长度边界） | NOT_FROZEN（→ I0-07；本任务仅落关系外键 + 版本化 + 少量自然字段，不补造） |
| 09 六组（Review/Test/QG/Defect/Rework/Acceptance）、04 七对象（RuntimeNode/AgentInstallation 等）、01 WorkspaceLayout、07 Message/Delivery/DecisionGate、08 Workspace/GitWorktree/Repository | 不在本任务 17 实体范围内（路线图 I0 清单未含），按所属迭代 I2/I3/I5/I6/I7 补齐 |
| dev/生产迁移执行（node-pg-migrate up） | 本地测试以 embedded-postgres 直跑 SQL 实证；生产库执行留待 I0-06/I1 dev-up 验证（NOT_TESTED） |

## 5. 结论

文本层基线已落地并通过负向测试；运行层以 CI 双平台（Windows 本机 + CI matrix）结果为准。字段级冻结遗留项移交 I0-07。

## 6. 环境边界（CI 修复记录，2027-01-02）

- 首轮 CI：windows-latest 失败于测试套件——GitHub Actions Windows runner 以管理员运行（runneradmin），PostgreSQL initdb 拒绝管理员权限执行；macos-latest 绿。
- 修复：动态负向测试在管理员环境**显式 SKIPPED**（不静默，console.warn 说明）；新增静态结构测试 `schema-static.spec.ts`（解析 SQL 文本：22 表齐全、逐表禁止列零命中、快照列唯一落点、provider binding 回指方向唯一），任何环境可跑。
- 证据口径：SCHEMA-BAN 断言 = 静态测试（双平台 CI 全环境）+ 动态测试（Windows 本机非管理员 13 用例实测全绿 + mac CI 实测）。生产库迁移执行仍 NOT_TESTED（I0-06 dev-up 验证）。
