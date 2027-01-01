# 02 Work Center — 模块详细 PRD（L1）

> **G0.3 修订声明（L1 文本层 · 02 Work Center）**
> - 裁决依据：`g0_3/Decision_Record_v1.0.md`（**SIGNED**，2027-01-01，24 项 XDR，**L0 决策变更 0**），本模块涉及 XDR-02/04/05/07/17/18/19/22/23；四项全局规格：`04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`04_Global_Specs/Global_State_Machines_v1.0.md`、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`。
> - 口径：**文本层 FROZEN / 运行层 NOT_TESTED**（部分 BLOCKED），**PASS = 0**；原型模拟及 6 类原型违规逻辑一律 `UNSUPPORTED`，不得作为验收证据。
> - 集成门槛：Orca `v1.4.327` 完整 40 位上游 SHA 未锁定，`ARCH §17` 门槛未全绿，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`；Contract-POC 仅「策略契约验证 PASS」，不得以本地 bare remote Contract-POC 代替真实远端验证；性能数值一律 `NOT_FROZEN（待 I0 设备基线实测）`。
> - 本模块收敛（XDR-04/05/07/17）：删除与 08 重复的 `GIT-001..010` 表，指向 08 唯一主责 `WS-GIT-001..010`，保留 `WC-CLAIM-001..006`；`WORK-020` 拆为 `WC-REQ-011/012`，确认方案只存 Revision/Snapshot/Plan、不建 Workflow Run/Session；SoD 与四类人类角色以 `L0:370` 为唯一基线。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 02 / WC

---

## 1. 模块定位

以 Work Item 为业务入口管理需求、Bug、功能、技术改造和交付事项，建立任务拆分、执行方案和进度状态。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** Work Center 看板/列表、Work Item 创建/修订、Task、筛选/分组、依赖、我的待办、Team/Workflow 选择及 Execution Plan 准备入口。

**本模块拥有的主要领域对象：** Work Item、Work Item Revision、Work Task、Priority、Dependency、Acceptance Criteria、Execution Plan Initiation。

**明确不负责：** Team/Workflow 定义本身、Agent Session/Attempt 细节、Git Worktree 具体生命周期。

### 1.3 用户与使用角色

需求提出者、项目负责人、产品经理、研发负责人、开发者、QA。

### 1.4 入口与页面结构

Work Center Board/List；Work Item Create/Edit；Work Item Detail；Task Board；Execution Plan Wizard/Preflight Summary；My Work/Inbox 汇总入口。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

创建草稿→填写需求和验收→选择/创建 Team 与 Workflow→生成角色候选映射→预检→确认执行计划→启动 Workflow Run→跟踪 Task/Node 关联→完成交付。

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

### 2.3 创建需求并建立执行方案

**入口：** 工作中心 → 新建工作项，或工作台 Context Header / Workspace Tree → 新建工作项。当前 v2 原型只有快速创建弹窗；完整需求录入与执行方案向导属于 GAP-UI-02/03。

1. 填写标题、类型、背景、目标、范围、优先级、输入材料和验收标准。
2. 选择 Project/Repository/Workspace 上下文。
3. 选择已有/新建 Team。
4. 选择已有/新建 Workflow。
5. 系统读取 Workflow Version 的 Node Role Requirements，并从 Team Version 中匹配候选 Employee。
6. 展示节点执行人建议、主备人、资格差距、并发冲突和缺失能力。
7. 用户确认执行人映射；如有缺口，允许返回编辑 Team/Workflow，不允许跳过必要条件。
8. 系统执行工作流 DAG、输入/输出、团队覆盖、仓库、权限和资源策略预检。
9. 仅创建 Work Item Revision、Team Version Snapshot、Workflow Version Snapshot 与 Execution Plan（不可变）；**不创建 Workflow Run、Node Run、Assignment、Maestro Session 或 Provider Session**（`WC-REQ-011`、`XDR-04`、`DSM §4.1`）。
10. 展示当前 Work Item 工作台；v2 原型默认左 Pane 打开 Agent Chat、右 Pane 打开 Workflow Run，并在两个 Pane 中提供 Board、Collaboration、Diff、Terminal 等 Tab。若未来增加 Overview 等默认视图，必须先更新原型和布局预设。

**禁止行为与下一步：** 第 9 步不得因建立计划而创建 Workflow Run、Node Run、Assignment、Maestro Session、Provider Session 或 CLI 进程（四类零创建断言见 `WORK-021`）；须由人类**显式启动 Execution Plan**，才由 06 创建 Workflow Run（`WC-REQ-012`）。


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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `WC-REQ-NNN` 编号。

#### 4.1.1 Work Center 与 Work Item 管理

##### Work Center

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WORK-001 | P0 | 提供 Work Item 看板和列表视图 | 数据来自持久化业务对象，切换视图不复制对象 |
| WORK-002 | P0 | 支持按 Project、状态、类型、优先级、负责人、Team、Workflow、阻塞状态筛选 | 筛选条件可组合、清除和恢复 |
| WORK-003 | P0 | 支持排序、分组、搜索和分页/虚拟滚动 | 大列表中操作可用 |
| WORK-004 | P0 | 提供我的待办、待审批、待回复、阻塞项和异常执行入口 | 待办来源可追溯到对象 |
| WORK-005 | P0 | 工作项状态以合法状态机变更 | 非法状态变化被拒绝并说明原因 |

##### Work Item 创建与编辑

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WORK-010 | P0 | 创建 Work Item，字段包含标题、类型、背景、目标、范围、约束、优先级、Project、附件和验收标准 | 必填校验明确；可保存草稿 |
| WORK-011 | P0 | Work Item 类型至少支持 Requirement/Feature/Bug/Technical Improvement/Delivery | 类型影响模板默认值但不改变通用工作项模型 |
| WORK-012 | P0 | 可选择已有 Team 和已有 Workflow | 能选择具体版本并预览用途 |
| WORK-013 | P0 | 可新建 Team、复用 Workflow | 新建 Team 后独立保存，再进入执行方案 |
| WORK-014 | P0 | 可复用 Team、新建 Workflow | Workflow 可独立保存/暂存，不强制改 Team |
| WORK-015 | P0 | 可同时新建 Team 和 Workflow | 两者分别创建、验证、保存，再建立组合关系 |
| WORK-016 | P0 | 系统根据 Workflow Node 的 Role Requirement 与 Team Member 资格生成候选执行人映射 | 每个节点解释候选来源和资格匹配情况 |
| WORK-017 | P0 | 唯一合格候选人可建议预选；多个候选需展示排序理由并允许人工调整 | 不静默自动锁定执行人 |
| WORK-018 | P0 | 缺少角色覆盖、必需输入或权限时阻止确认执行方案 | 错误定位到具体节点/字段，并提供修复入口 |
| WORK-019 | P0 | 执行预检包括 Workflow DAG、Team 角色覆盖、输入材料、Repository/Workspace、Runtime 可用性策略和权限配置 | 预检结果分 Pass/Warning/Blocker |
| WORK-020 | P0 | 【已拆分·历史别名】原「确认后创建 Workflow Run」按 XDR-04 废弃；拆为 `WC-REQ-011`（确认仅保存 Revision/Snapshot/Plan，不建 Run/Session）与 `WC-REQ-012`（显式启动后由 06 建 Workflow Run），见 4.2 | 保存快照且四类运行对象零创建；显式启动后才出现 Workflow Run |
| WORK-021 | P0 | 创建/编辑 Work Item 与保存 Execution Plan 不创建 Workflow Run、Node Run、Assignment、Maestro Session/Provider Session 或 CLI 进程 | 可通过数据库/运行事件/进程列表四类零创建断言验证 |
| WORK-022 | P0 | Work Item 支持版本修订与变更说明 | 修改目标/范围/验收条件会形成新 Revision 或可审计变更 |
| WORK-023 | P1 | 自动生成候选任务拆解和执行方案建议 | 人类确认后才能成为正式计划 |

##### Work Task、Board 与依赖

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| TASK-001 | P0 | 创建、编辑、删除/取消、查看 Work Task | 任务关联 Work Item、负责人/角色、验收标准和产物 |
| TASK-002 | P0 | 任务支持依赖、前置、后置、阻塞关系 | 不允许依赖环；阻塞原因可查看 |
| TASK-003 | P0 | Board 展示 To Do、Ready、In Progress、Blocked、In Review、Done 等阶段 | 具体状态以状态机为准；拖动不能绕过规则 |
| TASK-004 | P0 | 支持任务优先级、标签、估计信息、负责人和计划日期 | 可排序、筛选和追溯修改 |
| TASK-005 | P0 | 状态更新有历史、操作者和时间 | 状态变化不可无痕覆盖 |
| TASK-006 | P0 | 任务与 Node Run、Assignment、Attempt 关联 | 业务任务与一次 Agent 执行保持分离 |

#### 4.1.4 Git Claim 业务状态约束与唯一主责指向

**唯一主责（XDR-17 / S1-5 / L0-D14「主责 08 / 协作 02」）：** 原 `GIT-001..010` 逐字重复表已从本文件删除；Git Claim 原子操作（remote main Claim 推送、失败/Unknown 进 `Needs Reconcile`、Feature Branch/Worktree 分层、合并与 cleanup-pending）由 `08_Workspace_and_Git_PRD_v1.0.md` 唯一主责并改名为 **`WS-GIT-001..010`**，`GIT-001..010` 仅保留历史别名；本模块仅消费 08 事件并维护 Work Item/Work Task 业务状态约束。

| ID | 优先级 | 需求（02 业务状态约束，唯一保留） | 验收标准 |
|---|---|---|---|
| WC-CLAIM-001 | P0 | 仅当远端 main 成功推送 Claimed（`RemoteMainClaimedPushed`）后业务状态才转 Claimed；失败/Unknown 保持原状态或 `Needs Reconcile`，禁建分支/Worktree | 事件与业务状态对照；无权威 Claimed 置位 |
| WC-CLAIM-002 | P0 | 单执行者排他：当前任务未完成、main Completed 未同步且分支/Worktree 未清理前不得领取下一任务 | 并发领取被拒，UI/流程限制同时领取数量 |
| WC-CLAIM-003 | P0 | 自测、独立审查、自动化测试与真实客户端验证全部 PASS 前禁止标记可完成/Completed | 09 质量证据与三态独立判定，Agent 自报不置 Done/Completed |
| WC-CLAIM-004 | P0 | 合入 main 并在 main 推送 Completed 后业务状态才置 Completed，顺序不可倒置 | 状态历史与 Git 日志按 Correlation ID 对账 |
| WC-CLAIM-005 | P0 | Claimed/Completed 与 Work Task 看板状态机合法转换与冲突拒绝，防止看板与 Git 互相覆盖 | 非法拖拽服务端拒绝（`DSM §3.7 SM-32`） |
| WC-CLAIM-006 | P0 | 按 Task ID 提供业务状态变更历史，与 08 Git 操作日志按 Correlation ID 对账 | 两端完整操作链可还原 |

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| WC-REQ-001 | P0 | Work Item 草稿允许不完整保存；确认执行前必须补全标题、目标、项目上下文或明确无项目策略、验收条件。 |
| WC-REQ-002 | P0 | 支持父子 Work Item/关联工作项，但需要区分拆分、阻塞、重复、依赖和关联关系。 |
| WC-REQ-003 | P0 | Execution Plan Wizard 需逐节点列出 Role Requirement、候选员工、资格证据、未覆盖角色和人工映射。 |
| WC-REQ-004 | P0 | 预检结果按 Blocker/Warning/Pass 分类，并提供定位到字段、节点或资源的修复动作。 |
| WC-REQ-005 | P0 | Work Item 可关联 PRD、设计、代码库、迭代、外部 Issue ID 和附件 Artifact。 |
| WC-REQ-006 | P0 | 状态看板提供 To Do/Ready/In Progress/Blocked/In Review/Done/Cancelled 等视图映射；领域状态机为权威。 |
| WC-REQ-007 | P0 | 我的待办汇总任务、审批、问题回复、Handoff 接收和阻塞处理；每项都能跳转来源对象。 |
| WC-REQ-008 | P0 | 支持 Work Item Revision 比较、差异摘要、修改人/时间和执行中变更影响提示。 |
| WC-REQ-009 | P1 | 提供模板化需求表单、AI 辅助任务拆解和执行方案推荐，但 AI 建议必须由用户确认后生效。 |
| WC-REQ-010 | P1 | 支持跨项目组合工作项、里程碑和交付包视图。 |
| WC-REQ-011 | P0 | 人类确认执行方案时仅保存 Work Item Revision、Team/Workflow Version Snapshot 与 Execution Plan；不得创建 Workflow Run、Node Run、Assignment、Maestro Session 或 Provider Session（`WORK-020` 拆分之一，XDR-04/DSM §4.1①）。 |
| WC-REQ-012 | P0 | 人类显式启动 Execution Plan 后，才由 06 创建 Workflow Run 并调度满足依赖的 Node Run；禁止在确认阶段批量创建员工 Session（`WORK-020` 拆分之二，XDR-04/DSM §4.1②）。 |

### 4.3 字段与数据校验

**统一引用：** 字段、类型、必填、唯一键、服务端二次校验与错误码统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（下称 `GFD`）§1.4 通用列口径、§2.1 `SCHEMA-BAN-01～06`、§5.1–5.2，对象字段表对应 `§6` 02 行：**O-10 Work Item、O-11 Work Item Revision、O-12 Work Task、O-13 Node Executor Candidate、O-14 Execution Plan Initiation**；不另立第二套字段/枚举/校验口径。

**本模块特有补充：**
- `WORK-020` 已拆 `WC-REQ-011/012`，确认执行方案只存 Revision/Snapshot/Execution Plan，四类运行对象零创建断言见 `WORK-021`。
- `WORK-016/017`、`WC-REQ-003` 的资格映射链遵循 XDR-19：03 提供只读 `MatchNodeRoleRequirement` / `GetTeamVersionQualificationMatrix`，02 展示候选与资格证据并允许人工调整，多候选不静默锁定，工具能力只在 04/06 Preflight 匹配；`O-13` 候选快照须固化解释理由。
- Git Claim 原子字段与 `WS-GIT-001..010` 唯一主责 08；02 仅消费事件并落 `WC-CLAIM-001..006` 业务约束。

### 4.4 状态与生命周期

**统一引用：** 状态枚举、允许转换、发起者词表与服务端强制规则统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（下称 `DSM`）§0.2 服务端拒绝/幂等/乐观锁、§3.7 **SM-31 Work Item / SM-32 Work Task**、§3.5 `SM-20` 业务侧约束、§4.1 唯一时序链与 §6 02 行；不另立第二套状态机。

**本模块特有补充：** `TASK-003` 与 `WC-REQ-006` 的看板列仅为视图映射，领域状态机为权威，拖放不可绕过；执行 / 质量 / 业务接受三态独立（`executionOutcome` 归 06、`qualityResult`/`businessAcceptance` 归 09），禁合并单一 `completed`；Claimed/Completed 仅由 08 权威事件驱动（`WC-CLAIM-001/004`）。

### 4.5 列表与详情通用要求

**统一引用：** 列表排序、筛选、搜索、分页/虚拟滚动、空态与受限引用统一遵循 `GFD §1.4` 与 `DSM §0.2`，不另立口径；无权限关联对象显示受限引用，不泄露标题、路径或敏感字段。

**本模块特有补充：** Board/List 引用同一持久化 Work Item（`WORK-001`），不复制对象；我的待办（`WORK-004`、`WC-REQ-007`）每项跳转 07/09/06 来源对象，计数与来源一致；我的待办为只读视图，不改写来源业务状态。

### 4.6 权限与审计

**统一引用：** 人类权限以 `L0:370` 四类角色（R1 Organization Owner/Admin、R2 Project Admin/Lead、R3 Contributor/Reviewer、R4 Read-only/Observer）为**唯一基线**，业务角色仅分栏展示；角色×范围×动作矩阵、SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、四层策略优先级、五类高风险、统一四态回执与审计统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（下称 `PM`）§0.2、§1.3（W1–W3 角色格 `NOT_FROZEN` 责任 02）、§2、§3、§4、§6 与 `§7` 02 行；不另立第二套权限口径。

**本模块特有补充：** 创建/确认 Work Item、保存 Execution Plan、看板状态迁移与 Claim 业务状态动作均须服务端角色×范围×动作校验与 append-only 审计；AI Employee 权限仅来自 06 本次 Assignment 最小权限快照，不因角色资格自动扩权；`WORK-018/019` 缺角色覆盖或权限时阻断确认并定位具体节点/字段。

### 4.7 事件与跨模块集成

**统一引用：** 命令/API/IPC 与领域事件 envelope、幂等与重放统一遵循 `DSM §0.2`、`PM §5` 与 `GFD §1.4`；禁止直接写其他模块内部表。

**本模块特有补充：** 与 03 的资格匹配为只读查询（XDR-19）；确认与启动命令分别对应 `DSM §4.1` ①与②；消费 08 `RemoteMainClaimedPushed` / `Needs Reconcile` 事件驱动 `WC-CLAIM-001..006`，不自行写 Git 状态；验收标准归 02，质量证据 Artifact 登记归 09、全局目录归 10（XDR-24）。

### 4.8 异常与边界场景

**统一引用：** 并发冲突、重复提交、资源失效、权限撤销、重启恢复、网络/Runtime 中断与受限引用的服务端拒绝及负向用例统一执行 `DSM §5`（NR-01/NR-02/NR-08 等）、`PM §6`、`GFD §2`、`GPM §5`；下表仅列本模块特有表现。

| 场景 | 本模块特有表现（依据全局规格） | 验收证据形态 |
|---|---|---|
| 远端 Claim 推送失败/Unknown | 本地不得置权威 Claimed、禁建分支/Worktree，进 `Needs Reconcile` 并 fetch 对账（`XDR-05`、`WC-CLAIM-001`） | Git 输出与事件对账 |
| 看板非法拖放/绕过状态机 | 服务端拒绝并提示允许转换，列回弹权威状态（`DSM §3.7`） | 拖拽前后截图与拒绝事件 |
| 资格缺口/多候选 | 多候选不静默锁定，缺角色覆盖阻断确认并定位节点（XDR-19、`WORK-018`） | 候选映射快照与 Blocker 定位 |
| 确认执行方案提前建运行对象 | 四类零创建断言失败即阻断（`WORK-021`、`DSM §4.1`） | 数据库与进程列表查询 |

---

## 5. 非功能要求

**统一引用：** 本模块全部非功能口径统一引用四项全局规格，不另立第二套口径：
1. **字段与 Schema：** `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（§1.2–1.3、§2 Schema 禁令、§6 02 行）。
2. **性能：** 指标口径、分子/分母/统计窗口/排除条件/采集点按 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.2（**PM-02-01～06**）执行；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、异步化、节流批处理仅为降级策略描述，不构成数值承诺。
3. **状态与可靠性：** `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2、§3.7 SM-31/SM-32、§4.1、§5。
4. **安全与权限：** `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1.3 W1–W3、§2 SoD、§3、§4、§6。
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

