# 06 Agent Execution Management — 模块详细 PRD（L1）

> **G0.3 修订声明**｜依据 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，L0 决策变更 0）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`Global_State_Machines_v1.0.md`、`Global_Permission_Matrix_v1.0.md`、`Global_Performance_Metrics_v1.0.md`（下称 GFD / DSM / PM / GPM）及 `TextFix/Architecture_and_L1_Text_Patch_v1.0.md`、`Integration/ID_Authority_Mapping_v1.0.md`、`Acceptance/Acceptance_Cases_Replacement_v1.0.md` 对本模块（XDR-02 / XDR-04 / XDR-12 / XDR-18 / XDR-19）精准修订。
>
> - 状态：文本层规格与契约口径 **FROZEN**；运行层全部目标能力 **NOT_TESTED / BLOCKED**，**PASS = 0**；原型模拟一律 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS。
> - Orca 上游仅核实 7 位短 SHA、完整 40 位 SHA 未锁定；`ARCH §17` 门槛未全绿前，真实 Adapter / PTY / CLI / 远端 Git 集成一律 `BLOCKED/NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。
> - 性能仅冻结口径（分子/分母/窗口/排除条件/采集点），全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`；验收以 §6.2 可执行用例与 `E2E:7` 15 项证据字段为准。
> - ID 归属：`ASN-*`、`SES-*`、`OBS-*`、`EX-REQ-*` 与由 05 整体移交的 `WFR-001–011` 唯一权威均归 06；06 唯一写 `executionOutcome`，09 写 `qualityResult`/`businessAcceptance`，禁止单一 `completed`。

**文档版本：** v1.0  
**状态：** G0.3 精准修订（文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 06 / EX

---

## 1. 模块定位

负责工作流节点从 Ready 到真实 Agent 执行、会话维护、事件同步、暂停/恢复/取消、失败处理和结果提交的全生命周期。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责（定义+运行态唯一权威，GFD §3.5 O-28～O-35）：** Execution Plan Snapshot、Workflow Run/Node Run（含由 05 整体移交的 `WFR-001–011`，XDR-04）、Assignment、Preflight、Attempt、Stale-Attempt Fence、Maestro Session、Host Session Binding、执行事件、中断/恢复与 `executionOutcome`（XDR-18）。

**本模块拥有的主要领域对象：** Execution Plan Runtime Snapshot、Workflow Run、Node Run、Execution Assignment（唯一持有不可变 CLI/Runtime/权限快照）、Execution Attempt（`attemptId + fenceToken`）、Maestro Session（绑 `Employee × Work Item × Workspace × 安全上下文`）、Host Session Binding、Execution Event。

**明确不负责：** Employee/Role/Team 定义、Agent Host 推理引擎、Collaboration Room 内容、Git 仓库数据的权威存储。

### 1.3 用户与使用角色

项目负责人、研发负责人、被分配员工对应的资源操作者、运行时管理员、QA/观察者。

### 1.4 入口与页面结构

Workflow Run 视图；Node Run 详情；Assignment Preflight；执行分配弹窗；Agent Session Workspace；Session 历史；Execution Center；恢复/重试对话框。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

唯一合法时序（XDR-02/04/12、DSM §4.1）：① Work Item 确认仅保存 Revision + Team/Workflow Snapshot + Execution Plan（**不建 Run/Session**）→ ② 人类显式启动 Execution Plan，06 创建 Workflow Run（Pending）并调度满足依赖的 Node Run→Ready → ③ Node Run Ready → 03 只读资格匹配、02 展示与人工调整（多候选不静默锁定）→ Preflight 匹配工具能力（仅在 04/06 Preflight）→ Preflight Passed → Assignment Locked → 分配 `attemptId + fenceToken` → ④ 创建/唤醒 Maestro Session 与 Provider Session / Host Session Binding → ⑤ LaunchAttempt → Attempt Running → Node Run Running → 写 `executionOutcome=Running`；09 独立写 `qualityResult`/`businessAcceptance`，07 独立判定 Decision Gate，下游解锁唯一条件 `Succeeded AND Quality Passed/Waived AND 无阻塞 Decision Gate`。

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

### 2.3 Session 触发边界与 Chat 空态（XDR-02 / XDR-12）

- **Prepared 禁建 Session：** Session 仅在 `Preflight Passed → Assignment Locked → attemptId + fenceToken → 创建/唤醒 Maestro Session + Provider Session → LaunchAttempt` 之后创建/唤醒；Workflow 创建、Execution Plan 确认、Assignment Prepared 阶段零 Session/CLI 进程。Session 创建失败时 Attempt 记 `Failed/Blocked`，不产生孤儿 Host Session。
- **不做临时对话：** 不做人类与员工直接临时对话（XDR-02 签署关注项 3）；员工 Chat Tab 无有效 Assignment/Attempt 时显示空态与「执行分配」入口，前端禁止生成 `maestro_session_...` 或任何 Session ID。
- **Session 作用域：** Maestro Session 绑定 `Employee × Work Item × Workspace × 安全上下文`，可跨 Attempt/跨 Provider 复用；Provider Session ID 不作全局员工 ID（XDR-12），Host Session Binding 追加历史。
- **Assignment 仅资源快照：** 运行态归 Attempt；重新分配建新 Assignment 并 Fence 旧 Attempt，旧 Attempt 迟到事件只入历史/审计。
- **Pause 与 Interrupt 分离：** `Pause Dispatch` 属领域层调度冻结，不依赖 Host 能力；`Interrupt/Cancel Attempt` 属 Host 能力门控，需 `terminationProof`（`terminated | not-found | unknown`），禁止把发 kill 信号谎报为进程树退出。原生 Resume 仅实测 `resume=Supported` 组合验收，不支持时新建 Provider Binding + 新 Attempt 并标 `Reconstructed = true`。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `EX-REQ-NNN` 编号。

**旧标题→新标题映射（B-06）：** 原 `### 5.6.1 Assignment` → `#### 4.1.1 Assignment`；原 `## 5.7 Employee Session 与 Agent Session Workspace` → `#### 4.1.2 Employee Session 与 Agent Session Workspace`；原 `## 5.9 执行监控与事件中心` → `#### 4.1.3 执行监控与事件中心`；原 `## 6.3 节点 Ready 与执行资源分配` → `#### 4.1.4 节点 Ready 与执行资源分配`；原 `## 6.7 执行中断与恢复` → `#### 4.1.5 执行中断与恢复`；新增 `#### 4.1.6` 承接由 05 移交的 `WFR-001–011`。旧编号仅作历史别名，需求 ID 不变。

