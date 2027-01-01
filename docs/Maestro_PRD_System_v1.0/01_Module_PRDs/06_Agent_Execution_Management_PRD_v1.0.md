# 06 Agent Execution Management — 模块详细 PRD（L1）

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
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

**本模块负责：** Execution Plan Snapshot、Workflow Run/Node Run、Assignment、Preflight、Attempt、Maestro Session、Provider Binding、执行事件和恢复。

**本模块拥有的主要领域对象：** Execution Plan Runtime Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event。

**明确不负责：** Employee/Role/Team 定义、Agent Host 推理引擎、Collaboration Room 内容、Git 仓库数据的权威存储。

### 1.3 用户与使用角色

项目负责人、研发负责人、被分配员工对应的资源操作者、运行时管理员、QA/观察者。

### 1.4 入口与页面结构

Workflow Run 视图；Node Run 详情；Assignment Preflight；执行分配弹窗；Agent Session Workspace；Session 历史；Execution Center；恢复/重试对话框。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

Node Ready→候选执行人/资源→Assignment Prepared→Preflight→Locked→Attempt Start→Session Create/Resume→执行/事件→结果校验→Quality/Acceptance→完成或失败/阻塞/重试。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `EX-REQ-NNN` 编号。

### 5.6.1 Assignment

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ASN-001 | P0 | Node Run Ready 后进入 Assignment 准备流程 | 不在 Workflow 创建时提前锁定 CLI |
| ASN-002 | P0 | 分配面板展示候选 Employee、Role Match、占用状态和备选员工 | 用户可理解选择理由 |
| ASN-003 | P0 | 用户选择具体 Agent Installation、Runtime Node 和交互 Surface | 只显示符合能力和权限要求的资源 |
| ASN-004 | P0 | Assignment 配置 Workspace、路径授权、输入 Artifact、工具权限和验收条件 | 形成可审查的环境/权限快照 |
| ASN-005 | P0 | 状态支持 Draft/Prepared/Preflight/Locked/Released 等阶段 | 每次转换有条件和审计 |
| ASN-006 | P0 | Prepared 阶段可调整 Employee、CLI、Runtime、Workspace 和权限 | 尚未启动时调整不产生 Session |
| ASN-007 | P0 | Start 前执行 Preflight，检查 CLI 健康、权限、路径、依赖、工作目录、Session 能力 | Blocker 阻止启动，Warning 需确认 |
| ASN-008 | P0 | Preflight 通过后锁定 Assignment，创建 Attempt 并派发 | 同一 Assignment 重复点击不会创建重复执行 |
| ASN-009 | P0 | Assignment 保存 Employee/CLI/Runtime/Workspace/Permission/Capability 快照 | 后续资源变化不追溯改变本次 Attempt |
| ASN-010 | P0 | 执行中允许有权限的用户暂停、取消、重新分配或补充指令 | 操作反馈与真实 Host 状态一致 |


## 5.7 Employee Session 与 Agent Session Workspace

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| SES-001 | P0 | 创建 Agent Task 时按需创建或唤醒 Employee Session | 创建员工/工作流/计划时不创建 Session |
| SES-002 | P0 | 持久化 Maestro Session ID 和 Provider Session Binding | 关闭 UI 后可查询逻辑 Session 和外部映射 |
| SES-003 | P0 | 一个 Employee 可有多个不同 Work Item/Assignment 的独立 Session | 上下文与 Workspace 安全隔离 |
| SES-004 | P0 | Session 列表支持按 Employee、Project、Work Item、状态、Host 筛选 | 搜索和导航能定位来源 |
| SES-005 | P0 | Session 状态至少表达 Creating、Running、Idle、Needs Input、Stopped、Lost、Completed、Failed 等 | 不把 Lost 显示为 Running |
| SES-006 | P0 | 支持流式响应或终端输出 | 断线后可按事件游标补拉；不重复显示消息 |
| SES-007 | P0 | 展示公开工具调用、命令、文件变化和执行状态 | 不采集私有推理链 |
| SES-008 | P0 | 用户可向运行中的员工补充指令、暂停、恢复或取消（以 Host 能力为准） | 未支持动作禁用并说明限制 |
| SES-009 | P0 | 支持查看相关 Terminal、Diff、Artifact 和运行日志 | 所有视图关联同一 Session/Attempt |
| SES-010 | P0 | Session/Host 中断时明确显示恢复能力和状态 | 支持 Resume 则尝试 Resume；否则进入重建上下文或 Lost |
| SES-011 | P0 | 恢复/重启使用新的 Attempt 记录或明确恢复链路 | 不覆盖既有执行记录 |
| SES-012 | P0 | 真实 Host 不支持 Resume 时，允许用 Artifact/摘要/事件重建新上下文 | 明确标记 Reconstructed，不冒充原 Session Resume |
| SES-013 | P1 | Session Fork、跨 Host 迁移和更丰富 Transcript 管理 | 以 Adapter 实测能力为前提 |


