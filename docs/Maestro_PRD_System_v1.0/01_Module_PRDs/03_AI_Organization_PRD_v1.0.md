# 03 AI Organization — 模块详细 PRD（L1）

> **G0.3 修订声明（L1 文本层 · 03 AI Organization）**
> - 裁决依据：`g0_3/Decision_Record_v1.0.md`（**SIGNED**，2027-01-01，24 项 XDR，**L0 决策变更 0**），本模块涉及 XDR-03/07/16/19/20/22/23；四项全局规格：`04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`04_Global_Specs/Global_State_Machines_v1.0.md`、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`。
> - 口径：**文本层 FROZEN / 运行层 NOT_TESTED**（部分 BLOCKED），**PASS = 0**；原型模拟及 6 类原型违规逻辑一律 `UNSUPPORTED`，不得作为验收证据。
> - 集成门槛：Orca `v1.4.327` 完整 40 位上游 SHA 未锁定，`ARCH §17` 门槛未全绿，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`；Contract-POC 仅「策略契约验证 PASS」；性能数值一律 `NOT_FROZEN（待 I0 设备基线实测）`。
> - 本模块收敛（XDR-03/07/16/19）：Employee Profile / Team Member 禁持有 CLI/Runtime/ProviderSession/Workflow 永久外键（SCHEMA-BAN-01/02/06）；Team Member 资格为 Employee Qualification 子集；Role/Team `Draft→Published→Archived` 不可变；资格映射链与停用策略（当前 Attempt 继续、不得新建后续 Assignment）；SoD 与四类人类角色以 `L0:370` 为唯一基线。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 03 / ORG

---

## 1. 模块定位

管理 AI 数字员工的长期身份、可复用岗位职责、团队结构及成员资格，让组织定义独立于执行工具和具体流程。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** Organization、Human Member 权限、Role Library、Employee Directory、Team Library/Editor、Team Version、角色覆盖分析。

**本模块拥有的主要领域对象：** Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member。

**明确不负责：** CLI/Runtime/Session 绑定、Workflow Template、一次性 Assignment。

### 1.3 用户与使用角色

组织所有者/管理员、项目负责人、团队负责人、普通成员。

### 1.4 入口与页面结构

组织概览；角色库与角色编辑器；员工目录/档案；团队列表/编辑器；团队角色覆盖分析；成员关联历史。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

创建 Role→创建 Employee 并赋资格→创建 Team→添加 Employee 作为 Team Member→配置团队内资格/优先级/主备→检查角色覆盖→发布 Team Version→供 Work Item Execution Plan 选择。

### 2.1 流程前置条件

- 当前用户必须具备相应组织/项目/Work Item 范围的访问权限。
- 被操作对象必须处于允许该动作的生命周期状态。
- 需要 Agent Runtime 的操作必须使用已发现、已识别、能力匹配且当前可执行的资源。
- 涉及执行分配时必须明确 Employee、Agent Installation、Runtime Node、Workspace、输入和权限快照；不能从员工档案隐式继承 CLI。

### 2.2 主流程异常分支

1. **缺少配置：** 明确指出缺少对象/字段，并提供可跳转修复入口；不自动生成不可审计的隐式对象。
2. **资源不可用：** 保留用户当前输入和选择，显示资源状态、失败原因和可替代资源。
3. **权限不足：** 不执行操作，说明所需权限和审批路径。
4. **并发冲突：** 采用乐观并发/版本冲突提示，加载最新状态并要求用户确认差异。
5. **服务/网络中断：** 不显示虚假的成功；记录待协调状态，恢复连接后通过幂等操作重试。
6. **重复请求：** 使用稳定 Request/Command ID，返回原操作结果或明确冲突，不重复创建业务实体/执行实例。

---

## 3. 原型交互基线与目标交互

### 3.1 已有原型基线

原型当前提供七个一级入口：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置。工作台采用 Global App Bar + Global Navigation + Contextual Tree + Context Header + 双 Pane Tab Bar + Main Surface + Inspector + Bottom Dock。Pane 视图类型包括 Agent Chat、Board、Workflow、Terminal、Diff Review、Collaboration、Artifact。

原型的定位是结构与视觉交互基线。按钮出现、Toast 文案或演示数据不代表后台能力已实现。诸如 CLI 扫描、Agent 回复、PTY 命令、Workflow 暂停、Review 通过等必须在真实客户端通过 Adapter/Runtime/持久化服务完成验收。

### 3.2 目标交互原则

- 页面入口、列表、详情、表单、Inspector、弹窗和空态之间需具备完整导航闭环。
- 危险动作必须展示影响范围、关联对象和可恢复性；不可只用一个确认按钮掩盖复杂副作用。
- 页面操作后必须反映服务端权威状态；失败保留用户输入并显示可行动错误。
- 所有表格/详情需支持加载、空数据、权限不足、网络错误、部分失败和旧数据状态。
- 长时间任务显示可查询进度，不阻塞全局交互。
- 对执行中对象展示当前状态、来源、版本、最近事件和合法动作。

---

## 4. 功能需求明细

### 4.1 继承的产品需求

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `ORG-REQ-NNN` 编号。

#### 4.1.1 Organization 继承需求

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ORG-001 | P0 | 创建、查看、编辑和归档 Organization | 名称、描述、默认策略等可持久化；归档有保护提示 |
| ORG-002 | P0 | 组织概览展示项目、Team、Employee、Workflow、执行摘要 | 汇总值与实际对象一致 |
| ORG-003 | P0 | 管理 Human Member 与组织权限 | 可邀请/加入/停用成员；权限变化生效 |
| ORG-004 | P1 | 部门/多层组织架构 | 支持组织单元、负责人、成员继承策略 |

#### 4.1.2 Role Library

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ROLE-001 | P0 | 创建、编辑、复制、停用和查看 Role Definition | Role 可独立于 Employee 创建和维护 |
| ROLE-002 | P0 | Role 描述职责、技能、必需能力、输入要求、输出契约和验收规则 | 编辑后保存且有字段校验 |
| ROLE-003 | P0 | 一个 Employee 可关联多个 Role Qualification | 资格绑定 `role_id + qualified_role_version`；可添加/移除资格，不影响历史快照（XDR-16） |
| ROLE-004 | P0 | Role 版本 `Draft→Published→Archived` 不可变，编辑生成新版本 | 已运行的 Work Item/Execution Plan 固化版本与资格证据，不被新版本追溯修改（XDR-16） |
| ROLE-005 | P1 | Role 模板库和组织级能力模型 | 可复用、比较和治理角色能力 |

#### 4.1.3 Employee Directory

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| EMP-001 | P0 | 创建、编辑、启用、停用和查看 Employee Profile | 员工信息持久化；停用默认**当前 Attempt 继续、不得新建后续 Assignment**（XDR-16/DSM §3.8） |
| EMP-002 | P0 | Employee Profile 保存名称、头像/标识、介绍、职责、技能、角色资格、状态和并发策略 | 字段完整且可编辑 |
| EMP-003 | P0 | Employee Profile 不绑定 Agent CLI、Runtime、Team 或 Session（`SCHEMA-BAN-01`，XDR-03） | Employee 表/API/表单均无 `cli_id`、`runtime_id`、`session_id`、`team_id`、`workflow_id`；CLI/Runtime 仅存于 06 `ExecutionAssignment` 不可变快照；创建员工不要求选 CLI |
| EMP-004 | P0 | 员工可加入多个 Team | 变更成员关系不复制员工身份 |
| EMP-005 | P0 | 展示员工参与的 Work Item、历史 Assignment、Attempt、Session 和产物 | 仅显示有权限访问的记录，并可下钻 |
| EMP-006 | P0 | 同一 Employee 的前台写任务并发冲突可见 | 冲突时阻止分配或提供排队/改派选项 |
| EMP-007 | P1 | 员工工作负载、表现指标和容量管理 | 指标可追溯，不以单一 Agent 自评作为评分 |

#### 4.1.4 Team Library / Team Editor

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| TEAM-001 | P0 | 创建、编辑、复制、归档和复用 Team | Team 独立存在，不要求关联特定 Workflow |
| TEAM-002 | P0 | Team 包含多个 Employee，可添加/移除成员 | 关系正确且变更可追溯 |
| TEAM-003 | P0 | 每个 Team Member 可设置团队内 Role Qualification、优先级、主备标记和参与状态 | 团队内资格必须为 `Employee Qualification` 子集（`SCHEMA-BAN-02`）；Team Member 不含 `cli_id/runtime_id/session_id`；按资格筛选 |
| TEAM-004 | P0 | Team 版本 `Draft→Published→Archived` 不可变，编辑生成新版本 | 已创建的 Work Item/Execution Plan 保留并固化当时 `team_version_id` 与资格证据（XDR-16） |
| TEAM-005 | P0 | 展示 Team 的角色覆盖情况和缺口 | 可见哪些角色有/没有合格成员 |
| TEAM-006 | P0 | Team 不能固定绑定一个 Workflow 或 CLI | Team 编辑页不要求选择流程或客户端 |
| TEAM-007 | P1 | 多团队联合执行同一 Work Item | 多 Team 的任务范围、协作权限和责任可区分 |


### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| ORG-REQ-001 | P0 | Organization 支持默认执行策略、成员权限、资产归属和归档保护；归档前检查活跃 Work Item/Run。 |
| ORG-REQ-002 | P0 | Role 编辑器应包含职责、适用范围、技能、必需工具能力、输入契约、输出契约、质量标准、禁区和提示模板引用。 |
| ORG-REQ-003 | P0 | Employee 详情展示角色资格、团队关系、参与的 Work Item、Assignment/Attempt/Session 历史和产物入口，但不得显示永久 CLI 绑定。 |
| ORG-REQ-004 | P0 | Employee 停用后不得被新的 Assignment 选中；默认当前 Attempt 继续、不得新建后续 Assignment（XDR-16/DSM §3.8）。 |
| ORG-REQ-005 | P0 | Team Editor 提供成员资格矩阵、角色覆盖、缺口提示、主备关系和容量/并发策略。 |
| ORG-REQ-006 | P0 | Role/Team 版本 `Draft→Published→Archived` 不可变；Plan 固化 `team_version_id`/`role_version_id` 与资格证据（`role_id + qualified_role_version`），编辑生成新版本（XDR-16）。 |
| ORG-REQ-007 | P0 | 支持复制 Team/Role，并在复制时明确处理成员引用、权限和版本继承。 |
| ORG-REQ-008 | P1 | 支持部门/多层组织、组织单元负责人和策略继承。 |
| ORG-REQ-009 | P1 | 支持跨 Team 联合执行同一 Work Item，并区分责任范围和协作权限。 |
| ORG-REQ-010 | P1 | 支持基于可追溯执行数据的工作负载/容量视图，不使用 Agent 自评分作为员工绩效单一依据。 |

### 4.3 字段与数据校验

**统一引用：** 字段、类型、必填、唯一键、服务端二次校验与错误码统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（下称 `GFD`）§1.4 通用列口径、§2.1 `SCHEMA-BAN-01～06`、§5.1–5.2，对象字段表对应 `§6` 03 行：**O-01～O-09**（Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member）；不另立第二套字段/枚举/校验口径。

**本模块特有补充：**
- `SCHEMA-BAN-01/02/06`：Employee Profile 禁持 `cli_id/runtime_id/session_id/team_id/workflow_id`；Team Member 禁持 `cli_id/runtime_id/session_id` 且团队内资格为 `Employee Qualification` 子集；Employee/Human Member/Organization/Team 禁持 `providerSessionId`。CLI/Runtime 仅存于 06 `ExecutionAssignment` 不可变快照。
- 资格绑定 `role_id + qualified_role_version`；Role/Team 版本 `Draft→Published→Archived` 不可变，编辑生成新版本，Plan 固化版本与资格证据（XDR-16）。
- 资格映射链契约（XDR-19）：03 仅提供只读 `MatchNodeRoleRequirement` / `GetTeamVersionQualificationMatrix` 查询，返回候选与资格证据；02 展示与人工调整，06 在 Node Run Ready 后建 Assignment，工具能力只在 04/06 Preflight 匹配，多候选不静默锁定。

### 4.4 状态与生命周期

**统一引用：** 状态枚举、允许转换、发起者词表与服务端强制规则统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（下称 `DSM`）§0.2 服务端拒绝/幂等/乐观锁、§3.8 **SM-33～SM-39**、§4.1 唯一时序链与 §6 03 行；不另立第二套状态机。

**本模块特有补充：** Role/Team 版本统一 `Draft→Published→Archived` 不可变（`ROLE-004`/`TEAM-004`/`ORG-REQ-006`）；Employee 停用默认**当前 Attempt 继续、不得新建后续 Assignment**（XDR-16、`EMP-001`/`ORG-REQ-004`），由 06 在创建 Assignment 时按资格与状态守卫校验；并发版本冲突返回 `VERSION_CONFLICT`。

### 4.5 列表与详情通用要求

**统一引用：** 列表排序、筛选、搜索、分页/虚拟滚动、空态、归档与受限引用统一遵循 `GFD §1.4` 与 `DSM §0.2`，不另立口径；受限引用不泄露标题、路径或敏感字段。

**本模块特有补充：** `EMP-005`/`ORG-REQ-003` 展示员工参与的 Work Item、Assignment/Attempt/Session 历史与产物入口，仅显示有权限记录；Employee Profile 显示「未绑定 Agent CLI」，无永久 CLI/Runtime/Session 字段；Maestro Session 与 Provider Session 分栏展示且 Provider Session ID 不作全局员工 ID（XDR-12/GFD §2.2）。

### 4.6 权限与审计

**统一引用：** 人类权限以 `L0:370` 四类角色（R1/R2/R3/R4）为**唯一基线**，业务角色仅分栏展示；角色×范围×动作矩阵、SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、四层策略优先级、统一四态回执与审计统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（下称 `PM`）§0.2、§1（01 O1–O4 / P3 角色格 `NOT_FROZEN` 责任 03）、§2、§3、§4、§6 与 `§7` 03 行；不另立第二套权限口径。

**本模块特有补充：** 03 唯一持有 Human Member 人类权限授予（`ORG-003`，XDR-20）；服务端权限校验只接受 R1–R4 + 范围 + 动作三元组，业务角色不得绕过矩阵扩权；Assignment 发起、审批与策略配置须满足 SoD；AI Employee 权限仅来自 06 本次 Assignment 最小权限快照。

### 4.7 事件与跨模块集成

**统一引用：** 命令/API/IPC 与领域事件 envelope、幂等去重、重放与跨模块集成统一遵循 `DSM §0.2`、`PM §5` 与 `GFD §1.4`；禁止直接写其他模块内部表或反向改写来源业务状态。

**本模块特有补充：** 03 提供 02/06 只读资格匹配查询与资格证据（XDR-19），不锁定执行人、不创建 Assignment/Run/Session；Team↔Workflow 在 `Execution Plan Snapshot` 中按版本组合，Employee 经 `Team Member` 多对多加入多 Team（XDR-03/S0-2）；Team Member 资格变更经事件同步供 Plan 快照固化。

### 4.8 异常与边界场景

**统一引用：** 并发冲突、重复提交、资源失效、权限撤销、重启恢复、网络/Runtime 中断与受限引用的服务端拒绝及负向用例统一执行 `DSM §5`（NR-02/NR-14 等）、`PM §6`、`GFD §2`、`GPM §5`；下表仅列本模块特有表现。

| 场景 | 本模块特有表现（依据全局规格） | 验收证据形态 |
|---|---|---|
| 原型员工表单写回 CLI / 默认团队 | 按 `GFD §2.2`、`SCHEMA-BAN-01/02` 标 `UNSUPPORTED`，Schema 级禁永久外键 | Employee/Team Member 表结构与表单字段校验 |
| 资格缺口/版本并发修改 | 发布版本不可原地改，返回 `VERSION_CONFLICT`；资格证据失效时阻断确认 | 版本快照与冲突日志 |
| 员工停用瞬间 | 当前 Attempt 继续、不得新建后续 Assignment；走 06 快照守卫 | Attempt 与 Assignment 查询对照 |
| 多候选资格匹配 | 只读返回候选与证据，不静默锁定（XDR-19） | `MatchNodeRoleRequirement` 查询快照 |

---

## 5. 非功能要求

**统一引用：** 本模块全部非功能口径统一引用四项全局规格，不另立第二套口径：
1. **字段与 Schema：** `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（§1.2–1.3、§2 Schema 禁令、§6 03 行）。
2. **性能：** 指标口径、分子/分母/统计窗口/排除条件/采集点按 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.3（**PM-03-01～04**）执行；资格匹配耗时口径与 XDR-19 映射链契约同步；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。
3. **状态与可靠性：** `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2、§3.8 SM-33～SM-39、§4.1、§5。
4. **安全与权限：** `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1 O1–O4/P3、§2 SoD、§3、§4、§6。
5. **兼容性与能力状态：** `GFD §1.2–1.3` 双轴字典与 15 项能力字典；全部 `Not Tested × NOT_TESTED`，真实集成 `BLOCKED/NOT_TESTED`，原型模拟 `UNSUPPORTED`，**PASS = 0**。
6. **可观测性与可测试性：** 事件 envelope 见 `DSM §0.2`；验收以 §6.2 真实桌面客户端用例与 `E2E:7` 全量证据为准。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行的测试场景。
- 关键流程在真实桌面客户端操作，不以截图/静态页面/Mock 代替。
- 涉及外部 Agent Host 的能力需要能力证据；不支持的操作应禁用并展示原因。
- 故障、恢复、并发和权限边界至少各有一条负向测试。
- 测试报告绑定代码 SHA、构建版本、运行环境、Adapter/Host 版本（如适用）。

