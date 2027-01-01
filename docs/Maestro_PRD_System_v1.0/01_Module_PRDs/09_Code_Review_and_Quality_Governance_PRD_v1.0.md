# 09 Code Review & Quality Governance — 模块详细 PRD（L1）

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 09 / QG

---

## 1. 模块定位

基于真实代码版本和验收标准执行 Review、Test、质量门禁、缺陷管理、返工和最终交付签收。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** Diff Review、Commit Review、Review Request/Result、Test Run/Report、Quality Gate、Defect、Rework Cycle、Business Acceptance。

**本模块拥有的主要领域对象：** Review Context/Comment/Result、Test Plan/Run/Case/Report、Quality Gate/Result、Defect、Rework Cycle、Acceptance Record。

**明确不负责：** Git Worktree 创建和合并操作本身、Agent 运行时状态本身。

### 1.3 用户与使用角色

开发者、独立 Reviewer、QA、项目负责人、最终验收人。

### 1.4 入口与页面结构

Quality Dashboard；Diff Review；Review Queue；Test Runs/Reports；Defect List/Detail；Rework Tracker；Acceptance Summary。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

Commit/Artifact 产生→创建 Review Context→审查/反馈→修改→新 Commit→自动化/手工 Test→Test Report→Defect/Rework→复测→Gate 判定→业务验收。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `QG-REQ-NNN` 编号。

## 5.10 Artifact、Diff Review 与交付成果

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ART-001 | P0 | 支持登记和查看 PRD、架构设计、任务计划、代码报告、测试报告、日志、截图等 Artifact | Artifact 有类型、名称、版本、来源、创建者和关联对象 |
| ART-002 | P0 | Artifact 有版本和来源追踪 | 每个版本关联 Work Item、Task、Node Run、Attempt、Employee、Session 等可用信息 |
| ART-003 | P0 | 支持 Artifact 预览、下载、版本对比和权限控制 | 无权限时不可访问文件内容 |
| ART-004 | P0 | 支持真实 Git Diff、Commit、Branch、Worktree 信息展示 | Diff 来自真实仓库状态而非静态样例 |
| ART-005 | P0 | 支持行级评论、文件级评论、Review Request/Result | 评论关联文件路径和 Diff 版本/SHA |
| ART-006 | P0 | 支持代码审查状态和修改后重新审查 | 新提交需产生新的 Review Context |
| ART-007 | P0 | Artifact 删除/归档有引用检查和审计 | 删除不能破坏历史 Work Item 证据 |
| ART-008 | P1 | 知识条目自动从高质量 Artifact/Decision 中提取候选 | 用户确认后才能进入长期知识库 |

## 5.11 Quality、Test、Defect 与 Rework

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| QLT-001 | P0 | Work Item 可定义验收标准和质量门禁 | 标准可在创建和执行过程中查看 |
| QLT-002 | P0 | QA/测试任务可记录测试环境、测试范围、版本 SHA、用例和结果 | Test Run 可复现和追溯 |
| QLT-003 | P0 | 支持 Test Report Artifact | 报告关联 Test Run、Attempt、Commit/Artifact 版本 |
| QLT-004 | P0 | 测试失败可创建 Defect | Defect 包含步骤、预期/实际、严重级别、证据和关联版本 |
| QLT-005 | P0 | Defect 可分配到开发任务或形成独立 Rework Task | 原始失败历史不得覆盖 |
| QLT-006 | P0 | 支持有界 Rework Cycle | 每轮修复/复测有独立记录、结果和轮数限制 |
| QLT-007 | P0 | 修复后 QA 能针对新 SHA/新版本重新测试 | 不沿用旧版本 PASS |
| QLT-008 | P0 | 区分 Execution Outcome、Quality Result 和 Business Acceptance | Agent 执行成功不等于质量通过或人类验收 |
| QLT-009 | P0 | 最终验收关联代码版本、Diff、Test Report、审批、Artifact 和未解决风险 | 验收证据齐备后才能交付 |
| QLT-010 | P1 | 质量趋势、缺陷归因和团队/员工质量分析 | 不以简单通过率作为唯一绩效依据 |


## 6.6 QA、缺陷与返工

1. QA Node 执行测试并生成 Test Run 与 Test Report。
2. 失败用例按需创建 Defect，关联测试版本、代码 SHA、输入、步骤和日志。
3. Defect 创建独立 Rework Task/Cycle，派发给相应开发员工。
4. 开发员工在新的或明确复用的 Workspace 中修复，生成新提交和 Artifact。
5. QA 针对新版本重新运行测试并生成新的 Test Run。
6. 每轮失败/修复/复测都追加历史，不覆盖原始报告。
7. 达到全部验收标准后，Work Item 进入 Ready for Acceptance，由人类或授权审批规则确认。


