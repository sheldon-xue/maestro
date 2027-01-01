# 01 Maestro Workbench — 模块详细 PRD（L1）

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `WB-REQ-NNN` 编号。

## 4.2 Maestro Workbench 应用框架与交互基线

当前原型的整体桌面结构为：顶部 Global App Bar；左侧 Global Navigation；左侧上下文 Tree；中间 Context Header + 主工作区 + Bottom Dock；右侧 Inspector。Inspector 与 Bottom Dock 可独立显示/隐藏。

### WB-01 Global App Bar

原型包含：组织切换入口、当前导航/Work Item 面包屑、全局搜索入口、快捷操作入口、通知入口、Runtime 在线状态/Agent CLI 数量和用户菜单。

目标行为：
- 全局搜索入口统一承载项目、工作项、员工和命令检索；快捷操作可复用同一命令入口。
- Runtime 状态必须来自真实健康状态；Agent CLI 数量必须来自当前资源清单，不得使用静态演示数作为生产值。
- 通知入口打开通知中心，通知项能够定位到所属 Work Item 或执行对象。
- 当前组织和 Work Item 上下文变化时，面包屑同步更新。

### WB-02 Global Navigation

当前固定 7 个业务入口：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置；底部另有帮助入口。一级导航切换后更新中间页面和上下文 Tree，不应停止后台 Agent 执行。

### WB-03 Context Header

- 在工作台展示当前 Project、Work Item 标识和工作流总体状态。
- 当前原型提供“布局”“底部面板”“Inspector”“新建工作项”操作。
- 在其他一级页面展示当前页面名、组织上下文和该页面的主操作，例如新建员工、新建工作流、新建知识文档或新建质量门禁。
- 不同页面的操作需按当前对象状态和权限启用/禁用。

### WB-04 Workspace Tree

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

### WB-05 Tab Bar 与视图类型

当前原型每个 Pane 有独立 Tab Bar。初始工作区：
- 左 Pane：前端 Agent（Chat）、任务看板（Board）、团队协作（Collaboration）；默认激活前端 Agent。
- 右 Pane：工作流运行（Workflow）、Diff Review、研发终端（Terminal）；默认激活工作流运行。

“打开视图”菜单当前支持：Agent Chat、任务看板、Workflow Canvas、Terminal、Diff Review、Collaboration Room、Artifact。

Tab 的产品语义：Tab 仅引用业务对象/视图，不拥有 Agent Session、Workflow Run、PTY 或 Worktree 生命周期。切换/关闭 Tab 不应自动终止后台执行资源。

当前原型支持：激活 Tab、关闭当前 Tab（每个 Pane 至少保留一个视图）、通过 Pane 工具按钮移动当前 Tab、拖动 Tab 到另一个 Pane。

当前原型未覆盖：同一 Pane 内 Tab 排序拖动、Pin Tab、最近关闭恢复、同类型视图多实例资源选择、Tab 未保存状态保护。除非另行更新原型，这些不应描述为当前已设计交互。

### WB-06 Split Panes

当前原型是 **双 Pane 模型**，不是任意数量的多 Pane 画布：
- 默认左右并排；支持左右分栏与上下分栏两种排列；
- 支持拖动分隔线调整比例；
- 支持聚焦/最大化某一 Pane，并恢复双 Pane；
- 支持把活动 Tab 移动到另一 Pane；
- Tree、Inspector 和 Bottom Dock 可分别隐藏/展开。

当前原型未实现嵌套 Split Tree、第三个以上 Pane、关闭 Pane、新建 Pane、跨 Pane 任意拖放落点、命名布局预设。上述能力必须明确列为后续原型设计项，不得在当前交互规格中写成已存在操作。

### WB-07 Main Surface 与当前视图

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

### WB-08 Inspector

当前 Inspector 是右侧上下文面板，支持三类主要上下文：
1. Work Item：标题、状态、进度、优先级、截止时间、Project/Team/Workflow Run、成员和 Git Worktree；
2. Workflow Node：NodeRun、Attempt、Assignment、Employee、CLI、Runtime Node、Maestro Session 和 Provider Session 摘要，并提供分配资源/打开员工会话；
3. Employee Profile：员工身份、角色、CLI 未绑定说明、历史工作项和编辑入口。

PRD 后续要求 Defect、Approval、Artifact、Runtime Node、Agent Installation、Workspace 等对象也可在 Inspector 展示；这些当前属于扩展对象类型，必须先补原型态再进入对应 UI 实现。