> **原 XX-AT-01–10 已废弃**（10 条模板伪验收无输入、步骤、状态/事件断言、负向分支与 `E2E:7` 证据绑定，不得作为验收或放行依据；依据 `Decision_Record_v1.0.md` S2-13 与 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §1）。以下用例逐条取自 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.2（来源 `Review_02` §C.1 `TC-B01–B07`、§C.2 `WC-TC-01–42`，共 39 行；其中 `WC-TC-25..34` 对应已移交 08 的 `WS-GIT-001..010`，02 仅验业务引用），均绑定 `E2E:7` 15 项证据字段；能力状态 `Not Tested` / 证据状态 `NOT_TESTED`（或 `BLOCKED`/`UNSUPPORTED`），**PASS = 0**。模块负向基线：`NR-01 / NR-02 / NR-08 / PERM-NEG-04`（负向全集见替换清单 §4）。


- 废弃：`02_Work_Center_PRD_v1.0.md:243–275` 原 XX-AT-01–10；替换来源：Review_02 §C.1 TC-B01–B07（L130–136）、§C.2 WC-TC-01–42（L144–180）；模块负向基线：`NR-01 / NR-02 / NR-08 / PERM-NEG-04`，负向全集见 §4。
- 备注：`WC-TC-25..34` 对应旧 `GIT-001..010`，按 XDR-17/S1-5 已移交 08 为 `WS-GIT-001..010`，02 仅保留业务引用验证；`WORK-020` 拆 `WC-REQ-011/012`（XDR-04）。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `TC-B01` (`Review_02`:132) | `Blocker B-01` | 打开工作中心 → 用真实客户端进入「新建工作项」的完整表单（非原型弹窗）→ 保存草稿 → 在「工作项详情/执行方案」与「验收记录」两个入口间切换并刷新客户端 | 章节与需求归属在评审基线中唯一；同一工作项 ID 在 Board/List/Inspector/事件流只对应一条持久化记录，无重复对象；`6.2` 仅指验收场景 | 客户端录屏；需求评审签字表（ID 唯一性校验输出）；详情与列表对照截图；数据库 `work_items` 主键查询结果 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TC-B02` (`Review_02`:133) | `Blocker B-02` | 在真实客户端完成草稿→选已有 Team+已有 Workflow→执行方案预检→点击「确认执行方案」→**不点启动**→查询 Workflow Run/Session；再点击「启动执行方案」 | 确认后只生成新 Work Item Revision、Team/Workflow Snapshot、Execution Plan，状态为 `configured`/`ready_to_run`，Workflow Run 数为 0、Session/Binding/CLI 进程数为 0；显式启动后才出现 1 条 Workflow Run 与 Running 状态 | 操作录屏；客户端事件流时间戳；`workflow_runs`/`maestro_sessions` 按 work_item_id 查询为 0 后再为 1 的截图；进程列表 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TC-B03` (`Review_02`:134) | `Blocker B-03` | 准备两个独立 Clone（Client A/B）指向同一 bare remote main → 两端同时在真实桌面客户端对同一 Work Task 点「领取」→ 观察失败端 → 成功端完成开发/验证/合并/main Completed 推送/清理 → 点击下一任务 | 仅先成功把 Claimed 推到 remote main 的一端获得 Claim；失败端收到 non-fast-forward/冲突提示、刷新看到已领取且**未创建** Feature Branch/Worktree；全流程按 TC-B03 顺序推进，任一步失败保留失败态与恢复入口；按 Task ID 可还原两端完整操作链 | 两端客户端录屏；`git log origin/main`、`git worktree list`、`git branch -a` 输出；failure 状态与重试入口截图；Git 操作日志按 Task ID 查询结果 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TC-B04` (`Review_02`:135) | `Blocker B-04` | 在真实客户端 Board 上把一条 `To Do` Works Task 直接拖到 `Done`，并尝试对 `delivered` Work Item 拖回 `In Progress`；随后对合法路径执行 `Claimed→Completed`（经真实验证与合并）并实时查看状态 | 非法拖拽被服务端拒绝并提示允许转换与目标列，看板列回弹到权威状态；合法路径产生状态变更事件（操作者/时间/前后状态）；三维度 Execution/Quality/Acceptance 独立展示，Agent 自报成功不置 `Done/Completed` | 拖拽前后截图与提示文案；状态变更审计事件 JSON；客户端重启后状态一致截图 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TC-B05` (`Review_02`:136) | `Blocker B-05` | 在真实客户端创建 Role R1/R2、Employee E1(仅R1)/E2(R1,R2)、Team T1（E1 团队资格 R1 主、E2 团队资格 R1 备+R2）；Workflow W1 节点 N1 声明 RoleRequirement=R1、N2=R2；进入执行方案向导并**不锁定**候选 | N1 显示候选 E1/E2 及资格证据、排序/主备理由，不静默锁定；N2 仅显示 E2；删去 Team 中 R2 资格后，N2 显示「未覆盖角色」Blocker 并阻止确认；Workflow 定义与 Team 定义中均不含 Employee ID/CLI ID；仅节点 Ready 后 Assignment 才锁定本次资源 | 向导逐节点截图；候选映射快照与资格证据引用；Workflow/Team 定义 JSON；阻止确认的 Blocker 定位截图 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `TC-B06` (`Review_02`:137) | `Blocker B-06` | 由独立 Client Operation Verifier 使用指定构建版本真实客户端，按 C.2 逐项执行（至少覆盖全部 42 条 P0），每项记录开始/结束时间与结果 | 42 条 P0 均有可复现步骤、实际结果与证据包；任一 FAIL/BLOCKED/NOT_TESTED 均如实标注，不以原型演示或 Agent 自报替代 | 按 WC-TC-xx 编号的证据包（录屏/截图/日志/事件/数据库与 Git 输出）、构建 SHA 与签字记录 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-01` (`Review_02`:146) | `WORK-001` | 工作中心切换「看板」与「列表」，选中同一 WI-001 | 两视图引用同一持久化对象，标题/状态/Revision 一致，无复制记录 | 两视图对照截图；`work_items` 单条查询；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-02` (`Review_02`:147) | `WORK-002` | 组合筛选 Project=P1、状态=In Progress、类型=Bug、优先级=高、负责人=E1、Team=T1、Workflow=W1、阻塞=是；再清除并恢复 | 结果集与服务端查询一致；组合条件可清除、可恢复 | 筛选 URL/条件 JSON 与结果计数；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-03` (`Review_02`:148) | `WORK-003` | 输入 500 条测试数据，排序、分组、搜索关键词、翻页/滚动 | 分页/虚拟滚动可用，无全量阻塞；搜索命中与服务端一致 | 列表响应事件耗时日志；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-04` (`Review_02`:149) | `WORK-004` | 打开「我的待办」，逐项点击待审批/待回复/阻塞/异常执行条目 | 每项跳转到 07/09/06 的来源对象，计数与来源一致 | 跳转链路截图；待办来源 ID 清单；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-05` (`Review_02`:150) | `WORK-005` | 对 Work Item 执行合法与非法状态变更（见 TC-B04） | 非法转换被拒并说明原因；合法转换写审计 | 状态机拒绝日志；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-06` (`Review_02`:151) | `WORK-010` | 新建工作项：先只填标题保存草稿；再补全类型、背景、目标、范围、约束、优先级、Project、附件、验收标准 | 草稿保存成功；确认执行前缺项逐字段报错；补全后可确认 | 草稿与补全后 Revision 对比；附件 Artifact ID；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-07` (`Review_02`:152) | `WORK-011` | 依次创建 Requirement/Feature/Bug/Technical Improvement/Delivery 五种类型 | 均允许保存，模板默认值按类型变化，通用字段模型不变 | 五条记录字段 JSON；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-08` (`Review_02`:153) | `WORK-012` | 选择已有 Team T1 的具体版本 v1 与已有 Workflow W1 的具体版本 v2 | 显示版本用途预览；Execution Plan 固化 T1@v1、W1@v2 | Execution Plan Snapshot JSON；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-09` (`Review_02`:154) | `WORK-013` | 在新建工作项中「新建 Team T_new、复用 W1@v2」 | T_new 独立保存为 Team Version，不修改 W1；随后进入执行方案 | 03 侧 Team Version 记录；W1 版本哈希未变；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-10` (`Review_02`:155) | `WORK-014` | 选择已有 T1@v1，「新建 Workflow W_new」 | W_new 独立保存/暂存，不改 T1；随后组合 | 05 侧 Workflow Version 记录；T1 快照未变；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-11` (`Review_02`:156) | `WORK-015` | 同一工作项中同时新建 T_new2 与 W_new2 | 两者分别校验、保存为独立定义后再建立组合，无隐式互绑 | 两份定义 ID 与组合引用截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-12` (`Review_02`:157) | `WORK-016` | 按 TC-B05 输入 Role/Team/Workflow，进入映射向导 | 逐节点展示 Role Requirement、候选员工、资格证据与匹配解释 | 候选映射快照 JSON；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-13` (`Review_02`:158) | `WORK-017` | 在 N1 多候选（E1/E2）场景查看排序理由并人工改选 E2；另造唯一候选 N2 | 多候选不静默锁定且可人工调整；唯一候选仅建议预选 | 调整前后映射对比与审计；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-14` (`Review_02`:159) | `WORK-018` | 删除 Team 中 N2 的合格成员后点击「确认执行方案」 | 阻止确认，错误定位到节点 N2 与缺失角色/权限字段，并提供跳转修复入口 | Blocker 定位截图与修复跳转；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-15` (`Review_02`:160) | `WORK-019` | 构造 DAG 环路、缺失必需输入、无 Repository/Workspace、权限不足四类输入执行预检 | 预检分别输出 Blocker/Warning/Pass 并定位字段/节点/资源 | 预检报告 JSON；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-16` (`Review_02`:161) | `WORK-020` | 按 TC-B02 执行确认方案与显式启动两步 | 确认只产生 Revision/Snapshot/Plan；启动后由 06/05 新增 1 条 Workflow Run | 两阶段事件流与 Run 计数；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-17` (`Review_02`:162) | `WORK-021` | 按 TC-B02 在 Prepared Assignment 保存后检查四类对象 | Maestro Session、Provider Session Binding、Agent CLI 进程、PTY Session 均为 0 | Session/Binding 表查询与进程列表；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-18` (`Review_02`:163) | `WORK-022` | 修改已确认工作项目标/范围/验收条件并填写变更说明 | 生成新 Revision；差异摘要、修改人/时间可查；运行中变更给出影响提示 | Revision 差异对比与变更说明截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-19` (`Review_02`:164) | `TASK-001` | 在工作项下创建、编辑、查看、取消一条 Work Task，填写负责人/角色/验收标准/产物 | 任务关联 Work Item 且可追踪修改与取消历史 | 任务详情与历史审计；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-20` (`Review_02`:165) | `TASK-002` | 建 T1→T2→T3 依赖并尝试添加 T3→T1 环；设置 T2 阻塞原因 | 环被拒绝并提示；阻塞原因在任务详情与 Board 可见 | 依赖图与拒绝日志；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-21` (`Review_02`:166) | `TASK-003` | 在 Board 列间拖拽任务（合法与非法各一次） | 仅合法转换生效；拖拽不能绕过服务端状态机 | 拖拽录屏与状态机日志；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-22` (`Review_02`:167) | `TASK-004` | 设置任务优先级、标签、估计、负责人、计划日期，并按字段排序筛选 | 字段持久化、可排序筛选、修改可追溯 | 修改历史审计；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-23` (`Review_02`:168) | `TASK-005` | 连续两次变更任务状态 | 两条历史均含操作者、时间、前后状态，不可无痕覆盖 | 状态历史查询截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-24` (`Review_02`:169) | `TASK-006` | 从某 Work Task 下钻到 Node Run、Assignment、Attempt | 关联链正确，且业务 Task 与一次 Agent 执行为不同对象（一对多/可空） | 关联对象 ID 链截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-25..34` (`Review_02`:170) | `GIT-001..010（归属 08 后为引用验证）` | 由独立 Client A/B 在真实 bare remote 上执行完整 Claim→Branch/Worktree→开发验证→合并→Completed push→清理，并分别注入远端同步失败、non-fast-forward、未通过验证、清理失败 | 严格满足 `L0:285` 顺序与 B-03 预期；02 侧业务状态与 08 侧 Git 记录一致；按 Task ID 还原全过程；按 XDR-17/S1-5 改指 WS-GIT-001..010（08 主责，02 仅业务引用验证，旧 GIT-001..010 作废） | 双端录屏、`git log origin/main`、`git worktree list`、Git 操作日志（与 08 模块 Git Claim 验收共用证据）；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-35` (`Review_02`:171) | `WC-REQ-001` | 只填标题保存草稿后关闭并重启客户端；再尝试确认执行 | 草稿持久化且可恢复；缺标题/目标/项目上下文或明确无项目策略/验收条件时阻止确认 | 重启前后截图与校验提示；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-36` (`Review_02`:172) | `WC-REQ-002` | 建立父子工作项及拆分/阻塞/重复/依赖/关联五种关系并尝试形成父子环 | 五种关系类型分别可查；父子环被拒绝 | 关系图谱与拒绝日志；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-37` (`Review_02`:173) | `WC-REQ-003` | 按 TC-B05 逐节点查看映射向导 | 每节点列出 Role Requirement、候选员工、资格证据、未覆盖角色与人工映射 | 向导逐节点截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-38` (`Review_02`:174) | `WC-REQ-004` | 按 WC-TC-15 触发 Blocker/Warning/Pass 并点击每条修复动作 | 分类正确，修复动作定位到字段/节点/资源并可直接跳转 | 预检报告与跳转录屏；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-39` (`Review_02`:175) | `WC-REQ-005` | 为工作项关联 PRD、设计、代码库、迭代、外部 Issue ID、附件 Artifact，并撤销关联对象权限后重开 | 六类关联可保存与展示；无权限时显示受限引用不泄露标题/路径 | 关联清单与权限受限截图；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-40` (`Review_02`:176) | `WC-REQ-006` | 查看状态看板七个视图映射列并与详情领域状态比对 | 视图列与领域状态机一致，领域状态机为权威；Cancelled 与 Done 分离 | 看板与详情状态对照；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-41` (`Review_02`:177) | `WC-REQ-007` | 打开「我的待办」，点击任务、审批、Question 回复、Handoff 接收、阻塞五类条目 | 五类均汇总且逐项跳转到来源对象；计数字段与 07/09 一致 | 五类跳转录屏与计数核对；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WC-TC-42` (`Review_02`:178) | `WC-REQ-008` | 连续修订两次工作项，使用 Revision 比较功能；在运行中修改范围 | 显示差异摘要、修改人/时间；运行中变更给出影响提示且不追溯改动已运行快照 | Revision Diff 截图与运行快照对比；默认证据：客户端录屏/截图 + 事件审计日志 + 刷新/重启后复核（C.2 表头） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-01 / NR-02 / NR-08 / PERM-NEG-04] | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |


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
| `## 5.4 Work Center 与 Work Item 管理` 及 `5.4.1～5.4.3` | `#### 4.1.1～4.1.3`（子表标题 `######`） | 消除误拼 `## 5.x` 嵌入 `### 4.1` 的拼接 |
| `### 5.4.4 Git Claim 与任务防重复机制`（`GIT-001..010`） | `#### 4.1.4 Git Claim 业务状态约束与唯一主责指向`（`WC-CLAIM-001..006` + 指向 08 `WS-GIT-001..010`） | XDR-17：08 唯一主责，02 删重复表 |
| `## 6.2 创建需求并建立执行方案` | `### 2.3 创建需求并建立执行方案` | 业务主流程移回第 2 章；第 9 步改为不建 Run/Session（XDR-04） |
| `### 4.2 本模块补充需求` | `### 4.2 本模块补充需求` | 归位至 4.1 之后；新增 `WC-REQ-011/012`（`WORK-020` 拆分） |
| `### 4.3～4.8` 通用模板段 | `### 4.3～4.8` 统一引用四项全局规格 + 本模块特有补充 | 不另立第二套口径 |
| `### 6.2 重点模块验收场景` | `### 6.2 可执行验收场景（真实桌面客户端）` | 逐 P0 可执行用例替换；唯一保留 `6.2` 为验收场景编号 |

**废弃声明：** 原 XX-AT-01–10 已废弃；保留全部 `WORK-*`、`TASK-*`、`WC-REQ-001～010` 需求 ID 不变，`WORK-020` 原文留历史别名并拆 `WC-REQ-011/012`，不删需求、不编造 ID。

**模块 PRD 结束。**