## 5.9 执行监控与事件中心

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


## 6.3 节点 Ready 与执行资源分配

1. 依赖满足后，Workflow Runtime 将 Node Run 置为 Ready。
2. Scheduler 根据 Node Executor Plan 查找符合资格的 Employee，并检查启用状态、租约和容量。
3. 用户从 Workflow Node Inspector 点击“分配执行资源”，打开 Assignment 弹窗，选择 Employee、Agent CLI Installation、Runtime Node 和 Workspace；交互 Surface、输入 Artifact、权限范围和 Preflight 当前未在 v2 原型中呈现，属于 GAP-UI-05。
4. 展示 Agent 能力匹配：必需能力、已验证能力、不支持/未验证能力和风险提示。
5. 用户保存 Prepared Assignment；仍可更换执行人/CLI/目录/权限。
6. 点击 Start 后执行 Preflight；Blocker 必须修复，Warning 可按策略由有权限者确认。
7. Preflight 通过后锁定 Assignment，创建 Attempt，按需创建/唤醒 Session 并派发任务。
8. 显示当前 Attempt、Session 和执行状态；重复点击 Start 不得重复派发。


## 6.7 执行中断与恢复

1. Runtime/Host/Daemon 报告退出、断连、超时或不确定状态。
2. 系统持久化 Assignment、Attempt、Session Binding、最后 Event Cursor、Checkpoint 和 Artifact References。
3. UI 显示状态为 Interrupted、Lost、Unknown 或 Recovering，不伪装为 Running。
4. 若同一 Host 能力支持且原 Session 存在，则尝试 Resume。
5. 若不支持 Resume，或更换 CLI/Host，则保留 Maestro Session 逻辑身份，建立新 Provider Binding 和新 Attempt，使用摘要/Artifact/事件重建上下文。
6. 恢复后执行输出校验与依赖判断；恢复失败允许人工重试、改派或终止。
7. 旧 Attempt 迟到消息只追加审计，不能覆盖新 Attempt 状态。


### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| EX-REQ-001 | P0 | Node Run 状态机至少区分 Pending/Waiting Dependencies/Ready/Waiting Assignment/Assigned/Running/Waiting Human/Blocked/Succeeded/Failed/Cancelled/Unknown。 |
| EX-REQ-002 | P0 | Assignment 状态机至少区分 Draft/Prepared/Preflight/Blocked/Locked/Running/Released/Failed/Cancelled。 |
| EX-REQ-003 | P0 | Preflight 校验 Employee Active/Role Match/并发、CLI 可执行性、Runtime 健康、Adapter 能力、Workspace、输入 Artifact、权限和 Session 策略。 |
| EX-REQ-004 | P0 | Start 命令必须幂等；重复点击、重试网络请求不得创建多个相同 Attempt。 |
| EX-REQ-005 | P0 | Session Manager 根据 Employee、Project/Work Item、安全上下文、CLI Fingerprint、Adapter 能力和 Workspace 查找可恢复会话。 |
| EX-REQ-006 | P0 | Session Lost/Provider Disconnect/Runtime Offline 时进入 Needs Reconcile 或 Lost，不得仍显示 Running。 |
| EX-REQ-007 | P0 | 恢复流程先判断原 Host Resume 能力和绑定有效性；不满足时创建新 Attempt 并构造恢复上下文。 |
| EX-REQ-008 | P0 | Execution Center 展示每个 Employee 当前任务、阶段、最近公开活动、运行时间、资源、阻塞原因和最近产物。 |
| EX-REQ-009 | P0 | 支持按权限暂停、恢复、取消、重试、补充指令、重新分配和人工接管；按钮状态由真实 Host 能力和领域状态决定。 |
| EX-REQ-010 | P0 | 执行结果提交前检查 Attempt 是否仍为有效 Fence；失效 Attempt 只能保存历史结果。 |
| EX-REQ-011 | P0 | 事件按游标补拉、去重、排序和关联对象；UI 断开重连不重复显示或丢失关键状态。 |
| EX-REQ-012 | P1 | 支持并发配额、队列优先级、资源成本/使用量估算和自动调度策略。 |