#### 4.1.1 Assignment

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ASN-001 | P0 | Node Run Ready 后进入 Assignment 准备流程 | 不在 Workflow 创建时提前锁定 CLI |
| ASN-002 | P0 | 分配面板展示候选 Employee、Role Match、占用状态和备选员工 | 用户可理解选择理由 |
| ASN-003 | P0 | 用户选择具体 Agent Installation、Runtime Node 和交互 Surface | 只显示符合能力和权限要求的资源 |
| ASN-004 | P0 | Assignment 配置 Workspace、路径授权、输入 Artifact、工具权限和验收条件 | 形成可审查的环境/权限快照 |
| ASN-005 | P0 | 状态支持 Draft/Prepared/Preflight/Blocked/Locked/Released/Superseded（7 态，仅资源快照生命周期） | 每次转换有条件和审计；删除与 Attempt 重叠的 Running/Failed/Cancelled（DSM §1.4/§3.2） |
| ASN-006 | P0 | Prepared 阶段可调整 Employee、CLI、Runtime、Workspace 和权限 | 尚未启动时调整不产生 Session、不创建 Host/CLI 进程（XDR-02） |
| ASN-007 | P0 | Start 前执行 Preflight，检查 CLI 健康、权限、路径、依赖、工作目录、Session 能力 | Blocker 阻止启动，Warning 需确认 |
| ASN-008 | P0 | Preflight 通过后锁定 Assignment，分配 `attemptId + fenceToken` 创建 Attempt 并派发 | 仅此后创建/唤醒 Maestro Session 与 Provider Session 再 LaunchAttempt；同一 Assignment 重复点击不会创建重复执行（XDR-12） |
| ASN-009 | P0 | Assignment 保存 Employee/CLI/Runtime/Workspace/Permission/Capability 快照（含 CLI Fingerprint、Adapter/协议版本、能力快照版本、`policyVersion/snapshotHash`） | 唯一持有不可变快照（SCHEMA-BAN-01～04）；后续资源变化不追溯改变本次 Attempt；04 Runtime `PermissionPart` + OS sandbox 为唯一执行判定 |
| ASN-010 | P0 | 执行中允许有权限的用户暂停、取消、重新分配或补充指令 | `Pause Dispatch` 与 `Interrupt/Cancel Attempt`（需 termination proof）分离；重新分配建新 Assignment 并 Fence 旧 Attempt；操作反馈与真实 Host 状态一致 |

#### 4.1.2 Employee Session 与 Agent Session Workspace

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| SES-001 | P0 | 仅在 `Preflight Passed → Assignment Locked → attemptId + fenceToken` 后按需创建/唤醒 Maestro Session 与 Provider Session | 创建员工/工作流/计划、Assignment Prepared 阶段零 Session/CLI 进程；Chat 无有效 Assignment/Attempt 显示空态（XDR-02/12） |
| SES-002 | P0 | 持久化 Maestro Session ID 和 Provider Session Binding（追加历史） | 关闭 UI 后可查询逻辑 Session 和外部映射；Provider Session ID 不作全局员工 ID（XDR-12） |
| SES-003 | P0 | 一个 Employee 可有多个不同 Work Item/Assignment 的独立 Session | 上下文与 Workspace 安全隔离 |
| SES-004 | P0 | Session 列表支持按 Employee、Project、Work Item、状态、Host 筛选 | 搜索和导航能定位来源 |
| SES-005 | P0 | Session 状态至少表达 Creating、Running、Idle、Needs Input、Stopped、Lost、Completed、Failed + Needs Reconcile | 不把 Lost/Unknown 显示为 Running；`reconstructing` 入/出转换 `NOT_FROZEN`（NF-05） |
| SES-006 | P0 | 支持流式响应或终端输出 | 断线后可按事件游标补拉；不重复显示消息 |
| SES-007 | P0 | 展示公开工具调用、命令、文件变化和执行状态 | 不采集私有推理链 |
| SES-008 | P0 | 用户可向运行中的员工补充指令、暂停、恢复或取消（以 Host 能力为准） | 未支持动作禁用并说明限制 |
| SES-009 | P0 | 支持查看相关 Terminal、Diff、Artifact 和运行日志 | 所有视图关联同一 Session/Attempt |
| SES-010 | P0 | Session/Host 中断时明确显示恢复能力和状态 | 仅同 Provider + 同 CLI Fingerprint + 原 Binding 有效 + Adapter `resume=Supported`（实测 PASS）组合原生 Resume；否则 `Reconstructed=true` + 新 Provider Binding + 新 Attempt |
| SES-011 | P0 | 恢复/重启使用新的 Attempt 记录或明确恢复链路 | 不覆盖既有执行记录 |
| SES-012 | P0 | 真实 Host 不支持 Resume 时，允许用 Artifact/摘要/事件重建新上下文 | 明确标记 `Reconstructed = true`，不冒充原 Session Resume；未实测组合 `NOT_TESTED`，不支持 `UNSUPPORTED` |
| SES-013 | P1 | Session Fork、跨 Host 迁移和更丰富 Transcript 管理 | 以 Adapter 实测能力为前提 |

#### 4.1.3 执行监控与事件中心

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| OBS-001 | P0 | 提供 Execution Center 汇总 Workflow Run、Node Run、Employee、CLI、Attempt 和状态 | 数据来自持久化运行状态 |
| OBS-002 | P0 | 展示每个员工正在执行的任务、当前阶段、最近公开活动和阻塞原因 | 不把模型内部私有推理显示为活动 |
| OBS-003 | P0 | 展示执行时间线和状态变更 | 每条事件可打开来源对象 |
| OBS-004 | P0 | 日志/事件支持按 Project、Work Item、Workflow Run、Employee、Session、Attempt、Runtime 筛选 | 过滤结果保留来源标识 |
| OBS-005 | P0 | 展示超时、退出码、断连、取消结果、权限请求和失败诊断 | 不确定状态需标为 Unknown/Needs Reconcile |
| OBS-006 | P0 | 应用刷新后可以恢复事件列表与当前状态 | 使用持久化事件游标补拉 |
| OBS-007 | P0 | 旧 Attempt 事件不能覆盖当前 Attempt 状态 | 迟到事件仅记入历史/审计 |
| OBS-008 | P0 | 支持手动重试、恢复、重新分配和人工接管 | 每次操作产生事件和新的 Attempt/Assignment 记录 |
| OBS-009 | P1 | 运行效率、成功率、失败原因、等待时长和资源使用统计 | 指标口径明确且可导出 |

#### 4.1.4 节点 Ready 与执行资源分配

