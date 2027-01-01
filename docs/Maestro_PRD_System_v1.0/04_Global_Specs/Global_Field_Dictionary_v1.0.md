# Maestro 统一字段字典 v1.0 — G0.3 已签署裁决配套规格（文本层 FROZEN / 运行层 NOT_TESTED，PASS=0）

- **交付物性质：** G0.3-1 全局四项规格之一（统一字段字典 + Schema 级禁令），仅写入本专属输出文件；未修改任何 L0/L1/追踪矩阵/E2E/原型/架构或线上知识库。
- **裁决依据：** `C:/Users/xuesh/WorkBuddy/2027-01-01-20-39-07/.workbuddy/stage/g0_3/Decision_Record_v1.0.md`（**SIGNED / 已签署生效**，尤其 S0-1～4、S1-5～9、S2-10～13），L0 决策变更数 0（`Decision_Record:42`）。
- **引用别名：** `L0`=`00_Product_Baseline/Maestro_L0_Product_Requirements_PRD_v1.0.md`；`ALIGN`=`00_Product_Baseline/Maestro_Prototype_PRD_Implementation_Alignment_v1.0.md`；`01`～`11`=`01_Module_PRDs/` 下对应 L1；`ARCH`=`source_baselines/Maestro_Technical_Solution_Architecture_v2.0.md`；`PROTO`=`source_baselines/maestro_workbench_prototype_v2.html`；`POC`=`D:/WWW/maestro/docs/p0-poc-results.txt`；`E2E`=`02_Traceability_and_Acceptance/Maestro_End_to_End_Acceptance_Scenarios_v1.0.md`；`MATRIX`=`02_Traceability_and_Acceptance/Maestro_Requirements_Traceability_Matrix_v1.0.md`；`Review_XX`/`Traceability_Changes_XX`/`Decision_Requests_XX`=`g0_1/` 对应文件；`Release_Readiness`/`Cross_Module_PRD_Review`/`Updated_Traceability_Matrix`/`L0_Decision_Requests`=`g0_2/` 对应文件；`Decision_Record`=`g0_3/Decision_Record_v1.0.md`。

---

## 1. 冻结声明与口径

### 1.1 冻结声明

| 维度 | 状态 | 判据与依据 |
|---|---|---|
| 文本层（字段标识、对象归属、Schema 禁令、稳定 ID 口径） | **FROZEN** | 依据 `Decision_Record:5,46–72` 已签署 S0/S1/S2 条款；逐对象字段取值 grounded 于 `L0`、11 份 L1 §4.1–4.2、`g0_1` 11 份 `Review_XX` 冻结缺口骨架、`g0_2` 集成审查。原文未定义的维度一律 `NOT_FROZEN`，不补造。 |
| 运行层（真实桌面客户端 + 后端/Adapter/远端 Git 实测） | **NOT_TESTED**（部分 **BLOCKED**） | `Release_Readiness:17`、`Cross_Module_PRD_Review:16`、`Updated_Traceability_Matrix:6`：**PASS = 0**；`Decision_Record:11,48`。 |
| 原型模拟 / Contract-POC | **UNSUPPORTED** / 仅「策略契约验证 PASS」 | `L0:25,131,499`、`E2E:7,73–77`、`ALIGN §3:24`、`Decision_Record:48`、`Release_Readiness:107`。原型模拟、静态 Toast、Agent 自报、本地 bare remote Contract-POC 均不得写成真实能力 PASS。 |

**哈希与门槛硬约束：** Orca `v1.4.327` 当前仅核实 7 位短 SHA `34283ef`，完整 40 位 SHA 未获取（`ARCH:147`、`Cross_Module_PRD_Review:115`、`L0_Decision_Requests:99`）；在 I0 完成 40 位上游 SHA、许可证扫描与 `ARCH §17`（`ARCH:1131–1143`）门槛全绿之前，真实 Adapter/PTY/CLI/远端 Git 集成一律 `BLOCKED / NOT_TESTED`，禁止写「已集成 Orca v1.4.327」（`Decision_Record:48`、`Release_Readiness:75`）。

### 1.2 能力双轴字典（XDR-09 / S0-1）

| 轴 | 取值 | 定义与判据 |
|---|---|---|
| 能力支持状态 | `Supported` / `Unsupported` / `Not Tested` | 声明目标产品是否支持该组合；未实测不得声明 `Supported`（`04:124`、`ARCH:294,553`、`Decision_Record:48`）。 |
| 证据状态 | `PASS` / `FAIL` / `BLOCKED` / `NOT_TESTED` / `UNSUPPORTED` | 仅真实运行验证（`verificationMethod=real-run`）且具备 `E2E:7` 全量证据方可 `PASS`；自动探测（`auto-probe`）不得标 `PASS`（`Review_04:123`、`Traceability_Changes_04:14`）。`FAIL` 指已有文档/原型实证违反 L0 硬约束或真实运行失败（`Cross_Module_PRD_Review:17`）；`BLOCKED` 指上游 SHA/门槛/契约未闭环；`NOT_TESTED` 指无真实客户端证据；`UNSUPPORTED` 指原型模拟/演示行为或未支持能力。 |

**当前取证结论：** 统一 15 项能力字典全部 `Not Tested` × `NOT_TESTED`（真实 Adapter/PTY/CLI/远端集成部分 `BLOCKED`），**PASS = 0**（`Release_Readiness:17`、`Decision_Record:11`）。

### 1.3 统一 15 项能力字典（来源：`04:124` ADP-003 与 `ARCH §2.7:294`；`ARCH §5.1:543–555` 契约）

> `04:124` ADP-003 与 `ARCH:294` 枚举完全一致；`04:140` RT-REQ-005 漏列 `terminalBackedChat`，按 `Cross_Module_PRD_Review:115`、`Review_04:103,194`、`Traceability_Changes_04:48` 补齐。`surfaceSwitch` 取值为 `"same-session" | "new-session-with-context" | "unsupported"`（`ARCH:555`、`Review_04:194`）；其余 14 项为 boolean（`ARCH:543–554`）。

| # | capabilityKey | 类型 / 边界 | 能力支持状态 | 证据状态 | 来源与说明 |
|---:|---|---|---|---|---|
| 1 | `launch` | boolean | Not Tested | NOT_TESTED（真实 CLI 集成 BLOCKED） | `04:124`、`ARCH:294,543` |
| 2 | `streaming` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,544` |
| 3 | `structuredChat` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,545` |
| 4 | `terminal` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,546` |
| 5 | `terminalBackedChat` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,547`；`04:140` 漏列须补 |
| 6 | `transcript` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,548` |
| 7 | `resume` | boolean | Not Tested | NOT_TESTED（原生 Resume 无真实 CLI 实测，`Review_06:125`） | `04:124`、`ARCH:294,549` |
| 8 | `cancel` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,550` |
| 9 | `permissionRequests` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,551` |
| 10 | `toolEvents` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,552` |
| 11 | `fileChanges` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,552` |
| 12 | `subagents` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,553` |
| 13 | `modelSelection` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,554` |
| 14 | `forkSession` | boolean | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,554` |
| 15 | `surfaceSwitch` | Enum(`same-session` / `new-session-with-context` / `unsupported`) | Not Tested | NOT_TESTED | `04:124`、`ARCH:294,555`、`Review_04:194` |

### 1.4 通用列口径（适用于 §3 全部字段表）

为 grounded 且不编造未定义值，字段表中各列的统一口径如下；单元格未给出具体值时写 `NOT_FROZEN（→责任方/I0）`：

- **类型**：仅当 `L0`/L1/`g0_1` 原文给出（如 `UUID`、`String`、`40-hex`、`Enum(...)`、`Boolean`、`AbsolutePath`、`Ref(ID)`、`JSON`）时填具体类型；否则 `NOT_FROZEN`。`UUID`/`40-hex`/`AbsolutePath` 等具体类型写法来源 `Review_08:189–198`、`Review_05:98`、`ARCH:959`。
- **显示名**：由对应字段标识与需求原文中文措辞直译，作为字典展示名，不新增字段。
- **必填**：仅 PK、外键与需求明确要求「必填/必须包含」的字段标 `是`；其余标 `NOT_FROZEN`，由主责模块补齐。
- **默认值/来源**：仅填原文明确来源（如 `默认 main`、`系统生成`、`09 ApprovalRecord`）；否则 `NOT_FROZEN`。
- **长度与格式边界**：仅填原文明确边界（`40-hex`、`UUID`、`semver`、`AbsolutePath 规范化且禁止 symlink/path traversal`、`40 位 SHA`）；否则 `NOT_FROZEN`。性能类数值阈值统一 `NOT_FROZEN（待 I0 设备基线实测）`（`L0:417`、`XDR-23`、`Decision_Record:72`）。
- **唯一键**：仅填原文明确唯一约束；仅 PK 者标 `PK`；未定义者 `NOT_FROZEN`。
- **权限约束**：通用基线为 `L0:370` 四类人类角色 × Organization/Project/Work Item 范围 + `L0:374` AI Employee 仅持 Assignment 最小权限快照（`Decision_Record:64`）；细粒度「角色×范围×动作」单元格 `NOT_FROZEN（→G0.3-3 / 11）`（`Release_Readiness:34`）。SoD：审批人 ≠ 策略配置人 ≠ Assignment 发起人（`XDR-07`）。
- **校验错误码**：仅登记原文已出现的错误码/错误语义（§5.2 表）；未定义者 `NOT_FROZEN（→主责模块/I0）`。
- **稳定 ID 与版本引用**：展示与跨模块引用一律使用稳定 ID，不以名称字符串作主键（各 L1 §4.3，如 `01:239`、`02:185`、`03:155`、`05:143`、`09:158`）；具体版本引用按表内 grounded 内容填写。
- **通用服务端要求**：前端校验不得作为唯一保障；关联对象须验证存在、未归档、权限可访问、版本匹配且状态允许；服务端二次校验（`01:235–239` 等 11 份 L1 §4.3）。

---

## 2. Schema 级禁令清单（XDR-03 / S0-2）

### 2.1 字段级永久外键禁令

| 禁令 ID | 禁止对象 | 禁止持有的永久外键 / 字段 | 权威依据 | 合法替代 |
|---|---|---|---|---|
| SCHEMA-BAN-01 | `Employee Profile` | `cli_id`、`runtime_id`、`session_id`、`team_id`、`workflow_id` | `L0:99,146,486` L0-D02；`03:117` EMP-003；`Review_03:76–82` B-03-04；`Decision_Record:49` | 团队归属经 `Team Member` 多对多关系查询；CLI/Runtime 仅在 `06 ExecutionAssignment` 不可变快照中出现（`ASN-009:102`）。 |
| SCHEMA-BAN-02 | `Team Member` | `cli_id`、`runtime_id`、`session_id`；团队内资格不得超出 `Employee Qualification` 子集 | `L0:202`；`Review_03:161,167`；`XDR-16`；`Decision_Record:49,66` | 资格绑定 `role_id + qualified_role_version`；工具能力只在 04/06 Preflight 匹配（`XDR-19`）。 |
| SCHEMA-BAN-03 | `Workflow Definition / Version`、`Node Definition` | `teamId`（Workflow）、`employeeId`、`cliId`、`agentInstallationId`、永久 `Workflow→Team` 绑定；不写运行时状态 | `L0:207`；`L0-D06/D07:490–491`；`05:104` WF-009；`03:135` TEAM-006；`Updated_Traceability_Matrix:22` | Team 与 Workflow 在 `Execution Plan Snapshot` 中按版本组合；Node 声明 `roleRequirementRef`（`ARCH:91,122` 修订为 Team↔Workflow 在 Execution Plan 组合、Employee 经 Team Member 多对多加入多 Team，`Decision_Record:49`）。 |
| SCHEMA-BAN-04 | `Runtime Node` / 04 七对象 / `Agent Installation` / `Discovery Record` / `Adapter Profile` / `Capability Snapshot` / `Health Check` / `Verification Evidence` | 不含 `employeeId → cliId/runtimeNodeId/providerSessionId` 永久绑定 | `Review_04:125`；`ARCH:91,94`；`L0:158,466` | CLI/Runtime 外键仅存在于 06 `ExecutionAssignment`（`EX` ASN-009:102），运行态在 `Execution Attempt` / `Host Session Binding`。 |
| SCHEMA-BAN-05 | `WorkspaceLayout` / `WorkspaceTab` / 前端 UI 状态 | 不得持久化或写入 `MaestroSessionId`、`ProviderSessionId`、`AttemptId`、`WorkflowRunId`、`ExecutionOutcome`、`QualityResult`、`BusinessAcceptance`、`Employee.cli` | `Review_01:93` B-02；`L0:166,352`；`XDR-01`；`Decision_Record:64` | 业务状态经领域命令/事件由 Daemon/Core 提供；布局仅按 `userId+organizationId+scope` 桌面本地持久化、跨设备不同步（`Decision_Record:17,64`）。 |
| SCHEMA-BAN-06 | 全局 | `Employee` / `Human Member` / `Organization` / `Team` / `Workflow` 不得持有 `providerSessionId`；`Provider Session ID` 不作全局员工 ID；禁止合并单一 `completed` 字段 | `L0:219,224,384–391` L0-D09/D12；`Decision_Record:55,58`；`Cross_Module_PRD_Review:83` | 三态独立：`executionOutcome`（06 写）、`qualityResult`/`businessAcceptance`（09 写）；Provider Binding 追加历史（`XDR-12`）。 |

### 2.2 原型 6 类违规逻辑禁用台账（全部 `UNSUPPORTED`）

来源：`Decision_Record:19,49`（XDR-03 A 必选）、`Cross_Module_PRD_Review:174`、`Review_01:63–77,100–104`、`L0_Decision_Requests:36–39`；按 `ALIGN §4` 先补页面级交互规格→修订原型→评审（`Decision_Record:73`）。

| # | 原型定位 | 违规逻辑 | 违反决策 | 正式替换契约 | 状态 |
|---:|---|---|---|---|---|
| 1 | `PROTO:257`（数据结构 `:151`；选项 `:266`；员工表单 `:267`） | 分配时 `a.cli=cli`、`a.device=runtime` 写回全局 `agents` 员工对象；新建员工表单含「所属团队」单选 | L0-D02、L0-D03、L0-D06；`EMP-003` | CLI/Runtime 仅写入 06 `ExecutionAssignment` 不可变快照；团队归属由 `Team Member` 关系表达 | **UNSUPPORTED** |
| 2 | `PROTO:287`（`ITER I5:454–455`） | 点击「打开员工会话」即生成 `maestro_session_01...` 并写 `agents[who].status='已启动'`；全局单值 `state.agent`（`:280`） | L0-D08、`E2E-05:24`；XDR-02 | 仅 `Preflight Passed → Assignment Locked → attemptId+fenceToken → Maestro/Provider Session → LaunchAttempt` 时创建；Chat 无有效 Assignment/Attempt 显空态，禁止前端生成 Session ID | **UNSUPPORTED** |
| 3 | `PROTO:309`（`PROTO:256` 字符串存内存 `workItems`） | 新建工作流弹窗含「配置可复用节点、依赖关系和**默认团队**」；Team 固定绑定 Workflow | L0-D06；XDR-03 A（「默认团队」便捷入口不立项） | Team/Workflow 独立定义与版本化，在 `Execution Plan Snapshot` 中组合 | **UNSUPPORTED** |
| 4 | `PROTO:207,239`（Inspector `:266`、数据结构 `:151`） | 工作流画布节点写死「Iris Chen · Claude Code · Attempt #02」「Noah Wang · Codex CLI · Attempt #01」 | L0-D07 | Node 声明 `roleRequirementRef`；候选由 03 只读查询、02 展示人工调整、06 在 Node Run Ready 后建 Assignment，多候选不静默锁定 | **UNSUPPORTED** |
| 5 | `PROTO:262,295` | 聊天自由文本直接写 `{type:'DECISION',status:'done'}`，普通消息改正式业务状态 | L0 §5.4:268、L0-D12；`COL-REQ-008`；`Review_07:71–76` BLK-04 | 结构化命令白名单 + 07 领域服务校验；仅发 `Handoff.Accepted` 等事件，不直接改 NodeRun/Assignment | **UNSUPPORTED** |
| 6 | `PROTO:289,292`（演示回复 `:284`、静态扫描 `:304`、审查通过/测试输出 `:228,231–234`、质量通过率 `:347`） | `workflow-pause` 仅 `addEvent('WARN',…,'暂停请求')` + Toast；`approve-diff` 仅 `addEvent('SUCCESS',…,'审查通过')` + Toast；静态「已验证」CLI 与模拟扫描 | L0-D12、L0-D15、L0 §0:25；`E2E:7,73–77` | 拆 `Pause Dispatch`（领域层）与 `Interrupt/Cancel Attempt`（Host 能力门控 + termination proof）；质量结果由 09 版本锚定证据判定；能力按真实运行取证 | **UNSUPPORTED** |

## 3. 逐对象字段表

> 共 **78** 张对象表，覆盖 `L0 §4.1` 核心对象与 11 份 L1 权威对象。每张表列：字段标识、类型、显示名、必填、默认值/来源、长度与格式边界、唯一键、权限约束、校验错误码、稳定 ID 与版本引用。表中 `NOT_FROZEN` 表示该维度原文未定义，按 §1.4 通用列口径由括号内责任模块/I0 补齐；**标 `NOT_FROZEN` 不等于可自行编造字段**。所有表运行层状态均为 `NOT_TESTED / BLOCKED`，PASS=0。

### 3.1 L0 核心与模块 03（AI Organization）权威对象

来源：`L0 §4.1:141–147, §4.3:197–203`；`03:92–135,136–155`；`Review_03:158–169`（B-03-01/B-03-02/B-03-04）；`Decision_Record:66`（XDR-16）。

#### O-01｜Organization（权威：03；协作：02/08/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `organization_id` | NOT_FROZEN（→03） | 组织标识 | 是 | 系统生成（`Review_03:160`） | NOT_FROZEN（→03） | PK（`Review_03:160`） | `L0:370`；细粒度 NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID，不以名称作主键（`03:155`） |
| `name` | NOT_FROZEN（→03） | 名称 | 是 | 用户输入（`ORG-001:92`） | NOT_FROZEN（→03） | 组织内唯一（`Review_03:160`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 随 `organization_id` |
| `description` | NOT_FROZEN（→03） | 描述 | NOT_FROZEN（→03） | 用户输入（`ORG-001:92`） | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `default_policy_ref` | NOT_FROZEN（→03） | 默认执行策略引用 | NOT_FROZEN（→03） | 引用 11 Settings（`Review_03:160`） | NOT_FROZEN（→03/11） | — | 11 持策略声明（`XDR-20`） | NOT_FROZEN（→03/11） | 引用 `ExecutionPolicy.policyVersion` |
| `asset_ownership` | NOT_FROZEN（→03） | 资产归属 | NOT_FROZEN（→03） | `ORG-REQ-001:138` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `status` / `version` / 时间戳 | NOT_FROZEN（→03） | 状态/版本/时间戳 | NOT_FROZEN（→03） | `Review_03:160`；归档保护 `ORG-REQ-001:138` | NOT_FROZEN（→03） | — | 归档前检查活跃 Work Item/Run（`ORG-REQ-001:138`） | NOT_FROZEN（→03） | 版本/时间戳 NOT_FROZEN（→03） |

#### O-02｜Human Member（权威：03；协作：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `human_member_id` | NOT_FROZEN（→03） | 人类成员标识 | 是 | 系统生成（`Review_03:161`） | NOT_FROZEN（→03） | PK（`Review_03:161`） | `L0:370`；细粒度 NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID（`03:155`） |
| `organization_id` | NOT_FROZEN（→03） | 所属组织 | 是 | 当前组织上下文 | NOT_FROZEN（→03） | — | 03 持有授予并执行校验（`XDR-20`） | NOT_FROZEN（→03） | 引用 `organization_id` |
| `display_name` / 身份 | NOT_FROZEN（→03） | 身份/显示名 | NOT_FROZEN（→03） | `ORG-003:96`、`Review_03:161` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `role_grants` / 范围 | NOT_FROZEN（→03） | 权限角色与范围 | 是 | `L0:370` 四类角色（`XDR-07`） | NOT_FROZEN（→03） | — | 唯一权限基线 `L0:370`；最后 Owner 不可停用（`Review_03:161`） | NOT_FROZEN（→03） | 角色名不复用业务角色分栏（`XDR-07`） |
| `status` / `invited_at` / `effective_at` | NOT_FROZEN（→03） | 状态/邀请与生效时间 | NOT_FROZEN（→03） | `ORG-003:96`、`Review_03:161` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| **禁止字段** | — | `cli_id`、`session_id` | 禁止 | `Review_03:161` 显式禁止 | — | — | SCHEMA-BAN-01/06 | SCHEMA-BAN-01 | — |

#### O-03｜Role Definition（权威：03；协作：05/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `role_id` | NOT_FROZEN（→03） | 角色定义标识 | 是 | 系统生成（`Review_03:162`） | NOT_FROZEN（→03） | PK（`Review_03:162`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID（`03:155`） |
| `responsibilities` / `scope` | NOT_FROZEN（→03） | 职责/适用范围 | NOT_FROZEN（→03） | `ROLE-002:104`、`ORG-REQ-002:139` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `skills` / `required_capabilities` | NOT_FROZEN（→03） | 技能/必需能力 | NOT_FROZEN（→03） | `ROLE-002:104`、`ORG-REQ-002:139` | NOT_FROZEN（→03） | — | 工具能力仅 04/06 Preflight 匹配（`XDR-19`） | NOT_FROZEN（→03） | 不写 CLI 外键（SCHEMA-BAN-01） |
| `input_contract` / `output_contract` / `quality_standard` | NOT_FROZEN（→03） | 输入/输出契约与质量标准 | NOT_FROZEN（→03） | `ROLE-002:104`、`ORG-REQ-002:139` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `prohibitions` / `prompt_template_ref` | NOT_FROZEN（→03） | 禁区/提示模板引用 | NOT_FROZEN（→03） | `ORG-REQ-002:139` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID 引用 |
| `status` | NOT_FROZEN（→03） | 状态 | NOT_FROZEN（→03） | `ROLE-001:102`；Draft→Published→Archived（`XDR-16`） | NOT_FROZEN（→03） | — | 发布版本不可变（`Review_03:162`） | NOT_FROZEN（→03） | 见 O-04 `role_version_id` |
| **禁止字段** | — | `employee_id`、`cli_id` | 禁止 | `Review_03:162` | — | — | SCHEMA-BAN-01 | SCHEMA-BAN-01 | — |