### 4.3 字段与数据校验

本模块所有创建/编辑表单必须定义：字段标识、显示名称、数据类型、是否必填、默认值来源、长度/格式边界、唯一性约束、权限约束、错误提示和是否形成版本修订。提交服务端时再次执行校验；前端校验不得作为唯一保障。

涉及多对象关联时，必须验证关联对象存在、未归档、权限可访问、版本匹配且状态允许。展示字段使用稳定 ID 作为引用，不以名称字符串作为关联主键。

### 4.4 状态与生命周期

本模块所拥有的领域对象必须定义状态枚举、允许转换、转换发起者、前置条件、副作用和审计事件。状态转换采用服务端校验，不允许通过前端拖拽、普通消息或直接更新字段绕过领域命令。历史状态和版本变更应可查询。

### 4.5 列表与详情通用要求

- 列表默认排序、筛选、搜索、分页/虚拟滚动和批量操作（如适用）必须定义。
- 详情页应展示摘要、状态、创建/更新时间、创建者/责任人、版本、关联对象和事件历史。
- 空状态需给出下一步操作，不显示误导性的零数据统计。
- 关联对象无权限时显示受限引用，不泄露标题、路径或敏感字段。
- 删除优先使用归档/软删除；硬删除必须检查引用、保留策略和审计要求。

### 4.6 权限与审计

每个写操作至少区分查看、创建、编辑、归档/删除、分配、执行、审批/接受等动作。权限检查应在 UI、应用服务和实际执行端形成纵深防护。关键操作记录操作者、对象、动作、变更前后摘要、结果、时间和来源。AI Employee 的权限来自本次 Assignment 最小权限快照，不因角色资格自动扩权。

### 4.7 事件与跨模块集成

模块通过稳定命令/API/IPC 和领域事件与其他模块协作。事件应包含 Event ID、Aggregate ID、Schema Version、Occurred At、Correlation ID、Causation ID、Actor、Source Module 和关联 Work Item/Project。订阅方必须幂等，失败可重放；禁止直接写入其他模块内部表。

### 4.8 异常与边界场景

| 场景 | 预期行为 | 验收证据 |
|---|---|---|
| 对象被并发修改 | 检测版本冲突，显示最新版本和冲突字段，不覆盖他人变更 | 并发编辑测试记录 |
| 操作重复提交 | 同一幂等键返回同一结果，不生成重复记录/执行 | 幂等测试 |
| 资源在提交前失效 | 阻止操作并定位失效资源，保留用户填写内容 | 资源失效测试 |
| 权限在执行期间被撤销 | 按策略停止/暂停/等待重新授权，保留审计 | 权限撤销测试 |
| 客户端刷新/重启 | 页面可重建对象状态；布局恢复与业务状态独立 | 重启恢复测试 |
| 网络/Runtime 中断 | 标记 Unknown/Needs Reconcile，而不是伪装成功或失败 | 故障注入记录 |
| 关联产物已归档/无权限 | 显示受限/失效引用并阻断依赖该产物的动作 | 引用完整性测试 |

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈。
2. **性能：** 列表使用分页/虚拟滚动；耗时操作异步化；实时事件有节流/批处理策略。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行。
4. **安全：** 最小权限、敏感字段脱敏、路径/命令范围校验、审批和审计。
5. **兼容性：** 对外部 Host/OS/版本能力以真实兼容矩阵为准。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource ID；支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 和真实客户端操作均有测试层级，关键 P0 至少有端到端场景。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行的测试场景。
- 关键流程在真实桌面客户端操作，不以截图/静态页面/Mock 代替。
- 涉及外部 Agent Host 的能力需要能力证据；不支持的操作应禁用并展示原因。
- 故障、恢复、并发和权限边界至少各有一条负向测试。
- 测试报告绑定代码 SHA、构建版本、运行环境、Adapter/Host 版本（如适用）。