1. 依赖满足后，Workflow Runtime 将 Node Run 置为 Ready。
2. Scheduler 根据 Node Executor Plan 查找符合资格的 Employee，并检查启用状态、租约和容量。
3. 用户从 Workflow Node Inspector 点击“分配执行资源”，打开 Assignment 弹窗，选择 Employee、Agent CLI Installation、Runtime Node 和 Workspace；交互 Surface、输入 Artifact、权限范围和 Preflight 当前未在 v2 原型中呈现，属于 GAP-UI-05。
4. 展示 Agent 能力匹配：必需能力、已验证能力、不支持/未验证能力和风险提示。
5. 用户保存 Prepared Assignment；仍可更换执行人/CLI/目录/权限。
6. 点击 Start 后执行 Preflight；Blocker 必须修复，Warning 可按策略由有权限者确认。
7. Preflight 通过后锁定 Assignment，分配 `attemptId + fenceToken` 写入 `NodeRun.currentAttemptId`，再创建/唤醒 Maestro Session 与 Provider Session Host Session Binding，最后 LaunchAttempt 进入 Running（XDR-02/12 强制时序）。
8. 显示当前 Attempt、Session 和执行状态；重复点击 Start 不得重复派发。

#### 4.1.5 执行中断与恢复

1. Runtime/Host/Daemon 报告退出、断连、超时或不确定状态。
2. 系统持久化 Assignment、Attempt、Session Binding、最后 Event Cursor、Checkpoint 和 Artifact References。
3. UI 显示状态为 Interrupted、Lost、Unknown 或 Recovering，不伪装为 Running。
4. 仅同 Provider、同 CLI Fingerprint、原 Binding 有效且 Adapter `resume=Supported` 有真实实测 PASS 时尝试原生 Resume。
5. 若不支持 Resume，或更换 CLI/Host，则保留 Maestro Session 逻辑身份，建立新 Provider Binding 和新 Attempt，使用摘要/Artifact/事件重建上下文并标 `Reconstructed = true`；`Interrupt/Cancel Attempt` 须取得 `terminationProof`。
6. 恢复后执行输出校验与依赖判断；恢复失败允许人工重试、改派或终止。
7. 旧 Attempt 迟到消息只追加审计，不能覆盖新 Attempt 状态。

#### 4.1.6 由 05 移交的运行态继承需求（`WFR-001–011`，唯一权威 06）

按 `XDR-04` / `S1-5`，原 05 §5.5.2 的 `WFR-001–011` 整体移交 06 唯一拥有与验收；05 仅只读引用 `workflowVersionId` 与 `contentHash`。下表为历史别名映射与运行态承接（对应 G0.3 PROPOSED `EX-REQ-013–020`，见矩阵冻结稿 §3，待产品评审冻结）：

| ID（历史别名） | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WFR-001 | P0 | 从 Work Item Execution Plan 创建 Workflow Run | Run 保存模板/团队/计划的不可变快照 |
| WFR-002 | P0 | 节点依赖满足后自动进入 Ready | 不满足依赖不能提前运行 |
| WFR-003 | P0 | 并行节点可并发执行，汇合节点等待全部必需输入 | 运行状态和事件顺序可追踪 |
| WFR-004 | P0 | 支持暂停、恢复、取消、重试和失败处理 | 操作受状态机和权限控制 |
| WFR-005 | P0 | 支持人工审批节点 | 审批未通过/未完成时下游保持等待（Gate/ApprovalRecord 归 07） |
| WFR-006 | P0 | 支持 Condition 分支 | 分支条件有版本、输入和结果记录 |
| WFR-007 | P0 | 支持节点输入输出 Artifact 和结构化数据 | 下游可引用上游产物版本 |
| WFR-008 | P0 | Workflow Run/Node Run 在应用刷新或重启后可重建 | 不依赖前端内存状态 |
| WFR-009 | P0 | 节点失败、超时、取消、阻塞和未知结果有明确状态 | 不将 unknown 归并为 failed 或 succeeded |
| WFR-010 | P0 | 每次节点真实执行都有 Attempt | 旧 Attempt 迟到事件不能覆盖当前有效 Attempt |
| WFR-011 | P1 | 事件触发流程、动态拆解和自动返工 | 可停用、版本化、审计和防重 |

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| EX-REQ-001 | P0 | Node Run 状态机至少区分 Pending/Waiting Dependencies/Ready/Waiting Assignment/Assigned/Running/Waiting Human/Blocked/Succeeded/Failed/Cancelled/Unknown。 |
| EX-REQ-002 | P0 | Assignment 状态机收敛为 7 态 Draft/Prepared/Preflight/Blocked/Locked/Released/Superseded（仅资源快照生命周期，运行态归 Attempt）。 |
| EX-REQ-003 | P0 | Preflight 校验 Employee Active/Role Match/并发、CLI 可执行性、Runtime 健康、Adapter 能力、Workspace、输入 Artifact、权限和 Session 策略。 |
| EX-REQ-004 | P0 | Start 命令必须幂等；重复点击、重试网络请求不得创建多个相同 Attempt。 |
| EX-REQ-005 | P0 | Maestro Session 绑定 `Employee × Work Item × Workspace × 安全上下文`，可按 CLI Fingerprint、Adapter 能力与 Workspace 查找可复用/可恢复会话，跨 Attempt/跨 Provider 复用；Provider Session ID 不作全局员工 ID。 |
| EX-REQ-006 | P0 | Session Lost/Provider Disconnect/Runtime Offline 时进入 Needs Reconcile 或 Lost，不得仍显示 Running。 |
| EX-REQ-007 | P0 | 恢复流程先判断原 Host Resume 能力和绑定有效性；不满足时创建新 Attempt 并构造恢复上下文。 |
| EX-REQ-008 | P0 | Execution Center 展示每个 Employee 当前任务、阶段、最近公开活动、运行时间、资源、阻塞原因和最近产物。 |
| EX-REQ-009 | P0 | 支持按权限暂停、恢复、取消、重试、补充指令、重新分配和人工接管；按钮状态由真实 Host 能力和领域状态决定。 |
| EX-REQ-010 | P0 | 执行结果提交前检查 `NodeRun.currentAttemptId` 与 `attemptId + fenceToken` 是否有效；Stale-Attempt Fence 失效时迟到事件只入历史/审计，不得覆盖当前状态/Binding/Artifact 指针。 |
| EX-REQ-011 | P0 | 事件按游标补拉、去重、排序和关联对象；UI 断开重连不重复显示或丢失关键状态。 |
| EX-REQ-012 | P1 | 支持并发配额、队列优先级、资源成本/使用量估算和自动调度策略（P0 并行隔离与冲突裁决另见矩阵 PROPOSED `EX-REQ-020`）。 |

**XDR 运行态收敛条款（XDR-02/04/12/18/19）：**