### WB-09 Bottom Dock

当前 Bottom Dock 仅有四个 Tab：
- Terminal；
- 运行事件；
- Agent Inbox；
- 测试输出。

支持切换、收起/展开和最大化高度。Dock 隐藏不得终止 Agent、PTY 或 Workflow Run。日志、错误、工具调用如需单独视图，应先决定是并入“运行事件”还是增加新 Dock Tab，并同步更新原型和本节。

### WB-10 Layout 与状态持久化

当前原型演示保存的状态包括：布局方向、分栏比例、左右 Pane 的 Tab 清单及激活 Tab，使用浏览器 `localStorage` 保存。

正式产品目标：布局应按当前用户及 Project/Work Item 上下文持久化，具备 Schema Version 和迁移；布局状态与 Session/Workflow Run 状态分离。单个无效 Tab 不得导致整个布局丢失。

当前原型差距：尚未实现多命名布局、跨项目/Work Item 布局隔离、坏 Tab 占位恢复和 Schema Migration；浏览器 `localStorage` 仅为原型演示方式，不是正式持久化技术要求。

### WB-11 交互状态与快捷操作

当前可见的全局搜索/命令入口快捷键为 `⌘/Ctrl + K`；Chat 输入支持 Enter 发送、Shift+Enter 换行；帮助弹窗提供工作台面板快捷键说明。正式产品还需补齐 Windows/Linux 快捷键映射、键盘可替代拖动、焦点管理、Loading/Empty/Error/Offline/Permission Denied/Conflict 状态。

### WB-12 退出与后台执行

关闭工作台面板、Tab、Inspector 或 Dock 只改变界面布局，不代表停止执行。关闭应用窗口与退出 Daemon 必须分离；存在运行中 Attempt/PTY 时需按 Runtime 能力和用户策略处理。

## 4.3 Work Item Workspace 的视图与跨面板关系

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

**WB-AT-01 — 应用启动恢复上次有效布局和最后访问上下文；无效资源引用应降级为空视图并保留其余布局**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“应用启动恢复上次有效布局和最后访问上下文；无效资源引用应降级为空视图并保留其余布局。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-02 — 支持打开视图时选择目标 Pane；若 Pane 已最大化**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持打开视图时选择目标 Pane；若 Pane 已最大化，应明确是加入隐藏 Pane 还是恢复双 Pane。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-03 — 支持 Tab 资源定位和跨导航回跳；打开同一 resourceId 的策略应配置为复用已有 Tab 或新开 Tab**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持 Tab 资源定位和跨导航回跳；打开同一 resourceId 的策略应配置为复用已有 Tab 或新开 Tab。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-04 — Tab 关闭前对未保存编辑内容执行确认；关闭只影响视图**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Tab 关闭前对未保存编辑内容执行确认；关闭只影响视图，不终止会话或工作流。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-05 — 支持 Inspector 对 Work Item、Node Run、Employee、Assignment、Attempt、Session、Artifact 等对象显示上下文属性及合法动作**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持 Inspector 对 Work Item、Node Run、Employee、Assignment、Attempt、Session、Artifact 等对象显示上下文属性及合法动作。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-06 — Dock 可聚合 Terminal、Runtime Events、Agent Inbox、Test Output；单个 Dock 内容故障不得影响主视图**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Dock 可聚合 Terminal、Runtime Events、Agent Inbox、Test Output；单个 Dock 内容故障不得影响主视图。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-07 — 全局搜索/命令面板需按用户权限检索并支持跳转 Work Item、Employee、Workflow、Artifact 和命令**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“全局搜索/命令面板需按用户权限检索并支持跳转 Work Item、Employee、Workflow、Artifact 和命令。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-08 — 提供布局默认值、重置、保存命名布局和项目级布局偏好；布局 schema 需要版本升级策略**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“提供布局默认值、重置、保存命名布局和项目级布局偏好；布局 schema 需要版本升级策略。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-09 — 支持可配置多层 Split、Pane 拖放、跨窗口/显示器和布局模板共享**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持可配置多层 Split、Pane 拖放、跨窗口/显示器和布局模板共享。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**WB-AT-10 — 支持最近访问、收藏视图、快捷键自定义和工作区快速切换**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持最近访问、收藏视图、快捷键自定义和工作区快速切换。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。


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