### 6.2 重点模块验收场景

**EX-AT-01 — Node Run 状态机至少区分 Pending/Waiting Dependencies/Ready/Waiting Assignment/Assigned/Running/Waiting Human/Blocked/Succeeded/Failed/Cancelled/Unknown**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Node Run 状态机至少区分 Pending/Waiting Dependencies/Ready/Waiting Assignment/Assigned/Running/Waiting Human/Blocked/Succeeded/Failed/Cancelled/Unknown。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-02 — Assignment 状态机至少区分 Draft/Prepared/Preflight/Blocked/Locked/Running/Released/Failed/Cancelled**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Assignment 状态机至少区分 Draft/Prepared/Preflight/Blocked/Locked/Running/Released/Failed/Cancelled。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-03 — Preflight 校验 Employee Active/Role Match/并发、CLI 可执行性、Runtime 健康、Adapter 能力、Workspace、输入 Artifact、权限和 Session 策略**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Preflight 校验 Employee Active/Role Match/并发、CLI 可执行性、Runtime 健康、Adapter 能力、Workspace、输入 Artifact、权限和 Session 策略。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-04 — Start 命令必须幂等；重复点击、重试网络请求不得创建多个相同 Attempt**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Start 命令必须幂等；重复点击、重试网络请求不得创建多个相同 Attempt。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-05 — Session Manager 根据 Employee、Project/Work Item、安全上下文、CLI Fingerprint、Adapter 能力和 Workspace 查找可恢复会话**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Session Manager 根据 Employee、Project/Work Item、安全上下文、CLI Fingerprint、Adapter 能力和 Workspace 查找可恢复会话。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-06 — Session Lost/Provider Disconnect/Runtime Offline 时进入 Needs Reconcile 或 Lost**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Session Lost/Provider Disconnect/Runtime Offline 时进入 Needs Reconcile 或 Lost，不得仍显示 Running。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-07 — 恢复流程先判断原 Host Resume 能力和绑定有效性；不满足时创建新 Attempt 并构造恢复上下文**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“恢复流程先判断原 Host Resume 能力和绑定有效性；不满足时创建新 Attempt 并构造恢复上下文。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-08 — Execution Center 展示每个 Employee 当前任务、阶段、最近公开活动、运行时间、资源、阻塞原因和最近产物**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Execution Center 展示每个 Employee 当前任务、阶段、最近公开活动、运行时间、资源、阻塞原因和最近产物。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-09 — 支持按权限暂停、恢复、取消、重试、补充指令、重新分配和人工接管；按钮状态由真实 Host 能力和领域状态决定**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持按权限暂停、恢复、取消、重试、补充指令、重新分配和人工接管；按钮状态由真实 Host 能力和领域状态决定。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-10 — 执行结果提交前检查 Attempt 是否仍为有效 Fence；失效 Attempt 只能保存历史结果**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“执行结果提交前检查 Attempt 是否仍为有效 Fence；失效 Attempt 只能保存历史结果。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-11 — 事件按游标补拉、去重、排序和关联对象；UI 断开重连不重复显示或丢失关键状态**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“事件按游标补拉、去重、排序和关联对象；UI 断开重连不重复显示或丢失关键状态。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**EX-AT-12 — 支持并发配额、队列优先级、资源成本/使用量估算和自动调度策略**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持并发配额、队列优先级、资源成本/使用量估算和自动调度策略。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。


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

**模块 PRD 结束。**