### 6.2 可执行验收场景（真实桌面客户端）

> **原 XX-AT-01–10 已废弃**（10 条模板伪验收无输入、步骤、状态/事件断言、负向分支与 `E2E:7` 证据绑定，不得作为验收或放行依据；依据 `Decision_Record_v1.0.md` S2-13 与 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §1）。以下用例逐条取自 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.3（来源 `Review_03` §8 `ORG-TC-001–026`，共 26 条；证据状态按 `NOT_TESTED 17 / BLOCKED 8 / UNSUPPORTED或原型FAIL 1` 如实保留），均绑定 `E2E:7` 15 项证据字段；**PASS = 0**，取得真实桌面客户端 + 后端证据前不得标 PASS。模块负向基线：`SCHEMA-BAN-01/02/06 / NR-02 / NR-14`（负向全集见替换清单 §4）。


- 废弃：`03_AI_Organization_PRD_v1.0.md:213–245` 原 XX-AT-01–10；替换来源：Review_03 §8 ORG-TC-001–026（L215–245）；模块负向基线：`SCHEMA-BAN-01/02/06 / NR-02 / NR-14`，负向全集见 §4。
- 备注：状态栏中 BLOCKED/FAIL 如实保留；`EMP-TC-003` 原型 `PROTO:257` 写回标 FAIL（原型）/NOT_TESTED（生产）；Schema 禁令见 FD §2.1。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `ORG-TC-001` (`Review_03`:217) | `ORG-001` | 新建组织 O2（名称/描述/默认策略）→ 保存 → 编辑描述 → 归档 O2（确认无活跃 Work Item/Run）→ 重启查看 | 预期以"可验证持久化/运行时证据"列为断言 | O2 状态=Archived、审计事件含前后摘要；重启后一致；重名创建返回冲突；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-TC-002` (`Review_03`:218) | `ORG-002` | 在 O1 下创建 2 Team、3 Employee、1 Work Item/Run → 打开组织概览 → 重启核对 | 预期以"可验证持久化/运行时证据"列为断言 | 概览统计与对象查询计数差=0；空态与非授权受限引用不泄露标题/路径；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-TC-003` (`Review_03`:219) | `ORG-003` | 邀请 Human Member H1（Contributor）→ H1 登录尝试编辑 Role（应拒）→ Admin 改权限 → H1 重试 → 停用 H1 再试 | 预期以"可验证持久化/运行时证据"列为断言 | Human Member 状态与权限审计；拒绝码与生效时间；最终写入被拒；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ROLE-TC-001` (`Review_03`:220) | `ROLE-001` | 不建任何 Employee，直接创建 Role R1 → 复制 R2 → 停用 R2 → 重启 | 预期以"可验证持久化/运行时证据"列为断言 | Role 独立持久化；R2=Disabled；R1 可被 Employee 引用；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ROLE-TC-002` (`Review_03`:221) | `ROLE-002` | Role Editor 填职责/适用范围/技能/必需工具能力/输入契约/输出契约/质量标准/禁区/提示模板引用 → 清空输出契约提交 → 补填保存 → 重启 | 预期以"可验证持久化/运行时证据"列为断言 | 必填校验+服务端二次校验；9 类字段值一致；模板引用用稳定 ID；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ROLE-TC-003` (`Review_03`:222) | `ROLE-003` | 为 E1 关联 R1、R2 → 移除 R2 → 建立含 R1 的 Work Item 快照 → 再移除 E1 的 R1 → 重启 | 预期以"可验证持久化/运行时证据"列为断言 | EmployeeQualification 2→1→0；历史 Execution Plan 资格证据未变；无 Session 创建；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ROLE-TC-004` (`Review_03`:223) | `ROLE-004` | 发布 R1 v1 → 建 W1 采用 v1 → 发布 R1 v2（改必需能力）→ 回到 W1 与候选预检 | 预期以"可验证持久化/运行时证据"列为断言 | W1 固定 v1、v1 不可变、v2 不追溯；版本历史可查；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EMP-TC-001` (`Review_03`:224) | `EMP-001` | 新建 E1（仅身份/职责/技能，表单无 CLI）→ 保存 → 停用 E1 → 打开新 Assignment 候选列表 → 查看历史 | 预期以"可验证持久化/运行时证据"列为断言 | E1=Disabled；新候选不含 E1；历史 Assignment/Attempt 可读；无新 Session；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EMP-TC-002` (`Review_03`:225) | `EMP-002` | 编辑 E1 名称/头像/介绍/职责/技能/角色资格/并发策略 → 保存 → 重启核对 | 预期以"可验证持久化/运行时证据"列为断言 | 字段持久化一致；并发策略生效；无 CLI/Runtime/Session 字段；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EMP-TC-003` (`Review_03`:226) | `EMP-003` | 检查新建/编辑表单与详情/Inspector 无 CLI/Runtime/Team/Session 字段 → 执行 Assignment 选 C1/N1 → 检查 Employee 表/API 与详情 | 预期以"可验证持久化/运行时证据"列为断言 | Employee 表/API 不含 `cli_id`/`runtime_id`/`session_id`/`team_id`；C1/N1 仅存 Assignment 快照；原型 L257 写回不得出现；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Unsupported（原型 FAIL）/ 证据 NOT_TESTED（生产未测）；**PASS=0** |
| `EMP-TC-004` (`Review_03`:227) | `EMP-004` | 创建 T1/T2 → 将 E1 加入两团队 → 从 T1 移除 E1 → 重启 | 预期以"可验证持久化/运行时证据"列为断言 | TeamMember 2→1 条；E1 身份 ID 不变、未复制；T2 仍含 E1；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EMP-TC-005` (`Review_03`:228) | `EMP-005` | 有权限用户打开 E1 详情并下钻 Work Item/Assignment/Attempt/Session/Artifact → 换无权限用户打开 E1 | 预期以"可验证持久化/运行时证据"列为断言 | 仅返回授权范围记录；受限引用不泄露标题/路径；来自 06/09/10 只读查询；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EMP-TC-006` (`Review_03`:229) | `EMP-006` | 真实 CLI 启动 E1 的前台写任务 A → 并发发起任务 B → 观察冲突并选择排队/改派 | 预期以"可验证持久化/运行时证据"列为断言 | 冲突提示含占用 Assignment/Attempt ID；排队/改派后无双写；审计可查；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `TEAM-TC-001` (`Review_03`:230) | `TEAM-001` | 不选择 Workflow/CLI 创建 T1 → 复制 T3 → 归档 T3（无运行引用）→ 重启 | 预期以"可验证持久化/运行时证据"列为断言 | Team 不含 `workflow_id`/`cli_id`；T1/T3 独立持久化；归档保护提示生效；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TEAM-TC-002` (`Review_03`:231) | `TEAM-002` | 向 T1 添加 E1/E2 → 移除 E2 → 重启查看关联历史 | 预期以"可验证持久化/运行时证据"列为断言 | TeamMember 关系正确；变更事件含操作者/时间；无 Employee 身份复制；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TEAM-TC-003` (`Review_03`:232) | `TEAM-003` | 为 T1 中 E1/E2 设置团队内资格、优先级、主备、参与状态 → 尝试授予 E1 不具备的资格 → 按 Node Role Requirement 生成候选 | 预期以"可验证持久化/运行时证据"列为断言 | 候选按资格与优先级排序并标注主备/理由；非法资格被拒；多候选不静默锁定；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `TEAM-TC-004` (`Review_03`:233) | `TEAM-004` | 发布 T1 v1 → 建 W1 用 v1 → 发布 T1 v2（改成员/主备）→ 查看 W1 与 v2 | 预期以"可验证持久化/运行时证据"列为断言 | W1 固定 v1 快照；v1 不可变；v2 不影响 W1；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `TEAM-TC-005` (`Review_03`:234) | `TEAM-005` | T1 配置角色需求 R1/R2（仅 R1 有合格成员）→ 打开角色覆盖分析 → 与执行方案预检对照 | 预期以"可验证持久化/运行时证据"列为断言 | R1 显示已覆盖与资格证据；R2 显示缺口和补足入口；与 WORK-016 一致；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `TEAM-TC-006` (`Review_03`:235) | `TEAM-006` | 检查 Team Editor 无 Workflow/CLI 控件 → 用同一 T1 分别与 WF1/WF2 建两个 Work Item | 预期以"可验证持久化/运行时证据"列为断言 | Editor 无流程/客户端选择；T1 版本不变且两 Execution Plan 均引用同版本；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-REQ-TC-001` (`Review_03`:236) | `ORG-REQ-001` | 配置组织默认执行策略与资产归属 → 建 1 个活跃 Run → 尝试归档 O1 → 结束 Run 后再归档 | 预期以"可验证持久化/运行时证据"列为断言 | 归档被阻断并定位活跃 Run；归档后只读；策略在新建计划中生效；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-REQ-TC-002` (`Review_03`:237) | `ORG-REQ-002` | Role Editor 逐项填写 ORG-REQ-002 的 9 类字段 → 保存 → 重启 → 查看版本差异 | 预期以"可验证持久化/运行时证据"列为断言 | 9 类字段均持久化且带校验；提示模板引用有效；形成版本修订；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-REQ-TC-003` (`Review_03`:238) | `ORG-REQ-003` | 打开 E1 详情 → 核对角色资格/团队关系/Work Item/Assignment/Attempt/Session/产物入口 → 核对无永久 CLI | 预期以"可验证持久化/运行时证据"列为断言 | 全量只读投影且权限脱敏；无永久 CLI 绑定；无 Session 创建；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ORG-REQ-TC-004` (`Review_03`:239) | `ORG-REQ-004` | 停用已有运行中 Assignment 的 E1 → 按组织默认策略观察继续/暂停/改派 → 新建 Assignment 尝试选 E1 | 预期以"可验证持久化/运行时证据"列为断言 | 策略生效且审计可查；新候选不含 E1；Attempt 状态与事件一致；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ORG-REQ-TC-005` (`Review_03`:240) | `ORG-REQ-005` | 打开 Team Editor 资格矩阵 → 查看覆盖/缺口/主备/容量与并发策略 → 调整主备并发布新版本 | 预期以"可验证持久化/运行时证据"列为断言 | 矩阵与 TEAM-003/005 一致；容量策略生效；不写回 Employee；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ORG-REQ-TC-006` (`Review_03`:241) | `ORG-REQ-006` | 发布 R1 v1/T1 v1 → 建 W1 保存 Execution Plan → 编辑生成 R1 v2/T1 v2 → 尝试在 W1 运行中改 v1 | 预期以"可验证持久化/运行时证据"列为断言 | v1 不可变、快照版本不变；追溯修改被拒并产生审计事件；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ORG-REQ-TC-007` (`Review_03`:242) | `ORG-REQ-007` | 复制含 E1/E2 与资格的 T1→T3、R1→R3 → 在复制向导中处理成员引用/权限/版本继承 | 预期以"可验证持久化/运行时证据"列为断言 | 明确"引用原 Employee、不复制身份、不继承历史运行版本"；无隐式提权；刷新并重启客户端复核；E2E:7 全字段按 §8 表头统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-01/02/06 / NR-02 / NR-14] | E2E-02、E2E-03、E2E-04（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |


## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约 | 模块对象和业务事件 |
| 02 Work Center | Work Item/Task 上下文 | 模块操作结果/状态 |
| 03 AI Organization | Role/Employee/Team 资格 | 资格或组织引用（如适用） |
| 04 Agent & Runtime | 可用 Agent Installation/能力快照 | Assignment 资源选择（如适用） |
| 05 Workflow | 流程定义和节点契约 | 运行状态反馈（如适用） |
| 06 Execution | Run/Attempt/Session 运行引用 | UI 操作命令和上下文 |
| 07 Collaboration | Room/Inbox/Handoff/Approval | 事件或关联引用 |
| 08 Workspace & Git | Workspace/Repo/Git SHA | 工作目录/Git 操作请求 |
| 09 Quality | Review/Test/Gate/Defect | 质量结果/验收引用 |
| 10 Knowledge | 已发布知识和来源引用 | 知识候选/引用请求 |
| 11 Settings | 策略、偏好、权限和通知配置 | 需要审计的设置使用事件 |

实际依赖按模块职责裁剪；表格用于提醒，不代表每个模块必须直接依赖全部模块。

---

## 9. 待评审问题与冻结要求

1. 本模块新增状态、字段和动作是否与 L0 领域对象保持一致？
2. P0/P1 拆分是否有迭代依赖依据，而非因原型未展示就降级？
3. 所有跨模块动作是否有明确命令/事件契约和失败处理？
4. 原型是否需要补充页面/交互；若需要，应先更新原型或页面规格，不得用 Mock 代替正式交互？
5. 所有 P0 是否有真实客户端验收场景和可保存证据？