- **三态字段归属（XDR-18）：** 06 唯一写 `executionOutcome`；`qualityResult`、`businessAcceptance` 由 09 写，禁止合并为单一 `completed`；Business Acceptance 必须授权人类签收。下游解锁唯一条件为 `Succeeded AND Quality Passed/Waived AND 无阻塞 Decision Gate`；main 上 `Completed` 仅代码合并（归 08/02），不等于业务接受。G0.3 PROPOSED `EX-REQ-013–020` 定义 Execution Plan Snapshot、Workflow Run/Node Run 状态机、Attempt/Fence、Host Session Binding、Execution Event、三态分离与 Adapter 能力门控，见矩阵冻结稿 §3，待评审冻结。
- **资格映射链（XDR-19）：** 03 只读 `MatchNodeRoleRequirement` 输出候选与资格证据；02 展示与人工调整并固化解释快照；06 在 Node Run Ready 后建 Assignment；工具能力只在 04/06 Preflight 匹配（仅 `Executable` + 能力 PASS + 健康非 `Offline/Unknown`）；多候选不静默锁定。
- **Session 与中断恢复（XDR-02/12）：** 仅 `Preflight Passed → Assignment Locked → attemptId + fenceToken → 创建/唤醒 Maestro Session 与 Provider Session → LaunchAttempt` 之后建 Session；`Pause Dispatch` 与 `Interrupt/Cancel Attempt`（需 `terminationProof`）分离；原生 Resume 仅实测组合验收，不支持标 `Reconstructed`；Assignment 重新分配建新 Assignment 并 Fence 旧 Attempt；07 `Handoff.Accepted` 后由 06/05 解析后续 Assignment，禁 Session 转移与私有 Transcript 复制。

### 4.3 字段与数据校验

统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（GFD）§6「06 Agent Execution」行、§3 对应对象表 **O-28～O-35**（Execution Plan Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event） 与 §1.4 通用列口径；执行 §2.1 `SCHEMA-BAN-01～06` 字段级永久外键禁令、§2.2 原型 6 类违规逻辑禁用台账（全部 `UNSUPPORTED`）、§5.1–§5.2 服务端校验与错误码。前端校验与 UI 隐藏不构成权限或数据边界，关联对象必须以稳定 ID 引用并验证存在、未归档、权限可访问与版本匹配。不另立第二套字段口径。

**本模块特有补充：** `ASN-009` 补 CLI Fingerprint/Adapter 与协议版本、能力快照版本、不可变权限快照（`policyVersion/snapshotHash`）；执行 SCHEMA-BAN-01～04（Employee/Team/Workflow/Runtime Node 无指向 CLI/Runtime/Provider Session/Workflow 的永久外键，CLI 仅存于 06 Assignment 不可变快照）；`ExecutionAttempt` 含 `attemptId, attemptNumber, fenceToken, previousAttemptId, terminationProof, idempotencyKey`；能力与证据按 GFD §1.2–1.3 双轴与 15 项能力字典标注；引用 PROPOSED `EX-REQ-013–018` 字段契约（矩阵冻结稿 §3，待评审冻结）。

### 4.4 状态与生命周期

统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（DSM）§6「06 Agent Execution」行、§3 逐对象转换表（§1.2 **SM-02**、§3.2 **SM-05～SM-10**、§4.1 唯一时序链）与 §0.2 服务端强制三原则（服务端校验、幂等、乐观锁），禁止前端拖拽、普通消息或直接字段更新绕过领域命令；未冻结转换按 §3.14 `NOT_FROZEN` 清单执行，不得自行补数值超时。不另立第二套状态口径。

**本模块特有补充：** §3.2 Assignment 7 态（删除 Running/Failed/Cancelled，归 Attempt）；Workflow Run / Node Run / Execution Attempt / Maestro Session / Host Session Binding 枚举按 §1.4 与 §3.2；§4.1 唯一时序链强制 `Preflight Passed → Assignment Locked → attemptId+fenceToken → Session → LaunchAttempt`；Stale-Attempt Fence 与迟到事件入历史；`Pause Dispatch` 与 `Interrupt/Cancel Attempt` 分离且后者需 `terminationProof`；原生 Resume 仅实测组合、否则 `Reconstructed`；三态分离 `executionOutcome`（06）/ `qualityResult`、`businessAcceptance`（09）；`NF-01～NF-06` 转换 `NOT_FROZEN`。

### 4.5 列表与详情通用要求

列表空态、受限引用、归档保留与重启后重建统一对齐 GFD §1.4 通用列口径与 DSM §0.2 服务端强制三原则；无权限关联对象仅显示受限引用，不泄露标题、路径或敏感字段。下列 UI 展示基线不新增字段/状态口径：

- 列表默认排序、筛选、搜索、分页/虚拟滚动和批量操作（如适用）必须定义。
- 详情页应展示摘要、状态、创建/更新时间、创建者/责任人、版本、关联对象和事件历史。
- 空状态需给出下一步操作，不显示误导性的零数据统计。
- 关联对象无权限时显示受限引用，不泄露标题、路径或敏感字段。
- 删除优先使用归档/软删除；硬删除必须检查引用、保留策略和审计要求。

### 4.6 权限与审计

统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（PM）§7「06 Agent Execution」行与 §1 角色×范围×动作矩阵（**W4–W6（`NOT_FROZEN` 责任 06/11）**、`NOT_FROZEN` 格按 §8.2 执行）、§0.2 `L0:370` 四类人类角色唯一基线与业务角色分栏、§2 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、§3 四层策略优先级与统一四态回执（`denied | awaiting-approval | approved | revoked`，超时默认 `denied`，04 Runtime `PermissionPart` + OS sandbox 唯一执行判定）、§4 五类高风险动作默认拒绝与密钥脱敏、§6 服务端负向用例。审计记录操作者、对象、动作、变更前后摘要、结果、时间与来源；AI Employee 权限仅来自本次 Assignment 最小权限快照。不另立第二套权限口径。

**本模块特有补充：** W4–W6 角色格按 PM §8.2 维持 `NOT_FROZEN`（责任 06/11）；06 生成不可变权限快照与 Fence，承担 Assignment 发起与重新分配 + Fence 旧 Attempt 的 SoD 约束；06 不自行解释策略放行、不配置全局策略（归 11）；04 Runtime `PermissionPart` + OS sandbox 唯一执行判定，统一四态回执、超时默认 `denied`、撤销经 Runtime Gateway 传播并审计。

### 4.7 事件与跨模块集成

命令/事件 envelope 与唯一权威归属统一执行 GFD §4 权威归属总表、DSM §4 关键时序链与 PM §5 跨模块边界条款；订阅方必须按稳定幂等键消费、失败可重放，禁止直写其他模块内部表。不另立第二套跨模块口径。

**本模块特有补充：** 06 唯一拥有 GFD §4 的 O-28～O-35；消费 03 只读资格匹配、02 执行方案解释快照、04 `ListExecutableInstallations`/`GetCapabilitySnapshot`、05 `WorkflowVersionPublished` 不可变快照、07 `Handoff.Accepted`（解析后续 Assignment，禁 Session 转移）、09 `QualityGatePassed`/`BusinessAcceptanceApproved`（不写 `qualityResult`/`businessAcceptance`）；向 08 提供 `attemptId` 供独立 Worktree 命名，向 11 提供 Execution Event 供只读通知订阅。

