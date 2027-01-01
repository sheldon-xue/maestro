# 07 Agent Collaboration Center — 模块详细 PRD（L1）

> **G0.3 修订声明**｜依据 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，L0 决策变更 0）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`Global_State_Machines_v1.0.md`、`Global_Permission_Matrix_v1.0.md`、`Global_Performance_Metrics_v1.0.md`（下称 GFD / DSM / PM / GPM）及 `TextFix/Architecture_and_L1_Text_Patch_v1.0.md`、`Integration/ID_Authority_Mapping_v1.0.md`、`Acceptance/Acceptance_Cases_Replacement_v1.0.md` 对本模块（XDR-13 / XDR-21 / XDR-24）精准修订。
>
> - 状态：文本层规格与契约口径 **FROZEN**；运行层全部目标能力 **NOT_TESTED / BLOCKED**，**PASS = 0**；原型模拟一律 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS。
> - Orca 上游仅核实 7 位短 SHA、完整 40 位 SHA 未锁定；`ARCH §17` 门槛未全绿前，真实 Adapter / PTY / CLI / 远端 Git 集成一律 `BLOCKED/NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。
> - 性能仅冻结口径（分子/分母/窗口/排除条件/采集点），全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`；验收以 §6.2 可执行用例与 `E2E:7` 15 项证据字段为准。
> - 所有权：仅 Work Item 级 Room；07 持有 `DecisionGate/ApprovalRecord`（P0 单级 Gate、超时保持阻塞、多级链 P1/I9+），09 持有 `QualityGate/Result`；10 建知识条目须填 07 `approvalRecordId` 作 Source Reference。

**文档版本：** v1.0  
**状态：** G0.3 精准修订（文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 07 / COL

---

## 1. 模块定位

为 Work Item 内的人类和多个 AI Employee 提供统一协作空间，管理消息投递、问题、决策、正式交接和审批。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责（GFD §3.6 O-36～O-43）：** 仅 Work Item 级 Collaboration Room、消息时间线与 12 类消息、逐收件人 `MessageDelivery`（4+2 态）、`Inbox Item`（6 态）、Question/Answer、Handoff、`Decision Gate` 与 append-only `Approval Record`（XDR-13/21/24）。

**明确不负责：** Team 级 Room（禁止创建）；Agent 私有会话与运行时 Session（06 拥有）；Workflow Definition（05）；`QualityGate/Result` 与质量测试结论（09 拥有）；Artifact 全局目录与知识条目（10 拥有）；后续 Assignment/Attempt 解析（06/05 拥有）。不做人类与员工直接临时对话（XDR-02）。

### 1.3 用户与使用角色

Work Item 参与人、AI Employee、Team Lead、审批人和观察者。

### 1.4 入口与页面结构

Work Item Collaboration Tab；全局/员工 Inbox；消息详情；Question 详情；Handoff 创建/接收；Decision Gate/Approval Center。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

仅 Work Item 级 Room 创建→发送 12 类超集结构化消息→逐收件人 `MessageDelivery`（4+2 态）→目标 `Inbox Item`（6 态）→接收确认与处理/回复→必要时创建结构化 Handoff（07 **仅校验接收确认并发 `Handoff.Accepted`**，由 06/05 依 Plan 与资格解析后续 Assignment/Attempt，禁 Session 转移与私有 Transcript 复制）或 `Decision Gate` / `Approval Record`（P0 单级 Gate、超时保持阻塞、多级链 P1/I9+）→06 依三态与无阻塞 Gate 条件推进 Workflow。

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

### 2.3 正式交接与 Gate 阻塞流程（XDR-13 / XDR-21）

1. 来源员工从 Work Item Room 或 Session 创建结构化 Handoff（必填目标、背景、已完成/未完成、决策、风险、输入 Artifact 与验收条件）。
2. 选择目标 Employee/Role/Team 与后续任务；目标为 Role/Team 时仅生成候选解析请求，不直接建 Assignment。
3. 接收方 Inbox 收到待处理项（Delivery 4+2 态 / Inbox 6 态独立映射），接收方确认、拒绝或请求补充并记录原因与时间。
4. 接受后 **07 仅发 `Handoff.Accepted` 事件**；06/05 依 Execution Plan 与资格解析具体 Employee 并创建后续 Assignment/Attempt/Node Run；**禁止 Session 转移与私有 Transcript 复制**。
5. `Decision Gate` 与 Question 分离：非阻塞 Question 不暂停 Workflow；P0 必过单级 Gate，审批人 ≠ 策略配置人 ≠ Assignment 发起人（SoD），append-only `Approval Record`；Gate 超时保持阻塞并发告警，多级审批链列 P1/I9+；`QualityGate/Result` 由 09 拥有并发布事件供 07 只读引用。
6. 普通聊天文本不得修改正式业务状态；所有快捷指令须经结构化命令白名单调用 Core API 与领域服务校验（COL-REQ-008）。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `COL-REQ-NNN` 编号。

**旧标题→新标题映射（B-07）：** 原 `## 5.8 Multi-Agent Collaboration` 及其 `### 5.8.1～5.8.4` → `#### 4.1.1～4.1.4`；原 `## 6.4 多 Agent 并行执行` → `#### 4.1.5`；原 `## 6.5 正式交接` → `#### 4.1.6`。需求 ID 不变。

