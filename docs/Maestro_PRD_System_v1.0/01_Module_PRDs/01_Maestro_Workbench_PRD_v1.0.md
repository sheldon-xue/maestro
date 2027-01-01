# 01 Maestro Workbench — 模块详细 PRD（L1）

> **G0.3 修订声明（L1 文本层 · 01 Maestro Workbench）**
> - 裁决依据：`g0_3/Decision_Record_v1.0.md`（**SIGNED**，2027-01-01，24 项 XDR，**L0 决策变更 0**），本模块涉及 XDR-01/02/03/10/20/22/23；四项全局规格：`04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`04_Global_Specs/Global_State_Machines_v1.0.md`、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`。
> - 口径：**文本层 FROZEN / 运行层 NOT_TESTED**（部分 BLOCKED），**PASS = 0**；原型模拟及 6 类原型违规逻辑一律 `UNSUPPORTED`，静态 Toast、内存态、自动回复、模拟 CLI 扫描不得作为验收证据。
> - 集成门槛：Orca `v1.4.327` 完整 40 位上游 SHA 未锁定，`ARCH §17` 门槛未全绿，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`；Contract-POC 仅「策略契约验证 PASS」，不得写成真实能力 PASS；性能数值一律 `NOT_FROZEN（待 I0 设备基线实测）`。
> - 本模块收敛（XDR-01/02/03）：`WorkspaceLayout`/`WorkspaceTab` 仅按 `userId+organizationId+scope` 桌面本地持久化视图引用，不持有 Session/业务态；Chat 无有效 Assignment/Attempt 显空态、禁前端生成 Session ID；禁用「默认团队」便捷入口。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 01 / WB

---

## 1. 模块定位

统一产品交互外壳和 Work Item 工作空间，把工作项工具、Agent 会话、流程观察、代码审查、协作和产物视图组合在同一个上下文中。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** Global App Bar、七个一级导航、Contextual Tree、Context Header、Main Surface、Tab/Pane、Inspector、Bottom Dock、布局状态、上下文导航、快捷入口与视图生命周期。

**本模块拥有的主要领域对象：** WorkspaceLayout、Tab、Pane、View Instance、Focus/Selection、Dock/Inspector UI State、最近工作上下文。

**明确不负责：** Work Item/Run/Session/Artifact 等领域状态；Workbench 只引用和呈现，不作为状态事实来源。

### 1.3 用户与使用角色

所有人类用户；需要查看/操控 Agent 工作的开发者、项目负责人、QA 和组织管理员。

### 1.4 入口与页面结构

工作台主界面；全局 App Bar/命令入口；Workspace Tree；Pane/Tab；Inspector；Bottom Dock；布局管理与最近工作区。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

打开应用→恢复最近工作上下文→选择 Project/Work Item→打开相关视图→在 Pane 中切换/移动/聚焦→Inspector 查看对象→Dock 处理事件/终端/Inbox→退出后恢复布局。

### 2.1 流程前置条件

- 当前用户必须具备相应组织/项目/Work Item 范围的访问权限。
- 被操作对象必须处于允许该动作的生命周期状态。
- 需要 Agent Runtime 的操作必须使用 `Discovered/Identified` 且 `Executable`、能力真实运行 PASS、健康非 Offline/Unknown 的资源（仅 `Executable` 可进 Preflight，XDR-08/DSM §4.1）。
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

原型的定位是结构与视觉交互基线。按钮出现、Toast 文案或演示数据不代表后台能力已实现。诸如 CLI 扫描、Agent 回复、PTY 命令、Workflow 暂停、Review 通过等必须在真实客户端通过 Adapter/Runtime/持久化服务完成验收。原型 6 类违规逻辑（含 `PROTO:257` 员工写回 CLI、`PROTO:287` 前端生成 Session ID、`PROTO:309`「默认团队」、`PROTO:207,239` 节点写死执行人、`PROTO:262,295` 普通文本改业务状态、`PROTO:289,292` 静态 Toast 演示）均标 `UNSUPPORTED` 并列入禁用台账（`GFD §2.2`）；关闭工作台或打开 Agent Chat 不得创建 Session/Run/Attempt（XDR-02/DSM §4.2）。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `WB-REQ-NNN` 编号。

#### 4.1.1 Maestro Workbench 应用框架与交互基线

当前原型的整体桌面结构为：顶部 Global App Bar；左侧 Global Navigation；左侧上下文 Tree；中间 Context Header + 主工作区 + Bottom Dock；右侧 Inspector。Inspector 与 Bottom Dock 可独立显示/隐藏。

##### WB-01 Global App Bar

原型包含：组织切换入口、当前导航/Work Item 面包屑、全局搜索入口、快捷操作入口、通知入口、Runtime 在线状态/Agent CLI 数量和用户菜单。

目标行为：
- 全局搜索入口统一承载项目、工作项、员工和命令检索；快捷操作可复用同一命令入口。
- Runtime 状态必须来自真实健康状态；Agent CLI 数量必须来自当前资源清单，不得使用静态演示数作为生产值。
- 通知入口打开通知中心，通知项能够定位到所属 Work Item 或执行对象。
- 当前组织和 Work Item 上下文变化时，面包屑同步更新。

##### WB-02 Global Navigation

当前固定 7 个业务入口：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置；底部另有帮助入口。一级导航切换后更新中间页面和上下文 Tree，不应停止后台 Agent 执行。

##### WB-03 Context Header

- 在工作台展示当前 Project、Work Item 标识和工作流总体状态。
- 当前原型提供“布局”“底部面板”“Inspector”“新建工作项”操作。
- 在其他一级页面展示当前页面名、组织上下文和该页面的主操作，例如新建员工、新建工作流、新建知识文档或新建质量门禁。
- 不同页面的操作需按当前对象状态和权限启用/禁用。

##### WB-04 Workspace Tree

工作台、工作中心、工作流和质量治理页面当前复用 Project Workspace Tree，包含：
- 项目卡片及仓库信息；
- 项目总览、仓库、主分支、Worktrees；
- Work Item 列表和新建工作项入口；
- Agent 员工、Agent Inbox、产物与文档；
- 常用 Workflow 模板快捷入口。

其他一级页面使用上下文 Tree：
- AI 组织：组织总览、AI 员工、团队、角色定义、Runtime Nodes、Agent CLI 安装；
- 知识中心：知识空间、内容类型；
- 设置：基础设置、成员与权限、Runtime 设置、Agent Adapter、审计与日志。

**交互验收要求：** Tree 中每个可见条目必须具有明确的选择、导航或展开行为。当前原型中 Work Item 行可进入 Workbench，但项目总览、仓库、分支、Worktrees、Agent 员工、Inbox、产物和 Workflow 快捷项仍有未接通的演示入口；这些属于原型缺口，不能在实现验收时视为已完成。

##### WB-05 Tab Bar 与视图类型

当前原型每个 Pane 有独立 Tab Bar。初始工作区：
- 左 Pane：前端 Agent（Chat）、任务看板（Board）、团队协作（Collaboration）；默认激活前端 Agent。
- 右 Pane：工作流运行（Workflow）、Diff Review、研发终端（Terminal）；默认激活工作流运行。

“打开视图”菜单当前支持：Agent Chat、任务看板、Workflow Canvas、Terminal、Diff Review、Collaboration Room、Artifact。

Tab 的产品语义（XDR-01 / SCHEMA-BAN-05）：`WorkspaceTab { tabId, viewType, resourceRef: { objectType, objectId, version? }, title, dirtyState }` 仅引用业务对象/视图，不持有也不持久化 `MaestroSessionId`、`ProviderSessionId`、`AttemptId`、`WorkflowRunId`、`ExecutionOutcome`、`QualityResult`、`BusinessAcceptance`、`Employee.cli`；切换/关闭 Tab 不应自动终止后台执行资源。视图仅订阅事件，不拥有业务生命周期。

当前原型支持：激活 Tab、关闭当前 Tab（每个 Pane 至少保留一个视图）、通过 Pane 工具按钮移动当前 Tab、拖动 Tab 到另一个 Pane。

当前原型未覆盖：同一 Pane 内 Tab 排序拖动、Pin Tab、最近关闭恢复、同类型视图多实例资源选择、Tab 未保存状态保护。除非另行更新原型，这些不应描述为当前已设计交互。

##### WB-06 Split Panes

当前原型是 **双 Pane 模型**，不是任意数量的多 Pane 画布：
- 默认左右并排；支持左右分栏与上下分栏两种排列；
- 支持拖动分隔线调整比例；
- 支持聚焦/最大化某一 Pane，并恢复双 Pane；
- 支持把活动 Tab 移动到另一 Pane；
- Tree、Inspector 和 Bottom Dock 可分别隐藏/展开。

当前原型未实现嵌套 Split Tree、第三个以上 Pane、关闭 Pane、新建 Pane、跨 Pane 任意拖放落点、命名布局预设。上述能力必须明确列为后续原型设计项，不得在当前交互规格中写成已存在操作。

##### WB-07 Main Surface 与当前视图

主工作区通过 Tab 选择视图，当前支持以下七类：

| View Type | 当前原型表现 | 主要操作/行为 | 当前限制 |
|---|---|---|---|
| Agent Chat | 员工头像、身份、状态、消息时间线和输入框 | 切换员工、查看 Session 信息、发送补充消息 | 响应为模拟文本，不连接真实 Agent |
| Board | Work Item 看板列和卡片 | 查看/创建工作项、展示状态分组 | 拖放状态迁移与数据持久化尚未形成完整闭环 |
| Workflow Canvas / Run | 五个示例节点，含前置节点、前后端并行节点和 QA 等待节点 | 选择节点、查看运行详情、发出暂停请求、添加节点入口 | 运行画布以示例数据为主；添加节点目前仅有演示反馈，没有完整节点编辑器 |
| Terminal | 终端外观、命令输出和输入框 | 输入命令并显示演示回显 | 明确不执行本机命令；真实 PTY 连接未接入原型 |
| Diff Review | 示例代码 Diff、增删行、审查意见 | 添加评论、通过审查 | Diff 和审查为静态演示，不关联真实 Git SHA/行锚点 |
| Collaboration Room | 工作项协作消息/问题列表 | 发送消息、回复消息 | 当前消息模型和投递确认仅做简化演示 |
| Artifact | 工作项产物列表 | 浏览样例文档/产物 | 预览、版本、下载和来源校验需后续完善 |

##### WB-08 Inspector

当前 Inspector 是右侧上下文面板，支持三类主要上下文：
1. Work Item：标题、状态、进度、优先级、截止时间、Project/Team/Workflow Run、成员和 Git Worktree；
2. Workflow Node：NodeRun、Attempt、Assignment、Employee、CLI、Runtime Node、Maestro Session 和 Provider Session 摘要，并提供分配资源/打开员工会话；
3. Employee Profile：员工身份、角色、CLI 未绑定说明、历史工作项和编辑入口。

PRD 后续要求 Defect、Approval、Artifact、Runtime Node、Agent Installation、Workspace 等对象也可在 Inspector 展示；这些当前属于扩展对象类型，必须先补原型态再进入对应 UI 实现。

##### WB-09 Bottom Dock

当前 Bottom Dock 仅有四个 Tab：
- Terminal；
- 运行事件；
- Agent Inbox；
- 测试输出。

支持切换、收起/展开和最大化高度。Dock 隐藏不得终止 Agent、PTY 或 Workflow Run。日志、错误、工具调用如需单独视图，应先决定是并入“运行事件”还是增加新 Dock Tab，并同步更新原型和本节。

##### WB-10 Layout 与状态持久化

当前原型演示保存的状态包括：布局方向、分栏比例、左右 Pane 的 Tab 清单及激活 Tab，使用浏览器 `localStorage` 保存。

正式产品目标（XDR-01/XDR-20）：`WorkspaceLayout` 实例由 01 唯一持有，按 `userId + organizationId + scope` 在**桌面本地**持久化、跨设备不同步；11 仅通过 `SET-REQ-002` 提供默认配置值，不写 01 布局实例。字段白名单禁含 SCHEMA-BAN-05 所列 Session/Attempt/Run/业务结果字段；具备 Schema Version 与迁移，逐 `resourceRef` 重校验存在性与权限，坏 Tab 降级占位、结构损坏回退默认并留副本；布局状态与 Session/Workflow Run 状态分离。

当前原型差距：尚未实现多命名布局、跨项目/Work Item 布局隔离、坏 Tab 占位恢复和 Schema Migration；浏览器 `localStorage` 仅为原型演示方式，不是正式持久化技术要求。

##### WB-11 交互状态与快捷操作

当前可见的全局搜索/命令入口快捷键为 `⌘/Ctrl + K`；Chat 输入支持 Enter 发送、Shift+Enter 换行；帮助弹窗提供工作台面板快捷键说明。正式产品还需补齐 Windows/Linux 快捷键映射、键盘可替代拖动、焦点管理、Loading/Empty/Error/Offline/Permission Denied/Conflict 状态。

##### WB-12 退出与后台执行

关闭工作台面板、Tab、Inspector 或 Dock 只改变界面布局，不代表停止执行。关闭应用窗口与退出 Daemon 必须分离；存在运行中 Attempt/PTY 时需按 Runtime 能力和用户策略处理。

#### 4.1.2 Work Item Workspace 的视图与跨面板关系

一个 Work Item 是多个视图共享的业务上下文。当前原型通过顶部 Work Item 面包屑、左侧 Work Item 选择、Inspector、Chat/Workflow/Diff/Collaboration/Artifact 等 Pane 视图关联同一示例 Work Item。

- Board 回答任务处于什么状态；
- Workflow 回答依赖关系和节点运行到了哪里；
- Agent Chat 回答某个员工正在如何执行任务（仅公开活动，不呈现私有推理链）；
- Collaboration 回答不同员工/人类之间传递了什么消息、问题和决策；
- Terminal 呈现某个执行 Workspace 的命令交互；
- Diff Review 呈现代码变更及审查意见；
- Artifact 呈现工作项的文档和交付物。

正式产品可增加 Overview、Session 专项详情、Test Report、Defect/Rework、History 等视图，但它们不是 v2 原型当前的七种 Tab 类型。增加前必须先完成交互设计和 Tab/Pane 注册规则。


### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| WB-REQ-001 | P0 | 应用启动恢复上次有效布局和最后访问上下文；无效资源引用应降级为空视图并保留其余布局。 |
| WB-REQ-002 | P0 | 支持打开视图时选择目标 Pane；若 Pane 已最大化，应明确是加入隐藏 Pane 还是恢复双 Pane。 |
| WB-REQ-003 | P0 | 支持 Tab 资源定位和跨导航回跳；打开同一 resourceId 的策略应配置为复用已有 Tab 或新开 Tab。 |
| WB-REQ-004 | P0 | Tab 关闭前对未保存编辑内容执行确认；关闭只影响视图，不终止会话或工作流。 |
| WB-REQ-005 | P0 | 支持 Inspector 对 Work Item、Node Run、Employee、Assignment、Attempt、Session、Artifact 等对象显示上下文属性及合法动作。 |
| WB-REQ-006 | P0 | Dock 可聚合 Terminal、Runtime Events、Agent Inbox、Test Output；单个 Dock 内容故障不得影响主视图。 |
| WB-REQ-007 | P0 | 全局搜索/命令面板需按用户权限检索并支持跳转 Work Item、Employee、Workflow、Artifact 和命令。 |
| WB-REQ-008 | P0 | 提供布局默认值、重置、保存命名布局和项目级布局偏好；布局 schema 需要版本升级策略。 |
| WB-REQ-009 | P1 | 支持可配置多层 Split、Pane 拖放、跨窗口/显示器和布局模板共享。 |
| WB-REQ-010 | P1 | 支持最近访问、收藏视图、快捷键自定义和工作区快速切换。 |

### 4.3 字段与数据校验

**统一引用：** 本模块字段、字段级约束与服务端校验统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（下称 `GFD`）§1.4 通用列口径、§2.1 `SCHEMA-BAN-01～06`、§5.1–5.2 服务端二次校验与错误码，对象字段表对应 `§6` 01 行：**O-77 `WorkspaceLayout`、O-78 `Workspace Tab`**；不另立第二套字段、类型、枚举或校验口径。

**本模块特有补充：**
- `WB-10` / `WB-REQ-008` 的 UI Layout 白名单严格按 `GFD §2.1 SCHEMA-BAN-05`：仅保存方向、比例、Tab 清单（`tabId/viewType/resourceRef/title/dirtyState`）、激活 Tab、Dock/Inspector 可见性与最后访问上下文；禁存 Session/Attempt/Run/三态结果及 `Employee.cli`。
- 布局按 `userId + organizationId + scope` 桌面本地持久化、跨设备不同步；`schemaVersion` 迁移须保留原始副本。
- 原型 6 类违规逻辑按 `GFD §2.2` 全部 `UNSUPPORTED`；打开 Agent Chat 无有效 Assignment/Attempt 时显空态与执行分配入口，前端禁生成 Session ID（XDR-02/DSM §4.2）。

### 4.4 状态与生命周期

**统一引用：** 状态枚举、允许转换、发起者词表与服务端强制规则统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（下称 `DSM`）§0.2 服务端拒绝/幂等/乐观锁与 Fence 三原则、§4.1 唯一时序链、§4.2 Chat 空态，对应 `§6` 01 行：**§3.12 SM-49**；不另立第二套状态机。

**本模块特有补充：** 布局的启动恢复、坏 `resourceRef` 降级占位、结构损坏回退默认布局与迁移失败留副本均经服务端/本地 schema 校验，且不得触发或改写 Session/Attempt/Workflow Run 业务状态；关闭 Tab/Inspector/Dock/应用窗口只改变 UI 状态，不终止后台执行（`WB-12`）。

### 4.5 列表与详情通用要求

**统一引用：** 列表默认排序、筛选、搜索、分页/虚拟滚动、空态、归档与受限引用统一遵循 `GFD §1.4` 通用列口径与 `DSM §0.2` 服务端权威原则；无权限关联对象显示受限引用，不泄露标题、路径或敏感字段（`GFD`、`PM §5`）。

**本模块特有补充：** Tree/Tab/Inspector/Dock 仅渲染 Core/Daemon 查询与领域事件的权威值；Inspector 对 Maestro Session ID 与 Provider Session ID 分栏显示，Employee Profile 显示「未绑定 Agent CLI」且无 CLI/Runtime/Session 永久字段；坏引用 Tab 降级为「引用失效/受限」占位且保留其余 Tab。

### 4.6 权限与审计

**统一引用：** 人类权限以 `L0:370` 四类角色（R1/R2/R3/R4）为唯一基线，业务角色仅分栏展示；角色×范围×动作矩阵、SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、四层策略优先级、统一四态回执与审计统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（下称 `PM`）§0.2、§1（01 对应 `§1.6 K6`）、§2、§3、§4、§6（NEG-08/16）及 `§7` 01 行；不另立第二套权限口径。

**本模块特有补充：** 01 唯一持有 `WorkspaceLayout` 实例，11 仅提供默认配置值；UI 隐藏与按钮禁用不构成权限边界，写操作由服务端纵深校验并留 append-only 审计；AI Employee 权限仅来自本次 Assignment 最小权限快照。

### 4.7 事件与跨模块集成

**统一引用：** 命令/API/IPC 与领域事件 envelope、幂等去重、重放与跨模块集成统一遵循 `DSM §0.2`、`PM §5` 与 `GFD §1.4`；01 对业务领域只订阅事件与只读查询，禁止直接写其他模块内部表或反向改写来源业务状态。

**本模块特有补充：** 事件关联 `workspaceLayoutId`、`userId`、`organizationId`、`scope` 与 `correlationId`；`layout.restored`、`tab.degraded` 等 UI 事件仅为视图诊断，不改变 `executionOutcome`/`qualityResult`/`businessAcceptance`（XDR-18/XDR-20）。

### 4.8 异常与边界场景

**统一引用：** 并发版本冲突（`VERSION_CONFLICT`）、重复提交幂等、资源失效、权限撤销、客户端重启、网络/Runtime 中断与受限引用的服务端拒绝及负向用例统一执行 `DSM §5`（NR-01/NR-02/NR-15 等）、`PM §6`、`GFD §2`、`GPM §5`；下表仅列本模块特有表现，不构成第二套判定标准。

| 场景 | 本模块特有表现（依据全局规格） | 验收证据形态 |
|---|---|---|
| 布局引用对象归档/无权限 | 对应 Tab 降级占位，其余 Tab 与布局保留（DSM §0.2、GFD §1.4） | 布局 JSON + `tab.degraded` 事件 |
| 布局 schema 损坏/版本过旧 | 回退默认布局并保留原记录副本，不白屏（GFD §6 01 行） | 迁移前后副本与事件 |
| 退出/重启客户端 | 仅恢复布局，不终止 Running Attempt/PTY/Session，无新增 Session/Run（DSM §4.1） | 重启前后 Attempt/Host PID 对照 |
| Dock 单个内容源故障 | 故障 Tab 显示可重试错误态与 Correlation ID，主视图与其他 Tab 可用 | 故障注入录屏与日志 |
| 权限撤销/离线 | 受限引用与只读缓存，写命令禁用，服务端纵深拒绝（PM §3.3/§6） | 审计与拒绝日志 |

---

## 5. 非功能要求

**统一引用：** 本模块全部非功能口径统一引用四项全局规格，不另立第二套口径：
1. **字段与 Schema：** `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（§1.2–1.3 能力双轴与 15 项能力字典、§2 Schema 禁令、§6 01 行）。
2. **性能：** 指标口径、分子/分母/统计窗口/排除条件/采集点按 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.1（**PM-01-01～06**）执行；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、耗时异步化、实时事件节流批处理仅为降级策略描述，不构成数值承诺。
3. **状态与可靠性：** `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2、§3.12 SM-49、§4、§5（幂等、乐观锁、Fence）。
4. **安全与权限：** `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1.6 K6、§2、§3、§4、§6。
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