#### O-04｜Role Version（权威：03；协作：02/05/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `role_version_id` | NOT_FROZEN（→03） | 角色版本标识 | 是 | 系统生成（`Review_03:162`） | NOT_FROZEN（→03） | PK（`Review_03:162`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 资格绑定 `role_id + qualified_role_version`（`XDR-16`） |
| `role_id` | NOT_FROZEN（→03） | 角色定义引用 | 是 | `Review_03:162` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 引用 `role_id` |
| `version_number` | NOT_FROZEN（→03） | 版本号 | 是 | 编辑生成新版本（`ORG-REQ-006:145`） | NOT_FROZEN（→03） | 版本内唯一 NOT_FROZEN（→03） | 发布版本不可变（`XDR-16`） | 不可原地修改（错误码 NOT_FROZEN） | 固化于 `Execution Plan Snapshot` |
| `published_at` / `status` | NOT_FROZEN（→03） | 发布时间/状态 | NOT_FROZEN（→03） | Draft→Published→Archived（`XDR-16`） | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | Role v2 不自动追溯已冻结 Plan |

#### O-05｜Employee Profile（权威：03；协作：04/06/01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `employee_id` | NOT_FROZEN（→03） | 员工标识 | 是 | 系统生成（`Review_03:163`） | NOT_FROZEN（→03） | PK（`Review_03:163`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID，不以名称作主键（`03:155`） |
| `name` / `avatar` / `introduction` / `responsibilities` / `skills` | NOT_FROZEN（→03） | 名称/头像标识/介绍/职责/技能 | NOT_FROZEN（→03） | `EMP-002:113`、`Review_03:163` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `qualifications` | NOT_FROZEN（→03） | 角色资格集合 | NOT_FROZEN（→03） | `ROLE-003:106`；经 O-06 关系表达 | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 引用 `role_id + qualified_role_version` |
| `concurrency_policy` | NOT_FROZEN（→03） | 并发策略 | NOT_FROZEN（→03） | `EMP-002:113`、`Review_03:163` | 须为合法范围（`Review_03:163`） | — | NOT_FROZEN（→G0.3-3/11） | 非法范围拒绝（错误码 NOT_FROZEN） | — |
| `status` | NOT_FROZEN（→03） | 启停状态 | 是 | `EMP-001:112`；停用默认当前 Attempt 继续、不得新建后续 Assignment（`XDR-16`） | NOT_FROZEN（→03） | — | 停用员工不得被新 Assignment 选中（`ORG-REQ-004:143`） | 新 Assignment 选中停用员工拒绝（错误码 NOT_FROZEN） | — |
| `created_at` / `updated_at` | NOT_FROZEN（→03） | 创建/更新信息 | NOT_FROZEN（→03） | `Review_03:163` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| **禁止字段** | — | `cli_id`、`runtime_id`、`session_id`、`team_id`、`workflow_id` | **禁止** | `L0-D02:486`、`Review_03:163`、`B-03-04:76–82` | SCHEMA-BAN-01 | — | SCHEMA-BAN-01 | SCHEMA-BAN-01 | 团队归属经 O-09 关系查询 |

#### O-06｜Employee Qualification（权威：03；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `qualification_id` | NOT_FROZEN（→03） | 资格标识 | 是 | 系统生成（`Review_03:164`） | NOT_FROZEN（→03） | PK（`Review_03:164`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID |
| `employee_id` / `role_id` | NOT_FROZEN（→03） | 员工/角色引用 | 是 | `ROLE-003:106`、`Review_03:164` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 引用 `employee_id`、`role_id` |
| `qualified_role_version` | NOT_FROZEN（→03） | 资格生效 Role Version | 是 | `XDR-16`、`Review_03:164`（原文 `资格生效 Role Version`） | NOT_FROZEN（→03） | — | Role v2 不自动追溯（`XDR-16`） | NOT_FROZEN（→03） | 绑定 `role_id + qualified_role_version` |
| `evidence` | NOT_FROZEN（→03） | 资格证据引用 | NOT_FROZEN（→03） | `Review_03:164`、`XDR-19` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 03 只读匹配查询输出候选与证据（`XDR-19`） |
| `status` | NOT_FROZEN（→03） | 状态 | NOT_FROZEN（→03） | `Review_03:164` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| **禁止字段** | — | `cli_id` | 禁止 | `Review_03:164` | SCHEMA-BAN-02 | — | SCHEMA-BAN-02 | SCHEMA-BAN-02 | — |

#### O-07｜Team Definition（权威：03；协作：02/05）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `team_id` | NOT_FROZEN（→03） | 团队定义标识 | 是 | 系统生成（`Review_03:165`） | NOT_FROZEN（→03） | PK（`Review_03:165`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 稳定 ID（`03:155`） |
| `name` / `responsibilities` | NOT_FROZEN（→03） | 名称/职责 | NOT_FROZEN（→03） | `TEAM-001:124`、`Review_03:165` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `status` | NOT_FROZEN（→03） | 状态 | NOT_FROZEN（→03） | `TEAM-001:124` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 见 O-08 `team_version_id` |
| **禁止字段** | — | `workflow_id`、`cli_id` | **禁止** | `TEAM-006:134`、`Review_03:165`、`XDR-03` | SCHEMA-BAN-03 | — | SCHEMA-BAN-03 | SCHEMA-BAN-03 | Team↔Workflow 仅在 O-28 组合 |

#### O-08｜Team Version（权威：03；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `team_version_id` | NOT_FROZEN（→03） | 团队版本标识 | 是 | 系统生成（`Review_03:165`） | NOT_FROZEN（→03） | PK（`Review_03:165`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 固化于 `Execution Plan Snapshot`（`XDR-16`） |
| `team_id` / `version_number` | NOT_FROZEN（→03） | 团队引用/版本号 | 是 | `Review_03:165` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | 发布版本不可变（`ORG-REQ-006:145`） | NOT_FROZEN（→03） | Draft→Published→Archived（`XDR-16`） |
| `published_at` | NOT_FROZEN（→03） | 发布时间 | NOT_FROZEN（→03） | `Review_03:165` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `qualification_matrix` | NOT_FROZEN（→03） | 成员资格矩阵 | NOT_FROZEN（→03） | 03 提供 `GetTeamVersionQualificationMatrix`（`XDR-19`） | NOT_FROZEN（→03） | — | 只读查询（`XDR-19`） | NOT_FROZEN（→03） | 供 02 展示/人工调整 |

#### O-09｜Team Member（权威：03；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `team_version_id` / `employee_id` | NOT_FROZEN（→03） | 团队版本/员工引用 | 是 | `Review_03:166`；`L0:201` | NOT_FROZEN（→03） | NOT_FROZEN（→03） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | 多对多关系（`L0:201`、`Decision_Record:49`） |
| `team_role_qualification` | NOT_FROZEN（→03） | 团队内 Role Qualification | NOT_FROZEN（→03） | `TEAM-003:128`、`Review_03:166` | 须为 Employee Qualification 子集（`XDR-16`） | — | NOT_FROZEN（→G0.3-3/11） | 超出 Employee Qualification 拒绝（错误码 NOT_FROZEN） | 绑定 `role_id + qualified_role_version` |
| `priority` / `backup_flag` | NOT_FROZEN（→03） | 优先级/主备标记 | NOT_FROZEN（→03） | `TEAM-003:128`、`Review_03:166` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `participation_status` | NOT_FROZEN（→03） | 参与状态 | NOT_FROZEN（→03） | `TEAM-003:128`、`Review_03:166` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| `capacity_concurrency_policy` | NOT_FROZEN（→03） | 容量/并发策略 | NOT_FROZEN（→03） | `Review_03:166` | NOT_FROZEN（→03） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→03） | — |
| **禁止字段** | — | `cli_id`、`runtime_id`、`session_id` | **禁止** | `L0:202`、`Review_03:166` | SCHEMA-BAN-02 | — | SCHEMA-BAN-02 | SCHEMA-BAN-02 | — |

### 3.2 模块 02（Work Center）权威对象

来源：`02:90–165,166–186`；`Review_02:184–186`（D.1 字段字典缺口）；`Decision_Record:51,62`（XDR-04/17）。

#### O-10｜Work Item（权威：02；协作：01/05/06/07/08/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `workItemId` / `work_item_id` | NOT_FROZEN（→02） | 工作项标识 | 是 | 系统生成（`Review_02:184`） | NOT_FROZEN（→02） | PK（`Review_02:184`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 单一 `workItemId` 关联链（`Updated_Traceability_Matrix:19`） |
| `title` | NOT_FROZEN（→02） | 标题 | 是 | `WORK-010:103`；确认执行前必补全（`WC-REQ-001:167`） | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `type` | Enum(Requirement/Feature/Bug/Technical Improvement/Delivery) | 类型 | 是 | `WORK-011:104` | 至少 5 类（`WORK-011:104`）；中英映射 NOT_FROZEN（→02，`Cross_Module_PRD_Review:88`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 影响模板默认值（`WORK-011:104`） |
| `background` / `objective` / `scope` / `constraints` | NOT_FROZEN（→02） | 背景/目标/范围/约束 | 目标确认执行前必填（`WC-REQ-001:167`），其余 NOT_FROZEN（→02） | `WORK-010:103` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 修改形成新 Revision（`WORK-022:119`） |
| `priority` | NOT_FROZEN（→02） | 优先级 | NOT_FROZEN（→02） | `WORK-010:103` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `projectId` + `no_project_policy_flag` | NOT_FROZEN（→02） | 项目 ID/无项目策略标志 | 项目上下文或明确无项目策略（`WC-REQ-001:167`） | `WORK-010:103`、`Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | 缺失项目上下文且无无项目策略拒绝（错误码 NOT_FROZEN） | 引用 O-44 `project_id` |
| `attachment_artifact_ids` | NOT_FROZEN（→02） | 附件/Artifact IDs | NOT_FROZEN（→02） | `WORK-010:103`、`Review_02:184` | NOT_FROZEN（→02） | — | 10 持 Artifact 全局目录（`XDR-24`） | NOT_FROZEN（→02） | 引用 `artifactId` |
| `acceptance_criteria` | NOT_FROZEN（→02） | 验收标准 | 是（确认执行前，`WC-REQ-001:167`） | `02:27`权威定义（`XDR-24`） | NOT_FROZEN（→02） | — | 02 定义与版本，09 只读引用（`XDR-24`） | NOT_FROZEN（→02） | 变更形成新 Revision |
| `owner` / `status` / `revision` | NOT_FROZEN（→02） | 负责人/状态/修订号 | NOT_FROZEN（→02） | `Review_02:184`；状态机权威见 `WC-REQ-015` | NOT_FROZEN（→02） | — | 状态仅经领域命令变更（`WORK-005:97`） | 非法状态写入拒绝（见 §5.1） | 引用 O-11 `revision` |

#### O-11｜Work Item Revision（权威：02；协作：06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `revision` | NOT_FROZEN（→02） | 修订号 | 是 | 确认与内容变更时生成（`L0:254`、`WORK-022:119`、`Review_02:184`） | NOT_FROZEN（→02） | `(workItemId, revision)` NOT_FROZEN（→02） | NOT_FROZEN（→G0.3-3/11） | 版本冲突拒绝（见 §5.1） | 绑定 `workItemId` 与 O-28 |
| `change_summary` | NOT_FROZEN（→02） | 变更说明 | NOT_FROZEN（→02） | `Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `modified_by` / `modified_at` | NOT_FROZEN（→02） | 修改人/时间 | 是 | `Review_02:184`、`WC-REQ-008:175` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `team_snapshot_ref` / `workflow_snapshot_ref` / `execution_plan_ref` | NOT_FROZEN（→02/06） | Team/Workflow 快照与执行计划引用 | 是（确认时，`L0:254`、`WC-REQ-011`） | `Review_02:184` | NOT_FROZEN（→02/06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 引用 O-08、O-23、O-28；确认时**不建** Run/Session |