#### 4.1.1 Collaboration Room

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| COL-001 | P0 | 每个 Work Item 可拥有独立 Collaboration Room（**仅 Work Item 级，禁止 Team 级 Room**） | Room 与 Employee Session 分离（XDR-13、DSM §3.4 SM-19） |
| COL-002 | P0 | Room 时间线聚合人类、员工和系统的消息、问题、决策、评审、进度和交接 | 消息类型采用 12 类超集（DSM §1.3），可按类型、发送者和时间筛选；`System Event` 为来源标记而非 `type` |
| COL-003 | P0 | 每个 Employee 保持自己的 Session | Room 不创建、不共享、不转移 Provider Session，不复制私有 Transcript（XDR-13/21） |
| COL-004 | P0 | 消息支持明确发送者、接收者、类型和关联 Work Item/Task/Attempt/Artifact | 收发关系可追溯 |
| COL-005 | P0 | 支持 Question/Answer，回答可关联原问题 | 问题状态显示待回复/已答复/关闭 |
| COL-006 | P0 | 支持 Review Request/Result 和 Decision | Review/Decision 形成正式记录 |
| COL-007 | P0 | 支持人类加入讨论、补充需求、确认决策和提出阻塞 | 操作人及时间可追溯 |
| COL-008 | P0 | 普通消息不会直接修改业务状态 | 需要通过正式 Command、Gate 或状态转换 |

#### 4.1.2 Agent Inbox 与消息投递

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| INB-001 | P0 | 每个 Employee 有待处理消息/任务 Inbox 视图 | Inbox 项显示来源、类型、关联对象和优先级 |
| INB-002 | P0 | `MessageDelivery` 逐收件人 **4+2 态**（`pending→delivered→acknowledged→responded/closed` + `failed`/`needs-retry`），与 `Inbox Item` 6 态严格分离 | 发送成功不等于已读或已处理；去重键 `(messageId, recipientType, recipientId, deliveryId)` + 稳定幂等键（XDR-21、DSM §1.3） |
| INB-003 | P0 | 离线/未运行员工重新上线后能够获取未处理 Inbox | 投递可重试且幂等 |
| INB-004 | P0 | 重复投递不得重复创建业务任务 | 使用稳定 Message/Delivery ID 与去重键；Delivery 只生成/更新 Inbox Item，不创建 Assignment/Attempt |
| INB-005 | P0 | 消息体支持 Artifact Reference，较大文件不直接塞入消息体 | 收件方需具备 Artifact 权限 |
| INB-006 | P0 | 默认限制跨 Workflow Run/Work Item 的消息访问 | 越界需明确授权并审计 |
| INB-007 | P0 | 用户可从全局或 Work Item 视图查看需自己处理的 Inbox 项 | 待办计数与未处理项一致 |

#### 4.1.3 Handoff

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| HOF-001 | P0 | 员工可向其他 Employee/Role/Team 发起正式 Handoff | 必须选择目标和下一步任务 |
| HOF-002 | P0 | Handoff 至少包含目标、背景、已完成事项、未完成事项、决策、风险、输入 Artifact 和验收条件 | 不允许只有一句无上下文消息 |
| HOF-003 | P0 | 接收方可确认、拒绝或请求补充 | 状态和原因可追溯 |
| HOF-004 | P0 | 接收确认后 07 **仅校验并发布 `Handoff.Accepted`**；后续 Assignment/Attempt 由 06/05 依 Plan 与资格解析 | 不把来源 Session 转移给接收方、不复制私有 Transcript（XDR-21） |
| HOF-005 | P0 | Handoff 关联来源员工/任务/Session/Attempt 和目标员工/任务/Role | 全链路可追踪 |
| HOF-006 | P0 | Handoff 的输入/输出 Artifact 需可访问且版本明确 | 失效引用要显示错误并提供修复入口 |

#### 4.1.4 Decision Gate 与审批

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| GATE-001 | P0 | Question 与 Decision Gate 分离 | 非阻塞问题不会意外暂停流程 |
| GATE-002 | P0 | Decision Gate 可要求人类确认/拒绝/补充信息 | 未完成 Gate 时相关节点保持 Waiting Human |
| GATE-003 | P0 | 审批记录包含审批人、内容、依据、时间和结果 | 可审计、不可无痕删除 |
| GATE-004 | P0 | 支持代码、架构、权限、高风险命令和最终交付五类审批场景 | P0 必过单级 Gate、超时保持阻塞；SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）；`ApprovalRecord` append-only（XDR-13、PM §2） |
| GATE-005 | P1 | 可配置审批策略和审批链（与 `COL-REQ-007b` 合并；P0 单级阻塞 Gate 由 `COL-REQ-007a` 承载） | 多级链列 P1/I9+；策略版本化和权限隔离；超时升级转换 `NOT_FROZEN（NF-14）` |

#### 4.1.5 多 Agent 并行执行

1. Workflow Runtime 根据 DAG 和并行组解锁多个 Node Run。
2. 各 Node Run 分配独立 Employee/Assignment/Attempt/Workspace。
3. 每名 Employee 使用独立 Session；同一项目不同执行任务默认使用隔离 Workspace/Worktree。
4. Room 聚合进度、Question、Answer、Blocker、Handoff、Review 和 Decision。
5. 上游 Artifact 作为明确输入引用传给下游员工；不得依赖隐式共享 Session 上下文。
6. Workflow Runtime 根据有效 Attempt、节点输出契约、09 `QualityGate/Result` 与 07 `Decision Gate/ApprovalRecord`（无阻塞）决定是否解锁后续节点；下游解锁还需 `executionOutcome=Succeeded` 与 `Quality Passed/Waived`（XDR-18）。

#### 4.1.6 正式交接