## 附录｜G0.3 章节旧→新编号映射与废弃声明

| 原编号/标题 | 修订后编号/标题 | 说明 |
|---|---|---|
| `## 5.2 组织与身份管理` | `#### 4.1.1 Organization` | 消除误拼 `## 5.2` 嵌入 `### 4.1` 的拼接 |
| `### 5.2.1 Organization` | `###### Organization 继承需求` | 层级归位 |
| `### 5.2.2 Role Library` | `#### 4.1.2 Role Library` | 连续编号 |
| `### 5.2.3 Employee Directory` | `#### 4.1.3 Employee Directory` | 连续编号 |
| `### 5.2.4 Team Library / Team Editor` | `#### 4.1.4 Team Library / Team Editor` | 连续编号 |
| `### 4.2～4.8` 通用模板段 | `### 4.2～4.8` 统一引用四项全局规格 + 本模块特有补充 | 不另立第二套口径 |
| `### 6.2 重点模块验收场景` | `### 6.2 可执行验收场景（真实桌面客户端）` | 逐 P0 可执行用例替换 |

**废弃声明：** 原 XX-AT-01–10 已废弃；保留全部 `ORG-*`、`ROLE-*`、`EMP-*`、`TEAM-*`、`ORG-REQ-001～010` 需求 ID 不变，不删需求、不编造 ID。

**模块 PRD 结束。**