> **原 XX-AT-01–10 已废弃**（10 条模板伪验收无输入、步骤、状态/事件断言、负向分支与 `E2E:7` 证据绑定，不得作为验收或放行依据；依据 `Decision_Record_v1.0.md` S2-13 与 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §1）。以下用例逐条取自 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.1（来源 `Review_01` §3 WB-ACK-01–08），均绑定 `E2E:7` 15 项证据字段；能力状态 `Not Tested` / 证据状态 `NOT_TESTED`（或 `BLOCKED`/`UNSUPPORTED`），**PASS = 0**，取得真实桌面客户端 + 后端证据前不得标 PASS。模块负向基线：`NR-01 / NR-02 / NR-15 / PERM-NEG-08`（负向全集见替换清单 §4）。


- 废弃：`01_Maestro_Workbench_PRD_v1.0.md:297–329` 原 XX-AT-01–10；替换来源：Review_01 §3 WB-ACK-01–08（L165–221）；模块负向基线：`NR-01 / NR-02 / NR-15 / PERM-NEG-08`，负向全集见 §4。
- 备注：Review_01 §3 给出 8 条逐条结构化用例（输入/步骤/预期/证据/失败分支），本文件原样继承并补齐负向与 E2E 关联。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `WB-ACK-01` (`Review_01`:165) | `WB-REQ-001` | 【输入数据】有效布局 `L1`：左 Pane `[Agent Chat→MS-001（关联真实 Attempt ATT-001）、Board→WI-A]`；右 Pane `[Workflow Run→WR-001、Diff Review→Commit SHA C1]`；比例 60/40；Dock 打开并选中「Agent Inbox」；Inspector 打开；最后访问上下文 `WI-A`。另准备 `WI-B` 且撤销 `U-Owner` 对 `WI-B` 的读取权限。 【步骤】1) 用 `U-Owner` 登录并打开工作台，按上述数据布置 `L1`；2) 由管理员归档 `C1` 对应的 Artifact/Review 上下文，并撤销 `WI-B` 权限（若 `L1` 含 `WI-B` 引用）；3) 在 `ATT-001` 处于 Running 时完全退出桌面客户端窗口（不停止 Daemon）；4) 重新启动桌面客户端并登录 `U-Owner`，观察恢复结果；5) 查询 Core 的 Run/Attempt/Session 与 Host 进程。 | 恢复 `L1` 的方向、比例、激活 Tab、Dock/Inspector 可见性与 Dock Tab；最后访问上下文 `WI-A` 被恢复；失效/无权限的 Diff Tab 降级为「引用失效/受限」占位并保留其余 3 个 Tab，其他布局不丢失；退出/重启前后 `ATT-001` 持续 Running、`MS-001` 未异常结束、Host 进程未被 Tab 关闭或客户端退出终止；无新增 Session/Run。 | 客户端全步骤录屏；`GET workspace-layout(ownerId=U-Owner, scope=P-A/WI-A)` 返回 JSON（含 `schemaVersion`、各 Tab 的 `viewType/resourceRef/status`）；审计事件 `layout.restored`、`tab.degraded`（Event ID、Correlation ID、Occurred At）；重启前后 `attempt(ATT-001)`/`maestroSession(MS-001)` 查询快照与 Host PID 对照；构建 SHA/版本/OS/Adapter 版本记录。；【失败分支】布局 JSON 损坏时回退默认布局且不丢失原记录副本；结论状态 NOT_TESTED。；标题显式关联 E2E-17 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17（模块族：E2E-17、E2E-05、E2E-18、E2E-19） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-02` (`Review_01`:172) | `WB-REQ-002` | 【输入数据】双 Pane 布局，右 Pane 已最大化；`WI-B` 的 Artifact 视图与 `WR-001` 的 Workflow 视图可访问。 【步骤】1) 在右 Pane 点击「聚焦此面板」使其最大化；2) 通过全局搜索定位 `WI-B` →「打开 Artifact 视图」，在目标 Pane 选择「加入隐藏 Pane」；3) 观察右 Pane 是否仍保持最大化，点击「恢复双面板」确认新 Tab 位于左 Pane；4) 再次最大化右 Pane，选择「恢复双 Pane 并在右 Pane 打开」，观察新 Tab 激活位置；5) 退出并重启客户端。 | 两种语义由用户显式选择且结果确定，不做隐式猜测；最大化态下隐藏 Pane 的 Tab 不丢失；重启后方向与 Tab 归属一致；全过程无 Session/Run/Attempt 创建事件。 | ；【失败分支】目标 Pane 无权限或目标资源失效时不加入 Tab，保留用户输入并显示原因；状态 NOT_TESTED。；标题显式关联 E2E-17 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17（模块族：E2E-17、E2E-05、E2E-18、E2E-19） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-03` (`Review_01`:179) | `WB-REQ-003` | 【输入数据】`WI-A`、`WI-B`（均为 Board 的合法 resourceRef）；策略配置项 `reusePolicy = reuse \| newTab`；已存在的 `WR-001` NodeRun `NR-001` 与对应 `MS-001`。 【步骤】1) `reusePolicy=reuse`，从 Tree 打开 `WI-A` 的 Board；2) 从「工作中心」导航点击 `WI-A` 与 `WI-B`，观察工作台激活/新增的 Tab；3) 切换为 `reusePolicy=newTab`，再次打开 `WI-A` Board；4) 从「工作流」导航点击 `NR-001` 的「打开员工会话」，回跳工作台；5) 在左 Pane 和右 Pane 分别打开同一 `resourceRef`，验证 Tab 定位；6) 重启并重复步骤 4。 | `reuse` 策略下同 `resourceRef` 复用并激活已有 Tab（不重复创建），不同 `resourceRef` 新增 Tab；`newTab` 策略下同 `resourceRef` 生成独立 Tab；跨导航回跳精确定位目标 Pane/Tab 而不强制重置 Inspector 选中对象；Tab 清单中所有条目有稳定 `tabId` 与 `resourceRef{objectType,objectId}`；定位只改变视图，不创建 Session/Run/Attempt。 | ；【失败分支】`resourceRef` 不存在或被拒时显示受限/失效占位，不生成空 Tab；状态 NOT_TESTED。 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17、E2E-05、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-04` (`Review_01`:186) | `WB-REQ-004` | 【输入数据】按 E2E-06 经真实 CLI 启动的 `ATT-001`（关联 `MS-001`、Provider Binding、PTY 会话）；Diff Review 视图中未提交的评论草稿 `D-1`。 【步骤】1) 确认 `ATT-001=Running` 并记录 Host PID；2) 在 Diff Review Tab 输入 `D-1` 但**不点击提交**；3) 点击该 Tab 的 `×`；4) 选「取消」，观察 Tab/草稿；5) 再次点击 `×` 并选「放弃」；6) 通过 Core 查询 `ATT-001`、`MS-001`、Host 进程与 Review 表；7) 退出并重启客户端。 | 步骤 4 保留 Tab 与草稿；步骤 5 关闭 Tab、丢弃草稿且不写入任何 Review/Comment 记录；关闭前后 `ATT-001=Running`、PTY 会话存活、Host PID 不变；重启后布局不含该 Tab 但 `ATT-001` 状态与事件历史完整；草稿不出现在持久化 WorkspaceLayout 中。 | ；【失败分支】确认弹窗触发时客户端崩溃，重启后草稿按策略清除且不产生伪业务记录；状态 NOT_TESTED。；标题显式关联 E2E-17 | NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-06、E2E-17（模块族：E2E-17、E2E-05、E2E-18、E2E-19） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-05` (`Review_01`:193) | `WB-REQ-005` | 【输入数据】真实对象 `WI-A`、`NR-001`、`ASG-001`、`ATT-001`、`MS-001` + `provider_session_X`、`ART-001`、`EMP-001`（无 CLI 绑定）；`U-Owner` 与 `U-RO`。 【步骤】1) 以 `U-Owner` 依次选中 7 类对象，核对 Inspector 展示字段、来源模块、状态与合法动作；2) 在 Employee Profile 检查是否存在 CLI 字段；3) 在 NodeRun 检查 Maestro Session 与 Provider Session 是否分栏；4) 切换到 `U-RO` 重复选中并尝试触发任何写动作；5) 用门禁要求检查准备阶段（无 Assignment/Attempt）选中 `EMP-001` 与 `NR-001` 时是否出现 Session ID。 | 字段值均来自 Core 查询/事件而非前端缓存；`EMP-001` 显示「未绑定 Agent CLI」且无 CLI/Runtime/Session 字段；Maestro Session ID 与 Provider Session ID 分栏显示；写动作由目标模块权限与状态机决定，禁用时显示所需权限；Inspector 本身不创建 Session/Run/Assignment；`U-RO` 仅可见授权范围内对象，受限引用不泄露标题/路径；无权限拒绝写审计。 | ；【失败分支】目标对象并发更新或权限撤销时显示最新状态/受限引用，不显示过期值；状态 NOT_TESTED。；标题显式关联 E2E-17、E2E-05 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17、E2E-05（模块族：E2E-17、E2E-05、E2E-18、E2E-19） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-06` (`Review_01`:200) | `WB-REQ-006` | 【输入数据】真实 PTY 终端会话 `PTY-1`、Runtime Events 订阅、1 条待确认 `Question` Inbox 项、1 份真实 `Test Run` 报告。 【步骤】1) 依次切换 4 个 Dock Tab 并核对内容与来源；2) 收起/展开/最大化 Dock；3) 在 `ATT-001` 运行中注入故障：断开 Runtime Events WebSocket 订阅（或令 Test Output 查询返回 5xx）；4) 观察 Main Surface 与其余 3 个 Dock Tab；5) 恢复订阅/服务并重复事件推送。 | 故障 Tab 显示可重试错误态与 Correlation ID，其他 3 Tab 与双 Pane 主视图正常可用；Dock 收起/隐藏不影响 `PTY-1`、`ATT-001` 与 Workflow Run；恢复后重连且不重复追加同一 `eventId` 的事件；Dock 日志/通知不含 Token/密钥。 | ；【失败分支】多个 Tab 同时故障时主视图仍可用并给出整体降级状态；状态 NOT_TESTED。；标题显式关联 E2E-17、E2E-19 | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17、E2E-19（模块族：E2E-17、E2E-05、E2E-18、E2E-19） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-07` (`Review_01`:207) | `WB-REQ-007` | 【输入数据】测试关键词 `MAESTRO-142`（`P-A` 内 Work Item 标题）、`Confidential-Design`（`U-RO` 无权限 Artifact 标题）；命令「新建工作项」；`U-Owner` 与 `U-RO`。 【步骤】1) 以 `U-Owner` 在 macOS 按 `⌘K`、在 Windows 按 `Ctrl+K` 打开命令面板，输入关键词并点击 Work Item/Employee/Workflow/Artifact 结果跳转；2) 执行 1 条有权限命令并观察幂等性（连续双击提交）；3) 以 `U-RO` 搜索同样的两个关键词；4) 断开 Core 连接后搜索。 | 仅返回当前用户权限内对象并正确跳转到目标 Pane/Tab；无权限对象不出现在结果中且不以标题/路径片段泄露；命令项按权限启用/禁用；双击同一命令仅产生一次业务效果（同一 `commandId`）；离线显示离线态、仅允许已授权只读缓存，写命令禁用。 | ；【失败分支】搜索后端超时显示可重试错误且不伪造空结果；状态 NOT_TESTED。 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17、E2E-05、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WB-ACK-08` (`Review_01`:214) | `WB-REQ-008` | 【输入数据】全新用户 `U-New`（无任何布局记录）；`P-A`、`P-B`；命名布局 `Review-Layout`（左 Diff Review + 右 Workflow Run）；`schemaVersion=1` 的历史布局记录（含已废弃 `viewType:'legacy-chat'` 与有效 Tab 各一）；正在运行的 `ATT-001`。 【步骤】1) `U-New` 首次登录检查默认布局；2) `U-Owner` 在 `P-A` 布置并「保存为命名布局 Review-Layout」；3) 切换到 `P-B` 检查项目级布局偏好；4) 回到 `P-A` 执行「重置为默认布局」；5) 注入 `schemaVersion=1` 记录后重启客户端，观察迁移与废弃 Tab 降级；6) 查询 `ATT-001` 状态。 | 默认布局与重置生效；命名布局可按用户/项目列出、加载、删除且不影响运行；`P-A` 与 `P-B` 布局隔离互不覆盖；v1 记录成功迁移至当前 schema，废弃 Tab 降级占位而有效 Tab 保留；迁移失败保留原始记录副本并提供重置入口；全过程 `ATT-001` 不受影响，无 Session/Run/Attempt 新增。 | ；【失败分支】命名冲突提示覆盖/另存而非静默覆盖；迁移失败不白屏；状态 NOT_TESTED。 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-15 / PERM-NEG-08] | E2E-17、E2E-05、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |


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
| `## 4.2 Maestro Workbench 应用框架与交互基线` | `#### 4.1.1 Maestro Workbench 应用框架与交互基线` | 纳入 `### 4.1 继承的产品需求`，WB-01～WB-12 标题层级顺延为 `#####` |
| `## 4.3 Work Item Workspace 的视图与跨面板关系` | `#### 4.1.2 Work Item Workspace 的视图与跨面板关系` | 消除两个 4.3 与 4.2 顺序错乱 |
| `### 4.2 本模块补充需求` | `### 4.2 本模块补充需求` | 位置归位至 4.1 之后，WB-REQ-001～010 不变 |
| `### 4.3～4.8` 通用模板段 | `### 4.3～4.8` 统一引用四项全局规格 + 本模块特有补充 | 不另立第二套字段/枚举/权限/性能口径 |
| `### 6.2 重点模块验收场景` | `### 6.2 可执行验收场景（真实桌面客户端）` | 逐 P0 可执行用例替换 |

**废弃声明：** 原 XX-AT-01–10 已废弃；保留全部 WB-01～WB-12 与 WB-REQ-001～010 需求 ID 不变，不删需求、不编造 ID。

**模块 PRD 结束。**