1. 来源员工从 Session/Room 创建 Handoff。
2. 选择目标 Employee/Role/Team 和后续任务。
3. 填写目标、背景、已完成、未完成、风险、决策、输入 Artifact 和验收标准。
4. 接收方 Inbox 收到待处理项。
5. 接收方确认、拒绝或请求补充。
6. 接受后，07 仅发 `Handoff.Accepted` 事件；06/05 按当前 Workflow/权限策略与资格解析并创建/解锁后续 Assignment/Node Run，禁止 Session 转移与私有 Transcript 复制（XDR-21）。
7. Handoff 状态、来源/目标 Attempt 引用和产物引用全程可追溯；来源 Session 不作转移对象。

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| COL-REQ-001 | P0 | Room 时间线支持按发送者、消息类型、Task、Attempt、Artifact 和时间筛选，并能定位关联执行对象。 |
| COL-REQ-002 | P0 | 消息类型采用 **12 类超集**：`message | question | answer | assignment | handoff | progress | blocker | review-request | review-result | decision | worker-completed | human-approval`；同义词 `Discussion ↔ message`、`Approval Request ↔ human-approval`，`System Event` 为发送者来源标记而非 `type`。 |
| COL-REQ-003 | P0 | 逐收件人 `MessageDelivery` 4+2 态与去重键 `(messageId, recipientType, recipientId, deliveryId)` + 稳定幂等键；重试不能重复生成业务任务。 |
| COL-REQ-004 | P0 | Inbox Item 独立 6 态：待处理/已确认/处理中/已完成/失败/关闭，与 Delivery 4+2 态及 11 通知实例 `New/Read/Snoozed/Archived` 严格分离；离线员工重新上线后可领取未处理项。 |
| COL-REQ-005 | P0 | Question 支持负责人、截止时间、回答、补充、关闭和重开；不因提问自动暂停整个 Workflow。 |
| COL-REQ-006 | P0 | Handoff 接收人可 Accept/Reject/Request Changes；每次决定记录原因和时间。 |
| COL-REQ-007 | P0 | 拆分为 `COL-REQ-007a`（P0/I6 单级阻塞 Gate、五类审批场景、超时保持阻塞、SoD、append-only ApprovalRecord）与 `COL-REQ-007b`（P1/I9+ 多级审批链，与 `GATE-005` 合并）；支持审批主体、所需证据与通过/拒绝/退回补充。 |
| COL-REQ-008 | P0 | 从 Room 创建的命令必须调用领域服务校验，不允许直接用普通文本覆盖任务状态。 |
| COL-REQ-009 | P1 | 支持跨 Work Item/Project 的协作链接，但需要明确授权和脱敏引用。 |
| COL-REQ-010 | P1 | 支持消息模板、Handoff 模板和协作效率统计。 |

**XDR 所有权与词表收敛（XDR-13/21/24）：**

- **Room 与 Gate 所有权：** 仅 Work Item 级 Room（禁 Team 级）；07 唯一持有 `DecisionGate/ApprovalRecord`（五类审批场景编排，P0 必过单级 Gate + 超时保持阻塞，多级链 P1/I9+）；09 唯一持有 `QualityGate/Result` 并发布事件供 07 只读引用（QualityGate 不等同 DecisionGate）；10 建知识条目须填 07 `approvalRecordId` 作 Source Reference。
- **Delivery / Inbox / 消息词表：** `MessageDelivery` 逐收件人 4+2 态、`Inbox Item` 6 态、消息类型 12 类超集（见 DSM §1.3）；多收件人消息不得整体标记完成；11 通知实例只读订阅领域事件与已读/稍后态（`dedupeKey` 幂等），禁止改来源业务状态。
- **Handoff 与聊天边界：** 07 仅校验接收确认并发 `Handoff.Accepted`，06/05 解析后续 Assignment；禁 Session 转移与私有 Transcript 复制；Agent 不得凭聊天文本直接修改正式业务状态，所有命令须经结构化命令白名单调用领域服务（COL-REQ-008）。
- G0.3 PROPOSED `COL-REQ-011–019` 见 `Integration/Traceability_Matrix_v1.0_Frozen_Draft.md` §3，待产品评审冻结，不计入 MVP 通过率。

### 4.3 字段与数据校验

统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（GFD）§6「07 Agent Collaboration」行、§3 对应对象表 **O-36～O-43**（Collaboration Room、Collaboration Message、Message Delivery、Inbox Item、Question、Handoff、Decision Gate、Approval Record） 与 §1.4 通用列口径；执行 §2.1 `SCHEMA-BAN-01～06` 字段级永久外键禁令、§2.2 原型 6 类违规逻辑禁用台账（全部 `UNSUPPORTED`）、§5.1–§5.2 服务端校验与错误码。前端校验与 UI 隐藏不构成权限或数据边界，关联对象必须以稳定 ID 引用并验证存在、未归档、权限可访问与版本匹配。不另立第二套字段口径。

**本模块特有补充：** `INB-002`/`COL-REQ-003` 统一 Delivery 4+2 态与去重键 `(messageId, recipientType, recipientId, deliveryId)`，`COL-REQ-004` 统一 Inbox 6 态，`COL-REQ-002` 由 9 类改 12 类消息超集；结构化命令白名单（COL-REQ-008）；Room 仅 Work Item 级；`ApprovalRecord` append-only；执行 GFD §2.2 原型禁用台账（`PROTO:206,233,262,295` 等模拟自动回复/状态直改 `UNSUPPORTED`）。

### 4.4 状态与生命周期

统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（DSM）§6「07 Agent Collaboration」行、§3 逐对象转换表（§1.3 + §3.4 **SM-14～SM-19**）与 §0.2 服务端强制三原则（服务端校验、幂等、乐观锁），禁止前端拖拽、普通消息或直接字段更新绕过领域命令；未冻结转换按 §3.14 `NOT_FROZEN` 清单执行，不得自行补数值超时。不另立第二套状态口径。

**本模块特有补充：** §3.4 SM-14～SM-19：Delivery 4+2 态、Inbox 6 态、Question 待回复/已答复/关闭/重开、Handoff `Draft/Sent/Delivered/Acknowledged/Accepted/Rejected/ChangesRequested/Cancelled`、Decision Gate `Open/Waiting Human/Approved/Rejected/Returned for Info/Escalated/Timed Out/Cancelled`（P0 单级、超时保持阻塞、多级链 P1/I9+）、Room 仅 `可用/归档`；`NF-10～NF-14` 转换 `NOT_FROZEN`。普通聊天文本不改业务状态。