### 4.8 异常与边界场景

服务端拒绝规则与负向用例统一执行 DSM §5 `NR-*`（非法状态转换/时序/伪证据）、PM §6 `NEG-*`（越权/SoD/密钥/纵深）、GPM §5 `NEG-*`（性能口径未冻结与伪证据）与 GFD §2 `SCHEMA-BAN-*`/§2.2 原型禁用台账；下表仅列本模块特有边界与定位，不另立第二套异常口径：

| Session 创建失败 | Attempt 记 Failed/Blocked，不产生孤儿 Host Session | Session/Binding 表与进程核查 |
| 旧 Attempt 迟到事件 | Fence 不匹配仅入历史/审计，不覆盖当前 Attempt 状态、Binding 与 Artifact 指针 | Fence 拒绝日志与迟到事件归档 |
| Interrupt/Cancel 终止证明未知 | `terminationProof=unknown` 标 Unknown/Needs Reconcile，不谎报进程树退出 | 进程组状态核查与终止证明日志 |
| 不支持原生 Resume | 新建 Provider Binding + 新 Attempt 并标 `Reconstructed = true`，禁止冒充 Resume | 恢复前后上下文对照与 Attempt 事件链 |
| 多候选资格未消歧 | 不静默锁定 Employee，回 02 人工调整并记录解释快照 | 候选解释与 Assignment 创建审计 |

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件与采集点统一执行 `04_Global_Specs/Global_Performance_Metrics_v1.0.md`（GPM）§6「06 Agent Execution」行与 §3 指标 **`PM-05-06`、`PM-06-01～10`**；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、耗时操作异步化、实时事件节流/批处理仅为降级策略，不构成数值承诺。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；遵循 DSM §0.2 与 §4 关键时序链。
4. **安全：** 最小权限、敏感字段脱敏、路径/命令范围校验、审批和审计；遵循 PM §2–§4 与 GFD §2.1 Schema 禁令。
5. **兼容性：** 对外部 Host/OS/版本能力以真实兼容矩阵为准；能力与证据双轴状态统一按 GFD §1.2–§1.3（15 项能力字典）与 DSM §1.1 标注，原型模拟 `UNSUPPORTED`，Contract-POC 仅策略契约验证 PASS。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource ID；支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 和真实客户端操作均有测试层级；关键 P0 以 §6.2 可执行用例与 `E2E:7` 15 项证据字段验收，当前 `NOT_TESTED/BLOCKED`，**PASS = 0**。