## 6.8 用户最终验收与交付

1. 在 Workbench 中打开 Artifact / Diff Review Tab，并进入“质量治理”页面查看 Test、Review、Quality Gate、Defect、交付和异常摘要；完整 Defect/Rework/Acceptance 操作链属于 GAP-UI-10。
2. 所有必需质量门禁通过或有明确授权豁免。
3. 人类执行 Accept/Reject/Request Changes。
4. Accept 后 Work Item 进入 Accepted/Delivered；Reject/Request Changes 生成明确返工事项。
5. 记录最终验收人、时间、依据、代码 SHA、测试版本和 Artifact 清单。


### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| QG-REQ-001 | P0 | Review Context 固定仓库、Branch、Base SHA、Head SHA、变更文件和执行 Attempt。 |
| QG-REQ-002 | P0 | Diff 支持文件/行级评论、线程回复、状态标记、Reviewer 和审查清单。 |
| QG-REQ-003 | P0 | Review Result 至少区分 Approved/Changes Requested/Rejected/Blocked；可关联 Gate。 |
| QG-REQ-004 | P0 | Test Run 记录测试环境、工具版本、命令、用例、输入版本、开始结束时间、退出码和日志 Artifact。 |
| QG-REQ-005 | P0 | Test Report 必须引用运行版本和环境；版本变化后旧 PASS 失效或明确标记为非当前版本结果。 |
| QG-REQ-006 | P0 | Defect 支持严重级别、优先级、状态、责任人、复现步骤、期望/实际和关联 Test/Review 证据。 |
| QG-REQ-007 | P0 | Rework Cycle 有最大轮次策略、终止原因、修复 Attempt、复测 Attempt 和结果链。 |
| QG-REQ-008 | P0 | Quality Gate 可配置必需 Review、Test、Artifact 和审批条件；缺少证据时不得通过。 |
| QG-REQ-009 | P0 | 最终 Acceptance Summary 显示通过项、未通过项、豁免项、已知风险和签收人。 |
| QG-REQ-010 | P1 | 支持质量趋势、缺陷分类统计、自动化门禁策略和外部 CI 集成。 |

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

**QG-AT-01 — Review Context 固定仓库、Branch、Base SHA、Head SHA、变更文件和执行 Attempt**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Review Context 固定仓库、Branch、Base SHA、Head SHA、变更文件和执行 Attempt。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-02 — Diff 支持文件/行级评论、线程回复、状态标记、Reviewer 和审查清单**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Diff 支持文件/行级评论、线程回复、状态标记、Reviewer 和审查清单。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-03 — Review Result 至少区分 Approved/Changes Requested/Rejected/Blocked；可关联 Gate**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Review Result 至少区分 Approved/Changes Requested/Rejected/Blocked；可关联 Gate。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-04 — Test Run 记录测试环境、工具版本、命令、用例、输入版本、开始结束时间、退出码和日志 Artifact**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Test Run 记录测试环境、工具版本、命令、用例、输入版本、开始结束时间、退出码和日志 Artifact。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-05 — Test Report 必须引用运行版本和环境；版本变化后旧 PASS 失效或明确标记为非当前版本结果**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Test Report 必须引用运行版本和环境；版本变化后旧 PASS 失效或明确标记为非当前版本结果。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-06 — Defect 支持严重级别、优先级、状态、责任人、复现步骤、期望/实际和关联 Test/Review 证据**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Defect 支持严重级别、优先级、状态、责任人、复现步骤、期望/实际和关联 Test/Review 证据。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-07 — Rework Cycle 有最大轮次策略、终止原因、修复 Attempt、复测 Attempt 和结果链**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Rework Cycle 有最大轮次策略、终止原因、修复 Attempt、复测 Attempt 和结果链。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-08 — Quality Gate 可配置必需 Review、Test、Artifact 和审批条件；缺少证据时不得通过**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“Quality Gate 可配置必需 Review、Test、Artifact 和审批条件；缺少证据时不得通过。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-09 — 最终 Acceptance Summary 显示通过项、未通过项、豁免项、已知风险和签收人**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“最终 Acceptance Summary 显示通过项、未通过项、豁免项、已知风险和签收人。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。

**QG-AT-10 — 支持质量趋势、缺陷分类统计、自动化门禁策略和外部 CI 集成**  
前置：存在可访问的测试组织/项目和所需资源。执行：通过真实客户端完成“支持质量趋势、缺陷分类统计、自动化门禁策略和外部 CI 集成。”对应操作；随后刷新/重启客户端并再次打开关联对象。预期：数据和状态持久化，权限与状态机生效，无重复对象/执行；可从详情追溯事件或证据。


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