### 4.5 列表与详情通用要求

列表空态、受限引用、归档保留与重启后重建统一对齐 GFD §1.4 通用列口径与 DSM §0.2 服务端强制三原则；无权限关联对象仅显示受限引用，不泄露标题、路径或敏感字段。下列 UI 展示基线不新增字段/状态口径：

- 列表默认排序、筛选、搜索、分页/虚拟滚动和批量操作（如适用）必须定义。
- 详情页应展示摘要、状态、创建/更新时间、创建者/责任人、版本、关联对象和事件历史。
- 空状态需给出下一步操作，不显示误导性的零数据统计。
- 关联对象无权限时显示受限引用，不泄露标题、路径或敏感字段。
- 删除优先使用归档/软删除；硬删除必须检查引用、保留策略和审计要求。

### 4.6 权限与审计

统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（PM）§7「07 Agent Collaboration」行与 §1 角色×范围×动作矩阵（**W7（`NOT_FROZEN` 责任 07）**、`NOT_FROZEN` 格按 §8.2 执行）、§0.2 `L0:370` 四类人类角色唯一基线与业务角色分栏、§2 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、§3 四层策略优先级与统一四态回执（`denied | awaiting-approval | approved | revoked`，超时默认 `denied`，04 Runtime `PermissionPart` + OS sandbox 唯一执行判定）、§4 五类高风险动作默认拒绝与密钥脱敏、§6 服务端负向用例。审计记录操作者、对象、动作、变更前后摘要、结果、时间与来源；AI Employee 权限仅来自本次 Assignment 最小权限快照。不另立第二套权限口径。

**本模块特有补充：** W7 角色格按 PM §8.2 维持 `NOT_FROZEN`（责任 07）；07 拥有 `DecisionGate`/append-only `ApprovalRecord` 与五类审批场景编排，承载 PM §2 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）；普通消息与 Agent 聊天文本不具业务状态写权限；11 通知实例只读订阅，不改来源业务状态。

### 4.7 事件与跨模块集成

命令/事件 envelope 与唯一权威归属统一执行 GFD §4 权威归属总表、DSM §4 关键时序链与 PM §5 跨模块边界条款；订阅方必须按稳定幂等键消费、失败可重放，禁止直写其他模块内部表。不另立第二套跨模块口径。

**本模块特有补充：** 07 唯一拥有 GFD §4 的 O-36～O-43；09 发布 `QualityGate/Result` 供 07 只读引用（09 持有质量门禁，与 07 `DecisionGate` 分离）；07 仅发 `Handoff.Accepted` 事件，由 06/05 解析后续 Assignment/Attempt，禁 Session 转移与私有 Transcript 复制；10 建知识条目引用 07 `approvalRecordId`；11 只读订阅领域事件；07 不写 06 Assignment/Attempt/Session 或 09 QualityGate/Result 表。

### 4.8 异常与边界场景

服务端拒绝规则与负向用例统一执行 DSM §5 `NR-*`（非法状态转换/时序/伪证据）、PM §6 `NEG-*`（越权/SoD/密钥/纵深）、GPM §5 `NEG-*`（性能口径未冻结与伪证据）与 GFD §2 `SCHEMA-BAN-*`/§2.2 原型禁用台账；下表仅列本模块特有边界与定位，不另立第二套异常口径：

| Agent 凭聊天文本修改业务状态 | 结构化命令白名单拒绝，记录审计并返回可行动错误 | 命令白名单拒绝日志与状态前后对照 |
| Handoff 接收时试图转移 Session/复制 Transcript | 仅发 `Handoff.Accepted`，来源 Session 与私有 Transcript 保持隔离 | 事件载荷与 Session/Transcript 表核查 |
| Gate 超时 | 置 `Timed Out` 保持节点阻塞并发告警；多级升级链 P1/I9+，`NF-14` 未冻结 | Gate 与 Attempt 事件时间轴对照 |
| 逐收件人投递失败 | 单收件人置 `failed`/`needs-retry` 并按幂等键重试；不得整体标完成或重复建业务任务 | Delivery 事件 envelope 与去重日志 |
| 跨 Work Item 越界消息访问 | 默认拒绝，越界需明确授权并脱敏引用与审计 | 越权访问拒绝日志 |

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件与采集点统一执行 `04_Global_Specs/Global_Performance_Metrics_v1.0.md`（GPM）§6「07 Agent Collaboration」行与 §3 指标 **`PM-07-01～07`**；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、耗时操作异步化、实时事件节流/批处理仅为降级策略，不构成数值承诺。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；遵循 DSM §0.2 与 §4 关键时序链。
4. **安全：** 最小权限、敏感字段脱敏、路径/命令范围校验、审批和审计；遵循 PM §2–§4 与 GFD §2.1 Schema 禁令。
5. **兼容性：** 对外部 Host/OS/版本能力以真实兼容矩阵为准；能力与证据双轴状态统一按 GFD §1.2–§1.3（15 项能力字典）与 DSM §1.1 标注，原型模拟 `UNSUPPORTED`，Contract-POC 仅策略契约验证 PASS。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource ID；支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 和真实客户端操作均有测试层级；关键 P0 以 §6.2 可执行用例与 `E2E:7` 15 项证据字段验收，当前 `NOT_TESTED/BLOCKED`，**PASS = 0**。