**本模块特有补充：** PM-05-06 与 §3.6 PM-06-01～10；`NF-01～NF-06` 状态转换、W4–W6 权限格与全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`；Contract-POC 与原型模拟不得计入真实 Adapter/PTY/CLI 集成 PASS。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行、含明确输入与断言的测试场景（§6.2）。
- 关键流程在真实桌面客户端操作，绑定 `E2E:7` 15 项证据字段；不以截图、静态页面、Mock 或原型模拟代替（原型模拟 `UNSUPPORTED`）。
- 涉及外部 Agent Host 的能力需要真实能力证据；Orca 40 位 SHA 未锁定与 `ARCH §17` 门槛前，真实 Adapter/PTY/CLI 集成维持 `BLOCKED/NOT_TESTED`，**PASS = 0**。
- 故障、恢复、并发、权限撤销与旧 Attempt 迟到事件至少各有一条负向测试，对照 DSM §5、PM §6、GPM §5 与 GFD §2。
- 性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS；Contract-POC 仅「策略契约验证 PASS」。

### 6.2 可执行验收场景（G0.3 替换）

> **废弃声明：** 原 §6.2 的 10 条模板伪验收（`<模块>-AT` 01–10 族）无输入数据、无具体桌面客户端步骤、无字段/状态/事件断言、无服务端与运行时证据形态、无负向分支、无 `E2E:7` 字段绑定，**全部作废**，不得作为任何验收、冻结或放行依据（`Decision_Record_v1.0.md` S2-13、`Acceptance_Cases_Replacement_v1.0.md` §1）。以下逐条替换自 `Acceptance_Cases_Replacement_v1.0.md` §2 本模块用例（XDR-02/04/12/18/19）。
>
> **统一口径：** 每条用例须在真实桌面客户端执行并绑定 `E2E:7` 15 项证据字段（场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID），缺任一项不得标 PASS。全部条目能力状态 `Not Tested`、证据状态 `NOT_TESTED` 或 `BLOCKED`（依赖未解锁），**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。

- 废弃：`06_Agent_Execution_Management_PRD_v1.0.md:242–280` 原 `EX-AT` 01–10 模板伪验收族（已全部作废）；替换来源：Review_06 §5.1–5.4 现有 41 条 P0（L128–185）、§5.5 PROPOSED 6 条（L188–200）；模块负向基线：`NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01`，负向全集见 §4。
- 备注：现有 41 条 P0 = ASN 10 + SES 12 + OBS 8 + EX-REQ 11；`AT-EX-018` 按 XDR-18/S0-4 三态裁决升级，`WFR-001–011` 按 XDR-04 移交 06 但 Review_06 §5 未展开逐项用例，属**缺口（责任模块 06）**。
| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `ASN-001` (`Review_06`:130) | `ASN-001` | 在「工作流」创建含 2 个 Role Requirement 节点的 Workflow 并保存；在工作中心创建 Work Item 并确认 Execution Plan；打开 Node Run Inspector | 创建 Workflow/Plan 时无任何 CLI 锁定；仅当 Node Run 进入 Ready 后出现「分配执行资源」入口；Employee 档案无 CLI 字段 | 客户端录屏 + Plan/NodeRun 数据库导出 + 事件流（无 `AssignmentLocked` 事件）；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ASN-002` (`Review_06`:131) | `ASN-002` | 对 Ready 节点点击「分配执行资源」，观察候选列表并切换候选员工 | 展示候选 Employee、Role Match 理由、占用/并发状态与备选员工；多个候选不静默锁定 | 分配面板截图 + 候选匹配解释事件 JSONL；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ASN-003` (`Review_06`:132) | `ASN-003` | 在分配面板选择 Agent Installation、Runtime Node、Interaction Surface（Structured Chat / Terminal） | 下拉仅列出已识别、能力匹配、权限允许且 Executable 的资源；Unsupported/Not Tested 能力不可选并说明原因 | 资源下拉截图 + 能力矩阵快照（Adapter×OS×版本）；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ASN-004` (`Review_06`:133) | `ASN-004` | 配置 Workspace、路径授权、输入 Artifact、工具权限与验收条件并保存 Prepared | 形成可审查的权限/环境快照；路径超界或引用不存在 Artifact 时服务端拒绝并保留输入 | Prepared Assignment 快照导出 + Blocker 校验错误事件；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ASN-005` (`Review_06`:134) | `ASN-005` | 依次执行保存草稿→Prepared→Preflight→修复 Blocker→Locked→启动→释放；在每一步刷新客户端 | 每次转换有前置条件与审计事件；非法跳转（如 Draft→Locked）被服务端拒绝 | 转换事件 JSONL（含 actor/before/after）+ 刷新后状态截图；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ASN-006` (`Review_06`:135) | `ASN-006` | 在 Prepared 阶段依次更换 Employee、CLI、Runtime、Workspace 与权限，每次保存后检查 Maestro/Provider Session 表与 Host 进程 | 每次调整成功且不产生任何 Host Session 或 Agent 进程；`maestroSession`/`providerSession` 记录数与进程数不变 | 调整前后 Session 表/进程列表对照截图 + Host `ps`/进程树导出；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `ASN-007` (`Review_06`:136) | `ASN-007` | 对 Prepared Assignment 分别注入 5 类阻断：停用 Employee、CLI 不健康、Runtime 离线、Workspace 路径不可写、所需 Session/Resume 能力 Unsupported；再点击 Start | 每次均输出具体 Blocker 并阻止启动；Warning 需有权限者显式确认后才继续；无 Attempt 生成 | Preflight 报告导出 + 事件流 + Attempt 表无新增记录证明；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ASN-008` (`Review_06`:137) | `ASN-008` | 对通过 Preflight 的 Assignment 双击/连点 Start 5 次，并在网络重放同一 Command ID | 仅生成 1 个 Attempt 与 1 个真实 Agent 进程；后续点击返回原操作结果；Assignment 锁定快照不再变化 | Attempt 表唯一性导出 + 进程 PID/PGID + 幂等 Command ID 事件；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-001` (`Review_06`:145) | `SES-001` | 依次创建 Employee、Team、Workflow、Work Item、Execution Plan、Prepared Assignment；检查 Session 列表/表与 Host 进程；随后点击 Start 启动真实 CLI | 准备阶段 0 Session 0 Agent 进程；仅 Start 派发后创建 Maestro Session + Host Session Binding | 两阶段 Session/进程对照截图 + 事件流首次 `SessionCreated` 时间点；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-002` (`Review_06`:146) | `SES-002` | 关闭并重启桌面客户端，打开 Session 历史，筛选该 Employee 并查看 Maestro Session ID 与 Provider Session Binding | 逻辑 ID 稳定可查；Provider Session ID 与 Binding 历史持久化；Provider Session ID 不作为员工全局 ID | Session 历史详情截图 + 数据库记录导出；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-003` (`Review_06`:147) | `SES-003` | 同一 Employee 在两个不同 Work Item 上各启动一个 Attempt，打开两个 Agent Session Workspace | 两个独立 Maestro Session 与 Workspace/Worktree；日志、产物、补充指令互不串扰 | 两个 Session ID/Workspace 路径/进程 PID 对照导出 + 录屏；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-004` (`Review_06`:148) | `SES-004` | 在 Session 列表按 Employee、Project、Work Item、状态、Host 组合筛选 | 结果准确且每条可下钻到来源 Assignment/Attempt；无权限对象显示受限引用不泄露标题/路径 | 筛选结果截图 + 查询日志；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `SES-005` (`Review_06`:149) | `SES-005` | 构造 Creating/Running/Idle/Needs Input/Stopped/Lost/Completed/Failed 各状态并在 UI 查看 | 状态与持久化一致；Lost/Unknown 绝不显示为 Running；状态徽标与说明文案一致 | 各状态截图 + 状态事件 JSONL；E2E:7 全字段按 §5 统一前置记录 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `SES-006` (`Review_06`:150) | `SES-006` | 运行中发送可产生持续输出的真实任务，断开网络/重启 UI 后重连 | 按持久化事件游标补拉流式输出；不重复显示消息、不丢失关键状态；断线期间不显示虚假成功 | 事件游标前后截图 + 消息去重计数日志；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-007` (`Review_06`:151) | `SES-007` | 运行含公开工具调用/命令/文件变更的任务并检查活动流与日志 | 仅展示公开活动、工具、命令、文件变化；不采集私有推理链；敏感信息脱敏 | 活动流截图 + 持久化日志全文检索（无 Token/密钥）；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-008` (`Review_06`:152) | `SES-008` | 对运行中的 Session 分别执行补充指令、暂停、恢复、取消；对 Adapter `Unsupported/Not Tested` 的动作尝试点击 | 仅实测 `Supported` 且权限允许的动作可执行并反馈真实 Host 状态；其余禁用并展示限制原因 | 能力矩阵截图 + 操作前后 Host 状态 + 禁用态截图；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-009` (`Review_06`:153) | `SES-009` | 在 Session Workspace 切换 Terminal、Diff、Artifact 与运行日志视图 | 所有视图绑定同一 Session/Attempt/Workspace；关闭 Tab 不结束 Session | 多视图截图（含同一 Session ID/附件 ID）+ 关闭 Tab 后进程存活证明；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-010` (`Review_06`:154) | `SES-010` | 分别注入 UI 关闭、Core 重启、Runtime Daemon 重启、Agent CLI 进程退出与 Provider Disconnect | 显示恢复能力与准确状态；支持且实测 Resume 才尝试 Resume，否则进入 Reconstructing/Lost/Needs Reconcile；不显示 Running | 故障注入记录 + 各场景状态截图 + 进程 start identity；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `SES-011` (`Review_06`:155) | `SES-011` | 对同一节点执行「中断→恢复」与「重试」，打开 Attempt 历史 | 恢复/重启使用新 Attempt 或明确前驱链接；历史 Attempt 完整保留不被覆盖 | Attempt 历史列表与 `previousAttemptId` 导出；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `SES-012` (`Review_06`:156) | `SES-012` | 使用实测 `resume=Unsupported` 的 Host 中断后执行重建；另换一个 CLI/Host 执行重建 | 保留 Maestro Session 逻辑身份，建立新 Provider Binding 与新 Attempt，明确标记 `Reconstructed`；不冒充原 Session Resume；不复用不兼容 Provider Session ID | Binding 历史与 `reconstructed=true` 标记截图 + 重建输入（Artifact/Checkpoint/事件摘要）清单；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `OBS-001` (`Review_06`:162) | `OBS-001` | 打开 Execution Center，选择项目/Work Item，刷新并重启客户端后重新打开 | 汇总 Run/Node Run/Employee/CLI/Attempt 与状态，全部来自持久化运行状态；与 Inspector 详情一致 | 执行中心截图 + 重启后一致性对照 + 数据源查询导出；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-002` (`Review_06`:163) | `OBS-002` | 在 Execution Center 查看运行中员工的当前任务、阶段、最近公开活动与阻塞原因 | 与对应 Session/Attempt 一致；不含私有推理链 | 截图 + 活动事件 JSONL；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-003` (`Review_06`:164) | `OBS-003` | 在执行时间线点击任意状态变更事件 | 打开来源对象（Node Run/Attempt/Session/Artifact）；事件按时间排序且关联 ID 正确 | 时间线截图 + 下钻结果截图 + 事件 envelope；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-004` (`Review_06`:165) | `OBS-004` | 按 Project、Work Item、Workflow Run、Employee、Session、Attempt、Runtime 逐项与组合筛选日志/事件 | 结果准确且每条保留来源标识；无权限来源显示受限引用 | 各维度筛选截图 + 查询记录；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-005` (`Review_06`:166) | `OBS-005` | 构造超时、非零退出码、断连、取消、权限请求与失败诊断；对不确定状态执行重启对账 | 分别展示具体原因；无法判定标 `Unknown/Needs Reconcile`，不伪装成功或失败 | 故障注入脚本输出 + 状态截图 + termination proof（terminated/not-found/unknown）；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `OBS-006` (`Review_06`:167) | `OBS-006` | 运行中关闭并重新打开桌面客户端（或刷新页面） | 使用持久化事件游标补拉事件列表与当前状态；关键状态不丢失 | 重启前后游标值与事件列表对照截图；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-007` (`Review_06`:168) | `OBS-007` | 启动 Attempt A 后超时/取消并创建 Attempt B，随后注入 A 的迟到完成/输出事件 | A 事件仅入历史/审计；B 的当前状态、Session Binding 与当前 Artifact 指针均不被覆盖 | 注入事件 JSON + A/B 状态与 Artifact 指针前后对比导出；E2E:7 全字段按 §5 统一前置记录 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `OBS-008` (`Review_06`:169) | `OBS-008` | 对运行中节点依次执行手动重试、恢复、重新分配、人工接管（按权限与能力） | 每次操作生成事件与新的 Attempt/Assignment 记录；旧 Attempt 被 Fence；无重复执行 | 操作事件链 + 新/旧 Attempt 与 Assignment ID 对照表；E2E:7 全字段按 §5 统一前置记录 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-001` (`Review_06`:175) | `EX-REQ-001` | 在真实 Workflow Run 中依次触发依赖等待、Ready、待分配、已分配、运行中、等待人工、阻塞、成功、失败、取消、未知，并检查状态列表 | 12 个状态均可区分且与持久化一致；非法转换被拒；刷新后状态不变（与 §6.7 的 Interrupted/Recovering 归并规则需在修订后统一） | 状态机转换事件表 + 各状态 Inspector 截图；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EX-REQ-002` (`Review_06`:176) | `EX-REQ-002` | 对 Assignment 执行 Draft→Prepared→Preflight→Blocked→Locked→Released 及 Failed/Cancelled 场景 | 全部状态可区分、转换有前置条件与审计；运行态不由 Assignment 冒充（待 MAJ-09 修订冻结） | 转换事件表 + 非法跳转拒绝日志；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EX-REQ-003` (`Review_06`:177) | `EX-REQ-003` | 在分配面板逐项构造 Employee 停用/Role 不匹配/并发超限、CLI 不可执行、Runtime 不健康、Adapter 能力缺失、Workspace 无效、输入 Artifact 缺失、权限不足、Session 策略不符 | 9 类检查均给出具体结果，任一项 Blocker 阻止启动；每项可定位到对应资源 ID | Preflight 明细报告 JSON + 客户端错误提示截图；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-004` (`Review_06`:178) | `EX-REQ-004` | 对同一 Assignment 快速连点 Start 10 次并用同一 Request/Command ID 重放请求 | 仅 1 个 Attempt；重放返回原结果；无重复 Agent 进程 | Attempt 表计数 + 进程列表 + 幂等事件日志；E2E:7 全字段按 §5 统一前置记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-005` (`Review_06`:179) | `EX-REQ-005` | 中断后点击恢复，观察 Session Manager 的匹配过程（Employee、Project/Work Item、安全上下文、CLI Fingerprint、Adapter 能力、Workspace） | 仅六项全部匹配且能力实测支持时才匹配可恢复会话；否则进入 Reconstruct 判定；不静默绑定不匹配 Session | 匹配决策日志（六项逐项结果）+ Binding 记录；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-006` (`Review_06`:180) | `EX-REQ-006` | 分别注入 Provider Disconnect、Runtime Offline、CLI 进程消失 | 进入 `Needs Reconcile` 或 `Lost`，绝不显示 Running；不凭残留 PID 认定存活 | 故障注入记录 + 状态截图 + 进程 start identity；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-007` (`Review_06`:181) | `EX-REQ-007` | 对支持 Resume 与不支持 Resume 的 Host 分别执行恢复；再更换 CLI/Host 执行恢复 | 先检查原 Host Resume 能力与 Binding 有效性；不满足时创建新 Attempt 并构造恢复上下文且标记 `Reconstructed` | 能力证据表 + 恢复决策日志 + 新旧 Attempt/Binding 对照；E2E:7 全字段按 §5 统一前置记录 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-008` (`Review_06`:182) | `EX-REQ-008` | 在 Execution Center 查看任一运行中员工的任务、阶段、最近公开活动、运行时间、资源、阻塞原因与最近产物 | 7 项信息完整且与 Attempt/Session 一致，无私有推理链 | 截图 + 对应持久化对象导出；E2E:7 全字段按 §5 统一前置记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EX-REQ-009` (`Review_06`:183) | `EX-REQ-009` | 以不同权限角色分别点击暂停、恢复、取消、重试、补充指令、重新分配、人工接管 | 按钮由领域状态 + 真实 Host 能力 + 权限三者决定；无权限/不支持禁用并说明原因；每次操作有审计 | 能力矩阵 + 角色×动作结果矩阵 + 审计事件；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `EX-REQ-010` (`Review_06`:184) | `EX-REQ-010` | Attempt A 超时后启动 Attempt B，再向 Result/Completion API 提交 A 的完成结果 | Fence 校验拒绝 A 更新当前状态，仅记历史结果；B 状态与 Artifact 指针不变；重复提交同一幂等键不二次变更 | Fence 校验日志 + 历史结果表 + B 状态对比；E2E:7 全字段按 §5 统一前置记录 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EX-REQ-011` (`Review_06`:185) | `EX-REQ-011` | 启动长任务，断开 UI 网络 30 秒后重连，并重复推送同一事件 | 按游标补拉、去重、排序、关联对象正确；不重复显示、不丢失关键状态 | 游标与 eventId 去重日志 + 重连前后界面截图；E2E:7 全字段按 §5 统一前置记录 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-PLAN-01` (`Review_06`:191) | `AT-PLAN-01（PROPOSED）` | 保存 Execution Plan 后修改 Team/Workflow 模板版本，再启动 Work Item | 运行时使用不可变快照，模板变更不追溯影响运行中 Work Item | Plan 快照 JSON + 模板版本对比 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-WR-01` (`Review_06`:192) | `AT-WR-01（PROPOSED）` | 启动含串行/并行/汇合/阻塞节点的 Workflow Run，并在运行中执行暂停/恢复/取消 | Workflow Run 与 Node Run 状态机合法，汇合等待全部必需上游，暂停/取消受状态机约束 | 转换事件表 + 录屏 | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-ATT-01` (`Review_06`:193) | `AT-ATT-01（PROPOSED）` | 同一 Assignment 连续中断恢复 3 次 | 形成 3 条独立 Attempt 记录与前后链接，无覆盖 | Attempt 历史表 + `previousAttemptId` 链 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-BIND-01` (`Review_06`:194) | `AT-BIND-01（PROPOSED）` | 同一 Maestro Session 更换 Provider Session 两次 | Maestro Session ID 稳定；Provider Binding 保留 3 条历史；不兼容 Provider ID 不复用 | Session/Binding 表导出 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-EVT-01` (`Review_06`:195) | `AT-EVT-01（PROPOSED）` | 触发 Assignment/Attempt/Session 各状态变更并检查事件 envelope | 含 Event ID、schemaVersion、occurredAt、组织/项目/Work Item、Aggregate、Attempt/Session/Runtime 关联与来源 | 事件 JSONL 样本 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-EX-018（三态）` (`Review_06`:196) | `AT-EX-018（三态）（PROPOSED）` | 让 Agent 报告成功但测试失败；修复后测试通过但尚未人工接受 | `Execution Outcome=Succeeded` 与 `Quality Result=Failed/Passed`、`Business Acceptance=Pending` 分别记录；Work Item 不提前 Delivered，下游受 Gate 约束 | 三态字段导出 + 09 模块 Test/Approval 证据 + 界面截图 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**XDR-18/S0-4 已签署三态归属（Review 原标 PROPOSED，待矩阵同步）**；**PASS=0** |
| `AT-EX-019（能力门控）` (`Review_06`:197) | `AT-EX-019（能力门控）（PROPOSED）` | 在 `resume/cancel/terminal/streaming` 分别为 Supported、Not Tested、Unsupported 的三种真实 Host 上打开同一动作菜单 | 仅 Supported 且权限允许可执行；Not Tested/Unsupported 禁用并展示实测能力状态；执行结果与真实 Host 进程一致 | 能力矩阵截图 + 禁用态截图 + 进程状态证据 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-EX-020（并行隔离）` (`Review_06`:198) | `AT-EX-020（并行隔离）（PROPOSED）` | 同一 Employee 在两个 Work Item 同时启动代码节点，并构造并发上限冲突 | 两个独立 Session 与 Worktree；冲突按排队/改派/阻塞策略裁决并产生事件，无共享可写目录 | 两 Session/Worktree 路径对照 + 冲突裁决事件 + 录屏 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-02 / NR-03 / NR-05 / NR-10 / PERM-NEG-01] | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

**双维度映射（XDR-22）：** 产品 `P0/P1` 与架构实施阶段 `P0-A/B/C、P1、P2` 属不同维度，映射以 `02_Traceability_and_Acceptance` 追踪矩阵为准；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。G0.3 新增/改名 PROPOSED 需求须经产品评审冻结后方可计入 MVP 通过率。

**本模块分期要点：** I4/I5 交付由 05 移交的运行态承接、7 态 Assignment 与按需 Session 时序；I7 交付 Fence、中断恢复与三态分离；I8 取证 E2E-06/07/08/12/16；P1/I9 高级调度 `EX-REQ-012`、`SES-013`。
## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约（GFD / DSM / PM / GPM） | O-28～O-35 运行态对象与 Execution Event |
| 02 Work Center | Work Item Revision 解释快照与显式启动 Execution Plan 命令 | Assignment/Attempt/Session 运行引用与执行事件 |
| 03 AI Organization | 只读 `MatchNodeRoleRequirement` 候选与资格证据（多候选不静默锁定） | Assignment 资源快照与实际执行者引用 |
| 04 Agent & Runtime | `ListExecutableInstallations` / `GetCapabilitySnapshot` / `PermissionPart`；唯一执行判定归 04 | Preflight 结果与 Host Session Binding 事件 |
| 05 Workflow（定义侧） | 只读引用 `workflowVersionId`、`contentHash`、7 类节点契约与模板级 Policy 快照；承接原 `WFR-001–011` | 运行状态反馈与节点执行事件（不写 05 定义表） |
| 07 Collaboration | 消费 `Handoff.Accepted`；只读引用 Decision Gate 阻塞状态 | 提供 Attempt/Session 运行引用与执行事件；禁止 Session 转移与私有 Transcript 复制 |
| 08 Workspace & Git | 独立 Worktree 路径（按 `Task/Work Item ID + Attempt ID`） | `attemptId` 用于 Worktree 隔离与 Fence 校验 |
| 09 Quality | 消费 `QualityGatePassed`/`BusinessAcceptanceApproved`；唯一写 `executionOutcome` | 提供 Attempt Fence、Artifact 锚点与执行证据（不写 `qualityResult`/`businessAcceptance`） |
| 11 Settings | 策略声明与撤销传播来源（不自行解释策略放行） | 不可变权限快照与 Execution Event（供只读通知订阅） |

实际依赖按模块职责裁剪；表格仅列唯一权威与协作边界，不代表每个模块必须直接依赖全部模块。

---

## 9. 待评审问题与冻结要求

1. **冻结口径与未冻结项：** GFD O-28～O-35、DSM §1.2 SM-02/§3.2 SM-05～10/§4.1 时序链、PM §7 W4–W6 与 GPM §3.6 PM-06-01～10 已收敛；其中 `NF-01～NF-06` 状态转换、W4–W6 权限格与全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS。PROPOSED `EX-REQ-013–020` 待产品评审冻结。
2. **L0 文字同步边界：** `L0:260` 时序措辞按 XDR-12 备注须另发 L0 决策记录，G0.3 仅提供同步片段（`Integration/L0_D14_Annotation_Patch.md` §2），L0 决策变更数 0。
3. **I5/I7/I8 实测缺口：** Try 真实桌面客户端 + 真实 Host/CLI 取证 Session 时序（Prepared 零 Session）、Fence 与旧 Attempt 迟到事件、termination proof、原生 Resume 仅限实测 `resume=Supported` 组合（其余 `Reconstructed`/`UNSUPPORTED`）、三态分离与下游解锁；Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`，PASS = 0。

**模块 PRD 结束。**