#### O-12｜Work Task（权威：02；协作：08/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `taskId` | NOT_FROZEN（→02） | 任务标识 | 是 | 系统生成（`TASK-001:123`、`Review_02:184`） | NOT_FROZEN（→02） | PK（`Review_02:184`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 稳定 ID 用于 Git Claim/Worktree 命名（`XDR-06`） |
| `workItemId` / `title` / `description` | NOT_FROZEN（→02） | 工作项/标题/描述 | NOT_FROZEN（→02） | `TASK-001:123`、`Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 引用 O-10 |
| `assignee_or_role` / `acceptance_criteria` / `artifacts` | NOT_FROZEN（→02） | 负责人或角色/验收标准/产物 | NOT_FROZEN（→02） | `TASK-001:123`、`Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `priority` / `tags` / `estimate` / `planned_date` | NOT_FROZEN（→02） | 优先级/标签/估计/计划日期 | NOT_FROZEN（→02） | `TASK-004:126`、`Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | — |
| `dependency_ids` / `blocker_reason` | NOT_FROZEN（→02） | 依赖 IDs/阻塞原因 | NOT_FROZEN（→02） | `TASK-002:124`、`Review_02:184` | 不允许依赖环（`TASK-002:124`） | — | NOT_FROZEN（→G0.3-3/11） | 依赖环拒绝（错误码 NOT_FROZEN） | — |
| `status` / `version` / 状态历史 | NOT_FROZEN（→02） | 状态/版本/历史 | 是 | `TASK-003:125`、`TASK-005:127`、`Review_02:184`；看板列映射见 `WC-REQ-006:173` | 领域状态机权威（`WC-REQ-006:173`） | — | 拖拽不得绕过状态机（`TASK-003:125`） | 非法状态字段写入拒绝（见 §5.1） | 与 Node Run/Assignment/Attempt 分离（`TASK-006:128`） |

#### O-13｜Node Executor Candidate（权威：02；协作：03/05/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `nodeId` / `roleRequirementId` | NOT_FROZEN（→02/05） | 节点/角色需求引用 | 是 | `Review_02:184`、`WORK-016:108` | NOT_FROZEN（→02/05） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 引用 O-24 `nodeId`、`roleRequirementRef` |
| `employeeId` / `teamMemberId` | NOT_FROZEN（→02/03） | 候选员工/团队成员引用 | 是 | 03 `MatchNodeRoleRequirement` 输出（`XDR-19`、`Review_02:184`） | NOT_FROZEN（→02/03） | — | NOT_FROZEN（→G0.3-3/11） | 多候选静默锁定禁止（`WORK-017:109`、`XDR-19`） | 引用 O-05/O-09 |
| `qualification_evidence_ref` / `ranking_reason` | NOT_FROZEN（→02/03） | 资格证据引用/排序理由 | NOT_FROZEN（→02/03） | `XDR-19`、`Review_02:184` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 02 保存解释性快照（`XDR-19`） |
| `backup_flag` / `concurrency_conflict` / `gap` | NOT_FROZEN（→02） | 主备/并发冲突/缺口 | NOT_FROZEN（→02） | `Review_02:184`、`WORK-019:111` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | 缺口 Blocker 阻止确认（`WORK-018:110`） | — |

#### O-14｜Execution Plan Initiation（权威：02；协作：03/05/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `teamVersionId` / `workflowVersionId` | NOT_FROZEN（→02/03/05） | 选用 Team/Workflow 版本 | 是 | `Review_02:184`、`L0:251` | 发布版本不可变（`XDR-16`） | — | NOT_FROZEN（→G0.3-3/11） | 版本不匹配拒绝（§1.4 通用关联校验） | 引用 O-08、O-23 |
| `candidate_mapping_snapshot` | NOT_FROZEN（→02） | 候选映射快照 | 是（确认时，`L0:254`） | 02 展示与人工调整（`XDR-19`） | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | 未覆盖角色/输入/权限阻止确认（`WORK-018:110`） | 固化进 O-28 |
| `preflight_result` | Enum(Blocker/Warning/Pass) | 预检结果 | 是（确认执行方案阶段） | `WC-REQ-004:169`、`WORK-019:111` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | Blocker 阻止确认；Warning 需确认（`WORK-019:111`） | 与 06 `ASN-007` Assignment Preflight 分层 |
| `revision_binding` | NOT_FROZEN（→02） | Revision 绑定 | 是 | `Review_02:184`、`L0:254` | NOT_FROZEN（→02） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→02） | 绑定 O-11；**此时不创建 Run/Session/CLI 进程**（`WC-REQ-011`、`L0:254`） |

### 3.3 模块 04（Agent & Runtime Management）权威对象

来源：`04:90–146`；`Review_04:112–126`（4.1 最小冻结建议）；`Decision_Record:48,64`（XDR-08/09/20）；`L0:213,241–245`。

#### O-15｜Runtime Node（权威：04；协作：06/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `runtimeNodeId` | NOT_FROZEN（→04） | 运行时节点标识 | 是 | 系统生成（`Review_04:114`） | NOT_FROZEN（→04） | `runtimeNodeId` 全局唯一（`Review_04:114`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 稳定 ID |
| `hostname` / `osFamily` / `osVersion` / `arch` | NOT_FROZEN（→04） | 主机名/OS 族/版本/架构 | NOT_FROZEN（→04） | `RUN-001:109`、`Review_04:114` | `Host × OS × 版本 × Adapter` 独立记录（`L0:213`、`Review_04:121`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 能力快照维度 |
| `daemonVersion` / `protocolVersions` | NOT_FROZEN（→04） | Daemon 版本/协议版本 | NOT_FROZEN（→04） | `Review_04:114`、`ARCH:484–490` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 重连需对账（`ARCH:490`） |
| `healthStatus` | Enum(Online/Degraded/Offline/Unknown) | 健康状态 | 是 | `RT-REQ-008:144`、对账态 `running/exited/lost/unknown/recoverable`（`ARCH:490`） | 不得仅凭残留 PID 认定存活（`ARCH:490`） | — | NOT_FROZEN（→G0.3-3/11） | 禁止伪装 Running（`EX-REQ-006:172`） | — |
| `lastHeartbeatAt` | NOT_FROZEN（→04） | 最近心跳时间 | NOT_FROZEN（→04） | `Review_04:114` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |
| **禁止字段** | — | 不持有 Employee 字段 | 禁止 | `Review_04:114`、SCHEMA-BAN-04 | — | — | SCHEMA-BAN-04 | SCHEMA-BAN-04 | CLI 仅存于 O-31 快照 |

#### O-16｜Agent Installation（权威：04；协作：06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `installationId` | NOT_FROZEN（→04） | 安装实例标识 | 是 | 系统生成（`Review_04:115`） | NOT_FROZEN（→04） | `(runtimeNodeId, absolutePath, installIdentity)`（`Review_04:115`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 稳定 ID |
| `runtimeNodeId` | NOT_FROZEN（→04） | 所属 Runtime Node | 是 | `Review_04:115` | NOT_FROZEN（→04） | 复合键之一 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-15 |
| `absolutePath` | `AbsolutePath` | 绝对路径 | 是 | `DISC-005:101`、`Review_04:115` | 真实绝对路径；来源扫描/Adapter 实测（`04:101`） | 复合键之一 | 路径/权限校验（`RT-REQ-003:142`） | NOT_FROZEN（→04） | — |
| `installIdentity` | NOT_FROZEN（→04） | 版本/签名身份 | NOT_FROZEN（→04） | 版本/签名可得时（`Review_04:115`） | NOT_FROZEN（→04） | 复合键之一 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |
| `discoverySource` / `adapterProfileId` | NOT_FROZEN（→04） | 发现来源/Adapter Profile | NOT_FROZEN（→04） | `DISC-003:100`、`Review_04:115` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-18 |
| `discoveryStatus` | Enum(Discovered/Identified/Connected/Capability Detected/Verified/Executable) + 挂起态(Unknown/Needs Adapter、Needs Auth、Disabled、Stale/Missing) | 发现/可执行状态 | 是 | `L0:213`、`DISC-004:100`、`Review_04:128` | **Discovered ≠ Executable** 服务端硬门禁（`Review_04:36–40`） | — | 禁用资源不得出现在新 Assignment 可选列表（`RT-REQ-007:144`） | 非法进入 Assignment 拒绝（`ASN-007:100`） | — |
| `enabled` / `firstSeenAt` / `lastSeenAt` | NOT_FROZEN（→04） | 启用/首次与最近发现 | NOT_FROZEN（→04） | `Review_04:115` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 未知安装保留历史（`DISC-007:102`） |
| **禁止字段** | — | 不写入 Employee Profile | 禁止 | `Review_04:125` | SCHEMA-BAN-01/04 | — | SCHEMA-BAN-01/04 | SCHEMA-BAN-01/04 | — |

#### O-17｜Discovery Record（权威：04；协作：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `discoveryRecordId` | NOT_FROZEN（→04） | 发现记录标识 | 是 | 系统生成（`Review_04:116`） | NOT_FROZEN（→04） | PK（`Review_04:116`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 稳定 ID |
| `scanId` / `runtimeNodeId` | NOT_FROZEN（→04） | 扫描 ID/运行时节点 | 是 | `DISC-001:92`、`Review_04:116` | NOT_FROZEN（→04） | `scanId + candidatePath` 可复现（`Review_04:116`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-15 |
| `source` / `candidatePath` | NOT_FROZEN（→04） | 来源/候选路径 | 是 | `DISC-003:100`、`Review_04:116` | PATH、常见位置、注册信息、用户添加路径与扩展 Detector（`DISC-003:100`） | 复合键 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |
| `status` / `failureReasonCode` | NOT_FROZEN（→04） | 状态/失败原因码 | 是 | `Review_04:116`；单条失败不阻塞启动（`DISC-008:103`） | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 未知记录保留不自动清除（`Review_04:116`） |
| `detectedAt` / `supersededByRecordId` | NOT_FROZEN（→04） | 探测时间/替代记录 | NOT_FROZEN（→04） | `Review_04:116` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 增量扫描保留历史（`DISC-002:93`） |

#### O-18｜Adapter Profile（权威：04；协作：06/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `adapterProfileId` | NOT_FROZEN（→04） | Adapter Profile 标识 | 是 | 系统生成（`Review_04:117`） | NOT_FROZEN（→04） | `adapterType + protocolVersion + adapterVersion`（`Review_04:117`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 稳定 ID |
| `adapterType` | Enum(Native Structured/ACP/Terminal) | 接入类型 | 是 | `ADP-001:121`、`ARCH:288–292` | 三选一（`Review_04:117`） | 复合键 | Terminal Adapter 不得伪装原生能力（`ADP-005:126`） | 伪装未验证能力拒绝（`ADP-002:122`） | — |
| `protocolName` / `protocolVersion` / `adapterVersion` | NOT_FROZEN（→04） | 协议名/版本/Adapter 版本 | 是 | `Review_04:117` | NOT_FROZEN（→04） | 复合键 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 绑定 O-19 Capability Snapshot |
| `capabilityMappingVersion` / `createdAt` | NOT_FROZEN（→04） | 能力映射版本/创建时间 | NOT_FROZEN（→04） | `Review_04:117` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 能力变更即失效（`Traceability_Changes_04:14`） |

#### O-19｜Capability Snapshot（权威：04；协作：06/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `snapshotId` | NOT_FROZEN（→04） | 能力快照标识 | 是 | 系统生成（`Review_04:121`） | NOT_FROZEN（→04） | PK（`Review_04:121`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 固化于 O-31 `capabilitySnapshotVersion` |
| `installationId` / `adapterProfileId` | NOT_FROZEN（→04） | 安装实例/Adapter Profile | 是 | `Review_04:121` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-16/O-18 |
| `hostName` / `hostVersion` / `osFamily` / `osVersion` | NOT_FROZEN（→04） | Host 名/版本/OS 族/版本 | 是 | `L0:213`、`Review_04:121` | 按 `Host × OS × 版本 × Adapter` 独立记录；任一维度变化即失效（`L0:213`、`Review_04:121`） | 维度组合 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 变更广播 `CapabilityInvalidated`（`Traceability_Changes_04:14`） |
| `capabilities[]` | 15 项双轴能力数组（§1.3） | 15 项能力双轴状态 | 是 | `04:124` ADP-003、`ARCH:294,543–555` | 严格 §1.3 15 项；每项含能力支持状态 × 证据状态（`Review_04:121`） | — | 未实测能力 UI 禁用（`Review_11:111`） | 自动探测不得标 PASS（`Review_04:123`） | 每项关联 O-21 `evidenceIds[]` |
| `evidenceIds[]` | Ref(ID)[] | 证据 ID 集合 | 是 | `Review_04:121` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-21 |
| `capturedAt` / `invalidatedAt` | NOT_FROZEN（→04） | 采集/失效时间 | NOT_FROZEN（→04） | `Review_04:121` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 失效后不得用于新 Assignment（`XDR-09`） |

#### O-20｜Health Check（权威：04；协作：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `healthCheckId` | NOT_FROZEN（→04） | 健康检查标识 | 是 | 系统生成（`Review_04:122`） | NOT_FROZEN（→04） | 按目标 + 时间追加历史（`Review_04:122`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 稳定 ID |
| `targetType` / `targetId` | NOT_FROZEN（→04） | 目标类型/目标 ID | 是 | `Review_04:122` | NOT_FROZEN（→04） | 复合键 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-15/O-16/O-18 |
| `layer` | Enum(Runtime/Adapter/Host) | 检查层 | 是 | `Review_04:122` | 三选一 | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |
| `status` / `probeMethod` / `latencyMs` | NOT_FROZEN（→04） | 状态/探测方式/耗时 | 是 | `Review_04:122`；健康状态 `Online/Degraded/Offline/Unknown`（`RT-REQ-008:144`） | 时延数值阈值 `NOT_FROZEN（待 I0）`（`L0:417`） | — | 不得用模拟扫描判定健康（`Review_11:111`） | NOT_FROZEN（→04） | — |
| `checkedAt` / `errorCode` | NOT_FROZEN（→04） | 检查时间/错误码 | NOT_FROZEN（→04） | `Review_04:122` | NOT_FROZEN（→04） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |

#### O-21｜Verification Evidence（权威：04；协作：06/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `evidenceId` | NOT_FROZEN（→04） | 证据标识 | 是 | 系统生成（`Review_04:123`） | NOT_FROZEN（→04） | PK（`Review_04:123`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 引用 O-19 `snapshotId` |
| `snapshotId` / `capabilityKey` | NOT_FROZEN（→04） | 能力快照/能力键 | 是 | `Review_04:123` | `capabilityKey` 限于 §1.3 15 项（`Review_04:94`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | 逐项独立状态 |
| `verificationMethod` | Enum(auto-probe / real-run) | 验证方式 | 是 | `Review_04:123` | 二选一 | — | **仅 `real-run` 且用例通过可产生 `PASS`**（`Review_04:123`） | 自动探测标 PASS 拒绝 | — |
| `resultState` | Enum(PASS/FAIL/BLOCKED/NOT_TESTED/UNSUPPORTED) | 证据状态 | 是 | `Review_04:123`、`Decision_Record:48` | 五态封闭（`04:128`） | — | Contract-POC 仅「策略契约验证 PASS」，不产生真实能力 PASS（`Decision_Record:48`） | 无实测标 PASS 拒绝 | — |
| `testCaseId` / `environment` / `hostVersion` / `buildSha` | NOT_FROZEN（→04） | 用例/环境/Host 版本/构建 SHA | 是 | `Review_04:123` | `buildSha` 需对应真实 Commit SHA（`E2E:7`）；40 位 SHA 门槛见 §1.1 | — | NOT_FROZEN（→G0.3-3/11） | 缺 `E2E:7` 证据不得 PASS | — |
| `command` / `exitCode` / `logOrArtifactRef` / `evidenceHash` | NOT_FROZEN（→04） | 命令/退出码/日志或 Artifact 引用/证据哈希 | NOT_FROZEN（→04） | `Review_04:123`；敏感日志与密钥持久化前脱敏（`ARCH:887`） | NOT_FROZEN（→04） | — | 引用 `ARCH §10.3:866–885` envelope 记录审计事件（`Review_04:123`） | NOT_FROZEN（→04） | 引用 O-63 Artifact |
| `executedAt` / `expiresOnInvalidation` | NOT_FROZEN（→04） | 执行时间/失效标记 | NOT_FROZEN（→04） | `Review_04:123` | 环境任一维度变更即失效（`Traceability_Changes_04:14`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→04） | — |

### 3.4 模块 05（Workflow Management）权威对象

来源：`05:90–138`；`Review_05:94–98`（M1）、`Review_05:62–75`（B2/B3/B4）；`Decision_Record:66`（XDR-11）；`XDR-04`。

#### O-22｜Workflow Definition（权威：05；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `definitionId` | NOT_FROZEN（→05） | 流程定义标识 | 是 | `Review_05:98`（M1） | NOT_FROZEN（→05） | PK（`Review_05:98`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 稳定 ID（`05:143`） |
| `name` / `scope` / `ownerOrg` | NOT_FROZEN（→05） | 名称/范围/所属组织 | NOT_FROZEN（→05） | `Review_05:98` | NOT_FROZEN（→05） | NOT_FROZEN（→05） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 引用 O-01 |
| `status` | NOT_FROZEN（→05） | 状态 | NOT_FROZEN（→05） | `WF-001:94`（创建/编辑/复制/归档）；Draft/Published 等（`WF-002:95`） | 状态枚举未封闭须补（`Review_05:99` M2） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 见 O-23 `versionId` |
| **禁止字段** | — | `teamId`、`employeeId`、`cliId` | **禁止** | `WF-009:103`、`L0:207`、`XDR-03` | SCHEMA-BAN-03 | — | SCHEMA-BAN-03 | SCHEMA-BAN-03 | Team↔Workflow 仅在 O-28 组合 |

#### O-23｜Workflow Version（权威：05；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `versionId` | NOT_FROZEN（→05） | 流程版本标识 | 是 | `Review_05:98` | NOT_FROZEN（→05） | PK（`Review_05:98`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 固化于 O-14/O-28；旧 Run 沿用原版本（`WF-008:102`） |
| `definitionId` / `semver` | NOT_FROZEN（→05） / `semver` | 流程定义/语义版本 | 是 | `Review_05:98` | `semver`（`Review_05:98`） | `(definitionId, semver)` NOT_FROZEN（→05） | 发布版本不可变（`WF-002:95`） | 已发布版本原地篡改拒绝 | 引用 O-22 |
| `status` / `contentHash` / `publishedAt` / `publishedBy` | NOT_FROZEN（→05） | 状态/内容哈希/发布时间/发布人 | 是 | `Review_05:98`；发布前影响摘要（`WF-REQ-006:134`） | `contentHash` 算法 NOT_FROZEN（→05/I0） | — | 发布版本不可变（`XDR-16` 同理） | NOT_FROZEN（→05） | `contentHash` 供只读运行态引用 |

#### O-24｜Node Definition（权威：05；协作：03/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `nodeId` | NOT_FROZEN（→05） | 节点标识 | 是 | `Review_05:98` | NOT_FROZEN（→05） | PK（`Review_05:98`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 稳定 ID |
| `type` | Enum(Agent Task / Parallel Group / Review / Human Approval / Condition / Handoff / Test) | 节点类型 | 是 | `WF-006:100`、`WF-REQ-004:132`；XDR-11 首批 7 类（Parallel Group 为容器节点） | 7 类封闭（`Decision_Record:66`） | — | 每类独立数据契约（`WF-REQ-004:132`） | NOT_FROZEN（→05） | — |
| `roleRequirementRef` / `contractRef` / `policyRef` | NOT_FROZEN（→05） | 角色需求/契约/策略引用 | 是 | `Review_05:98`、`WF-003:97` | 引用稳定 ID（`Review_05:98`） | — | 03 只读匹配查询（`XDR-19`） | 缺失 Role 拒绝（`WF-007:101`、`WF-REQ-005:133`） | 引用 O-26/O-27 |
| `position` / `name` | NOT_FROZEN（→05） | 画布位置/名称 | NOT_FROZEN（→05） | `Review_05:98`、`WF-REQ-003:131` | NOT_FROZEN（→05） | NOT_FROZEN（→05） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | — |
| `timeout` / `retryPolicy` / `failureExit` / `permissionRequirement` | NOT_FROZEN（→05） | 超时/重试/失败出口/权限要求 | NOT_FROZEN（→05） | `WF-003:97`、`WF-REQ-003:131`；模板级默认策略由 05 随版本快照冻结（`XDR-11`） | NOT_FROZEN（→05） | — | 冲突优先级按 `L0:37`（`XDR-11`） | 缺失失败策略拒绝（`WF-REQ-005:133`） | 随 O-23 冻结 |
| **禁止字段** | — | `employeeId`、`cliId`、`agentInstallationId` | **禁止** | `L0-D07:491`、`WF-009:103`、`Updated_Traceability_Matrix:22` | SCHEMA-BAN-03 | — | SCHEMA-BAN-03 | SCHEMA-BAN-03 | — |

#### O-25｜Edge / Dependency（权威：05；协作：06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `edgeId` | NOT_FROZEN（→05） | 边/依赖标识 | 是 | `Review_05:98` | NOT_FROZEN（→05） | PK（`Review_05:98`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | 稳定 ID |
| `fromNodeId` / `toNodeId` | NOT_FROZEN（→05） | 起点/终点节点 | 是 | `Review_05:98` | NOT_FROZEN（→05） | — | NOT_FROZEN（→G0.3-3/11） | 环路/未连接/不可达/无出口拒绝（`WF-007:101`、`WF-REQ-005:133`） | 引用 O-24 |
| `guard` | NOT_FROZEN（→05） | 分支守卫条件 | NOT_FROZEN（→05） | `Review_05:98`、`WFR-006:118`（条件分支有版本/输入/结果记录） | NOT_FROZEN（→05） | — | NOT_FROZEN（→G0.3-3/11） | 无效分支拒绝（`WF-REQ-005:133`） | — |
| `required` / `joinMode` | NOT_FROZEN（→05） | 是否必需/汇合模式 | NOT_FROZEN（→05） | `Review_05:98`、`WF-005:99`（汇合等待全部必需输入） | NOT_FROZEN（→05） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | — |

#### O-26｜Node Contract（权威：05；协作：02/06/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `inputSchema` / `outputSchema` | NOT_FROZEN（→05） | 输入/输出契约 Schema | 是 | `Review_05:98`、`WF-003:97` | NOT_FROZEN（→05） | — | NOT_FROZEN（→G0.3-3/11） | 输入/输出不匹配拒绝（`WF-REQ-005:133`） | 与 09 验收标准/02 执行计划对齐 |
| `acceptanceRules` | NOT_FROZEN（→05） | 验收规则 | NOT_FROZEN（→05） | `Review_05:98`、`WF-003:97` | NOT_FROZEN（→05） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→05） | — |
| `permissionRequirement` | NOT_FROZEN（→05） | 权限要求 | NOT_FROZEN（→05） | `Review_05:98`、`WF-REQ-003:131` | NOT_FROZEN（→05） | — | 11 持策略声明、06 生成不可变权限快照（`XDR-20`） | NOT_FROZEN（→05） | 固化于 O-31 |

#### O-27｜Workflow Policy（模板级，权威：05；协作：09/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `defaultTimeout` / `retryPolicy` / `failureExit` | NOT_FROZEN（→05） | 默认超时/重试策略/失败出口 | NOT_FROZEN（→05） | `Review_05:98`、`WF-REQ-003:131`；模板级策略归 05（`XDR-11`） | NOT_FROZEN（→05） | — | 随 Workflow Version 快照冻结（`XDR-11`） | NOT_FROZEN（→05） | 引用 O-23 |
| `reworkMaxCycles` | Int | 返工最大轮次 | 是 | **默认 3 轮**（`Decision_Record:7,81` XDR-14 / S2-10；`L0_Decision_Requests:151`） | 默认 3；按 05 Workflow Policy / 11 Quality Policy 按项目配置（`Decision_Record:81`） | — | 超限阻断自动 Cycle；Waive 仅 Organization Owner / 授权 Project Admin（`Decision_Record:70`） | `Max Rounds Exceeded`（`Decision_Record:70,81`） | 05 模板级 + 11 项目级；不豁免 Business Acceptance 人类签收 |

### 3.5 模块 06（Agent Execution Management）权威对象

来源：`06:90–162,163–185`；`Review_06:206–218`（6.1 8 对象 × 必填字段骨架）；`Decision_Record:50–58,62`（XDR-02/04/12/18）。

#### O-28｜Execution Plan Snapshot（权威：06；协作：02/03/05）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `planSnapshotId` | NOT_FROZEN（→06） | 执行计划快照标识 | 是 | `Review_06:208` | NOT_FROZEN（→06） | PK（`Review_06:208`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 稳定 ID |
| `workItemId` / `workItemRevision` | NOT_FROZEN（→06/02） | 工作项/修订号 | 是 | `Review_06:208`、`L0:254` | NOT_FROZEN（→02/06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-10/O-11 |
| `teamVersionId` / `workflowVersionId` | NOT_FROZEN（→06/03/05） | 团队/流程固化版本 | 是 | `Review_06:208`、`XDR-16` | 发布版本不可变（`XDR-16`） | — | NOT_FROZEN（→G0.3-3/11） | 版本追溯修改拒绝 | 引用 O-08/O-23 |
| `nodeExecutorMapping[]` / `inputContractRefs` | NOT_FROZEN（→06/02/05） | 节点执行人映射/输入契约引用 | 是（确认时，`L0:254`） | `Review_06:208`；多候选不静默锁定（`XDR-19`） | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | 缺口/未覆盖角色阻止确认（`WORK-018:110`） | 引用 O-13/O-26 |
| `createdAt` / `immutable` | NOT_FROZEN（→06） / Boolean | 创建时间/不可变标记 | 是 | `Review_06:208`：`immutable=true` | 模板变更不回溯（`L0:122`、`XDR-16`） | — | 禁止原地变更（`L0:122`） | 不可变快照修改拒绝（§5.1） | 显式启动后由 06 建 O-29（`XDR-04`） |

#### O-29｜Workflow Run（权威：06；协作：02/05）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `workflowRunId` | NOT_FROZEN（→06） | 流程运行标识 | 是 | `Review_06:209` | NOT_FROZEN（→06） | PK（`Review_06:209`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | `WFR-001–011` 整体移交 06（`XDR-04`） |
| `planSnapshotId` / `workflowVersionId` | NOT_FROZEN（→06） | 计划快照/流程版本引用 | 是 | `Review_06:209` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-28/O-23；仅显式 Start 后创建（`L0:258`） |
| `status` | NOT_FROZEN（→06） | 运行状态 | 是 | `EX-REQ-014` 建议 Pending/Running/Paused/Blocked/Succeeded/Failed/Cancelled/Unknown（`Review_06:219`） | 枚举须封闭（当前 NOT_FROZEN，→06） | — | 仅领域命令变更 | 非法状态字段写入拒绝（§5.1） | — |
| `startedAt` / `endedAt` / `currentNodeRunIds[]` / `version` | NOT_FROZEN（→06） | 起止时间/当前节点运行/版本 | NOT_FROZEN（→06） | `Review_06:209` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-30 |

#### O-30｜Node Run（权威：06；协作：05/02/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `nodeRunId` | NOT_FROZEN（→06） | 节点运行标识 | 是 | `Review_06:210` | NOT_FROZEN（→06） | PK（`Review_06:210`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 稳定 ID |
| `workflowRunId` / `workflowNodeId` | NOT_FROZEN（→06） | 流程运行/节点定义引用 | 是 | `Review_06:210` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | 依赖未满足不得 Ready（`WFR-002:115`） | 引用 O-29/O-24 |
| `status` | Enum(Pending/Waiting Dependencies/Ready/Waiting Assignment/Assigned/Running/Waiting Human/Blocked/Succeeded/Failed/Cancelled/Unknown) | 节点运行状态 | 是 | `EX-REQ-001:167`；`§6.7:156` 的 `Interrupted/Recovering` 归并规则待补（`Review_06:219`） | 12 态 + 归并规则 NOT_FROZEN（→06） | — | 仅领域命令变更 | 非法状态字段写入拒绝（§5.1） | `Waiting Human` 与 O-42 Gate 联动 |
| `currentAttemptId` / `currentAssignmentId` | NOT_FROZEN（→06） | 当前有效 Attempt/Assignment | 是（运行态） | `Review_06:210`、`L0:396–398` | Fence 比对基准（`Review_06:64`） | — | NOT_FROZEN（→G0.3-3/11） | 迟到事件仅入历史（§5.1） | 引用 O-32/O-31 |
| `executionOutcome` | Enum(Pending/Running/Succeeded/Failed/Cancelled/Unknown) | 执行结果（三态之一） | 是 | `L0:388`、`XDR-18`（**06 唯一写入者**） | 禁止单一 `completed`（`XDR-18`） | — | 06 写，其他模块只读 | 合并单一 completed 拒绝（§5.1） | 下游解锁需 `Succeeded AND Quality Gate Passed/Waived AND 无阻塞 Decision Gate` |
| `qualityResultRef` / `acceptanceRef` | NOT_FROZEN（→06/09） | 质量结果/业务接受只读引用 | NOT_FROZEN（→06/09） | `Review_06:210`（只读引用） | **06 不写** `qualityResult`/`businessAcceptance`（`XDR-18`） | — | 09 唯一写入者（`XDR-18`） | 06 写入质量/接受字段拒绝（§5.1） | 引用 O-59/O-62 |
| `lastEventCursor` / `version` | NOT_FROZEN（→06） | 最近事件游标/版本 | NOT_FROZEN（→06） | `Review_06:210`、`EX-REQ-011:175` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-35 `eventId` |

#### O-31｜Execution Assignment（权威：06；协作：04/08/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `assignmentId` | NOT_FROZEN（→06） | 执行分配标识 | 是 | `Review_06:211` | NOT_FROZEN（→06） | PK（`Review_06:211`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | **CLI 仅存于本对象不可变快照**（`XDR-03`、`Decision_Record:49`） |
| `nodeRunId` / `employeeId` | NOT_FROZEN（→06） | 节点运行/员工引用 | 是 | `Review_06:211`、`ASN-001:90` | 仅 Node Run Ready 后创建（`ASN-001:90`） | — | 员工须 Active/Role Match/并发合规（`ASN-007:100`） | 提前分配/停用员工拒绝（§5.1） | 引用 O-30/O-05 |
| `agentInstallationId` / `runtimeNodeId` | NOT_FROZEN（→06/04） | CLI 安装实例/运行时节点快照 | 是（Locked 时） | `Review_06:211`、`XDR-03` | 仅 `Executable` 且能力具备实测证据（`Updated_Traceability_Matrix:18`） | — | 04 Runtime 为唯一执行判定方（`XDR-20`） | `Discovered≠Executable` 拒绝（§5.1） | 引用 O-16/O-15；**不回写 Employee Profile** |
| `workspaceId` / `worktreeId` | NOT_FROZEN（→06/08） | 工作空间/Worktree 引用 | 是 | `Review_06:211`、`ASN-004:96` | 默认每 Attempt 独立 Worktree（`XDR-06`） | — | 路径授权与隔离（`ASN-004:96`） | NOT_FROZEN（→06/08） | 引用 O-46/O-47 |
| `interactionSurface` | Enum(structured-chat / terminal / terminal-backed-chat) | 交互 Surface | 是 | `ASN-003:93`、`ARCH:560` | 三选一（`ARCH:560`） | — | 未实测能力 UI 禁用 | NOT_FROZEN（→06） | 与 O-34 `interactionSurface` 一致 |
| `cliFingerprint` / `adapterVersion` / `capabilitySnapshotVersion` | NOT_FROZEN（→06/04） | CLI 指纹/Adapter 版本/能力快照版本 | 是（Locked 时） | `Review_06:211`、`Updated_Traceability_Matrix:18` | NOT_FROZEN（→06/04） | — | NOT_FROZEN（→G0.3-3/11） | 能力快照失效拒绝（`XDR-09`） | 引用 O-18/O-19 |
| `pathGrants[]` / `commandPolicy` / `inputArtifactRefs[]` / `acceptanceCriteria` | NOT_FROZEN（→06/11/02） | 路径授权/命令策略/输入 Artifact/验收条件 | NOT_FROZEN（→06） | `Review_06:211`、`ASN-004:96` | 不可变权限快照，含 `policyVersion`（`XDR-07,20`） | — | 四层优先级 `Organization Policy > Runtime Policy > User Preference > Locked Assignment Snapshot`（`XDR-07`） | 运行中快照原地变更拒绝（§5.1） | 引用 O-63/O-71/O-72；02 验收标准只读 |
| `status` | Enum(Draft/Prepared/Preflight/Blocked/Locked/Released/Superseded) | 分配状态（资源快照生命周期） | 是 | `XDR-12`、`Review_06:219`；`ASN-005:98` 与 `EX-REQ-002:168` 冲突须收敛为 7 态 | 运行态归 Attempt，不含 Running/Failed/Cancelled（`Decision_Record:56`） | — | 重分配建新 Assignment 并 Fence 旧 Attempt（`XDR-12`） | 非法状态字段写入拒绝（§5.1） | — |
| `snapshotHash` / `version` | NOT_FROZEN（→06） | 快照哈希/版本 | 是（Locked 时） | `Review_06:211`、`XDR-07` | NOT_FROZEN（→06） | — | 不可原地变更（`XDR-07`） | 哈希不匹配拒绝（§5.1） | — |

#### O-32｜Execution Attempt（权威：06；协作：04/08/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `attemptId` | NOT_FROZEN（→06） | 尝试标识 | 是 | `Review_06:212`、`ARCH:586–596` | NOT_FROZEN（→06） | PK（`Review_06:212`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | Fence 四元组 `nodeRunId+assignmentId+attemptId+eventId`（`Review_06:64`） |
| `attemptNumber` | Int | 尝试序号 | 是 | `ARCH:586`、`Review_06:212` | 递增（`ARCH:586`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | — |
| `nodeRunId` / `assignmentId` | NOT_FROZEN（→06） | 节点运行/分配引用 | 是 | `Review_06:212` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-30/O-31 |
| `fenceToken` | NOT_FROZEN（→06） | 隔离令牌 | 是 | `Decision_Record:53`、`Review_06:212,219` | 与 `currentAttemptId` 联合校验（`Review_06:64`） | — | 当前 Attempt 唯一写入权（`ARCH:588`） | 失效 Attempt 提交完成结果拒绝（`EX-REQ-010:176`） | 旧 Attempt 迟到事件只入历史（§5.1） |
| `previousAttemptId` / `maestroSessionId` | NOT_FROZEN（→06） | 前序尝试/逻辑会话引用 | 是（`previousAttemptId` 在重试/重建时） | `Review_06:212`、`L0:223` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-32/O-33 |
| `status` | Enum(Pending/Launching/Running/Succeeded/Failed/Cancelled/Unknown) | 尝试状态 | 是 | `Review_06:219`；中断/恢复 UI 态另见 `§6.7:156` | 枚举与转换表 NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | 非法状态字段写入拒绝（§5.1） | — |
| `startedAt` / `endedAt` / `exitCode` / `terminationProof` | NOT_FROZEN（→06） | 起止时间/退出码/终止证明 | NOT_FROZEN（→06） | `Review_06:212`、`Decision_Record:57`（`terminated/not-found/unknown`） | 中断/取消需 termination proof（`ARCH:477`、`Decision_Record:57`） | — | NOT_FROZEN（→G0.3-3/11） | 无终止证明不得置已终止（§5.1） | — |
| `resultRef` / `idempotencyKey` | NOT_FROZEN（→06） | 结果引用/幂等键 | 是 | `Review_06:212`、`EX-REQ-004:170` | Start/Completion API 幂等（`ARCH:590–591`） | `idempotencyKey` 唯一 NOT_FROZEN（→06） | NOT_FROZEN（→G0.3-3/11） | 重复 Start 不创建重复 Attempt（`ASN-008:101`） | 引用 O-63/O-35 |

#### O-33｜Maestro Session（权威：06；协作：04/01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `maestroSessionId` | NOT_FROZEN（→06） | 逻辑会话标识 | 是 | `Review_06:213`、`L0:219` | 稳定逻辑身份，**禁止前端生成**（`Decision_Record:54`）；Provider Session ID 不作全局员工 ID（`XDR-12`） | PK（`Review_06:213`） | 仅服务端在 Assignment Locked + Attempt 创建后生成 | 前端生成 Session ID 拒绝（§5.1） | 可跨 Attempt/跨 Provider 复用；Provider Binding 追加历史（`XDR-12`） |
| `employeeId` / `workItemId` / `projectId` | NOT_FROZEN（→06） | 员工/工作项/项目引用 | 是 | `Review_06:213`、`XDR-12`（绑定 `Employee × Work Item × Workspace × 安全上下文`） | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-05/O-10/O-44 |
| `securityContextHash` | NOT_FROZEN（→06） | 安全上下文哈希 | 是 | `Review_06:213`、`EX-REQ-005:173` | NOT_FROZEN（→06） | — | 安全上下文变化须新 Session 判定（`XDR-12`） | NOT_FROZEN（→06） | 对应 O-31 权限快照 |
| `status` | Enum(Creating/Running/Idle/Needs Input/Stopped/Lost/Completed/Failed) + `Needs Reconcile`/`reconstructing` 待统一 | 会话状态 | 是 | `SES-005:114`、`EX-REQ-006:172`、`ARCH:584`、`Review_06:220` | 不得把 Lost 显示为 Running（`SES-005:114`、`ARCH:584`） | — | NOT_FROZEN（→G0.3-3/11） | 非法状态字段写入拒绝（§5.1） | 枚举统一见状态机规格（G0.3-2） |
| `createdAt` / `lastActiveAt` / `recoveryCapability` / `reconstructed` | NOT_FROZEN（→06） | 创建/活跃时间/恢复能力/重建标记 | NOT_FROZEN（→06） | `Review_06:213`；`ARCH:560` `recoveryCapability`（resume/reconstruct-context/none/unknown） | 原生 Resume 仅实测 `resume=Supported` 组合验收；不支持时 `Reconstructed=true` 新 Attempt（`XDR-12`） | — | NOT_FROZEN（→G0.3-3/11） | 重建冒充 Resume 拒绝（§5.1） | 引用 O-21 `resume` 证据 |

#### O-34｜Host Session Binding（权威：06；协作：04）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `bindingId` | NOT_FROZEN（→06） | Host 绑定标识 | 是 | `Review_06:214` | NOT_FROZEN（→06） | PK（`Review_06:214`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 多 Binding 追加历史（`XDR-12`） |
| `maestroSessionId` / `attemptId` | NOT_FROZEN（→06） | 逻辑会话/尝试引用 | 是 | `Review_06:214` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-33/O-32 |
| `providerId` / `providerSessionId` | NOT_FROZEN（→06/04） | Provider/外部会话 ID | 是 | `Review_06:214`、`ARCH:558–560` | 换 CLI/Host 不得复用不兼容 Provider Session ID（`L0:222`） | — | Provider Session ID 不作全局员工 ID（`XDR-12`） | 不兼容复用拒绝（§5.1） | `providerSessionId?` 可空（`ARCH:558`） |
| `agentInstallationId` / `runtimeNodeId` / `adapterVersion` / `interactionSurface` | NOT_FROZEN（→06/04） | 安装实例/运行时/Adapter 版本/Surface | 是 | `Review_06:214` | `interactionSurface` 见 `ARCH:560` | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 引用 O-16/O-15/O-18 |
| `status` / `createdAt` / `terminatedAt` | NOT_FROZEN（→06） | 状态/创建与终止时间 | NOT_FROZEN（→06） | `Review_06:220`：`Creating→Active→Detached/Lost→Terminated/Replaced` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | 终止需 termination proof（`Decision_Record:57`） |

#### O-35｜Execution Event（权威：06；协作：04/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `eventId` | NOT_FROZEN（→06） | 事件标识 | 是 | `Review_06:215`、`L0:394`、`ARCH:866–885` | NOT_FROZEN（→06） | PK（`Review_06:215`） | 重复事件幂等处理（`L0:394`） | 重复事件不重复执行（§5.1） | Fence 四元组之一 |
| `eventType` / `schemaVersion` / `occurredAt` | NOT_FROZEN（→06） | 事件类型/Schema 版本/发生时间 | 是 | `Review_06:215`、`ARCH §10.3`、`01:257` | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→06） | — |
| `organizationId` / `projectId` / `workItemId` / `workflowRunId` / `nodeRunId` / `assignmentId` / `attemptId` / `runtimeNodeId` / `sessionId` | NOT_FROZEN（→06） | 事件上下文关联集合 | NOT_FROZEN（→06） | `Review_06:215`（对齐 `ARCH:866–885`） | NOT_FROZEN（→06） | — | NOT_FROZEN（→G0.3-3/11） | 旧 Attempt 事件不得更新当前状态（§5.1） | 引用对应稳定 ID |
| `correlationId` / `causationId` / `actor` / `sourceModule` / `payload` | NOT_FROZEN（→06） | 关联/因果/主体/来源模块/载荷 | 是 | `Review_06:215`、`01:257` | 密钥与敏感串持久化前脱敏（`ARCH:887`、`SET-006:99`） | — | append-only（`L0:394`）；按游标补拉去重（`EX-REQ-011:175`） | 密钥泄露拒绝（§5.1） | — |

### 3.6 模块 07（Agent Collaboration Center）权威对象

来源：`07:90–158,159–179`；`Review_07:249–261`（6.1 字段字典缺口）、`Review_07:262–273`（6.2 状态枚举）；`Decision_Record:65`（XDR-13/21）。

#### O-36｜Collaboration Room（权威：07；协作：06/01/03）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `roomId` | NOT_FROZEN（→07） | 协作室标识 | 是 | `Review_07:251` | NOT_FROZEN（→07） | PK（`Review_07:251`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 稳定 ID |
| `workItemId` | NOT_FROZEN（→07） | 作用域工作项 | 是 | `COL-001:94`、`XDR-13`（**仅 Work Item 级 Room**；禁 Team 级） | 不得为 Team 级（`ARCH §6.1:614` 冲突已裁决） | 每 Work Item 一 Room（`COL-001:94`） | 跨 Work Item/Run 消息访问默认受限（`INB-006:114`） | Team 级 Room 创建拒绝（§5.1） | 引用 O-10 |
| `participants[]` | NOT_FROZEN（→07） | 参与者与权限 | NOT_FROZEN（→07） | `Review_07:251` | human/employee 与权限（`Review_07:251`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 引用 O-02/O-05 |
| `createdBy` / `createdAt` / `status` / `schemaVersion` | NOT_FROZEN（→07） | 创建者/时间/状态/Schema 版本 | NOT_FROZEN（→07） | `Review_07:251`；Room 可用/归档（`Review_07:272`） | NOT_FROZEN（→07） | — | Room 不创建或共享 Provider Session（`COL-003:96`、`L0-D10`） | 打开 Room 创建 Session 拒绝（§5.1） | — |

#### O-37｜Collaboration Message（权威：07；协作：01/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `messageId` | NOT_FROZEN（→07） | 消息标识 | 是 | `Review_07:252`、`ARCH:628` | NOT_FROZEN（→07） | PK（`Review_07:252`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 去重键组成之一（O-38） |
| `roomId` / `sender{type,id}` / `recipients[]` | NOT_FROZEN（→07） | 协作室/发送者/接收者 | 是 | `Review_07:252`、`ARCH:628`；`sender.type=human/employee/system`；`recipients.type=employee/team/role/workflow-participants` | 接收者类型见 `ARCH:628` | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 引用 O-36/O-02/O-05/O-07/O-24 |
| `type` | Enum(12 类超集：`message`/`question`/`answer`/`assignment`/`handoff`/`progress`/`blocker`/`review-request`/`review-result`/`decision`/`worker-completed`/`human-approval`) | 消息类型 | 是 | `ARCH §6.2:628`（12 类超集，`XDR-21`）；同义词映射 `Discussion↔message`、`Approval Request↔human-approval`、`System Event` 为来源标记（`XDR-21`） | 超集封闭；`07:164` 原 9 类须替换（`Cross_Module_PRD_Review:84`） | — | NOT_FROZEN（→G0.3-3/11） | 未知类型拒绝（§5.1） | — |
| `relatedWorkItemId` / `relatedTaskId` / `relatedAttemptId` / `relatedArtifactIds[]` | NOT_FROZEN（→07） | 关联业务对象 | NOT_FROZEN（→07） | `COL-004:98`、`Review_07:252`、`ARCH:630–631` | 较大文件以 Artifact 引用传递，不塞消息体（`INB-005:113`） | — | 收件方需具 Artifact 权限（`INB-005:113`） | 无权限引用显示受限且不泄露标题/路径（§5.1） | 引用 O-10/O-12/O-32/O-63 |
| `body` | NOT_FROZEN（→07） | 消息正文 | 是 | `Review_07:252`、`ARCH:631` | 密钥/凭证禁止进入正文（`SET-006:99`） | — | NOT_FROZEN（→G0.3-3/11） | 普通文本改正式业务状态拒绝（§5.1）；密钥泄露拒绝 | — |
| `commandId` / `idempotencyKey` / `createdAt` / `schemaVersion` | NOT_FROZEN（→07） | 命令 ID/幂等键/时间/Schema 版本 | NOT_FROZEN（→07） | `Review_07:252`、`COL-REQ-008:168` | 命令须经领域服务白名单校验（`COL-REQ-008:168`） | — | NOT_FROZEN（→G0.3-3/11） | 非白名单命令拒绝（§5.1） | — |

#### O-38｜Message Delivery（权威：07；协作：01/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `deliveryId` | NOT_FROZEN（→07） | 投递标识 | 是 | `Review_07:253`、`COL-REQ-003:165` | NOT_FROZEN（→07） | PK（`Review_07:253`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 去重键 `(messageId, recipientType, recipientId, deliveryId)`（`XDR-21`） |
| `messageId` / `recipient{type,id}` | NOT_FROZEN（→07） | 消息/逐收件人引用 | 是 | `Review_07:253`、`ARCH:636` | 逐收件人独立（非消息整体态） | 去重键组成 | NOT_FROZEN（→G0.3-3/11） | 重复投递返回原 Delivery（`XDR-21`） | 引用 O-37 |
| `state` | Enum(pending/delivered/acknowledged/responded/closed + 异常态 failed/needs-retry) | 逐收件人投递状态 | 是 | `ARCH:636`、`XDR-21`、`Review_07:262`；原 `07:110` 5 态冲突已裁决 | 4+2 态封闭（`XDR-21`） | — | Gate 阻塞态仅投递审批通知类消息（`Review_07:56`） | Gate 阻塞放行拒绝（§5.1） | 与 O-39 处理态独立映射 |
| `attemptNo` / `lastError` / `ackAt` / `commandId` / `updatedAt` | NOT_FROZEN（→07） | 重试次数/错误/确认时间/命令 ID/更新时间 | NOT_FROZEN（→07） | `Review_07:253`；重试触发（员工上线/连接恢复/幂等重放，`Review_07:56`） | 重试退避与最大次数 `NOT_FROZEN（→07/I0）` | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | — |

#### O-39｜Inbox Item（权威：07；协作：11/01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `inboxItemId` | NOT_FROZEN（→07） | Inbox 项标识 | 是 | `Review_07:254` | NOT_FROZEN（→07） | PK（`Review_07:254`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 稳定 ID |
| `deliveryId` / `owner{type,id}` | NOT_FROZEN（→07） | 投递/所有者引用 | 是 | `Review_07:254` | NOT_FROZEN（→07） | — | 11 通知仅订阅事件与已读/稍后态，不改来源业务状态（`XDR-20`） | 通知反向改写业务状态拒绝（§5.1） | 引用 O-38 |
| `priority` / `assignee` / `dueAt` / `createdAt` / `closedAt` | NOT_FROZEN（→07） | 优先级/处理人/截止/创建与关闭时间 | NOT_FROZEN（→07） | `Review_07:254`、`INB-001:107` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | — |
| `processingState` | Enum(待处理/已确认/处理中/已完成/失败/关闭) | Inbox 处理态 | 是 | `COL-REQ-004:166`、`Review_07:263` | 独立 6 态（`XDR-21`） | — | 待办计数与未处理项一致（`INB-007:115`） | 非法状态字段写入拒绝（§5.1） | 独立于 O-38 Delivery 态 |

#### O-40｜Question（权威：07；协作：06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `questionId` / `messageId` | NOT_FROZEN（→07） | 问题标识/消息引用 | 是 | `Review_07:255` | NOT_FROZEN（→07） | PK（`Review_07:255`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 引用 O-37 |
| `ownerId` / `assigneeId` / `dueAt` | NOT_FROZEN（→07） | 提出人/负责人/截止时间 | NOT_FROZEN（→07） | `Review_07:255`、`COL-REQ-005:167` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | — |
| `status` | Enum(待回复/已答复/关闭/重开) | 问题状态 | 是 | `COL-005:100`、`Review_07:263` | **不得写 NodeRun 等待态**（`Review_07:263`） | — | NOT_FROZEN（→G0.3-3/11） | 提问自动暂停 Workflow 拒绝（`GATE-001:132`） | 与 O-42 Decision Gate 分离 |
| `answerIds[]` / `sourceWorkItemId` / `schemaVersion` | NOT_FROZEN（→07） | 回答 ID 集合/来源工作项/Schema 版本 | NOT_FROZEN（→07） | `Review_07:255`、`COL-005:100` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 引用 O-10 |

#### O-41｜Handoff（权威：07；协作：06/05）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `handoffId` | NOT_FROZEN（→07） | 交接标识 | 是 | `Review_07:256` | NOT_FROZEN（→07） | PK（`Review_07:256`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 稳定 ID |
| `source{employeeId,taskId,sessionId,attemptId}` | NOT_FROZEN（→07） | 来源员工/任务/会话/尝试 | 是 | `L0:230`、`HOF-005:125`、`Review_07:256` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | 引用 O-05/O-12/O-33/O-32 |
| `target{employeeId/roleId/teamId,taskId,roleId}` | NOT_FROZEN（→07） | 目标员工/角色/团队与任务 | 是 | `HOF-001:120`、`HOF-005:125`、`Review_07:256` | 目标为 Role/Team 时无具体 Employee（`Review_07:77–83`） | — | NOT_FROZEN（→G0.3-3/11） | 仅一句无上下文消息拒绝（`HOF-002:121`） | 06/05 依 Plan 与资格解析具体 Employee（`XDR-21`） |
| `objective` / `background` / `completed[]` / `pending[]` / `decisions[]` / `risks[]` / `unresolvedIssues[]` / `reason` | NOT_FROZEN（→07） | 目标/背景/已完成/未完成/决策/风险/未解决问题/原因 | 是 | `L0:230`、`HOF-002:121`、`Review_07:256` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | 缺必需上下文拒绝（`HOF-002:121`） | — |
| `inputArtifactIds[]` / `resultArtifactIds[]` / `acceptanceCriteria[]` | NOT_FROZEN（→07） | 输入/输出 Artifact 与验收条件 | NOT_FROZEN（→07） | `HOF-002:121`、`HOF-006:127`、`Review_07:256` | 引用须可访问且版本明确（`HOF-006:127`） | — | NOT_FROZEN（→G0.3-3/11） | 失效引用显示错误并提供修复入口 | 引用 O-63 |
| `takeoverWorkspace` / `currentAttemptStatus` | NOT_FROZEN（→07） / Boolean | 接管 Workspace 策略/当前尝试状态 | NOT_FROZEN（→07） | `ARCH:648`、`Review_07:256` | 禁止 Session 转移与私有 Transcript 复制（`XDR-21`） | — | NOT_FROZEN（→G0.3-3/11） | Session 转移拒绝（§5.1） | 引用 O-32 状态只读 |
| `status` / `decisionReason` / `decidedAt` | Enum(Draft/Sent/Delivered/Acknowledged/Accepted/Rejected/ChangesRequested/Cancelled) | 交接状态/决定原因/决定时间 | 是 | `Review_07:263`；`COL-REQ-006:168` | 8 态；重复 Accept 幂等（`Review_07:263`） | — | 07 只发 `Handoff.Accepted` 事件（`XDR-21`） | 非法状态字段写入拒绝（§5.1） | 06/05 解析后续 Assignment/Attempt/Node Run |

#### O-42｜Decision Gate（权威：07；协作：09/11/06/05）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `gateId` | NOT_FROZEN（→07） | 决策门禁标识 | 是 | `Review_07:257` | NOT_FROZEN（→07） | PK（`Review_07:257`） | `L0:370`；SoD 审批人 ≠ 策略配置人 ≠ Assignment 发起人（`XDR-07`） | NOT_FROZEN（→07） | 与 O-58 Quality Gate 分离（`XDR-13`） |
| `scope{workflowRunId,nodeRunId}` | NOT_FROZEN（→07） | 阻塞范围 | 是 | `Review_07:257`、`GATE-002:133` | 未完成 Gate 相关节点保持 `Waiting Human`（`GATE-002:133`） | — | NOT_FROZEN（→G0.3-3/11） | Gate 未解决放行下游拒绝（§5.1） | 引用 O-29/O-30 |
| `policyId` / `policyVersion` / `approver{type,id}` | NOT_FROZEN（→07/11） | 策略/版本/审批主体 | 是 | `Review_07:257`、`ARCH:642` | 五类审批场景编排（代码/架构/权限/高风险命令/最终交付，`GATE-004:136`）；P0 单级 Gate，多级链 P1/I9+（`XDR-13`） | — | 11 提供策略声明（`XDR-13,20`） | SoD 冲突拒绝（§5.1） | 引用 O-72 |
| `requiredEvidence[]` / `status` / `timeoutAt` / `escalationPolicy` | NOT_FROZEN（→07） | 必需证据/状态/超时/升级策略 | 是 | `Review_07:257`；`status` 枚举 Open/Waiting Human/Approved/Rejected/Returned for Info/Escalated/Timed Out/Cancelled（`Review_07:264`） | 超时保持阻塞（`XDR-13`） | — | 09 QualityGate/Result 只读引用（`XDR-13`） | 超时静默放行拒绝（§5.1） | 引用 O-59 |
| `openedAt` / `resolvedAt` | NOT_FROZEN（→07） | 开启/解决时间 | NOT_FROZEN（→07） | `Review_07:257` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | — |

#### O-43｜Approval Record（权威：07；协作：10/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `approvalId` | NOT_FROZEN（→07） | 审批记录标识 | 是 | `Review_07:258`、`GATE-003:134` | NOT_FROZEN（→07） | PK（`Review_07:258`） | SoD（`XDR-07`） | NOT_FROZEN（→07） | 10 建知识条目须以其为 Source Reference（`XDR-24`） |
| `gateId` / `approverId` | NOT_FROZEN（→07/03） | 门禁/审批人引用 | 是 | `Review_07:258` | NOT_FROZEN（→07） | — | 审批人 ≠ 策略配置人 ≠ Assignment 发起人 | 自审自批拒绝（§5.1） | 引用 O-42/O-02 |
| `decision` / `content` / `evidenceRef[]` / `reason` | NOT_FROZEN（→07） | 决定/内容/证据引用/理由 | 是 | `GATE-003:134`、`Review_07:258` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | 缺少审批证据拒绝（`GATE-003:134`） | 引用 O-59/O-63 |
| `occurredAt` / `commandId` | NOT_FROZEN（→07） | 发生时间/命令 ID | 是 | `Review_07:258` | NOT_FROZEN（→07） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→07） | — |
| `appendOnly` / hash 链 | Boolean / NOT_FROZEN（→07） | 追加-only 与防篡改校验 | 是 | `Review_07:258`、`XDR-13` | **无编辑/硬删除状态**（`Review_07:264`）；可审计、不可无痕删除（`GATE-003:134`） | — | append-only | 无痕删除/编辑拒绝（§5.1） | — |

### 3.7 模块 08（Workspace & Git）权威对象

来源：`08:90–148,149–168`；`Review_08:189–198`（D.1 字段字典草案）；`Decision_Record:63,65`（XDR-05/06/17）。

#### O-44｜Project（权威：08；协作：02/03/05/10）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `project_id` | UUID | 项目标识 | 是 | `Review_08:189`（`08:27` 六大对象之外的 `PROJ-001` 主对象） | UUID（`Review_08:189`） | PK（`Review_08:189`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 稳定 ID |
| `name` / `description` / 归档状态 | NOT_FROZEN（→08） | 名称/描述/状态 | NOT_FROZEN（→08） | `PROJ-001:92` | NOT_FROZEN（→08） | NOT_FROZEN（→08） | 归档前检查活动 Work Item（`PROJ-001:92`） | NOT_FROZEN（→08） | 关联 O-10/O-45 |
| `repository_bindings` | NOT_FROZEN（→08） | 仓库绑定集合 | NOT_FROZEN（→08） | `PROJ-002:94`、`WS-REQ-001:152` | 可绑定一个或多个 Repository | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 引用 O-45 |

#### O-45｜Project Repository Binding（权威：08；协作：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `binding_id` | UUID | 仓库绑定标识 | 是 | `Review_08:189` | UUID（`Review_08:189`） | PK（`Review_08:189`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 稳定 ID |
| `project_id` / `repo_id` | UUID | 项目/仓库引用 | 是 | `Review_08:189` | UUID | `(project_id, remote_url, default_branch)`（`Review_08:189`） | 关联 Project 未归档（`Review_08:189`） | NOT_FROZEN（→08） | 引用 O-44 |
| `remote_url` | String | 远端 URL | 是 | `Review_08:189` | 脱敏存储（`Review_08:189`）；凭证 URL 脱敏（`Review_08:198`） | 复合键 | NOT_FROZEN（→G0.3-3/11） | 含明文凭证拒绝（§5.1） | — |
| `default_branch` | String | 默认分支 | 是 | 默认 `main`（`Review_08:189`） | NOT_FROZEN（→08） | 复合键 | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `auth_ref` | `CredentialRef` | 凭证引用 | 是 | `Review_08:189`、`WS-REQ-001:152` | 非明文；11 OS credential store 瞬间注入（`SET-REQ-012`、`XDR-15`） | — | 密钥仅引用 ID（`Decision_Record:71`） | 明文密钥拒绝（§5.1） | 引用 O-71/O-72 |
| `healthy_status` | Enum(Healthy/Degraded/Unreachable/AuthExpired) | 远端健康状态 | 是 | `Review_08:189` | 远端可达性异步探测（`Review_08:189`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `version` / `created_by` / `created_at` | NOT_FROZEN（→08） | 版本/创建者/创建时间 | NOT_FROZEN（→08） | `Review_08:189` | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |

#### O-46｜Workspace（权威：08；协作：06/02）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `workspace_id` | UUID | 工作空间标识 | 是 | `Review_08:190` | UUID | PK（`Review_08:190`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 与 Git Worktree 不合并概念（`L0:159`） |
| `type` | Enum(GitWorktree/PlainDirectory/Container_P1) | 工作空间类型 | 是 | `Review_08:190`、`PROJ-004:96`；Container 为 P1（`PROJ-010:104`） | 三选一 | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `path` | `AbsolutePath` | 规范化绝对路径 | 是 | `Review_08:190` | 全仓库唯一且必须在允许根目录内；禁止 symlink/path traversal（`ARCH:959`） | `path` 全仓库唯一（`Review_08:190`） | 路径授权来自 O-31 `pathGrants[]` | 越界/symlink 拒绝（§5.1） | — |
| `repository_id` / `branch_name` / `base_sha` | UUID / String / `40-hex` | 仓库/分支/基线 SHA | GitWorktree 类型必填（`Review_08:190`） | `Review_08:190` | `base_sha` 40-hex（`Review_08:190`）；分支命名含稳定 Task/Work Item ID、路径含 Attempt ID（`XDR-06`） | — | NOT_FROZEN（→G0.3-3/11） | 命名不含稳定 ID 拒绝（§5.1） | 引用 O-45/O-49 |
| `attempt_id` / `task_id` | UUID（FK 06 / FK 02） | 尝试/任务引用 | 是（代码执行场景） | `Review_08:190`、`WS-REQ-002:153` | `attempt_id` 引用有效 Attempt（`Review_08:190`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 引用 O-32/O-12；XDR-06 分层隔离 |
| `creator` / `lifecycle_state` / `occupancy` | NOT_FROZEN（→08） | 创建者/生命周期态/占用 | 是 | `Review_08:190`；`ARCH §7.2:666`：`requested→preparing→ready→active→reviewing→merged/archived→deleting→deleted`，另有 `failed`/`cleanup-pending`/`orphaned` | 状态枚举见 `ARCH:666`；`occupancy`=AttemptID/ProcessRef/None | — | 清理前检查未合并提交、脏工作区和进程占用（`PROJ-008:102`） | 清理前未检查拒绝（§5.1） | 引用 O-32 |
| `created_at` / `updated_at` | NOT_FROZEN（→08） | 创建/更新时间 | NOT_FROZEN（→08） | `Review_08:190` | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |

#### O-47｜Git Worktree（权威：08；协作：06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `worktree_id` | UUID | Worktree 标识 | 是 | `Review_08:191` | UUID | PK（`Review_08:191`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 与 O-46 1:1（`L0:159`） |
| `workspace_id` | UUID (1:1 FK) | 工作空间引用 | 是 | `Review_08:191` | UUID | 1:1（`Review_08:191`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 引用 O-46 |
| `repository_id` / `branch_name` / `head_sha` / `base_sha` | UUID / String / `40-hex` / `40-hex` | 仓库/分支/HEAD SHA/基线 SHA | 是 | `Review_08:191` | SHA 40-hex（`Review_08:191,198`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 引用 O-45/O-49 |
| `state` / `clean_dirty_flag` / `has_unmerged_commits` / `removed_at` | NOT_FROZEN（→08） / Boolean / Boolean / NOT_FROZEN（→08） | 状态/脏标记/未合并提交/移除时间 | 是 | `Review_08:191` | 删除前须 `has_unmerged_commits=false`、`clean_dirty_flag=false`、无进程占用（`Review_08:191`） | — | 破坏性清理须审批审计（`L0:378`） | 未合并/脏目录/占用时清理拒绝（§5.1） | — |

#### O-48｜Git Claim Record（权威：08；协作：02/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `claim_id` | UUID | Claim 标识 | 是 | `Review_08:192` | UUID | PK（`Review_08:192`） | 服务端按执行者 ID + Claim Token 排他（`XDR-05`） | NOT_FROZEN（→08） | `WS-GIT-001..010` 主责 08（`XDR-17`） |
| `task_id` / `work_item_id` / `repository_id` | UUID | 任务/工作项/仓库引用 | 是 | `Review_08:192` | NOT_FROZEN（→08） | 同一 `(task_id, repository_id)` 仅允许一条有效 Claimed 记录（`Review_08:192`） | NOT_FROZEN（→G0.3-3/11） | `TaskAlreadyClaimed` / `MainAdvancedConflict`（`XDR-05`） | 引用 O-12/O-10/O-45 |
| `executor_id` / `claim_token` | NOT_FROZEN（→08） | 执行者/Claim Token | 是 | `Review_08:192`、`XDR-05` | Token 绑定执行者 + 基线 SHA + 时间（`Review_08:70`） | — | Completed 推送前校验 Token（`Review_08:192`） | Token 不匹配拒绝（§5.1） | — |
| `base_sha` / `claimed_remote_sha` / `completed_remote_sha` | `40-hex` | 基线/Claimed/Completed 远端 SHA | 是 | `Review_08:192` | 40-hex（`Review_08:198`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | remote main 为协作权威（`ARCH:680`） |
| `claimed_at` / `completed_at` / `correlation_id` | NOT_FROZEN（→08） | Claim/完成时间/关联 ID | NOT_FROZEN（→08） | `Review_08:192` | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `state` | Enum(Claimed/Completed/Needs Reconcile/cleanup-pending) | Claim 状态 | 是 | `XDR-05`、`ARCH:950`、`Review_08:82` | **仅 `RemoteMainClaimedPushed` 成功事件可置 Claimed**；推送失败/Unknown 进入 `Needs Reconcile`、禁建分支/Worktree（`Decision_Record:63`） | — | 一个执行者任务未彻底完成/清理前不得领下一任务；`cleanup-pending` 默认阻塞（`XDR-05`） | 失败/Unknown 置 Claimed 拒绝（§5.1） | main 上 Completed 仅代码合并与远端同步，不等于业务接受（`XDR-18`） |
| `push_result` | Enum(Success/NonFastForward/Unknown/Failed) | 推送结果 | 是 | `Review_08:192` | 区分 `TaskAlreadyClaimed` 与 `MainAdvancedConflict`（`Review_08:67`） | — | NOT_FROZEN（→G0.3-3/11） | 成功/失败/Unknown 均落库（`Review_08:198`） | 幂等键重试（`XDR-05`） |

#### O-49｜Branch / Commit Reference（权威：08；协作：02/06/09）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `branch_ref_id` | UUID | 分支/提交引用标识 | 是 | `Review_08:193` | UUID | PK（`Review_08:193`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 稳定 ID |
| `repository_id` / `branch_name` | UUID / String | 仓库/分支名 | 是 | `Review_08:193` | 命名模板须含稳定 Task/Work Item ID；Worktree 路径含 Attempt ID（`XDR-06`） | `(repository_id, branch_name)` 唯一（`Review_08:193`） | NOT_FROZEN（→G0.3-3/11） | 命名不含稳定 ID 拒绝（§5.1） | 引用 O-45 |
| `task_id` / `work_item_id` / `attempt_id` | UUID | 任务/工作项/尝试引用 | NOT_FROZEN（→08） | `Review_08:193` | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 引用 O-12/O-10/O-32 |
| `base_sha` / `head_sha` / `merge_commit_sha` | `40-hex` | 基线/HEAD/合并提交 SHA | 是 | `Review_08:193` | 40-hex（`Review_08:198`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 09 版本锚点引用（`Review_09:76`） |
| `remote_sync_state` | NOT_FROZEN（→08） | 远端同步状态 | NOT_FROZEN（→08） | `Review_08:193` | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |

#### O-50｜Git Operation Record（权威：08；协作：02/09/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `op_id` | UUID | Git 操作标识 | 是 | `Review_08:194` | UUID | PK（`Review_08:194`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | 可按 Task ID 还原完整过程（`GIT-010:119`） |
| `command` | Enum(Fetch/ClaimPush/WorktreeCreate/Commit/BranchPush/Merge/CompletedPush/Cleanup) | 操作类型 | 是 | `Review_08:194` | 8 类 | — | merge/push/清理须审批审计（`L0:378`、`XDR-20`） | NOT_FROZEN（→08） | — |
| `idempotency_key` / `correlation_id` / `causation_id` | NOT_FROZEN（→08） | 幂等键/关联/因果 ID | 是 | `Review_08:194`；`XDR-05` 幂等重试 | NOT_FROZEN（→08） | 同一 `idempotency_key` 返回同一结果（`Review_08:198`） | NOT_FROZEN（→G0.3-3/11） | 重复执行拒绝（§5.1） | 引用 O-35 |
| `actor` / `repo_id` / `task_id` | NOT_FROZEN（→08） | 操作者/仓库/任务 | 是 | `Review_08:194`；`actor`=Human/Employee/Daemon | NOT_FROZEN（→08） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `before_sha` / `after_sha` | `40-hex` | 操作前后 SHA | NOT_FROZEN（→08） | `Review_08:194` | 40-hex（`Review_08:198`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→08） | — |
| `exit_code` / `error_code` / `stdout_ref` / `stderr_ref` | NOT_FROZEN（→08） | 退出码/错误码/输出引用 | 是 | `Review_08:194` | 敏感串与凭证 URL 脱敏（`Review_08:198`） | — | append-only 审计（`L0:394`） | 密钥泄露拒绝（§5.1） | 引用 O-75 |
| `started_at` / `finished_at` / `result` | NOT_FROZEN（→08） / Enum(Success/Failed/Unknown) | 起止时间/结果 | 是 | `Review_08:194` | 成功/失败/Unknown 均落库（`Review_08:198`） | — | NOT_FROZEN（→G0.3-3/11） | Unknown 不得置成功（§5.1） | — |

### 3.8 模块 09（Code Review & Quality Governance）权威对象

来源：`09:90–138,139–159`；`Review_09:52–57`（BLK-01）、`Review_09:70–87`（BLK-04/05/06）；`Decision_Record:70,81`（XDR-14/18）；`XDR-24`。

> **统一版本锚点元组（09 六组对象强制绑定，`Review_09:76` QG-REQ-011 PROPOSED）：** `(repoId, branch, baseSHA, headSHA, commitSHA, buildVersion, environment, workItemId, nodeRunId, assignmentId, attemptId, fenceToken, schemaVersion)`；Test Report / Quality Gate Result 仅对当前 `commitSHA + attemptId` 有效，版本或有效 Attempt 变化即自动 `Stale` 且不得解锁下游（`Review_09:76`、`L0:277`）。

#### O-51｜Review Context（权威：09；协作：08/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `reviewContextId` | NOT_FROZEN（→09） | 审查上下文标识 | 是 | `QG-REQ-001:143`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | 禁止自审自批（`Review_09:94`、`XDR-07`） | NOT_FROZEN（→09） | 统一版本锚点元组 |
| `repoId` / `branch` / `baseSHA` / `headSHA` / `commitSHA` | `40-hex`（SHA） | 仓库/分支/基线/HEAD/提交 SHA | 是 | `QG-REQ-001:143`、`Review_09:55` | SHA 40-hex；新提交须产生新 Review Context（`ART-006:100`） | — | NOT_FROZEN（→G0.3-3/11） | 旧 SHA 用于新版本拒绝（§5.1） | 引用 O-45/O-49 |
| `attemptId` / `fenceToken` / `nodeRunId` / `assignmentId` / `workItemId` | NOT_FROZEN（→09/06） | 执行尝试与 Fence 锚点 | 是 | `QG-REQ-001:143`、`Review_09:55,76` | 强制四元组 Fence 校验（`Review_09:76`） | — | NOT_FROZEN（→G0.3-3/11） | 迟到事件仅入历史（§5.1） | 引用 O-32/O-30/O-31/O-10 |
| `changedFiles[]` / `status` / `actor` / `createdAt` / `schemaVersion` / `idempotencyKey` | NOT_FROZEN（→09） | 变更文件/状态/操作者/时间/Schema 版本/幂等键 | NOT_FROZEN（→09） | `QG-REQ-001:143`、`Review_09:55` | NOT_FROZEN（→09） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 版本修订 NOT_FROZEN（→09） |

#### O-52｜Review Comment（权威：09；协作：01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `commentId` / `reviewContextId` | NOT_FROZEN（→09） | 评论标识/审查上下文 | 是 | `ART-005:99`、`QG-REQ-002:144` | NOT_FROZEN（→09） | PK（`Review_09:55`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 引用 O-51 |
| `filePath` / `lineNo` / `diffVersionSha` | NOT_FROZEN（→09） | 文件路径/行号/Diff SHA | 是 | `ART-005:99`、`QG-REQ-002:144` | 关联文件路径与 Diff 版本/SHA（`ART-005:99`） | — | NOT_FROZEN（→G0.3-3/11） | 失效 Diff 锚点拒绝（§5.1） | 引用 O-49 |
| `threadParentId` / `status` / `reviewer` / `checklist` | NOT_FROZEN（→09） | 线程父评论/状态/审查人/清单 | NOT_FROZEN（→09） | `QG-REQ-002:144` | NOT_FROZEN（→09） | — | 禁止自审自批（`XDR-07`） | 自审拒绝（§5.1） | — |

#### O-53｜Review Result（权威：09；协作：07/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `reviewResultId` / `reviewContextId` | NOT_FROZEN（→09） | 审查结果标识/上下文 | 是 | `QG-REQ-003:145`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | 禁止自审自批 | NOT_FROZEN（→09） | 引用 O-51 与统一版本锚点元组 |
| `status` | Enum(Approved/Changes Requested/Rejected/Blocked) | 审查结果状态 | 是 | `QG-REQ-003:145` | 四态封闭 | — | NOT_FROZEN（→G0.3-3/11） | 非法状态字段写入拒绝（§5.1） | 可关联 Gate（`QG-REQ-003:145`） |
| `evidenceRefs[]` / `actor` / `occurredAt` / `fenceToken` | NOT_FROZEN（→09） | 证据引用/操作者/时间/Fence | NOT_FROZEN（→09） | `Review_09:55,76` | Not Tested：ADR-026 `Provisional` 前 Diff Review 标 `BLOCKED`（`Decision_Record:66`、`Cross_Module_PRD_Review:91`） | — | NOT_FROZEN（→G0.3-3/11） | 旧 SHA PASS 失效（§5.1） | 引用 O-63/O-58 |

#### O-54｜Test Plan（权威：09；协作：02）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `testPlanId` / `workItemId` / `acceptanceCriteriaRef` | NOT_FROZEN（→09/02） | 测试计划标识/工作项/验收标准引用 | 是 | `QLT-001:107`、`Review_09:55` | 09 只读引用 02 验收标准（`XDR-24`） | PK（`Review_09:55`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 引用 O-10 |
| `testScope` / `environment` / `requiredSuites[]` | NOT_FROZEN（→09） | 测试范围/环境/必需套件 | NOT_FROZEN（→09） | `QLT-002:108`、`QG-REQ-004:146` | NOT_FROZEN（→09） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 绑定版本锚点元组（`Review_09:76`） |

#### O-55｜Test Run（权威：09；协作：06/04/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `testRunId` | NOT_FROZEN（→09） | 测试运行标识 | 是 | `QLT-002:108`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 统一版本锚点元组 |
| `environment` / `toolVersion` / `command` / `startTime` / `endTime` / `exitCode` / `logArtifactRef` | NOT_FROZEN（→09） | 环境/工具版本/命令/起止时间/退出码/日志 Artifact | 是 | `QG-REQ-004:146`；经 06 Assignment/Attempt 由 Runtime 执行（`Cross_Module_PRD_Review:158`） | 日志 `attemptId+fenceToken` 绑定并脱敏（`Cross_Module_PRD_Review:158`） | — | 09 不自行 spawn 进程（`Cross_Module_PRD_Review:158`） | 日志含密钥拒绝（§5.1） | 引用 O-32/O-63 |
| `inputVersion` / `commitSHA` / `attemptId` / `fenceToken` | `40-hex`（SHA） / NOT_FROZEN（→09） | 输入版本/提交 SHA/尝试/Fence | 是 | `QG-REQ-004:146`、`Review_09:76` | SHA 40-hex；绑定当前 `commitSHA + attemptId` | — | NOT_FROZEN（→G0.3-3/11） | 版本变化旧 PASS 失效（§5.1） | 引用 O-49/O-32 |

#### O-56｜Test Case（权威：09；协作：02/06）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `caseId` / `testRunId` | NOT_FROZEN（→09） | 用例标识/测试运行 | 是 | `QLT-002:108`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 引用 O-55 |
| `input` / `expected` / `actual` / `result` / `evidenceRef[]` | NOT_FROZEN（→09） | 输入/预期/实际/结果/证据 | NOT_FROZEN（→09） | `QLT-004:110`、`QG-REQ-006:148` | NOT_FROZEN（→09） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 失败用例可创建 O-60 Defect（`QLT-004:110`） |

#### O-57｜Test Report（权威：09；协作：10）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `reportId` / `testRunId` / `artifactRef` | NOT_FROZEN（→09/10） | 报告标识/测试运行/Artifact 引用 | 是 | `QLT-003:109`、`QG-REQ-005:147` | NOT_FROZEN（→09） | PK（`Review_09:55`） | 10 持 Artifact 全局目录，09 登记质量证据 Artifact（`XDR-24`） | NOT_FROZEN（→09） | 引用 O-55/O-63 |
| `runVersion` / `environment` / `status` / `staleReason` | NOT_FROZEN（→09） | 运行版本/环境/状态/失效原因 | 是 | `QG-REQ-005:147`、`Review_09:76` | 版本变化后旧 PASS 失效或标记非当前版本结果；自动 `Stale`（`Review_09:76`） | — | NOT_FROZEN（→G0.3-3/11） | 旧版本 PASS 解锁下游拒绝（§5.1） | 绑定版本锚点元组 |

#### O-58｜Quality Gate（权威：09；协作：07/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `qualityGateId` | NOT_FROZEN（→09） | 质量门禁标识 | 是 | `QG-REQ-008:150`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | 09 拥有证据计算型 Gate；07 拥有阻塞式 DecisionGate（`XDR-13`） | NOT_FROZEN（→09） | 单向供 07 只读引用（`Review_09:88`） |
| `requiredReviewResults[]` / `requiredTestSuites[]` / `requiredArtifacts[]` / `requiredHumanApproval` | NOT_FROZEN（→09） | 必需审查/测试/Artifact/人类审批条件 | 是 | `QG-REQ-008:150`、`Review_09:88` | 缺任一证据 `Failed` 并列出缺失项（`Review_09:88`） | — | 11 提供策略（`XDR-11`） | 证据不齐通过拒绝（§5.1） | 引用 O-53/O-57/O-63/O-42 |
| `waiverRule` | NOT_FROZEN（→09/11） | 豁免授权规则 | NOT_FROZEN（→09） | `Decision_Record:70,81`；默认最大返工 3 轮；Waive 仅 Organization Owner / 授权 Project Admin，须记理由、SHA 范围、有效期与风险承担人 | `Waived` 与 `Passed` 区分展示，到期回退 `Failed`；**不豁免 Business Acceptance 人类签收**（`Decision_Record:70`） | — | SoD（`XDR-07`） | 非授权人 Waive 拒绝（§5.1） | 写入 O-62 与审计 O-75 |

#### O-59｜Quality Result（权威：09；协作：06/07/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `qualityResultId` / `qualityGateId` | NOT_FROZEN（→09） | 质量结果标识/门禁引用 | 是 | `L0:389`、`XDR-18`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | **09 唯一写入者**（`XDR-18`） | 06/08 写此字段拒绝（§5.1） | 引用 O-58 |
| `status` | Enum(Pending/Passed/Failed/Waived) | 质量结果（三态之一） | 是 | `L0:389`、`XDR-18`；版本/Attempt 变化自动 `Stale`（`Review_09:76`） | 四态 + Stale 标记；`Waived` ≠ `Passed`，到期回退 `Failed`（`Decision_Record:70`） | — | 仅授权人类可 Waive（`Decision_Record:70`） | 非法状态字段写入拒绝（§5.1） | 下游解锁条件：`executionOutcome=Succeeded AND Quality Gate=Passed/Waived AND 无阻塞 Decision Gate`（`XDR-18`） |
| `versionAnchor` / `fenceToken` / `evidenceRefs[]` / `actor` / `occurredAt` | NOT_FROZEN（→09） | 版本锚点/Fence/证据/主体/时间 | 是 | `Review_09:76` | 统一版本锚点元组（`Review_09:76`） | — | NOT_FROZEN（→G0.3-3/11） | 旧 SHA 结果不得解锁（§5.1） | 发布事件供 07 只读引用（`XDR-13`） |

#### O-60｜Defect（权威：09；协作：02/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `defectId` | NOT_FROZEN（→09） | 缺陷标识 | 是 | `QLT-004:110`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 统一版本锚点元组 |
| `severity` / `priority` / `status` / `assigneeId` | NOT_FROZEN（→09） | 严重级别/优先级/状态/责任人 | 是 | `QLT-004:110`、`QG-REQ-006:148` | NOT_FROZEN（→09） | — | NOT_FROZEN（→G0.3-3/11） | 非法状态字段写入拒绝（§5.1） | — |
| `steps` / `expected` / `actual` / `evidenceRef[]` | NOT_FROZEN（→09） | 复现步骤/期望/实际/证据 | 是 | `QLT-004:110`、`QG-REQ-006:148` | NOT_FROZEN（→09） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 引用 O-55/O-56/O-63 |
| `failedTestRunId` / `commitSHA` / `attemptId` / `fenceToken` | `40-hex`（SHA） / NOT_FROZEN（→09） | 失败测试运行/提交 SHA/尝试/Fence | 是 | `Review_09:82,88`（`Defect(关联失败 TestRun/Case + commitSHA + attemptId)`） | SHA 40-hex | — | NOT_FROZEN（→G0.3-3/11） | 新 SHA 未复测关闭拒绝（`Review_09:82`） | 指向 O-61 Rework Cycle |

#### O-61｜Rework Cycle（权威：09；协作：05/11/02/06/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `cycleId` | NOT_FROZEN（→09） | 返工轮次标识 | 是 | `QLT-006:112`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | 禁止 DAG 自动无界循环（`L0:233`） | NOT_FROZEN（→09） | 关联 O-60 Defect |
| `cycleNo` / `maxRounds` | Int | 轮次/最大轮次 | 是 | `Review_09:88`、`Decision_Record:7,81` | **默认最大 3 轮**（`Decision_Record:81`）；由 05 Workflow Policy / 11 Quality Policy 按项目配置 | — | 超限阻断自动 Cycle，须授权人类显式豁免或终止交付并计入 Acceptance Summary（`Decision_Record:70`） | `Max Rounds Exceeded`（`Decision_Record:70,81`） | 引用 O-27/O-58 |
| `terminationReason` / `fixAttemptId` / `retestAttemptId` / `result` | NOT_FROZEN（→09） | 终止原因/修复尝试/复测尝试/结果 | 是 | `QG-REQ-007:149`、`Review_09:88` | 链路 `Defect → Rework Cycle → 修复 Assignment/Attempt → 新 commitSHA + 新 Review Context → 新 QA Attempt + 新 Test Run/Report → Quality Gate 重判 → Defect Verified/Closed`（`Review_09:88`） | — | 每轮追加不可覆盖（`Review_09:88`） | `newCommitSHA == 原 commitSHA` 拒绝关闭 Defect（`Review_09:88`） | 引用 O-32/O-49/O-51/O-55 |
| `fenceToken` / `schemaVersion` | NOT_FROZEN（→09） | Fence/Schema 版本 | NOT_FROZEN（→09） | `Review_09:55,76` | 统一版本锚点元组 | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | — |

#### O-62｜Acceptance Record（权威：09；协作：02/07/08）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `acceptanceId` | NOT_FROZEN（→09） | 验收记录标识 | 是 | `QG-REQ-009:151`、`Review_09:55` | NOT_FROZEN（→09） | PK（`Review_09:55`） | **Business Acceptance 必须授权人类签收**，不接受 Agent 自报或自动规则（`XDR-18`） | Agent 自报接受拒绝（§5.1） | 统一版本锚点元组 |
| `businessAcceptance` | Enum(Pending/Approved/Rejected) | 业务接受（三态之一） | 是 | `L0:390`、`XDR-18` | 三态封闭；Waive 不豁免本字段人类签收（`Decision_Record:70`） | — | 授权人类签收（`XDR-18`） | 非法状态字段写入拒绝（§5.1） | — |
| `passedItems[]` / `failedItems[]` / `waivedItems[]` / `knownRisks[]` / `signerId` | NOT_FROZEN（→09） | 通过/未通过/豁免项、已知风险与签收人 | 是 | `QG-REQ-009:151`、`L0:281`、`09:135–136` | 交付包含代码版本、Diff、测试报告、审批、Artifact 与未解决风险（`QLT-009:115`） | — | NOT_FROZEN（→G0.3-3/11） | 证据不齐拒绝交付（`L0:281`） | 引用 O-49/O-57/O-43/O-63 |
| `acceptanceAt` / `codeSHA` / `testVersion` / `artifactIds[]` / `fenceToken` | `40-hex`（SHA） / NOT_FROZEN（→09） | 签收时间/代码 SHA/测试版本/Artifact 清单/Fence | 是 | `09:136`、`Review_09:76` | SHA 40-hex | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→09） | 引用 O-49/O-55/O-63 |

### 3.9 模块 10（Knowledge Center）权威对象与 Artifact 全局目录

来源：`10:90–121`；`Review_10:159–169`（6.1 字段字典缺口）、`Review_10:83–95`（BLK-05/06）；`Review_09:52–57`；`Decision_Record:71`（XDR-15/24）。

#### O-63｜Artifact（权威：10 持全局目录；09 登记质量证据 Artifact；02 定义验收标准）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `artifactId` | NOT_FROZEN（→10） | 产物标识 | 是 | `ART-001:94`、`Review_09:55` | NOT_FROZEN（→10） | PK（`Review_09:55`） | 单一业务对象禁止九/十各自建表（`XDR-24`） | 双表创建拒绝（§5.1） | 稳定 ID，不以名称作主键 |
| `artifactType` / `name` / `version` | NOT_FROZEN（→10） | 类型/名称/版本 | 是 | `ART-001:94`、`ART-002:95` | NOT_FROZEN（→10） | NOT_FROZEN（→10） | 无权限不可访问文件内容（`ART-003:96`） | NOT_FROZEN（→10） | 引用 O-67 Knowledge Version 版本语义 |
| `sourceRefs[]` | NOT_FROZEN（→10/09） | 来源引用 | 是 | `ART-002:95`、`XDR-24` | NOT_FROZEN（→10） | — | 10 持全局目录，09 持质量证据登记与门禁锚点（`XDR-24`） | NOT_FROZEN（→10） | 引用 O-10/O-12/O-30/O-32/O-33/O-05 |
| `creator` / `createdAt` / `status` / `archiveRefCheck` | NOT_FROZEN（→10） | 创建者/时间/状态/引用检查 | NOT_FROZEN（→10） | `ART-001:94`、`ART-007:101` | 删除/归档有引用检查与审计（`ART-007:101`） | — | NOT_FROZEN（→G0.3-3/11） | 破坏历史证据引用拒绝（§5.1） | — |

#### O-64｜Knowledge Space（权威：10；协作：03/11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `spaceId` | NOT_FROZEN（→10） | 知识空间标识 | 是 | `Review_10:161` | NOT_FROZEN（→10） | PK（`Review_10:161`） | `L0:370`；组织级空间权限 NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 稳定 ID |
| `organizationId` / `projectId` | NOT_FROZEN（→10） | 组织/项目引用 | 是 | `Review_10:161` | `projectId` 可空（组织级，`Review_10:161`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用 O-01/O-44 |
| `name` / `visibilityScope` / `ownerId` / `status` / `createdAt` / `version` | NOT_FROZEN（→10） | 名称/可见范围/所有者/状态/时间/版本 | NOT_FROZEN（→10） | `Review_10:161`；组织/项目知识空间 P1/I11（`KNW-004:98`、`XDR-15`） | NOT_FROZEN（→10） | NOT_FROZEN（→10） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | — |

#### O-65｜Knowledge Entry（权威：10；协作：07/09/02）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `entryId` | NOT_FROZEN（→10） | 稳定知识条目 ID | 是 | `KN-REQ-004:108`、`Review_10:162` | 稳定 Entry ID（`E2E-20:69`、`XDR-15`） | PK（`Review_10:162`） | `L0:370`；无权限仅显「受限引用」，不泄标题/路径/片段并阻断依赖动作（`Review_10:89`） | 受限引用泄露拒绝（§5.1） | 引用默认绑定 `(entryId, versionId)`（`Review_10:89`） |
| `spaceId` / `title` | NOT_FROZEN（→10） | 空间/标题 | 是 | `Review_10:162`、`KN-REQ-001:103` | NOT_FROZEN（→10） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | — |
| `entryType` | Enum(Decision/Architecture/Requirement/Engineering Standard/Runbook/Test Pattern) | 知识类型 | 是 | `KN-REQ-002:104`、`Review_10:162` | 6 类独立模板（`KN-REQ-002:104`） | — | 正式 Decision 与普通聊天隔离（`XDR-15`） | 聊天直接写成正式知识拒绝（§5.1） | 建 Decision 知识须填 07 `approvalRecordId`（`XDR-24`） |
| `currentVersionId` / `status` | NOT_FROZEN（→10） | 当前版本/状态 | 是 | `Review_10:162`、`KN-REQ-005:109` | 六态：草稿/待审核/已发布/已过期/已替代/已归档（`KN-REQ-005:109`、`XDR-15`） | — | MVP 仅「已发布才可检索/引用」查询门控、不自动注入 Agent 上下文（`XDR-15`）；过期/替代默认不作为当前事实（`Review_10:89`） | 未发布被检索/引用拒绝（§5.1） | 引用 O-66 `versionId` |
| `sourceType` / `sourceRefs[]` / `applicableProjectIds[]` | NOT_FROZEN（→10） | 来源类型/来源引用/适用项目 | 是 | `KN-REQ-003:107`、`Review_10:162` | NOT_FROZEN（→10） | — | 跨项目权限校验在查询层与写命令层执行（`Review_10:89`） | 越界引用拒绝（§5.1） | 引用 O-67 |
| `authorId` / `reviewerId` / `tagIds[]` / `expiryAt` / `supersedesEntryId` / `supersedesVersionId` / `createdAt` / `updatedAt` / `version` | NOT_FROZEN（→10） | 作者/审核人/标签/过期/替代/时间/版本 | NOT_FROZEN（→10） | `Review_10:162`、`KN-REQ-003:107` | 过期/替代保留 `(entryId,versionId)` 与徽标（`XDR-15`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用 O-68/O-69 |

#### O-66｜Knowledge Version（权威：10）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `versionId` | NOT_FROZEN（→10） | 知识版本标识 | 是 | `Review_10:163`、`XDR-15` | 稳定 Version（`E2E-20:69`） | PK（`Review_10:163`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用锁定 `(entryId, versionId)`（`Review_10:89`） |
| `entryId` / `versionNumber` | NOT_FROZEN（→10） | 条目引用/版本号 | 是 | `Review_10:163` | NOT_FROZEN（→10） | NOT_FROZEN（→10） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用 O-65 |
| `title` / `bodyRef` / `contentHash` / `sourceSnapshotHash` | NOT_FROZEN（→10） | 标题/正文引用/内容哈希/来源快照哈希 | 是 | `Review_10:163`、`Updated_Traceability_Matrix:98` | `sourceSnapshotHash` 用于来源引用（`Updated_Traceability_Matrix:98`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用 O-67 |
| `changeSummary` / `reviewerId` / `approvedAt` / `publishedAt` / `immutable` | NOT_FROZEN（→10） / Boolean | 变更摘要/审核人/批准与发布时间/不可变 | NOT_FROZEN（→10） | `Review_10:163`：`immutable=true` | NOT_FROZEN（→10） | — | 六态审核发布（`XDR-15`） | 已发布版本原地修改拒绝（§5.1） | — |

#### O-67｜Source Reference（权威：10；协作：07/09/02）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `sourceRefId` | NOT_FROZEN（→10） | 来源引用标识 | 是 | `Review_10:164` | NOT_FROZEN（→10） | PK（`Review_10:164`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 稳定 ID |
| `sourceModule` / `sourceObjectType` / `sourceObjectId` | NOT_FROZEN（→10） | 来源模块/对象类型/对象 ID | 是 | `Review_10:164` | NOT_FROZEN（→10） | — | 建知识条目须填 07 `approvalRecordId`（`XDR-24`） | 缺 07 `approvalRecordId` 拒绝（§5.1） | 引用 O-43/O-63/O-10 |
| `sourceVersionOrSha` / `sourceSnapshotHash` | `40-hex`（SHA）/ NOT_FROZEN（→10） | 来源版本或 SHA/来源快照哈希 | 是 | `Review_10:164`、`Updated_Traceability_Matrix:98` | SHA 40-hex；`sourceVersionOrSha` 可存稳定版本 ID 或 40 位 SHA | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 绑定不可变快照 |
| `capturedAt` / `linkStatus` / `permissionScope` | NOT_FROZEN（→10） / Enum(Active/Restricted/Invalid/Archived) / NOT_FROZEN（→10） | 采集时间/链接状态/权限范围 | 是 | `Review_10:164`、`Updated_Traceability_Matrix:98` | 四态封闭；无权限显「受限引用」并阻断依赖动作（`Review_10:89`） | — | 查询层与写命令层双重校验（`Review_10:89`） | 越权引用拒绝（§5.1） | — |

#### O-68｜Tag / Taxonomy（权威：10）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `tagId` | NOT_FROZEN（→10） | 标签标识 | 是 | `Review_10:165` | NOT_FROZEN（→10） | PK（`Review_10:165`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 稳定 ID |
| `spaceId` / `organizationId` / `name` / `parentTagId` | NOT_FROZEN（→10） | 空间/组织/名称/父标签 | NOT_FROZEN（→10） | `Review_10:165` | NOT_FROZEN（→10） | `unique(scope, name)`（`Review_10:165`） | NOT_FROZEN（→G0.3-3/11） | 同范围重名拒绝（错误码 NOT_FROZEN） | — |
| `taxonomyVersion` / `createdBy` | NOT_FROZEN（→10） | 分类法版本/创建者 | NOT_FROZEN（→10） | `Review_10:165` | NOT_FROZEN（→10） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | — |

#### O-69｜Review / Expiry Metadata（权威：10）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `reviewId` | NOT_FROZEN（→10） | 审核记录标识 | 是 | `Review_10:166` | NOT_FROZEN（→10） | PK（`Review_10:166`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | 引用 O-65/O-66 |
| `entryId` / `versionId` / `reviewerId` / `reviewDecision` / `reviewedAt` | NOT_FROZEN（→10） | 条目/版本/审核人/决定/时间 | 是 | `Review_10:166`；六态审核发布（`XDR-15`） | NOT_FROZEN（→10） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→10） | — |
| `expiryPolicy` / `expiryAt` / `expiryStatus` / `supersededByVersionId` / `auditEventIds[]` | NOT_FROZEN（→10） | 过期策略/时间/状态/替代版本/审计事件 | NOT_FROZEN（→10） | `Review_10:166`、`XDR-15` | 过期/替代显式状态与徽标（`XDR-15`） | — | 默认不作为当前事实（`Review_10:89`） | 过期知识当当前事实注入拒绝（§5.1） | 引用 O-35/O-75 |

### 3.10 模块 11（System Settings）权威对象

来源：`11:90–127`；`Review_11:192–202`（6.1 字段字典缺口）、`Review_11:39–54`（BLK-02/03/04）；`Decision_Record:64,71`（XDR-07/15/20）；`XDR-23`。

#### O-70｜User / Organization Settings（权威：11；布局实例归 01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `settingId` | NOT_FROZEN（→11） | 设置项标识 | 是 | `Review_11:194` | NOT_FROZEN（→11） | PK（`Review_11:194`） | `L0:370`；NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | 稳定 ID |
| `scopeLayer` | Enum(user/organization/runtime/assignment-snapshot) | 策略层级 | 是 | `SET-REQ-001:111`、`Review_11:194` | 四层优先级 `Organization Policy（安全上限）> Runtime Policy（设备约束）> User Preference（仅收紧）> Locked Assignment Snapshot`（`XDR-07`） | — | User Preference 仅可收紧不可放宽（`XDR-07`） | 放宽组织安全上限拒绝（§5.1） | 引用 O-71/O-72/O-31 |
| `ownerId` / `organizationId` / `key` / `valueType` / `value` / `defaultValueRef` | NOT_FROZEN（→11） | 所有者/组织/键/值类型/值/默认值引用 | 是 | `Review_11:194`、`SET-001:92` | 密钥仅引用 ID，不存明文（`Decision_Record:71`） | NOT_FROZEN（→11） | NOT_FROZEN（→G0.3-3/11） | 明文密钥拒绝（§5.1） | — |
| `effectiveScope` / `precedence` / `canLoosenOrgPolicy` / `version` / `versionStatus` / `effectiveAt` / `updatedBy` / `updatedAt` | NOT_FROZEN（→11） / Boolean / NOT_FROZEN（→11） | 生效范围/优先级/可否放宽/版本/状态/生效时间/更新者/时间 | NOT_FROZEN（→11） | `Review_11:194`、`SET-REQ-005:117` | 回滚禁止放宽已撤销权限（`XDR-07`） | — | NOT_FROZEN（→G0.3-3/11） | 回滚放宽已撤销权限拒绝（§5.1） | — |

#### O-71｜Execution Policy（权威：11；执行判定归 04）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `executionPolicyId` / `policyVersion` | NOT_FROZEN（→11） | 执行策略标识/版本 | 是 | `Review_11:195` | NOT_FROZEN（→11） | PK（`Review_11:195`） | 11 持策略声明，04 Runtime 唯一执行判定（`XDR-20`） | NOT_FROZEN（→11） | `policyVersion` 固化于 O-31 |
| `workspacePathGrants[]` / `commandAllow[]` / `commandDeny[]` / `networkPolicy` / `envPolicy` | NOT_FROZEN（→11） | 路径授权/命令允许/命令拒绝/网络/环境策略 | 是 | `SET-REQ-004:114`、`Review_11:195` | 路径边界防 symlink/traversal（`ARCH:959`）；高风险五类 Shell/文件/网络/Git/发布默认拒绝/审批（`XDR-07`） | — | 04 `PermissionPart` + OS sandbox 强制校验（`XDR-20`） | 越权路径/命令拒绝（§5.1） | — |
| `scanMode` / `scanFailureBehavior` / `safetyCheckBaseline` / `runtimeDiagnosticScope` | NOT_FROZEN（→11） | 扫描模式/失败行为/安全检查基线/诊断范围 | NOT_FROZEN（→11） | `SET-REQ-003:113`、`Review_11:195` | 不得提供禁用所有安全检查的无保护开关（`SET-REQ-003:113`）；I2 仅真实扫描+未知保留+失败不阻塞（`XDR-08`） | — | NOT_FROZEN（→G0.3-3/11） | 无保护开关拒绝（§5.1） | — |
| `snapshotHash` / `status` / `effectiveAt` | NOT_FROZEN（→11） | 快照哈希/状态/生效时间 | 是 | `Review_11:195` | NOT_FROZEN（→11） | — | 运行中快照不可原地改（`XDR-07,20`） | 热更运行中快照拒绝（§5.1） | 引用 O-31 `snapshotHash` |

#### O-72｜Permission Policy（权威：11；角色授予归 03；不可变快照归 06；执行判定归 04）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `permissionPolicyId` / `policyVersion` | NOT_FROZEN（→11） | 权限策略标识/版本 | 是 | `Review_11:196` | NOT_FROZEN（→11） | PK（`Review_11:196`） | 唯一人类角色基线 `L0:370`；SoD（`XDR-07`） | NOT_FROZEN（→11） | 固化于 O-31 |
| `highRiskActions[]` | Enum(Shell/文件/网络/Git merge push/发布)[] | 五类高风险动作 | 是 | `XDR-07`、`Review_11:196` | 五类；默认拒绝/审批矩阵（`Decision_Record:64,71`） | — | 审批人 ≠ 策略配置人 ≠ Assignment 发起人（`XDR-07`） | 未审批高风险动作拒绝（§5.1） | — |
| `actionRule` | Enum(deny/allow/require-approval/require-gate) | 动作规则 | 是 | `Review_11:196` | 四选一 | — | 统一回执 `denied / awaiting-approval / approved / revoked`，审批超时默认 `denied`（`XDR-20`） | 超时静默放行拒绝（§5.1） | — |
| `approverRoleRef` / `approvalTimeout` / `onTimeout` | NOT_FROZEN（→11） | 审批角色/超时/超时动作 | 是 | `Review_11:196` | `onTimeout=deny`（`Review_11:196`、`XDR-20`） | — | SoD（`XDR-07`） | NOT_FROZEN（→11） | 超时数值 `NOT_FROZEN（→11/I0）` |
| `credentialAccessRule` / `symlinkTraversalGuard` / `revocationPropagation` | NOT_FROZEN（→11） | 凭证访问/符号链接防护/撤销传播 | 是 | `Review_11:196` | 密钥仅 OS credential store 瞬间注入、持久化前脱敏（`XDR-15`） | — | 撤销经 Runtime Gateway 传播并审计（`XDR-20`） | 密钥进入 prompt/Transcript/Terminal/Room 拒绝（§5.1） | 引用 O-71/O-75 |
| `snapshotHash` / `status` | NOT_FROZEN（→11） | 快照哈希/状态 | 是 | `Review_11:196` | NOT_FROZEN（→11） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | 引用 O-31 |

#### O-73｜Notification Preference（权威：11；只读订阅领域事件）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `preferenceId` | NOT_FROZEN（→11） | 通知偏好标识 | 是 | `Review_11:197` | NOT_FROZEN（→11） | PK（`Review_11:197`） | 11 只读订阅领域事件 + 已读/稍后态，**不改来源业务状态**（`XDR-20`） | 反向改业务状态拒绝（§5.1） | 稳定 ID |
| `userId` / `organizationId` / `category[]` | NOT_FROZEN（→11） | 用户/组织/分类 | 是 | `Review_11:197`；`category`=inbox/approval/blocker/runtime-error/test-failure/delivery | 6 类（`Review_11:197`）；`SET-REQ-006:116` 分类显示 | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | — |
| `channel` / `quietHours` / `digestMode` / `escalationRule` | NOT_FROZEN（→11） | 渠道/免打扰/摘要模式/升级规则 | NOT_FROZEN（→11） | `Review_11:197` | NOT_FROZEN（→11） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | — |
| `readState` / `snoozeUntil` / `sourceModule` / `sourceObjectRef` / `dedupeKey` / `version` | NOT_FROZEN（→11） | 已读态/稍后时间/来源模块/来源对象/去重键/版本 | 是 | `Review_11:197`、`XDR-20` | `dedupeKey` 幂等（`XDR-20`） | `dedupeKey` 幂等唯一 NOT_FROZEN（→11） | 不反向改写 07 Inbox/Approval（`XDR-20`） | 重复通知拒绝（§5.1） | 引用 O-39/O-42 |

#### O-74｜Audit Configuration（权威：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `auditConfigId` / `policyVersion` | NOT_FROZEN（→11） | 审计配置标识/策略版本 | 是 | `Review_11:198` | NOT_FROZEN（→11） | PK（`Review_11:198`） | 11 主导策略与审计（`Release_Readiness:34`） | NOT_FROZEN（→11） | — |
| `eventTypeCatalog[]` / `requiredFields` | NOT_FROZEN（→11） | 事件类型目录/必填字段 | 是 | `Review_11:198`、`SET-REQ-007:118` | 8 类必选审计 MVP（`XDR-15`、`Decision_Record:71`） | — | append-only（`L0:394`） | NOT_FROZEN（→11） | 引用 O-75 |
| `actorType` / `actorId` / `approverId` / `operation` / `targetRef` / `beforeSummary` / `afterSummary` / `result` / `sourceModule` / `correlationId` / `causationId` | NOT_FROZEN（→11） | 审计信封字段集合 | 是 | `Review_11:198`、`L0:394` | NOT_FROZEN（→11） | — | 引用 `ARCH §10.3:866–885` envelope（`Review_04:123`） | NOT_FROZEN（→11） | 引用 O-35 |
| `appendOnly` / `integrityHash` / `retentionRef` / `redactionRule` | Boolean / NOT_FROZEN（→11） | 追加-only/完整性哈希/保留引用/脱敏规则 | 是 | `Review_11:198` | 持久化前脱敏（`ARCH:887`、`Decision_Record:71`） | — | 密钥脱敏（`SET-006:99`） | 审计篡改/密钥泄露拒绝（§5.1） | 引用 O-76 |

#### O-75｜AuditRecord（权威：11；协作：全模块）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `auditRecordId` | NOT_FROZEN（→11） | 审计记录标识 | 是 | `ARCH §1.3:114`、`L0:394` | NOT_FROZEN（→11） | PK（`Review_11:198`） | append-only（禁止编辑/删除，`O-74`） | 无痕删除拒绝（§5.1） | 稳定 ID |
| `eventId` / `occurredAt` / `actor` / `operation` / `targetRef` / `result` / `correlationId` / `causationId` / `sourceModule` | NOT_FROZEN（→11/06） | 事件与主体字段 | 是 | `L0:394`、`01:257`、`Review_11:198` | NOT_FROZEN（→11） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | 引用 O-35 |
| `integrityHash` / `redactionRule` | NOT_FROZEN（→11） | 完整性哈希/脱敏规则 | NOT_FROZEN（→11） | `Review_11:198` | 持久化前脱敏（`ARCH:887`） | — | append-only | 密钥泄露拒绝（§5.1） | 引用 O-74/O-76 |

#### O-76｜Retention Policy（权威：11）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `retentionPolicyId` | NOT_FROZEN（→11） | 保留策略标识 | 是 | `Review_11:199`；MVP 本地保留保护与 I8 备份/恢复演练（`XDR-15`、`Decision_Record:71`） | NOT_FROZEN（→11） | PK（`Review_11:199`） | 11 主导（`Release_Readiness:34`） | NOT_FROZEN（→11） | 稳定 ID |
| `scope` / `dataClass` | NOT_FROZEN（→11） | 范围/数据类别 | 是 | `Review_11:199`；`dataClass`=settings/audit/logs/artifacts/credentials-ref | 五类 | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | — |
| `retainDays` / `expiryAction` | NOT_FROZEN（→11） / Enum(archive/soft-delete/purge) | 保留天数/到期动作 | 是 | `Review_11:199` | 数值阈值 `NOT_FROZEN（待 I0）` | — | 硬删除须检查引用、保留策略与审计（各 L1 §4.5） | 引用未清理硬删除拒绝（§5.1） | — |
| `hardDeleteGuardRefs[]` / `backupSchedule` / `encryption` / `recoveryDrillRequirement` / `approvalRef` / `version` / `status` | NOT_FROZEN（→11） | 硬删除守卫/备份计划/加密/恢复演练/审批/版本/状态 | NOT_FROZEN（→11） | `Review_11:199`；I8 备份/恢复演练（`SET-REQ-016`、`XDR-15`） | 自动化加密备份/受保护凭证库列 I12（`Decision_Record:71`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→11） | 引用 O-43/O-75 |

### 3.11 模块 01（Maestro Workbench）权威对象

来源：`01:189–205,205–219`；`Review_01:87–99`（B-02/B-03）；`Decision_Record:17,64`（XDR-01/20）；`XDR-01`。

#### O-77｜WorkspaceLayout（权威：01 实例；11 仅存全局默认值）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `schemaVersion` | NOT_FROZEN（→01） | 布局 Schema 版本 | 是 | `Review_01:93`、`WB-10:191–195`；原型 L353 仅 3 字段、无 version（`Review_01:54`） | 迁移策略须定义（`WB-REQ-008:230`） | — | 按 `userId+organizationId+scope` 桌面本地持久化、跨设备不同步（`XDR-01`） | 坏版本布局拒绝并降级（§5.1） | 与业务状态分离（`WB-10:193`） |
| `layoutId` / `ownerId` / `scope{projectId,workItemId}` | NOT_FROZEN（→01） | 布局 ID/所有者/作用域 | 是 | `Review_01:93` | NOT_FROZEN（→01） | NOT_FROZEN（→01） | 恢复时逐 `resourceRef` 做存在性与权限重校验（`Review_01:93`） | 无权限资源降级空视图（§5.1） | `SET-001`→`SET-REQ-002` 仅默认值，01 不写布局实例（`XDR-20`） |
| `direction` / `ratio` | NOT_FROZEN（→01） | 分栏方向/比例 | 是 | `Review_01:93`；双 Pane 模型（`WB-06:145–154`） | 双 Pane；多层 Split/预设布局列 I9（`XDR-01`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→01） | — |
| `panes[]` | NOT_FROZEN（→01） | Pane 集合 | 是 | `Review_01:93`：含 `paneId`、`activeTabId`、`tabs[]` | 仅双 Pane 结构（`WB-06:145`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→01） | 引用 O-78 |
| `uiState` | NOT_FROZEN（→01） | UI 状态白名单 | NOT_FROZEN（→01） | `Review_01:93`：`inspectorVisible`、`dockVisible`、`dockTab`、`dockHeight`、`maximizedPane`、`focusedPane`、`lastContextRef` | 字段白名单封闭（`Review_01:93`） | — | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→01） | — |
| **禁止字段** | — | `MaestroSessionId`、`ProviderSessionId`、`AttemptId`、`WorkflowRunId`、`ExecutionOutcome`、`QualityResult`、`BusinessAcceptance`、`Employee.cli` | **禁止** | `Review_01:93`（B-02）、SCHEMA-BAN-05 | SCHEMA-BAN-05 | — | SCHEMA-BAN-05 | SCHEMA-BAN-05 | 业务状态由 Daemon/Core 事件提供 |

#### O-78｜Workspace Tab（权威：01）
| 字段标识 | 类型 | 显示名 | 必填 | 默认值/来源 | 长度与格式边界 | 唯一键 | 权限约束 | 校验错误码 | 稳定 ID 与版本引用 |
|---|---|---|---|---|---|---|---|---|---|
| `tabId` | NOT_FROZEN（→01） | Tab 标识 | 是 | `Review_01:97`；`WB-05:131–143` | 跨 Pane 移动保持不变（原型 `L280` 产生新 ID 为缺陷，`Review_01:97`） | PK（`Review_01:97`） | NOT_FROZEN（→G0.3-3/11） | NOT_FROZEN（→01） | 稳定 ID |
| `viewType` | Enum(Agent Chat/Board/Workflow Canvas/Terminal/Diff Review/Collaboration Room/Artifact) | 视图类型 | 是 | `WB-07:156–168`、`Review_01:97` | 原型 7 类（`WB-07:156`）；扩展 Overview/Session/Test/Defect/History 须先补规格（`WB-07:168`） | — | NOT_FROZEN（→G0.3-3/11） | 未注册视图拒绝（§5.1） | — |
| `resourceRef{objectType,objectId,version?}` | NOT_FROZEN（→01） | 业务资源引用 | 是 | `Review_01:97`；Agent Chat→MaestroSessionId/EmployeeId、Board→ProjectId/WorkItemId、Workflow→WorkflowRunId/NodeRunId、Terminal→PTYSessionId/WorkspaceId、Diff→CommitSHA/ReviewContextId、Collab→RoomId、Artifact→ArtifactId | 一律稳定 ID（`Review_01:97`） | — | 恢复时存在性与权限重校验（`Review_01:93`） | 失效资源降级空视图并保留其余布局（`WB-REQ-001:223`） | 引用对应对象稳定 ID；**不拥有生命周期**（`WB-05:143`） |
| `title` / `dirtyState` | NOT_FROZEN（→01） | 标题/未保存状态 | NOT_FROZEN（→01） | `Review_01:97` | NOT_FROZEN（→01） | — | 关闭前未保存编辑确认（`WB-REQ-004:226`） | NOT_FROZEN（→01） | — |

## 4. 权威归属映射表（XDR-17/18/19/24）

### 4.1 逐对象唯一权威模块与协作模块

依据：`L0 §7:350–362`（模块职责与边界）、`Updated_Traceability_Matrix §1:14–30`（主责/协作修订）、`Decision_Record:62–65`（S1-5～8）、`XDR-17/18/19/24`。「唯一权威模块」表示唯一写入/生命周期归属；「协作」仅只读引用、命令调用或事件消费（`Updated_Traceability_Matrix:12`、`L0:344`）。

| 表号 | 对象 | 唯一权威模块 | 协作模块 | 权威依据 |
|---|---|---|---|---|
| O-01～O-09 | Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member | **03** | 02、05、06、04、11、01 | `L0:354`、`Updated_Traceability_Matrix:17,21,22` |
| O-10～O-14 | Work Item、Work Item Revision、Work Task、Node Executor Candidate、Execution Plan Initiation | **02** | 01、03、05、06、07、08、09 | `L0:353`、`XDR-04`、`XDR-19` |
| O-15～O-21 | Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence | **04** | 03、06、11、01 | `L0:355`、`XDR-08/09` |
| O-22～O-27 | Workflow Definition/Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy（模板级） | **05** | 02、03、06、09、11 | `L0:356`、`XDR-11` |
| O-28～O-35 | Execution Plan Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event | **06** | 02、03、04、05、08、09、01、11 | `L0:357`、`XDR-04/12/18` |
| O-36～O-43 | Collaboration Room、Collaboration Message、Message Delivery、Inbox Item、Question、Handoff、Decision Gate、Approval Record | **07** | 06、05、09、11、01、03 | `L0:358`、`XDR-13/21/24` |
| O-44～O-50 | Project、Project Repository Binding、Workspace、Git Worktree、Git Claim Record、Branch/Commit Reference、Git Operation Record | **08** | 02、06、09、11 | `L0:359`、`XDR-05/06/17`；`L0-D14` 标「主责 08 / 协作 02」 |
| O-51～O-62 | Review Context/Comment/Result、Test Plan/Run/Case/Report、Quality Gate/Result、Defect、Rework Cycle、Acceptance Record | **09** | 02、06、07、08、10、11 | `L0:360`、`XDR-13/14/18/24`；三态中 09 写 `qualityResult`/`businessAcceptance`（`XDR-18`） |
| O-63～O-69 | Artifact（全局目录）、Knowledge Space/Entry/Version、Source Reference、Tag/Taxonomy、Review/Expiry Metadata | **10** | 02（验收标准）、07（ApprovalRecord 来源）、09（质量证据 Artifact 登记）、11 | `L0:361`、`XDR-24`、`Decision_Record:65` |
| O-70～O-76 | User/Organization Settings、Execution/Notification/Permission/Audit/Retention Policy、AuditRecord | **11** | 03（Human Member 授予）、04（Runtime 唯一执行判定）、06（不可变权限快照）、01（布局实例） | `L0:362`、`XDR-07/20` |
| O-77～O-78 | WorkspaceLayout、Workspace Tab | **01** | 11（全局默认配置值）、02–11（业务对象引用） | `WB-REQ-008:230`、`XDR-01/20` |
| 三态字段 | `executionOutcome` / `qualityResult`、`businessAcceptance` | **06** / **09** | 08（只消费 09 事件）、02/05/07 | `XDR-18`、`Decision_Record:58`（`L0-D12` 主责 06/09） |

### 4.2 旧→新 ID 映射与消歧表

来源：`Updated_Traceability_Matrix §3:58–74`、`Decision_Record:62,65`、`Release_Readiness:63`、`Traceability_Changes_01–11`。旧 ID 保留为历史别名，未废止追踪；「唯一权威 ID」为 G0.3 修订后的唯一实现/验收口径。

| 旧 ID / 冲突来源 | 唯一权威 ID 或归属 | 权威模块 | 裁决依据 |
|---|---|---|---|
| `GIT-001..010`（`02:136–145` 与 `08:110–119` 双归属） | **`WS-GIT-001..010`**；02 删除重复表，仅保留 `WC-CLAIM-001..006` 业务状态约束 | **08**（主责）/ 02（协作） | `XDR-17`、`Decision_Record:62` |
| `WFR-001–011`（`05:107–121` 与 `L0:356–357` 冲突） | 运行态整体移交 **06**（`EX-REQ-013–017` 承接）；05 仅留定义侧 `WF-REQ-011–017` 并只读引用 | **06** | `XDR-04`、`Decision_Record:51,62` |
| `WORK-020`（`02:116,160` 确认即建 Run） | 拆为 **`WC-REQ-011`**（确认仅保存 Revision/Snapshot/Plan，不建 Run/Session）+ **`WC-REQ-012`**（显式 Start 后 06 建 Run）；原 `WORK-020` 废弃留历史别名 | **02**（确认）/ **06**（建 Run） | `XDR-04`、`Decision_Record:51` |
| `ART-008`（`09:101` 知识候选）↔ `KN-REQ-007`（`10:111`） | 合并归 **10 `KN-REQ-007`**；09 保留 `ART-008` 为废弃/迁移别名，仍持质量证据 Artifact 登记与门禁锚点 | **10**（知识条目）/ **09**（质量证据登记） | `XDR-24`、`Decision_Record:65` |
| 10 知识 Decision（`10:25,95,102`）↔ 07 `Decision Gate/Approval Record` | 07 拥有 `DecisionGate/ApprovalRecord` 权威；10 仅建经确认决策的知识快照，以 07 `approvalRecordId` 作必填 `Source Reference` | **07**（审批事实）/ **10**（知识表示） | `XDR-13`、`XDR-24` |
| `SET-001`（`11:94,112`）↔ `WB-REQ-008/012`（`01:191–195`） | `SET-REQ-002` 为 11 全局默认配置值；`WorkspaceLayout` 实例归 01 | **11**（默认值）/ **01**（实例） | `XDR-20`、`Updated_Traceability_Matrix:64` |
| `PROJ-002/005/007/010`（`08:95,98,100,103`） | `WS-REQ-001/002/003/010`（`PROJ-010` 合并、P1/I12，MVP 不承诺） | **08** | `Updated_Traceability_Matrix:65` |
| `RT-REQ-001..010`（`04:94–130` 与 `04:136–145` 重复） | 保留 `DISC-001–008`、`RUN-001–004`、`ADP-001–008`、`RT-REQ-009`、`RT-REQ-011–020`；补 `terminalBackedChat` | **04** | `Updated_Traceability_Matrix:66` |
| `WF-REQ-001..009` ↔ `WF-001..010` | 主 ID 保留继承 `WF-001–010`，`WF-REQ-*` 仅留增量子集并重编 `WF-REQ-011–020` | **05** | `Updated_Traceability_Matrix:67` |
| `COL-REQ-007` / `GATE-005` P0-P1 重叠 | `COL-REQ-007a`（P0/I6 单级阻塞 Gate）+ `COL-REQ-007b`（P1 多级审批链，与 `GATE-005` 合并） | **07** | `Updated_Traceability_Matrix:68`、`XDR-13` |
| `QG-REQ-008` 配置/判定混编 | `QG-REQ-008a`（策略配置与版本化）+ `QG-REQ-008b`（判定执行与 Waived 处置） | **09** | `Updated_Traceability_Matrix:69` |
| `KNW-004/005`、`KN-REQ-005/006` | `KN-REQ-014/015`（P0/I7 MVP 来源与守卫）；`KN-REQ-011/012/013`（P1/I11 组织空间、检索门控、语义检索） | **10** | `Updated_Traceability_Matrix:70`、`XDR-15` |
| `SET-REQ-010` 与 `E2E:76` 门禁 | `SET-REQ-016`（P0/I8 保留与备份/恢复演练）+ `SET-REQ-010b`（P1/I12 自动化/加密备份/组织模板）；新增 P0 `SET-REQ-011/012/014/016` | **11** | `Updated_Traceability_Matrix:71`、`XDR-15` |
| `EX-REQ-012` 并发策略 | 拆出 `EX-REQ-020`（P0/I5/I7 并行隔离与冲突裁决）；高级调度保留 P1/I9 | **06** | `Updated_Traceability_Matrix:72` |
| 消息类型 9 类 / Delivery 5 态 / Inbox 6 态 | 12 类消息超集 + 同义词映射；`MessageDelivery` 逐收件人 4 态 + `failed/needs-retry`；`Inbox Item` 独立 6 态 | **07** | `XDR-21`、`Updated_Traceability_Matrix:73` |
| `ART-001–008` 与 `10` 知识目录、`02` 验收标准 | 02 定义 Acceptance Criteria；09 登记质量证据 Artifact 锚点；10 持 Artifact 全局目录与知识条目；Artifact 为单一业务对象，禁止两模块各自建表 | **02** / **09** / **10**（分工） | `XDR-24`、`Decision_Record:65` |
| 产品 P0/P1 vs 架构 P0-A/B/C/P1/P2 | 两套独立维度建立映射；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁 | 矩阵维护方 | `XDR-22`、`Updated_Traceability_Matrix:74` |

## 5. 服务端校验规则与负向用例清单

### 5.1 服务端校验规则（字段字典执行护栏）

| 规则 ID | 规则 | 服务端执行点 | 拒绝条件 | 依据 |
|---|---|---|---|---|
| VAL-01 | **永久外键禁令** | Employee/Team Member/Workflow/Node/Runtime Node/04 七对象/WorkspaceLayout 的 Schema 与写命令 | 出现指向 CLI/Runtime/Provider Session/Workflow/Team 的禁止字段或外键 | `SCHEMA-BAN-01～06`、`XDR-03`、`Decision_Record:49` |
| VAL-02 | **CLI 仅存于 Assignment 不可变快照** | 06 `Assignment Lock` | 锁定后修改 `agentInstallationId`/`cliFingerprint`/`adapterVersion`/`capabilitySnapshotVersion`/`snapshotHash` | `XDR-03`、`ASN-009:102`、`Decision_Record:49` |
| VAL-03 | **Session ID 服务端生成与时序门控** | 06 `LaunchAttempt` / Session Manager | 前端提交 `maestroSessionId`/`providerSessionId`；或 `Preflight Passed → Assignment Locked → attemptId+fenceToken` 未满足即创建 Session/Host 进程 | `XDR-02`、`XDR-12`、`Decision_Record:54,56` |
| VAL-04 | **三态独立写入权** | 06 写 `executionOutcome`；09 写 `qualityResult`/`businessAcceptance` | 单一 `completed` 字段；06/08 写质量或业务接受；Agent 自报或自动规则写 `businessAcceptance=Approved`；下游解锁不满足 `Succeeded AND Quality Gate Passed/Waived AND 无阻塞 Decision Gate` | `XDR-18`、`L0:384–391`、`Decision_Record:58` |
| VAL-05 | **稳定 ID 与不可变版本引用** | 全模块写命令与引用解析 | 以名称字符串作主键；原地修改已发布 Role/Team/Workflow Version、已冻结 Execution Plan Snapshot、已发布 Knowledge Version、append-only ApprovalRecord/AuditRecord | 各 L1 §4.3、`XDR-16`、`Review_01:93,97`、`Review_07:264` |
| VAL-06 | **非法状态字段写入与命令白名单** | 各领域服务状态机（非前端拖拽/普通消息） | 直接写状态字段绕过领域命令；Room 普通文本写 `{type:'DECISION',status:'done'}`；非白名单命令修改 NodeRun/Assignment | `01:241–243` 等 L1 §4.4、`COL-REQ-008:168`、`L0:394`、`Review_07:71–76` |
| VAL-07 | **Discovered ≠ Executable 硬门禁** | 04 `GetCapabilitySnapshot` / 06 `ASN-007` Preflight | 非 `Executable` 安装、能力快照失效或无 `real-run` PASS 证据进入新 Assignment；自动探测标 PASS | `XDR-08/09`、`Review_04:36–40,123`、`Updated_Traceability_Matrix:18` |
| VAL-08 | **Fence 四元组与旧 Attempt 防护** | 06/09/08/07 事件与结果提交 | 事件缺 `nodeRunId+assignmentId+attemptId+eventId` 或与 `NodeRun.currentAttemptId` 不符仍更新当前状态/Binding/Artifact 指针；失效 Attempt 提交完成结果 | `L0:396–398`、`Review_06:64`、`Review_09:76`、`ARCH:588–596` |
| VAL-09 | **Claim 远端权威与排他** | 08 `GitClaimTask` / `CompletedPush` | remote main 推送失败/Unknown 时本地置 Claimed、创建分支/Worktree；`claim_token` 不匹配；`cleanup-pending` 未解除领取下一任务；错误码不区分 `TaskAlreadyClaimed` 与 `MainAdvancedConflict` | `XDR-05`、`Decision_Record:63` |
| VAL-10 | **版本锚点与质量证据链** | 09 Review/Test/Gate/Defect/Rework/Acceptance | 旧 SHA PASS 用于新版本；`newCommitSHA == 原 commitSHA` 关闭 Defect；缺必需证据通过 Quality Gate；超 3 轮自动 Cycle 或非授权人 Waive；Waived 到期未回退 Failed | `Review_09:76,82,88`、`XDR-14`、`Decision_Record:70` |
| VAL-11 | **权限判定、撤销与密钥脱敏** | 11 策略声明 → 06 不可变快照 → 04 `PermissionPart` + OS sandbox | 违反四层优先级；审批人=策略配置人或=Assignment 发起人；审批超时静默放行；撤销未传播；密钥写入 prompt/Chat/Transcript/Terminal/Room/Event/Artifact/日志；`.env` 默认跨 Workspace 复制 | `XDR-07/15/20`、`Decision_Record:64,71` |
| VAL-12 | **协作边界与知识门控** | 07 / 10 / 01 | 创建 Team 级 Room；打开 Room 创建 Session；Handoff 复制私有 Transcript 或 07 直接建 Assignment；Gate 阻塞放行下游；未发布知识被检索/引用；10 建 Decision 知识缺 07 `approvalRecordId` | `XDR-13/15/21/24`、`Decision_Record:65,71` |

### 5.2 已登记校验错误码与负向用例清单

> 已 grounded 的错误码仅 `TaskAlreadyClaimed`、`MainAdvancedConflict`、`Max Rounds Exceeded`（`Decision_Record:63,70,81`）；其余错误码文本统一标 `NOT_FROZEN（→主责模块/I0）`，不编造具体编码。所有用例运行层状态 **NOT_TESTED / BLOCKED，PASS=0**。

| 用例 ID | 负向输入 / 操作 | 服务端预期 | 错误码 / 状态 | 依据 |
|---|---|---|---|---|
| NEG-01 | 向 Employee Profile/Team Member/Workflow Node/Runtime Node 提交 `cli_id`/`runtime_id`/`session_id`/`team_id`/`workflow_id` 字段 | 拒绝写入并返回 Schema 违规；Employee 表/API/创建表单无永久绑定；多 Team 关系经 Team Member 表达 | `NOT_FROZEN（→03/04/05）`；原型一致性 FAIL / 生产 NOT_TESTED | `SCHEMA-BAN-01～04`、`Review_03:80–82`、`Updated_Traceability_Matrix:17` |
| NEG-02 | 打开 Agent Chat Tab 或保存 Prepared Assignment 时前端提交 `maestroSessionId` | 拒绝前端生成 Session ID；Session/Binding 表计数=0、无 Host Agent 进程；Chat 显空态与执行分配入口 | `NOT_FROZEN（→06）`；`BLOCKED` | `XDR-02`、`Decision_Record:54`、`E2E-05:24` |
| NEG-03 | 提交单一 `completed=true` 字段，或由 06/08/Agent 自报写 `qualityResult`/`businessAcceptance`；或 `executionOutcome=Succeeded` 但 Quality Gate 未 Passed/Waived 或存在阻塞 Decision Gate 时解锁下游/合并 | 拒绝单一 completed 与越权写入；下游保持锁定；main `Completed` 仅代码合并与远端同步 | `NOT_FROZEN（→06/09/08）`；`BLOCKED` | `XDR-18`、`Decision_Record:58`、`L0-D12` |
| NEG-04 | 在 Employee/Team 直绑 CLI/Runtime，或在 Workflow 定义/画布保存默认团队、写死员工+CLI | 拒绝；Team 与 Workflow 独立保存，仅在 O-28 按版本组合；工具能力仅 04/06 Preflight 匹配 | `NOT_FROZEN（→03/05/06）`；原型 6 类 `UNSUPPORTED` | `XDR-03`、`SCHEMA-BAN-01/03`、`PROTO:257,207,239,309` |
| NEG-05 | 前端拖拽、普通聊天文本或直接更新字段写入状态（如 `{type:'DECISION',status:'done'}`、`status='Running'`） | 拒绝；仅领域命令可变更，Gate 未解决节点保持 `Waiting Human`，超时保持阻塞 | `NOT_FROZEN（→07/06/02）`；`NOT_TESTED` | `VAL-06`、`Review_07:71–76`、`XDR-13` |
| NEG-06 | 原地修改已发布 Role/Team/Workflow Version、已冻结 Execution Plan Snapshot、已发布 Knowledge Version 或 append-only ApprovalRecord/AuditRecord；跨 Pane 移动 Tab 时更换 `tabId` | 拒绝；编辑必生成新版本，历史 Run 继续用旧版本；Tab ID 稳定 | `NOT_FROZEN（→各主责模块）`；`BLOCKED` | `VAL-05`、`XDR-16`、`Review_01:97`、`Review_07:264` |
| NEG-07 | `discoveryStatus=Discovered/Identified`、能力快照失效或无 `real-run` PASS 证据的 CLI 进入新 Assignment；自动探测结果标 PASS | 拒绝进入 Assignment；禁止自动探测标 PASS；禁用未实测能力并说明原因 | `NOT_FROZEN（→04/06）`；`BLOCKED` | `VAL-07`、`XDR-08/09`、`Review_04:36–40` |
| NEG-08 | 注入旧 Attempt 迟到完成/日志/产物事件，或取消/失败/被替代 Attempt 提交完成结果 | 仅入历史/审计，不改当前 `NodeRun.currentAttemptId`、Binding 或 Artifact 指针；Completion API 幂等 | `NOT_FROZEN（→06）`；`NOT_TESTED` | `VAL-08`、`L0 §9.3:396–398`、`Review_06:64` |
| NEG-09 | 远端 main 推送失败或回执 Unknown 时本地置 Claimed、创建 Feature Branch/Worktree；双 Clone 同时领取同一任务；`cleanup-pending` 未解除领取下一任务 | 本地不得置权威 Claimed、禁建分支、进 `Needs Reconcile` 并 fetch 对账；仅先推成功方获胜；区分 `TaskAlreadyClaimed` / `MainAdvancedConflict`；拒绝下一 Claim | `TaskAlreadyClaimed` / `MainAdvancedConflict`（`XDR-05`）；`BLOCKED`（本地 bare remote POC 仅策略契约 PASS） | `VAL-09`、`Decision_Record:63`、`Review_08:59–70` |
| NEG-10 | 旧 SHA 的 Review/Test PASS 用于新提交；`newCommitSHA == 原 commitSHA` 关闭 Defect；返工超过 3 轮自动 Cycle；非 Owner/授权 Project Admin 执行 Waive | 旧 PASS 自动 `Stale`；拒绝关闭 Defect；置 `Max Rounds Exceeded` 并阻断自动 Cycle；拒绝非授权 Waive；`Waived` 到期回退 `Failed` 且不豁免 Business Acceptance | `Max Rounds Exceeded`（`Decision_Record:70,81`）；其余 `NOT_FROZEN（→09）`；`BLOCKED` | `VAL-10`、`Review_09:76,82,88` |
| NEG-11 | User Preference 放宽 Organization Policy；审批人=策略配置人=Assignment 发起人；审批超时静默放行；撤销未传播；密钥写入 prompt/Transcript/Terminal/Room/日志；`.env` 默认跨 Workspace 复制 | 拒绝放宽/自审自批/静默放行；超时默认 `denied`；撤销经 Runtime Gateway 传播并审计；密钥仅 OS credential store 瞬间注入且持久化前脱敏 | 统一执行回执 `denied / awaiting-approval / approved / revoked`；`BLOCKED/NOT_TESTED` | `VAL-11`、`XDR-07/15/20`、`Decision_Record:64,71` |
| NEG-12 | 创建 Team 级 Room；打开 Room 创建 Session 或复制私有 Transcript；Handoff 未确认直接建 Assignment；未发布知识被检索/引用；10 建 Decision 知识缺 07 `approvalRecordId`；布局写入 `MaestroSessionId` | 拒绝；Room 仅 Work Item 级；07 只发 `Handoff.Accepted`；未发布知识不可检索/引用；布局禁止业务字段 | `NOT_FROZEN（→07/10/01）`；`NOT_TESTED` | `VAL-12`、`XDR-13/15/21/24`、`SCHEMA-BAN-05` |

## 6. 对 11 份 L1 §4.3 的逐条修订映射

> 原 11 份 L1 §4.3 均为「必须定义：字段标识、显示名称、数据类型、是否必填、默认值来源、长度/格式边界、唯一性约束、权限约束、错误提示和是否形成版本修订」通用模板句（`Release_Readiness §2.0:32`）。修订方式：**逐模块以本字典对应表号替换 §4.3 通用句**，并同步落实行号定位的关联文本整改。状态 `FROZEN（文本层）` / `NOT_TESTED（运行层）`。

| 模块 | 原 §4.3 行号与缺口定位 | 需替换的字段表条目 | 需补充 / 同步修订的条款与行号 |
|---|---|---|---|
| **01 Maestro Workbench** | `01:235–239`；`Review_01` B-07（`:115`）、B-02（`:87–93`）、B-03（`:95–99`）；`Release_Readiness:32` | 替换为 **O-77 `WorkspaceLayout`、O-78 `Workspace Tab`** + §1.4 通用列口径 | 在 WB-10（`01:189–195`）增 UI Layout 字段白名单与 SCHEMA-BAN-05 禁止字段；在 WB-05/§4.3（`01:131–143,205–219`）增 `WorkspaceTab.resourceRef` 视图引用模型（B-03）；修订原型禁用台账 `PROTO:151,257,287,289,292,309` 并标 `UNSUPPORTED`（B-04） |
| **02 Work Center** | `02:181–185`；`Review_02` B-07（`:73`）、D.1（`:184–186`）；`Release_Readiness:32` | 替换为 **O-10 Work Item、O-11 Work Item Revision、O-12 Work Task、O-13 Node Executor Candidate、O-14 Execution Plan Initiation** | 删除重复表 `02:136–145` `GIT-001..010` 改 `WC-CLAIM-001..006` 事件消费（XDR-17）；废弃 `WORK-020` 原文（`02:116`、`:160` 第 9 步）拆 `WC-REQ-011/012`，确认不建 Run/Session（XDR-04）；补 `WORK-021:117` 四类对象零创建负向断言 |
| **03 AI Organization** | `03:153–155`；`Review_03` B-03-01（`:55`）、B-03-02（`:62`）、B-03-04（`:76`）、§6.1（`:158–169`）；`Release_Readiness:32` | 替换为 **O-01～O-09**（Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member） | 修订 EMP-003（`03:117`）验收为「Employee 表/API/表单无 `cli_id/runtime_id/session_id/team_id/workflow_id`」，执行 SCHEMA-BAN-01/02；补 `ORG-REQ-006:145` Draft→Published→Archived 不可变与 `qualified_role_version`（XDR-16）；03 只读 `MatchNodeRoleRequirement` / `GetTeamVersionQualificationMatrix`（XDR-19） |
| **04 Agent & Runtime** | `04:149–151`；`Review_04` B-04（`:46`）、§4.1（`:112–126`）；`Release_Readiness:32` | 替换为 **O-15～O-21**（Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence）+ §1.3 15 项能力字典 | 补 `04:140` RT-REQ-005 漏列 `terminalBackedChat` 与 `surfaceSwitch` 三值枚举；落实 SCHEMA-BAN-04 硬约束字段禁令（`Review_04:125`）；执行 `Discovered≠Executable` 门禁（B-02）与双轴状态/PASS 判据（B-03、XDR-09）；Contract-POC 与真实集成边界分列（`Review_04 §5`） |
| **05 Workflow Management** | `05:141–143`；`Review_05` M1（`:94–98`）、B2（`:55`）、B3（`:62`）、B4（`:69`）；`Release_Readiness:32` | 替换为 **O-22～O-27**（Workflow Definition/Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy） | 删除/移交 `05:107–121` `WFR-001–011` 至 06（XDR-04）；补 DAG 无环/未连接/不可达/输入失配校验（B3）与首批 7 类节点独立契约（B4、XDR-11）；执行 SCHEMA-BAN-03（Node 无 `employeeId/cliId`、Workflow 无 `teamId`）；模板策略随版本快照冻结 |
| **06 Agent Execution** | `06:180–184`；`Review_06` BLK-07（`:76`）、§6.1（`:206–218`）、BLK-01（`:40`）、BLK-03/04（`:52–64`）；`Release_Readiness:32` | 替换为 **O-28～O-35**（Execution Plan Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event） | 修订 `SES-001:110`「创建 Agent Task 时」与 `§6.3:148` 时序为 `Preflight Passed→Assignment Locked→attemptId+fenceToken→Session→LaunchAttempt`（XDR-02/12）；Assignment 收敛为 7 态资源快照生命周期（XDR-12）；06 唯一写 `executionOutcome`（XDR-18）；补 Fence 四元组、Resume/Reconstruct 门控与 termination proof |
| **07 Agent Collaboration** | `07:176–178`；`Review_07` BLK-01（`:47`）、§6.1（`:245–261`）、BLK-02/04/05/06（`:53,65,71,77`）；`Release_Readiness:32` | 替换为 **O-36～O-43**（Collaboration Room、Collaboration Message、Message Delivery、Inbox Item、Question、Handoff、Decision Gate、Approval Record） | 修订 `07:164` 消息 9 类为架构 12 类超集、`07:110` Delivery 5 态为逐收件人 4+2 态、`COL-REQ-004:166` Inbox 独立 6 态（XDR-21）；Room 仅 Work Item 级（XDR-13）；07 只发 `Handoff.Accepted`、不加 Session/不复制 Transcript；ApprovalRecord append-only；结构化命令白名单（COL-REQ-008） |
| **08 Workspace & Git** | `08:164–168`；`Review_08` B-03（`:47`）、D.1（`:189–198`）、B-05/06/07（`:59,70,76`）；`Release_Readiness:32` | 替换为 **O-44～O-50**（Project、Project Repository Binding、Workspace、Git Worktree、Git Claim Record、Branch/Commit Reference、Git Operation Record） | `GIT-001..010` 唯一主责 08 并重命名 `WS-GIT-001..010`（XDR-17）；修订 `WS-REQ-005:157`「回滚**或**待协调」为失败/Unknown 一律 `Needs Reconcile`、仅 `RemoteMainClaimedPushed` 置 Claimed（XDR-05）；补 Claim Token、`TaskAlreadyClaimed`/`MainAdvancedConflict`、Worktree 分层 `Task/Work Item ID + Attempt ID`（XDR-06）；main `Completed` 仅消费 09 事件（XDR-18） |
| **09 Code Review & Quality** | `09:154–158`；`Review_09` BLK-01（`:52`）、BLK-04/05/06（`:70,76,82`）、§5（`:183–190`）；`Release_Readiness:32` | 替换为 **O-51～O-62**（Review Context/Comment/Result、Test Plan/Run/Case/Report、Quality Gate/Result、Defect、Rework Cycle、Acceptance Record） | 补统一版本锚点元组与四元组 Fence（`Review_09:76`）；09 唯一写 `qualityResult`/`businessAcceptance`，Waive 仅 Owner/授权 Project Admin、默认 3 轮、到期回退 `Failed`、不豁免人类签收（XDR-14/18）；`ART-008:101` 合并迁 10 `KN-REQ-007`（XDR-24）；Test Run 经 06 Assignment 执行、日志脱敏（`Cross_Module_PRD_Review:158`） |
| **10 Knowledge Center** | `10:118`；`Review_10` BLK-01（`:59`）、BLK-05/06（`:83,89`）、§6.1（`:159–169`）；`Release_Readiness:32` | 替换为 **O-63～O-69**（Artifact 全局目录、Knowledge Space/Entry/Version、Source Reference、Tag/Taxonomy、Review/Expiry Metadata） | 修订 `10:25,95,102` 知识 Decision 为 07 Approval Record 的知识快照，必填 `approvalRecordId` 作 Source Reference（XDR-24）；六态审核发布、已发布才可检索/引用、不自动注入 Agent 上下文；FTS 实测与向量语义检索按实测标 `NOT_TESTED/UNSUPPORTED`（XDR-15） |
| **11 System Settings** | `11:124`；`Review_11` BLK-02（`:39`）、BLK-03/04（`:44,49`）、BLK-08（`:69`）、§6.1（`:192–202`）；`Release_Readiness:32` | 替换为 **O-70～O-76**（User/Organization Settings、Execution Policy、Permission Policy、Notification Preference、Audit Configuration、AuditRecord、Retention Policy） | 修订 `11:33` 角色名为 `L0:370` 四类基线，业务角色分栏（XDR-07）；补五类高风险默认拒绝/审批矩阵与 `denied/awaiting-approval/approved/revoked` 回执、超时默认 denied（XDR-20）；密钥仅引用 ID + OS credential store 瞬间注入 + 持久化前脱敏（XDR-15）；通知仅只读订阅 + `dedupeKey`（XDR-20）；`SET-001:94`/`SET-REQ-002:112` 仅默认值，布局实例归 01；数值阈值 `NOT_FROZEN（待 I0）`（XDR-23） |

### 6.1 冻结与后续责任声明

1. 本文件为**文本层 FROZEN**的统一字段字典与 Schema 禁令；`NOT_FROZEN` 单元格须由对应主责模块与 I0 设备/基线实测补齐，不得凭空填值（`Decision_Record:72`、`L0:417`、`XDR-23`）。
2. 状态枚举与转换表、角色×范围×动作权限矩阵、性能指标口径表为 G0.3 其余三项全局规格，分别另行发布；本字典中的枚举仅引用 `L0`/L1/g0_1 已出现的取值，转换表未在本文展开（`Decision_Record:72`、`Release_Readiness §2.0:33–35`）。
3. 本文件不修改任何 L0/L1/矩阵/E2E/原型/架构或线上知识库；上述 11 份 L1 §4.3 修订映射由 G0.3 后续文本执行阶段按签署裁决落地，运行层取证按 S3/I0–I8 逐门禁采集 `E2E:7` 全量证据，**PASS=0 不得前置**（`Decision_Record:11,77`、`Release_Readiness:107`）。

**文档结束。**