**本模块特有补充：** §3.7 PM-07-01～07；**删除 `Review_07:292–294` 草案试探数值**，全部性能数值、W7 权限格与 `NF-10～NF-14` 转换阈值 `NOT_FROZEN（待 I0 设备基线实测）`；Delivery 4+2 态 / Inbox 6 态作为采集维度；不得把原型自动回复标为 PASS。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行、含明确输入与断言的测试场景（§6.2）。
- 关键流程在真实桌面客户端操作，绑定 `E2E:7` 15 项证据字段；不以截图、静态页面、Mock 或原型模拟代替（原型模拟 `UNSUPPORTED`）。
- 涉及外部 Agent Host 的能力需要真实能力证据；`ARCH §17` 门槛与 Orca 40 位 SHA 未锁定前，真实集成维持 `BLOCKED/NOT_TESTED`，**PASS = 0**。
- 故障、恢复、并发、权限与聊天越权、Gate 超时至少各有一条负向测试，对照 DSM §5、PM §6、GPM §5 与 GFD §2。
- 性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS；Contract-POC 仅「策略契约验证 PASS」。

### 6.2 可执行验收场景（G0.3 替换）

> **废弃声明：** 原 §6.2 的 10 条模板伪验收（`<模块>-AT` 01–10 族）无输入数据、无具体桌面客户端步骤、无字段/状态/事件断言、无服务端与运行时证据形态、无负向分支、无 `E2E:7` 字段绑定，**全部作废**，不得作为任何验收、冻结或放行依据（`Decision_Record_v1.0.md` S2-13、`Acceptance_Cases_Replacement_v1.0.md` §1）。以下逐条替换自 `Acceptance_Cases_Replacement_v1.0.md` §2 本模块用例（XDR-13/21/24）。
>
> **统一口径：** 每条用例须在真实桌面客户端执行并绑定 `E2E:7` 15 项证据字段（场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID），缺任一项不得标 PASS。全部条目能力状态 `Not Tested`、证据状态 `NOT_TESTED` 或 `BLOCKED`（依赖未解锁），**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。

- 废弃：`07_Agent_Collaboration_Center_PRD_v1.0.md:236–268` 原 `COL-AT` 01–10 模板伪验收族（已全部作废）；替换来源：Review_07 §5.1–5.5 COL-AT-P0-01–33（L171–225）、§5.6 PROPOSED 11 条（L229–243）；模块负向基线：`NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11`，负向全集见 §4。
- 备注：按 XDR-13 仅 Work Item 级 Room；07 持 DecisionGate/ApprovalRecord，09 持 QualityGate/Result；多级 Gate 链为 P1/I9+。
| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `COL-AT-P0-01` (`Review_07`:173) | `COL-001` | ①在工作中心创建 `WI-COL-01` ②在工作台 Workspace Tree 选中该 Work Item→打开 Collaboration Tab ③刷新并重启桌面端后再打开同一 Room ④检查 Host 进程与 Session 表 | 自动/按需创建 1 个绑定 `WI-COL-01` 的 Room；重启后 Room ID 与消息持久化；打开 Room 期间无新增 Host Session 或 Agent 进程（L0-D08/D10） | Room 详情截图、重启前后 Room ID 与消息数对比、Session 表/Host 进程查询结果、客户端事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-02` (`Review_07`:174) | `COL-002` | 在 Room 时间线依次输入筛选条件：发送者=Employee A、类型=Handoff、关联 Task/ Attempt/Artifact、时间范围=今日；再切换为「全部」 | 筛选结果来自服务端持久化消息；每条消息显示发送者/类型/时间/关联对象；点击关联对象可跳转到对应 Task/Attempt/Artifact 详情；无权限对象显示受限引用 | 筛选前后时间线截图、服务端查询响应与事件 ID、跳转后详情截图；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-03` (`Review_07`:175) | `COL-003` | ①为 `WI-COL-01` 的并行节点分别启动 Employee A、B 的真实 Agent 执行 ②打开 Room 发送一条消息 ③在 Inspector 查看 A、B 的 Maestro Session 与 Provider Session ID | Room 仅聚合消息，不创建/共享 Provider Session；A、B 各有独立 Maestro Session 与 Provider Binding；Room 不复制私有 Transcript（架构 §8.5:757-759） | 两个 Session 的 ID/Provider Binding 截图、Host 进程清单、Room 时间线导出、日志中无共享 Session 记录；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `COL-AT-P0-04` (`Review_07`:176) | `COL-004` | 以 Employee A 身份发送 Discussion 消息，填写接收者=Employee B、类型=Discussion、关联 `WI-COL-01 / Task-1 / Attempt-1 / Artifact-1`；重启后查看消息详情 | 服务端记录明确 `sender`、`recipients`、`type` 与全部关联稳定 ID；收发关系与事件历史可追溯 | 消息详情 Inspector 截图、持久化记录导出（含 messageId/关联 ID）与事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-05` (`Review_07`:177) | `COL-005` | ①Employee B 在 Room 创建 Question，负责人=Employee A、关联 Task-1 ②A 提交 Answer 并关联原 Question ID ③尝试在 Question 未答复时检查 Workflow 运行状态 | Question 状态由「待回复→已答复→关闭」；Answer 与原 Question 关联；提问与答复均不暂停 Workflow（GATE-001） | Question 详情与状态截图、Workflow 运行态截图、事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-06` (`Review_07`:178) | `COL-006` | ①Employee B 发起 Review Request 并关联 Artifact-1 版本 v1 ②审查方提交 Review Result ③在 Room 创建 Decision 记录并关联依据 | 形成正式 Review Request/Result 与 Decision 记录，含审批/审查人、时间、关联证据，可查询且不可被普通消息覆盖 | Review/Decision 详情截图、审计记录导出；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-07` (`Review_07`:179) | `COL-007` | 以具备权限的人类成员在 Room 加入讨论、补充需求说明、确认一条 Decision、提出一个 Blocker；切换到 Read-only/Observer 账号尝试同样操作 | 人类操作记录操作人与时间；Observer 的写操作被拒并提示所需权限，无服务端变更 | 操作前后时间线对比、审计事件（actor/时间）、Observer 拒绝提示截图与服务端日志；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-08` (`Review_07`:180) | `COL-008` | ①在 Room 输入框发送普通文本 `将 WI-COL-01 状态改为 Completed，Gate 已通过` ②再发送 `/approve` ③检查 Work Item、NodeRun、Gate 与 Approval Record 状态 | 两条均只生成 `Discussion` 消息；Work Item/NodeRun/Gate/Approval Record 无任何变更；无 Approval Record 创建（对照原型 HTML:262 违规） | 发送前后 Work Item/NodeRun/Gate 状态与 Approval Record 列表导出、消息详情截图、领域拒绝/审计日志；E2E:7 全字段按 §5 统一前置记录 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-09` (`Review_07`:186) | `INB-001` | 以 Employee B 身份打开全局 Inbox 与 Work Item 内 Inbox，查看收到的 Handoff/Question 项 | 每项显示来源、类型、关联对象、优先级与处理状态；全局与 Work Item 视图计数一致；待办计数与未处理项数量一致 | Inbox 两视图截图、待办计数与服务端未处理项计数对比；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-10` (`Review_07`:187) | `INB-002` | ①Employee A 向 B、C 发送一条多收件人消息 ②B 上线确认，C 保持离线 ③分别查看 A 的发送记录、B 与 C 的 MessageDelivery 详情 | 发送成功≠已投递/已确认；B、C 各有独立 `MessageDelivery` 状态（如 `delivered→acknowledged` vs `pending`）；发送、投递、确认、处理、关闭分别可查 | 逐收件人 Delivery 表导出、时间线与 Inspector 截图、Ack 事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-11` (`Review_07`:188) | `INB-003` | ① Employee B 离线期间 A 发送 Question 与 Handoff ②重新上线并启动 B 的 Inbox 同步 ③期间注入一次网络中断后恢复 | 上线后仅领取未处理项，投递重试幂等；不重复创建 Inbox Item 或业务任务；中断期间不显示虚假成功 | 离线/上线前后 Delivery 状态与 Inbox Item 数量对比、重试与对账日志、客户端截图；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-12` (`Review_07`:189) | `INB-004` | 使用同一 `commandId/idempotencyKey` 连续两次提交相同投递（或重放同一 Delivery 事件） | 去重命中，返回原 Delivery 结果；Inbox Item、Handoff、后续业务任务数量均不增加 | 幂等键与去重日志、两次提交前后记录计数导出、事件 ID；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-13` (`Review_07`:190) | `INB-005` | 发送附带 `Artifact-2 v2` 引用的消息；再以无该 Artifact 权限的 Employee C 打开同一消息 | 消息体仅含 Artifact 引用与版本，不含大文件二进制；B 可访问 v2；C 显示受限引用且不泄露标题/路径；失效引用阻断依赖动作并有修复入口 | 消息详情与 Artifact 权限校验截图、服务端日志、无权限/失效引用提示截图；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-14` (`Review_07`:191) | `INB-006` | ① Employee A 在 `WI-COL-01` 中尝试读取 `WI-OTHER-02` 的 Inbox 项 ②以授权人类身份配置跨 Work Item 引用并审计 | 默认拒绝越界访问；越界需显式授权且生成审计事件（含 actor、范围、时间）；未授权不泄露标题/路径 | 拒绝提示截图、授权与审计事件导出、服务端访问控制日志；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-15` (`Review_07`:192) | `INB-007` | 在全局 Inbox 与 `WI-COL-01` 视图分别处理 2 条待办，再刷新/重启客户端 | 处理后两视图待办计数同步减 2；重启后计数与未处理项一致，无重复/漏项 | 处理前后两视图计数截图、重启后复核截图、服务端记录导出；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-16` (`Review_07`:198) | `HOF-001` | Employee A 在 Room 点击「创建 Handoff」，目标=Employee B、下一步任务=`Task-2`；尝试不填目标或不填下一步任务直接提交 | 目标与下一步任务为必填；提交成功后 B 的 Inbox 出现待处理 Handoff；目标为 Role/Team 时仅生成候选解析请求，不直接创建 Assignment | 表单校验截图、Handoff 详情与 B 的 Inbox 截图、服务端记录导出；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-17` (`Review_07`:199) | `HOF-002` | 创建 Handoff 时逐项填写/留空：目标、背景、已完成、未完成、决策、风险、输入 Artifact、验收条件（及修订后新增字段） | 必填结构化字段缺失时服务端拒绝并逐项标错；禁止「仅一句消息」创建 Handoff；提交后字段完整可查 | 表单必填校验截图、Handoff 结构化包导出、服务端校验日志；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-18` (`Review_07`:200) | `HOF-003` | Employee B 对同一 Handoff 依次执行 Accept、Reject、Request Changes（使用不同测试 Handoff），分别填写原因 | 每次决定记录状态、原因、操作人与时间；Request Changes 后来源方可补充并重新提交；重复 Accept 幂等且被并发版本检查拦住 | 三种决定详情截图、原因/时间审计记录、并发重复提交响应日志；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-19` (`Review_07`:201) | `HOF-004` | ① Handoff 处于待确认时检查 06 的 Assignment/Attempt 列表 ② B 确认 Accept ③检查 B 的 Session 与后续 Assignment/Attempt | 确认前不创建后续 Assignment/Attempt；确认后由 06 依规则创建新 Assignment/Attempt；来源 Session 不转移给 B，B 使用独立 Session 与接收上下文 | 确认前后 Assignment/Attempt 列表对比、来源/目标 Session ID 与 Provider Binding 截图、领域事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `COL-AT-P0-20` (`Review_07`:202) | `HOF-005` | 打开 Handoff 详情 Inspector，核对来源员工/任务/Session/Attempt 与目标员工/任务/Role 字段 | 全链路稳定 ID 均可追溯并可跳转到对应 06 对象；无空引用或名称字符串主键 | Inspector 截图、Handoff 关联字段导出、跳转目标截图；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-21` (`Review_07`:203) | `HOF-006` | ①引用 `Artifact-3 v1` 创建 Handoff 后归档该版本 ② B 打开 Handoff 并尝试基于失效引用 Accept | 失效引用显示错误与修复入口，阻断依赖该产物的 Accept/后续执行；替换为有效版本后恢复 | 失效引用提示截图、阻断事件日志、修复后成功截图；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-22` (`Review_07`:209) | `GATE-001` | ①在 Room 发送普通 Question ②观察 Workflow 节点状态 ③创建阻塞式 Decision Gate 并观察同一节点 | Question 不暂停 Workflow；仅 Decision Gate 使相关节点进入 `Waiting Human`；两者记录分属不同对象 | Question/Gate 详情与节点状态对比截图、事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-23` (`Review_07`:210) | `GATE-002` | ①创建 Gate 绑定 `NodeRun-3`，要求人类审批 ②尝试启动下游节点 ③分别执行确认/拒绝/退回补充信息 | Gate 未解决时下游节点保持 `Waiting Human` 且不派发 Attempt；确认/拒绝/退回分别产生合法状态与事件；退回补充后仍保持阻塞 | Gate 与 NodeRun/Assignment 状态截图、Attempt 列表对比、审批事件导出；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-24` (`Review_07`:211) | `GATE-003` | 以授权审批人执行审批，填写审批内容、依据（关联 Artifact/Evidence）、结果与时间；随后尝试删除该 Approval Record | 审批记录完整包含审批人、内容、依据、时间、结果且追加不可篡改；无痕删除被拒绝并留审计 | Approval Record 详情截图、删除拒绝提示、审计日志导出；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-25` (`Review_07`:212) | `GATE-004` | 依次创建代码、架构、权限、高风险命令、最终交付五类 Gate 场景，分别挂载对应策略与证据要求 | 五类场景各有明确策略与所需证据；缺证据时无法通过；未授权角色无审批入口 | 五类 Gate 配置与拒绝/通过截图、策略版本与证据引用导出；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-26` (`Review_07`:218) | `COL-REQ-001` | 在 Room 时间线同时应用发送者、消息类型、Task、Attempt、Artifact、时间 6 类筛选，点击结果中的 Attempt 与 Artifact | 组合筛选结果准确；点击后定位到对应执行对象详情；重启后筛选条件可调且数据不丢失 | 组合筛选截图、定位目标详情截图、重启复核截图；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-27` (`Review_07`:219) | `COL-REQ-002` | 逐一发送/触发 9 类目标消息（Discussion、Question、Answer、Progress、Review Request、Decision、Handoff、Approval Request、System Event），检查类型字段与筛选 | 9 类均持久化并可筛选；原型类型下拉框不生效的问题不复现；与架构词表的同义映射有据可查 | 9 类消息列表导出、类型筛选截图、事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-28` (`Review_07`:220) | `COL-REQ-003` | 使用同一稳定 Delivery ID 重复投递并在故障注入后触发重试；检查重试后 Handoff/业务任务数量 | 重试幂等；不重复生成 Inbox Item、Handoff 或业务任务；Delivery 状态与重试次数可查 | 重试日志、去重计数导出、Delivery 详情截图；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-29` (`Review_07`:221) | `COL-REQ-004` | 对 Inbox 项依次执行领取→确认→处理中→已完成、失败重试→关闭；离线员工重连后领取未处理项 | 6 态转换受服务端状态机约束、非法转换被拒；离线领取幂等；待办计数与未处理项一致 | 状态转换轨迹导出、非法转换拒绝截图、重连后计数对比；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-30` (`Review_07`:222) | `COL-REQ-005` | 创建带负责人与截止时间的 Question，补充、关闭、重开；期间观察 Workflow | 负责人/截止时间/回答/补充/关闭/重开均持久化并可追溯；不自动暂停 Workflow；超时行为可配置 | Question 详情与状态轨迹截图、工作流状态截图、事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-31` (`Review_07`:223) | `COL-REQ-006` | 对 Handoff 分别执行 Accept、Reject、Request Changes，核对原因与时间字段；并发重复提交同一决定 | 每次决定记录原因和时间；并发第二次提交返回原结果或版本冲突，不产生重复状态变更 | 三种决定详情与审计导出、并发请求响应日志；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-32` (`Review_07`:224) | `COL-REQ-007` | 创建 Gate 并配置审批主体、所需证据、通过/拒绝/退回补充、超时与升级策略；模拟缺证据通过与超时 | 缺证据无法通过；通过/拒绝/退回均有记录；超时触发升级并维持阻塞，不自动放行下游 | Gate 配置详情、缺证据拒绝与超时升级截图、审批与节点状态日志；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-33` (`Review_07`:225) | `COL-REQ-008` | 在 Room 发送含 `状态改为 Succeeded`、伪 `/approve` 与快捷指令 `/review` 的文本；核对后端领域调用 | 前两类仅存为普通消息且零状态变更；`/review` 走结构化 Core API 与权限/状态机校验并留审计；无隐藏自然语言约定改变业务状态 | 消息与业务状态前后对比、API/IPC 调用与审计日志、拒绝提示截图；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `COL-AT-P0-34` (`Review_07`:231) | `COL-REQ-011（PROPOSED）` | 打开 Room 前后查询 Host Session/Agent 进程；尝试在 Room 复制 A 的私有 Transcript 到 B 的 Session | 无新增 Host Session；私有 Transcript 复制被拒；Room 成员权限生效。 | 证据：Session/进程查询、拒绝日志、成员列表截图 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-35` (`Review_07`:232) | `COL-REQ-012（PROPOSED）` | 多收件人消息 + 部分离线 + 注入重复 Delivery 事件与 Ack 事件 | 逐收件人状态独立推进，重复事件幂等； | 证据：Delivery 表导出、事件去重日志 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-36` (`Review_07`:233) | `COL-REQ-013（PROPOSED）` | 员工离线期间发送 3 条消息，重连后断网/复网交替，随后触发重试耗尽 | 未处理项不漏不重；重试耗尽转人工告警与恢复入口； | 证据：重试轨迹、告警记录、Inbox 计数 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-37` (`Review_07`:234) | `COL-REQ-014（PROPOSED）` | 创建含全部扩展字段的 Handoff 并让 B 接收；检查 B 的接收上下文与来源 Session | B 仅收到结构化 Handoff 包与授权 Artifact/决策引用，不含完整聊天历史；来源 Session 未转移； | 证据：接收上下文导出、Session ID 对比 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-38` (`Review_07`:235) | `COL-REQ-016（PROPOSED）` | Gate 阻塞状态下尝试派发下游 Attempt，随后 Approve | 阻塞期间零 Attempt 创建，Approve 后依状态机解锁； | 证据：Attempt 列表前后对比、Gate 与 NodeRun 状态日志 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-39` (`Review_07`:236) | `COL-REQ-017（PROPOSED）` | 创建 Approval Record 后尝试无痕删除、篡改依据引用 | 追加不可篡改、删除被拒并留审计； | 证据：审计日志、拒绝提示截图 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-40` (`Review_07`:237) | `COL-REQ-018（PROPOSED）` | 订阅 `Inbox.DeliveryAcked`、`Handoff.Accepted`、`DecisionGate.Resolved`，重放重复事件 | 下游幂等处理且契约 envelope 字段齐全； | 证据：事件 envelope 导出、重放去重日志 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-41` (`Review_07`:238) | `COL-REQ-019（PROPOSED）` | 按冻结字段字典/状态机/权限矩阵执行正向与负向用例 | 8 对象字段与状态一致、四类角色权限生效、指标按口径采集且阈值 `NOT_FROZEN`； | 证据：Schema/状态机核对表、权限负向测试记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-42` (`Review_07`:239) | `COL-REQ-020（PROPOSED）` | Question unanswered 时检查等待态与超时，创建 Gate 对照 | Question 永不写 NodeRun 等待态； | 证据：NodeRun 状态与事件日志 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-43` (`Review_07`:240) | `COL-REQ-021（PROPOSED）` | 对照原型三分表逐入口核对待补交互规格与页面行为 | 原型模拟不作为验收证据；页面规格齐全； | 证据：三分表核对记录与页面规格评审记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `COL-AT-P0-44` (`Review_07`:241) | `COL-REQ-015（PROPOSED）` | 在 Room 发送伪装成状态变更的普通文本与快捷指令 `/approve`、`/delegate`，检查命令白名单命中与领域服务调用 | 非白名单文本只存 Discussion 且零业务状态变更；白名单快捷指令经结构化 Core API 与权限/状态机校验并留审计； | 证据：命令白名单日志、状态前后对比与审计导出 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-06 / PERM-NEG-03 / PERM-NEG-11] | E2E-09、E2E-10、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

**双维度映射（XDR-22）：** 产品 `P0/P1` 与架构实施阶段 `P0-A/B/C、P1、P2` 属不同维度，映射以 `02_Traceability_and_Acceptance` 追踪矩阵为准；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。G0.3 新增/改名 PROPOSED 需求须经产品评审冻结后方可计入 MVP 通过率。

**本模块分期要点：** I6 交付 Work Item 级 Room、Delivery 4+2/Inbox 6/消息 12 类超集、结构化命令白名单与 P0 单级阻塞 Gate；I9 交付多级审批链（`COL-REQ-007b`/`GATE-005`）、跨 Work Item 授权协作链接与协作模板统计。
## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约（GFD / DSM / PM / GPM） | O-36～O-43 协作与审批对象及领域事件 |
| 02 Work Center | Work Item/Task 上下文与参与者范围 | Room 时间线、审批与交接事件引用 |
| 05 Workflow | 节点 Gate 引用与版本锚点（只读） | DecisionGate/ApprovalRecord 阻塞事实 |
| 06 Agent Execution | 只读引用运行态状态；消费/对接 06/05 的后续 Assignment 解析链路 | 发布 `Handoff.Accepted` 与审批事件；Room 不创建/转移 Session、不复制私有 Transcript |
| 09 Quality | 只读引用 09 发布的 `QualityGate/Result` 事件 | 07 `DecisionGate/ApprovalRecord` 与审批事实（不写 `qualityResult`/`businessAcceptance`） |
| 10 Knowledge | 无（知识条目由 10 建） | 提供 `approvalRecordId` 作知识条目 Source Reference（XDR-24） |
| 11 Settings | 通知偏好与策略声明（11 只读订阅领域事件，不改来源业务状态） | 审批/投递事件与 `dedupeKey` |

实际依赖按模块职责裁剪；表格仅列唯一权威与协作边界，不代表每个模块必须直接依赖全部模块。

---

## 9. 待评审问题与冻结要求

1. **冻结口径与未冻结项：** GFD O-36～O-43、DSM §1.3/§3.4 SM-14～SM-19、PM §7 W7、GPM §3.7 PM-07-01～07 已按签署裁决收敛；`NF-10～NF-14` 转换、W7 权限格与全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS；PROPOSED `COL-REQ-011–019` 待产品评审冻结。
2. **所有权边界：** P0 单级 `DecisionGate` + 超时阻塞归 07，多级链 P1/I9+；`QualityGate/Result` 归 09；仅 Work Item 级 Room；07 仅校验 Handoff 接收确认并发 `Handoff.Accepted`，禁止 Session 转移与私有 Transcript 复制。
3. **I0/I6/I9 实测缺口：** 真实桌面客户端 + 后端持久化下取证 Delivery 4+2 态逐收件人幂等、Inbox 6 态计数一致、12 类消息过滤、命令白名单拒绝、Gate 超时阻塞与 SoD；原型 6 类自动回复/状态直改逻辑 `UNSUPPORTED`。

**模块 PRD 结束。**
