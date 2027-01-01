# 09 Code Review & Quality Governance — 模块详细 PRD（L1）

> **G0.3 修订声明（文本层 FROZEN / 运行层 NOT_TESTED）：** 本文件依据已签署裁决 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，XDR-01～24，**L0 决策变更 0**）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` / `Global_State_Machines_v1.0.md` / `Global_Permission_Matrix_v1.0.md` / `Global_Performance_Metrics_v1.0.md`，以及 `STAGE/TextFix/Architecture_and_L1_Text_Patch_v1.0.md`（B-09/C-09）、`STAGE/Integration/ID_Authority_Mapping_v1.0.md`、`STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.9 修订。本模块执行 **XDR-11/13/14/18/24**（质量门禁归属、`qualityResult`/`businessAcceptance` 归属 09、默认 3 轮返工与 Waive、三态分离与下游解锁、质量证据 Artifact 登记与 `ART-008` 合并归 10）。文本层口径 FROZEN，运行层全部能力 `NOT_TESTED / BLOCKED`，**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS；性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`。Orca 未锁定完整 40 位上游 SHA 且 `ARCH §17` 门槛未全绿前，真实 Adapter/PTY/CLI/远端 Git 集成一律 `BLOCKED / NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。原 §6.2 `QG-AT` 族（原 10 条） 模板伪验收**全部废弃**，已按签署裁决替换为可执行用例。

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

**本模块负责：** Diff Review（ADR-026 Provisional 未提升前 `BLOCKED`）、Commit Review、Review Request/Result、Test Run/Report、Quality Gate/Result、Defect、Rework Cycle、Business Acceptance，以及**质量证据 Artifact 锚点登记**（XDR-24）；09 唯一写 `qualityResult` 与 `businessAcceptance`，并发布 `QualityGatePassed/Failed/Waived` 等事件供 07 只读引用。

**本模块拥有的主要领域对象：** 与架构 §1.3 及 `Global_Field_Dictionary_v1.0.md` §3.8 **O-51～O-62** 一致的六组核心实体：① Review Context / Comment / Result；② Test Plan / Run / Case / Report；③ Quality Gate / Quality Gate Result；④ Defect；⑤ Rework Cycle；⑥ Acceptance Record（Acceptance Summary 为其汇总视图）。详见 §4.2.1。

**明确不负责：** Git Worktree 创建与合并操作本身（08 主责 `WS-GIT-001..010`）、Agent 运行时状态与 `executionOutcome`（06/04）、全局 Artifact 目录与 Knowledge Entry（10；09 仅登记质量证据锚点）、`DecisionGate` / `ApprovalRecord` 审批事实权威（07）、Human Member 人类权限授予（03）。禁止任何模块合并单一 `completed` 字段（GFD SCHEMA-BAN-06）。
### 1.3 用户与使用角色

人类权限角色唯一基线为 `L0:370` 四类（R1 Organization Owner/Admin、R2 Project Admin/Lead、R3 Contributor/Reviewer、R4 Read-only/Observer），业务名称（开发者、独立 Reviewer、QA、项目负责人、最终验收人）仅作展示分栏，映射见 `Global_Permission_Matrix_v1.0.md` §0.2；服务端权限只接受 R1–R4 × 范围 × 动作，不得因业务角色绕过矩阵。Business Acceptance 必须为**授权人类签收**，AI Employee 仅持 06 Assignment 最小权限快照，不得自证质量通过或业务验收（XDR-14/18、S0-4）。
### 1.4 入口与页面结构

Quality Dashboard；Diff Review；Review Queue；Test Runs/Reports；Defect List/Detail；Rework Tracker；Acceptance Summary。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。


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

## 4. 功能需求明细

### 4.1 继承的产品需求

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号保持不变，便于历史追踪；新增需求使用 `QG-REQ-NNN` 编号；误拼章节 `5.10/5.11/6.6/6.8` 已按 B-09 重排为 `4.1.1～4.1.4`，正文不删减。

#### 4.1.1 Artifact、Diff Review 与交付成果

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

> **ID 收敛说明（XDR-24/S1-8）：** `ART-008`（知识候选）已合并迁移归 **10 `KN-REQ-007`**，本表保留为历史别名不重复验收；09 仅登记质量证据 Artifact 锚点，全局目录归 10。`ART-005/006` 与 `QG-REQ-001～003` 的别名映射见 §4.1.5。

#### 4.1.2 Quality、Test、Defect 与 Rework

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

#### 4.1.3 QA、缺陷与返工

1. QA Node 执行测试并生成 Test Run 与 Test Report。
2. 失败用例按需创建 Defect，关联测试版本、代码 SHA、输入、步骤和日志。
3. Defect 创建独立 Rework Task/Cycle，派发给相应开发员工。
4. 开发员工在新的或明确复用的 Workspace 中修复，生成新提交和 Artifact。
5. QA 针对新版本重新运行测试并生成新的 Test Run。
6. 每轮失败/修复/复测都追加历史，不覆盖原始报告。
7. 达到全部验收标准后，Work Item 进入 Ready for Acceptance，由人类或授权审批规则确认。

#### 4.1.4 用户最终验收与交付

1. 在 Workbench 中打开 Artifact / Diff Review Tab，并进入“质量治理”页面查看 Test、Review、Quality Gate、Defect、交付和异常摘要；完整 Defect/Rework/Acceptance 操作链属于 GAP-UI-10。
2. 所有必需质量门禁 `Passed` 或依 XDR-14 由 Organization Owner / 授权 Project Admin 执行 `Waived`（理由、SHA 范围、有效期、风险承担人齐备，`Waived` 与 `Passed` 区分展示、到期回退 `Failed`，且不豁免人类 Business Acceptance 签收）。
3. 人类执行 Accept/Reject/Request Changes。
4. Accept 后 Work Item 进入 Accepted/Delivered；Reject/Request Changes 生成明确返工事项。
5. 记录最终验收人、时间、依据、代码 SHA、测试版本和 Artifact 清单。

#### 4.1.5 继承 P0 与 QG-REQ 主/别名映射（消除重复验收）

依据 `STAGE/Integration/ID_Authority_Mapping_v1.0.md` §3.3/§3.5 与 B-09，主 ID 唯一用于实现与验收计数，历史别名仅保留追踪链：

| 唯一权威 ID（09） | 历史别名 / 重叠需求 | 处置与验收口径 |
|---|---|---|
| `QG-REQ-001` | `ART-005`（行级评论锚点）、`ART-006`（新 Commit 新 Context） | 锚点由 `QG-REQ-011（PROPOSED）` 统一；Diff Review 依赖 ADR-026，未提升前 `BLOCKED` |
| `QG-REQ-002` | `ART-005`（文件/行级评论与线程） | 评论与审查清单统一由 `QG-REQ-002` 验收 |
| `QG-REQ-003` | `ART-006`（审查状态与重新审查） | 四态结论与 Gate 关联统一由 `QG-REQ-003` 验收 |
| `QG-REQ-008a` / `QG-REQ-008b` | `QG-REQ-008` | 拆分为「策略配置与版本化」与「判定执行与 Waived 处置」，避免重复计数 |
| `QG-REQ-012` | `QLT-008`（三态定义双源消解） | 三态字段归属以 `QG-REQ-012` / `EX-REQ-018` 为准；`executionOutcome` 由 06 写，09 写 `qualityResult`/`businessAcceptance` |
| `KN-REQ-007`（唯一权威 **10**） | `ART-008`（09 知识候选历史别名） | 按 XDR-24 合并归 10；09 仅保留质量证据 Artifact 登记，不重复建知识条目 |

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

#### 4.2.1 三态字段归属、下游解锁与 Waive 硬规则（XDR-14/18、S2-10）

- **三态分离（唯一口径 `Global_State_Machines_v1.0.md` §1.2 SM-02/03/04）：** `executionOutcome` 由 **06** 写；`qualityResult`、`businessAcceptance` 由 **09** 写；禁止合并单一 `completed`。Agent 自报成功**不得**等同测试通过或业务验收，亦不得触发合并 main 或下游解锁（PM NEG-13）。
- **下游解锁唯一条件：** `Succeeded AND Quality Gate Passed/Waived AND 无阻塞 Decision Gate`（07 `DecisionGate`）；08 在 main 上的 `Completed` 仅代表代码合并与远端同步，不等于业务接受。
- **Rework 默认最大 3 轮：** 第 4 轮自动 Cycle 由轮次守卫置 `Max Rounds Exceeded` 并阻断自动 Cycle，须授权人类显式豁免或终止交付并计入 Acceptance Summary；禁止 Workflow DAG 无边界循环。
- **Waive 授权与四字段：** 仅 **Organization Owner（R1）** 或 **经 Organization Owner 书面授权并留审计的 Project Admin（R2）** 可执行；必须记录 `reason`、`shaRange`、`expiresAt`、`riskOwner`，缺一服务端拒绝（PM §2.3、NEG-05）。`Waived` 与 `Passed` **区分展示**；到期自动回退 `Failed` 并阻断下游解锁与合并；Waive **不豁免 Business Acceptance 人类签收**，亦不豁免 SoD 与高风险动作审批。
- **ADR-026 提升路径：** `ARCH:1060` ADR-026 仍为 `Provisional`；补齐 09 六组实体与统一版本锚点元组、独立行级评论/批量反馈 UI 组件与服务端命令、真实桌面客户端 + 真实仓库 SHA/Build 的 `E2E:7` 全量证据并经架构负责人签署前，Diff Review 维持 `BLOCKED / NOT_TESTED`（`AT-ART-004/005`、`AT-QG-001/002`）。

#### 4.2.2 六组核心实体定义（与架构 §1.3 / GFD §3.8 O-51～O-62 一致）

| 组 | 核心实体（对象表号） | 版本锚点 / 权威约束 |
|---|---|---|
| 1 | Review Context / Review Comment / Review Result（O-51～O-53） | 锚定 `(repoId, branch, baseSHA, headSHA, commitSHA, buildVersion, environment, workItemId, nodeRunId, assignmentId, attemptId, fenceToken, schemaVersion)`；新 Head SHA 强制旧 Context `Superseded`；Reviewer ≠ 修复者（禁自审自批） |
| 2 | Test Plan / Test Run / Test Case / Test Report（O-54～O-57） | 经 06 Assignment/Attempt + 04 Runtime 执行，09 不自行 spawn 进程；旧 SHA 自动 `Stale`，不得作为新版本门禁证据；日志脱敏 |
| 3 | Quality Gate / Quality Gate Result（O-58～O-59） | **09 拥有**（与 07 `DecisionGate` 分离），唯一写 `qualityResult`；必需 Review/Test/Artifact/审批证据缺任一即 `Failed`；`Waived` 四字段、到期回退 `Failed` |
| 4 | Defect（O-60） | 绑定失败 TestRun/Case 与代码 SHA；关闭须绑定**新 SHA** 的复测，禁止同 SHA 关闭（DSM SM-28） |
| 5 | Rework Cycle（O-61） | 默认最大 3 轮、`Max Rounds Exceeded`、Waive 授权与四字段、每轮修复/复测独立追加不覆盖 |
| 6 | Acceptance Record / Acceptance Summary（O-62） | **09 唯一写 `businessAcceptance`**，仅授权人类签收；Summary 汇总通过项、未通过项、豁免项、已知风险、签收人与依据 |

### 4.3 字段与数据校验

本模块字段、类型、必填、默认值来源、边界、唯一约束、权限约束与校验错误码**统一以 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §3.8 O-51～O-62、§1.4 通用列口径、§2.1 SCHEMA-BAN-01～06、§5.1–5.2 服务端校验/错误码为准**；不另立第二套口径。本模块特有补充：全部六组对象须包含 §4.2.2 统一版本锚点元组与 `nodeRunId+assignmentId+attemptId+fenceToken` 四元组 Fence，跨对象引用使用稳定 ID；`Waive` 四字段与 `Acceptance Record` 签收人/依据/风险为服务端必填；质量证据 Artifact 锚点在 09 登记、全局目录归 10（`ART-008 → KN-REQ-007`）。前端校验不得作为唯一保障，服务端二次校验并按 `Global_Field_Dictionary_v1.0.md` §6 C-09 执行。

### 4.4 状态与生命周期

状态枚举、允许转换、发起者、前置条件、副作用与幂等键**统一以 `04_Global_Specs/Global_State_Machines_v1.0.md` §1.2 SM-03/SM-04、§1.7 与 §3.6 SM-22～SM-30、§0.2 服务端强制三原则及 §4.1 唯一时序链为准**；不另立第二套口径。本模块特有补充：Review Context 新 Head SHA 强制 `Superseded`；Test Run/Test Report 随 SHA 变化自动 `Stale`；Quality Gate Result `Pending/Passed/Failed/Waived/Stale`，Waive 到期回退 `Failed`；Rework Cycle 默认 3 轮，超限 `Max Rounds Exceeded` 阻断自动 Cycle；Acceptance Record 仅授权人类 `RecordAcceptance`。NF-17～NF-20 及 28 条 `NOT_FROZEN` 转换中 09 负责任务按 DSM §3.14 保持 `NOT_FROZEN`，不得由实现默认选择；服务端强制拒绝直改字段、普通消息改状态与旧 Attempt 迟到事件覆盖（DSM §5 NR-03/04/05/11/12/14）。

### 4.5 列表与详情通用要求

列表默认排序、筛选、搜索、分页/虚拟滚动、空态、受限引用、归档/软删除与硬删除引用检查**统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.4 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2**。本模块特有补充：Quality Dashboard、Review Queue、Test Runs/Reports、Defect List/Detail、Rework Tracker、Acceptance Summary 须区分 `Passed` 与 `Waived`、显示当前版本锚点 SHA/Build 与 `Stale/Superseded` 徽标；引用已归档或无权限 Artifact 时仅显示「受限/失效引用」并阻断依赖该产物的门禁动作，不泄露标题/路径（PM NEG-07、NEG-16）。

### 4.6 权限与审计

角色基线、SoD、Waive 授权、四层策略优先级、统一回执与密钥脱敏**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1.3 W8、§1.6 K6、§2、§3、§4、§5、§6（NEG-03/04/05/10/13/14/16）与 §7 C-09**；不另立第二套口径。本模块特有补充：W8 Business Acceptance 人类签收、K6 质量证据 Artifact 引用相关 6 格 `NOT_FROZEN(09)` 保持未冻结；禁止自审自批、Review Result 提交者与 Defect 修复者不得为同一 Employee 自证通过；Waive 仅 R1 Organization Owner / 授权 R2 Project Admin 且四字段齐备，不豁免 Business Acceptance；所有判定、Waive、到期回退与签收写入 append-only `AuditRecord`（11 主责），含 `actorType/actorId/approverId/assignmentId/attemptId/correlationId`。UI 隐藏不构成权限边界。

### 4.7 事件与跨模块集成

事件信封（Event ID、Aggregate ID、Schema Version、Occurred At、Correlation ID、Causation ID、Actor、Source Module、关联 Work Item/Project）、发布/订阅幂等与禁止跨模块直写内部表**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §5 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2/§4.1**。本模块特有命令/事件契约（XDR-13/18/24）：

| 协作模块 | 09 → 对方 | 对方 → 09 | 边界 |
|---|---|---|---|
| 02 Work Center | `QualityGatePassed/Failed/Waived`、`AcceptanceRecorded` | Work Item 验收标准（02 唯一拥有）与 Revision 引用 | 09 不定义验收标准权威 |
| 06 Execution / 04 Runtime | 下游解锁所需 `qualityResult`、`businessAcceptance` 事件 | `ExecutionOutcome`、Assignment/Attempt/Fence 快照与真实 Test Run 执行回报 | 09 经 06/04 执行命令，不自行 spawn 进程 |
| 07 Collaboration | `QualityGatePassed/Failed/Waived` 供只读引用 | `DecisionGate` / `ApprovalRecord`（P0 单级 Gate + 超时阻塞） | 07 拥有 DecisionGate；09 拥有 QualityGate，二者分离 |
| 08 Workspace & Git | 门禁通过事件（含 SHA + Build ID + 证据）供合并消费 | Workspace/Repo/Git SHA 与 Diff | main `Completed` 仅代码合并，不等于业务接受 |
| 10 Knowledge | 质量证据 Artifact 锚点登记与稳定 ID | Artifact 全局目录与已发布知识引用 | 09 不建知识条目，`ART-008` 归 10 `KN-REQ-007` |
| 11 Settings | 审计事件与质量结果引用 | 策略声明、Waive 授权规则与审计配置 | 11 通知只读订阅，禁反向改 09 Test/Result |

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

**全局负向对照：** 并发/幂等/资源失效/权限撤销/重启/中断/归档引用等服务端强制校验统一引用 `04_Global_Specs/Global_State_Machines_v1.0.md` §5（NR-01～NR-16）、`04_Global_Specs/Global_Permission_Matrix_v1.0.md` §6（NEG-03/04/05/10/13/14/16）、`04_Global_Specs/Global_Field_Dictionary_v1.0.md` §5.2；本模块特有负向：旧 SHA PASS 不得用于新版本、同 SHA 关闭 Defect 被拒、第 4 轮自动 Cycle 被 `Max Rounds Exceeded` 阻断、未授权/缺四字段 Waive 被拒、Waived 到期回退 `Failed`、Agent 自报成功不得写 `qualityResult`/`businessAcceptance`。全部当前 `NOT_TESTED / BLOCKED`，**PASS = 0**。

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈；`Waived` 与 `Passed` 区分展示，旧版本结果显式标 `Stale/Superseded`。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件、采集点与采集责任**统一以 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.9 `PM-09-01～PM-09-06` 与 §4 I0 设备基线采集规范为准**；仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS（XDR-23）。分页/虚拟滚动、耗时操作异步化、实时事件节流批处理仅作降级策略描述，不作数值承诺。ADR-026 实现与实测前 Diff Review 维持 `BLOCKED`。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；统一遵循 `Global_State_Machines_v1.0.md` §0.2 与 §5。
4. **安全：** 最小权限、SoD、Waive 四字段与有效期、密钥脱敏、路径/命令范围校验、审批与 append-only 审计；统一遵循 `Global_Permission_Matrix_v1.0.md` §2/§3/§4/§6。
5. **兼容性：** 对外部 Host/OS/CLI/Adapter/Provider 版本的能力支持与证据状态**统一引用 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.2 双轴字典与 §1.3 统一 15 项能力字典**（全部 `Not Tested × NOT_TESTED`，部分 `BLOCKED`，**PASS = 0**）；以真实兼容矩阵为准，原型模拟 `UNSUPPORTED`。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource/Fence ID；支持诊断但不泄露私有内容与密钥。
7. **可测试性：** UI、领域服务、运行时 Adapter 与真实桌面客户端操作均有测试层级；§6.2 可执行用例逐条绑定 `E2E:7` 15 项证据字段，当前全部 `NOT_TESTED / BLOCKED`，**PASS = 0**。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行的测试场景；原 `QG-AT` 族（原 10 条） 模板伪验收已废弃，不作为准入/退出依据。
- 关键流程在真实桌面客户端操作，不以截图/静态页面/Mock/原型模拟或 Contract-POC 代替；逐条绑定 `E2E:7` 15 项证据字段，缺任一项不得标 PASS。
- 涉及外部 Agent Host 的能力需要能力证据；不支持的操作应禁用并展示原因；Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。
- 故障、恢复、并发和权限边界至少各有一条负向测试；统一引用四项全局规格负向清单。
- 测试报告绑定代码 SHA、构建版本、运行环境、Adapter/Host 版本（如适用）。
- **当前状态：** 文本层 FROZEN / 运行层 NOT_TESTED，**PASS = 0**；4 条 ADR-026 相关用例 `BLOCKED`，8 条 `PROPOSED / NOT_FROZEN` 用例不计入 MVP 通过率。

### 6.2 可执行验收场景（替换原 `QG-AT` 族（原 10 条））

**废弃声明：** 原 §6.2 `QG-AT` 族（原 10 条） 共 10 条模板伪验收（`09_Code_Review_and_Quality_Governance_PRD_v1.0.md:216–248`）已按 `Decision_Record_v1.0.md` S2-13 全部废弃，不得作为验收、冻结或放行依据。以下 33 条替换用例源自 `STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.9（Review_09 §6.1–6.3），真实桌面客户端步骤/输入、预期、证据形态、负向用例与 E2E 编号齐备，逐条 `NOT_TESTED / BLOCKED`，**PASS = 0**。


- 废弃：`09_Code_Review_and_Quality_Governance.md:216–248` `QG-AT` 族（原 10 条）；替换来源：Review_09 §6.1–6.2 现有 25 条 P0（L200–231）、§6.3 PROPOSED 8 条（L235–248）；模块负向基线：`NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03`，负向全集见 §4。
- 备注：夹具 FX-09 必建；`AT-ART-004/005`、`AT-QG-001/002` 因 ADR-026 Provisional 为 `BLOCKED`；返工默认 3 轮（XDR-14/S2-10）。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `AT-ART-001` (`Review_09`:202) | `ART-001` | 以 U-QA 登录桌面端，在 WI-09-01 详情依次登记 PRD、测试报告、日志、截图 4 类 Artifact，填写类型/名称/版本/来源/创建者/关联对象并保存；重启客户端重开详情 | 4 条 Artifact 记录均含 type/name/version/source/creator/relatedRefs，从详情可下钻；重启后记录一致，无重复对象 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-ART-002` (`Review_09`:203) | `ART-002` | 对同一 PRD Artifact 上传 v1、v2，分别关联 WI-09-01、NodeRun、ATT-1、E-DEV、Maestro Session；在版本历史切换 v1/v2 查看来源链 | Artifact 版本表两条不可覆盖记录，每版均含稳定 ID 引用且与实际 Attempt/Session 一致；事件历史可追溯 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-ART-003` (`Review_09`:204) | `ART-003` | U-QA 预览与下载 v1/v2 并做版本对比；切换 U-RO 与无项目权限账号 U-OTHER 尝试预览/下载同一 Artifact | U-QA 成功且对比显示差异；U-OTHER 请求被服务端拒绝（403），不返回文件内容、路径或标题；审计记录拒绝事件 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-ART-004` (`Review_09`:205) | `ART-004` | 在 R1 的 WT-1 用真实 Git 创建 SHA-S1 提交；桌面端 Diff Review 打开 WT-1，核对文件路径、+/- 行数、Commit、Branch、Worktree；修改本地文件后再刷新 | 展示内容与 `git show/diff` 输出一致；非静态样例；刷新后反映真实仓库状态，旧样例不变 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-ART-005` (`Review_09`:206) | `ART-005` | 对 SHA-S1 的文件 `src/a.ts` 第 12 行提交行级评论 C1、文件级评论 C2，以 U-REV 回复线程并标记 Resolved；提交 Review Request | C1/C2 持久化文件路径、行号、Diff 版本/SHA、作者与时间；线程回复顺序正确；无 SHA 锚点的评论被服务端拒绝 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-ART-006` (`Review_09`:207) | `ART-006` | 对 SHA-S1 提交 Approved；随后 E-DEV 在同一分支生成 SHA-S2；刷新 Review Queue 并尝试对 SHA-S1 结论执行合并前检查 | 系统自动将旧 Review Context 标 Superseded，要求对 SHA-S2 新建 Review Context；SHA-S1 的 Approved 不得被 SHA-S2 引用 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-ART-007` (`Review_09`:208) | `ART-007` | 已被 TR-1 Test Report 与 Quality Gate 引用的日志 Artifact 上，U-LEAD 尝试硬删除，再执行归档；检查 WI-09-01 历史证据 | 硬删除被引用检查阻断并提示引用清单；归档成功且保留只读摘要/哈希与审计；历史 Work Item 证据链完整 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-001` (`Review_09`:209) | `QLT-001` | 以 U-LEAD 在 WI-09-01 查看 AC-1/AC-2 与已配置 Quality Gate 条件，修改门禁条件后由 U-QA 在执行中查看 | 条件在 Work Item 与执行过程一致展示；修改形成版本修订与审计，运行中的计划按不可变快照处理 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-002` (`Review_09`:210) | `QLT-002` | 由 E-QA 的 QA Attempt ATT-2 在真实 CLI C1 上执行测试命令，记录环境、范围、SHA-S1、用例、退出码与日志 Artifact；重启客户端复查 | Test Run 含环境/工具版本/命令/用例结果/SHA-S1/ATT-2/起止时间/退出码/日志 Artifact；数据与真实命令输出及事件流一致 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-003` (`Review_09`:211) | `QLT-003` | 基于 TR-1 生成 Test Report Artifact，查看其关联 Test Run、ATT-2、SHA-S1；随后改动代码生成 SHA-S2 再打开旧报告 | 报告持久化上述关联；SHA 变化后旧报告标为非当前版本/Stale，不得作为 SHA-S2 的门禁证据 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-004` (`Review_09`:212) | `QLT-004` | 在 TR-1 中将失败用例 FAIL-01 转为 Defect，填写步骤、预期/实际、严重级别、证据与 SHA-S1/ATT-2 | Defect 持久化全部字段并链接 FAIL-01、TR-1 与 SHA-S1；原始失败用例与报告不被覆盖 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-005` (`Review_09`:213) | `QLT-005` | 以 U-LEAD 将该 Defect 分配给 E-DEV 形成独立 Rework Task/Cycle，同时另建一条指派给开发 Node 的 Defect | 两条分配均生成可追溯任务/Cycle，原始失败历史保留；无权限用户操作被拒 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-006` (`Review_09`:214) | `QLT-006` | 按策略 maxRounds=3 连续执行 3 轮修复/复测均失败，第 4 轮尝试自动创建 Rework Cycle | 每轮记录独立结果、轮数与链接；第 4 轮被策略终止并标 Max Rounds Exceeded，提示人类决策；无 DAG 无界循环 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-007` (`Review_09`:215) | `QLT-007` | 对 SHA-S1 的旧 PASS 报告 TR-1，在 E-DEV 提交 SHA-S2 后由 E-QA 新起 ATT-4 在 SHA-S2 复测生成 TR-2 | 门禁仅接受绑定 SHA-S2 且 ATT-4 的 TR-2；尝试用 TR-1 通过 SHA-S2 门禁被服务端拒绝并标 Stale | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-008` (`Review_09`:216) | `QLT-008` | 构造 E-DEV 自报成功但 TR-1 含失败用例，查看 Execution Outcome / Quality Result / Business Acceptance；修复后 TR-2 通过但尚未人工签收，再查看三态并尝试交付 | 第 1 阶段 `Succeeded / Failed / Pending`；第 2 阶段 `Succeeded / Passed / Pending`；两阶段 Work Item 均不得 Delivered；最终人类 Approve 后 `Approved` 才可交付；无合并 `completed` 字段 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QLT-009` (`Review_09`:217) | `QLT-009` | 在 SHA-S2 上备齐 Diff、Review Result、TR-2、07 Approval、Artifact 清单后由 U-OWN 执行 Accept；再移除 TR-2 尝试第二次 Accept | 证据齐备时 Accept 成功并记录签收人/时间/依据/SHA/测试版本/风险；证据缺失时 Accept 被拒并列出缺失项；拒绝/Request Changes 生成返工事项 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-001` (`Review_09`:223) | `QG-REQ-001` | 在 WT-1 对 SHA-S1 创建 Review Context，核对仓库 R1、Branch、Base=S0、Head=S1、变更文件清单与 ATT-1；随后在 ATT-3 产出 SHA-S2 再创建第二个 Context | 两个 Context 分别持久化完整锚点与 Attempt ID，可对比；缺任一锚点字段无法创建；重启后一致 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-QG-002` (`Review_09`:224) | `QG-REQ-002` | U-REV 在 SHA-S1 Context 中添加文件级与行级评论、线程回复、状态标记、审查清单并指派 Reviewer；切换 U-RO 尝试提交评论 | 评论/清单/状态持久化并锚定文件路径+SHA+行号；U-RO 写操作被拒；并发编辑同一评论返回版本冲突而不覆盖 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-QG-003` (`Review_09`:225) | `QG-REQ-003` | 对 4 个不同 Review Context 分别提交 Approved、Changes Requested、Rejected、Blocked，并在其中一条关联 Quality Gate 后查看 Gate 判定 | 四态分别持久化且可追溯发起者/时间/理由；Changes Requested/Rejected/Blocked 不得被 Gate 视作 Approved；事件可查 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-004` (`Review_09`:226) | `QG-REQ-004` | 以 ATT-2 在 RN-1/C1 上触发真实测试，填写环境、工具版本、命令、输入版本 SHA-S1、用例、起止时间、退出码与日志 Artifact；注入超长日志与含 Token 的输出 | Test Run 全字段与真实执行输出一致；日志 Artifact 存储且 Token 被脱敏；超长日志按容量策略截断/拒绝并给出可行动提示 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-005` (`Review_09`:227) | `QG-REQ-005` | 生成绑定 SHA-S1 与环境的 Test Report；提交 SHA-S2 后刷新 Quality Dashboard 与 Gate 页面查看旧 PASS 状态并尝试用于门禁 | 旧报告明确保留历史但标 `Stale/非当前版本`；Gate 判定拒绝旧 PASS 并提示需在 SHA-S2 重测 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-006` (`Review_09`:228) | `QG-REQ-006` | 创建 Defect：严重级别 Critical、优先级 P0、状态 New、责任人 E-DEV、复现步骤、期望/实际、FAIL-01 与 SHA-S1/ATT-2 证据链接；并发双人修改同一 Defect | 全字段持久化；关联证据存在且权限一致；并发修改报版本冲突并展示最新字段，不覆盖 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-007` (`Review_09`:229) | `QG-REQ-007` | 对 Defect 建立 Rework Cycle（maxRounds=3），记录修复 ATT-3→SHA-S2、复测 ATT-4→TR-2、结果与终止原因；故意以 SHA-S1 复测尝试关闭 Cycle | 完整链持久化且追加不覆盖；以旧 SHA 复测被拒；达到轮次上限触发终止与人类决策入口 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-008` (`Review_09`:230) | `QG-REQ-008` | 配置 Gate 要求「SHA-S2 Review Approved + TR-2 Passed + Test Report Artifact + 人类 Approval」；先缺 TR-2 执行判定，再补齐全部证据执行判定 | 缺证据时 `Failed` 并列出缺失项、不得通过；补齐且全部锚定 SHA-S2 后 `Passed`；策略修改留审计；相关事件可查 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-009` (`Review_09`:231) | `QG-REQ-009` | 在 Acceptance Summary 页核对通过项、未通过项、豁免项、已知风险、签收人；以 U-REV 尝试签收、以 U-OWN 执行签收；重启复查 | U-REV 签收被权限拒绝；U-OWN 签收成功且 Summary 与持久化 Acceptance Record 一致；包含风险承担人与依据并留审计 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-04 / PERM-NEG-05：未授权 Waive、Waived 冒充 Passed、到期未回退 Failed；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-QG-011` (`Review_09`:237) | `QG-REQ-011（PROPOSED）` | 在 SHA-S1 上建立 Review/Test/Gate/Defect/Rework/Acceptance 记录；将 ATT-2 替换为新 ATT-2'，随后注入 ATT-2 的迟到 Test/Review 完成事件；再切到 SHA-S2 尝试引用 SHA-S1 结果 | 所有 6 类对象均含版本锚点元组；迟到事件仅入历史审计，不更新当前 Quality Result；版本不匹配引用被拒且旧结果自动 Stale | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-012` (`Review_09`:238) | `QG-REQ-012（PROPOSED）` | 复现 E2E-16：E-DEV 自报成功但 TR-1 失败；再修复使 TR-2 通过但不签收；最后 U-OWN 签收；每阶段查询三态字段与下游节点状态 | 三态独立字段与写入者正确（06/09 分权）；自报成功不写 qualityResult/businessAcceptance；未签收前 Work Item 不 Delivered；事件流可追溯 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-16（模块族：E2E-15、E2E-16、E2E-20） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-013` (`Review_09`:239) | `QG-REQ-013（PROPOSED）` | 在 6 类对象创建表单逐项输入超长字符串、非法 SHA 格式、不存在/已归档关联 ID、无权限关联对象、非法状态字段；服务端与客户端分别校验 | 前端与服务端双重拒绝并给出对应字段级错误提示；合法输入按字段字典默认值/边界落库；所有引用使用稳定 ID | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-014` (`Review_09`:240) | `QG-REQ-014（PROPOSED）` | 依次执行 Review Context 锚定→结论提交→新 Head SHA 触发 Superseded；Test Run 执行→Stale；Defect New→In Rework→Ready for Retest→Verified→Closed 与 Reopened；Acceptance Pending→Rejected→Changes Requested→Approved | 每一步仅允许状态机定义的转换；非法直接改字段/普通消息触发均被服务端拒绝并写审计；全历史可查且不可覆盖 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-015` (`Review_09`:241) | `QG-REQ-015（PROPOSED）` | 对缺失 Artifact 的 Gate 由 U-REV 尝试 Waive，再由 U-OWN 以理由/范围/有效期执行 Waive；到期后刷新 Gate 与合并入口 | U-REV Waive 被拒；U-OWN Waive 成功并记审计、Summary 与到期时间；到期后 Gate 自动回退 Failed 且阻断合并；Business Acceptance 仍为 Pending | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-04 / PERM-NEG-05：未授权 Waive、Waived 冒充 Passed、到期未回退 Failed；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-016` (`Review_09`:242) | `QG-REQ-016（PROPOSED）` | 对 SHA-S1 失败用例建 Defect→Rework Cycle#1→ATT-3 修复产出 SHA-S2→新 Review Context→ATT-4/TR-2 复测→Gate 重判→Defect Verified/Closed；另做一次未提供新 SHA 的关闭尝试 | 每轮 Defect/Cycle/Attempt/SHA/Review/Test Run/Gate 全链可追溯且不覆盖；无新 SHA 关闭被拒；超限进入 Max Rounds Exceeded 与人类决策 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-017` (`Review_09`:243) | `QG-REQ-017（PROPOSED）` | 以 U-RO/U-QA/U-REV/U-LEAD/U-OWN 分别执行查看、提交 Review Result、配置 Gate、Waive、Accept、删除 Artifact；在测试执行期间撤销 E-QA 权限后再次提交 Test Run | 权限矩阵逐格生效，自审自批被职责分离规则阻断；权限撤销即时阻断写操作并留审计；越权不泄露受控标题/路径 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-04 / PERM-NEG-05：未授权 Waive、Waived 冒充 Passed、到期未回退 Failed；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-QG-018` (`Review_09`:244) | `QG-REQ-018（PROPOSED）` | 由 E-QA 在 Assignment 快照下经 06 Attempt/Adapter 触发真实测试命令，记录 EXIT≠0、超时与中断三种结果；尝试从 09 直接执行本机命令 | 09 不直接 spawn 进程；Test Run 与 ATT-2/fence 绑定；超时/中断标 Unknown/Needs Reconcile 而非 Passed/Failed；事件与输出可追溯 | 客户端操作录屏/截图 + Core/Artifact/Event/Test Run 查询导出与审计事件 JSONL + 夹具 FX-09 + E2E:7 全字段（15 项）同目录归档 | NR-03 / PERM-NEG-14：旧 Attempt 迟到事件仅入历史，不覆盖当前状态；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-04 / NR-05 / NR-11 / NR-12 / PERM-NEG-03] | E2E-15、E2E-16、E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |

---

## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。本模块 P0 集中在 I7/I8（真实 Diff/Review、Test Run/Report、Quality Gate、3 轮 Rework 与 Waive、人类 Business Acceptance），依 ADR-026 提升路径与 `ARCH §17` 门槛放行。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序；`QG-REQ-010` 质量趋势/外部 CI 归 P1。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。
- **PROPOSED / NOT_FROZEN：** §6.2 中 `QG-REQ-011～018` 的 8 条用例为 Review_09 §6.3 来源，`PROPOSED / NOT_FROZEN`，不计入 MVP 通过率，须经产品评审冻结并同步 `MATRIX` 后方可计入；4 条 `AT-ART-004/005`、`AT-QG-001/002` 因 ADR-026 Provisional 为 `BLOCKED`。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约 | 模块对象和业务事件 |
| 02 Work Center | Work Item 验收标准与 Revision 上下文 | 质量门禁与业务验收结果事件 |
| 03 AI Organization | Role/Employee/Team 资格（R1～R4 角色基线） | 资格或组织引用（如适用） |
| 04 Agent & Runtime | 可用 Agent Installation/能力快照与唯一执行判定 | 测试命令执行请求与脱敏要求 |
| 05 Workflow | 流程定义和节点契约 | 运行状态反馈（如适用） |
| 06 Execution | Run/Attempt/Session/Fence 与 `executionOutcome` | 下游解锁所需 `qualityResult`/`businessAcceptance` 事件 |
| 07 Collaboration | Room/Inbox/Handoff/`DecisionGate`/`ApprovalRecord` | `QualityGatePassed/Failed/Waived` 只读引用 |
| 08 Workspace & Git | Workspace/Repo/Git SHA 与 Diff | 合并消费的门禁通过事件（含 SHA + Build ID） |
| 10 Knowledge | Artifact 全局目录与已发布知识引用 | 质量证据 Artifact 锚点登记 |
| 11 Settings | 策略、偏好、权限和通知配置与 append-only 审计 | 需要审计的设置使用与质量事件 |

> 已删除 §8 原「09 Quality」自引用行（B-09）。权威分工依 XDR-13/18/24 与 `Global_Permission_Matrix_v1.0.md` §5：09 持 `QualityGate`/`Result`、写 `qualityResult`/`businessAcceptance`、登记质量证据 Artifact；07 持 `DecisionGate`/`ApprovalRecord`；10 持 Artifact 全局目录与 Knowledge Entry；06 持 `executionOutcome` 与不可变权限快照；禁止直接写入其他模块内部表。

---

## 9. 待评审问题与冻结要求

**旧→新章节映射（B-09，保留原正文与 ID）：** 原 `## 5.10` → `#### 4.1.1`；原 `## 5.11` → `#### 4.1.2`；原 `## 6.6` → `#### 4.1.3`；原 `## 6.8` → `#### 4.1.4`；原 `§6.2 QG-AT` 族（原 10 条）→ 废弃并替换为 §6.2 可执行用例。

1. 本模块六组核心实体与统一版本锚点元组是否与架构 §1.3（A-05）及 `Global_Field_Dictionary_v1.0.md` O-51～O-62 完全一致？文本层 FROZEN / 运行层 NOT_TESTED。
2. `W8×R1/R2/R3`、`K6×R1/R2/R3` 共 6 格 `NOT_FROZEN(09)` 及 DSM NF-17～NF-20、28 条 `NOT_FROZEN` 转换中 09 责任项，须按责任归集补齐，不得由实现默认选择；性能数值待 I0 设备基线实测（XDR-23）。
3. ADR-026 依 §4.2.1 提升路径取得真实 Git SHA/Build 的 `E2E:7` 全量证据并由架构负责人签署前，Diff Review 维持 `BLOCKED/NOT_TESTED`。
4. 所有跨模块动作是否已有明确命令/事件契约和失败处理（§4.7）；Waive 四字段与到期回退、下游解锁唯一条件是否在 06/07/08 消费端一致？
5. §6.2 33 条可执行用例在真实桌面客户端 + Daemon + 真实 CLI/仓库与 `E2E:7` 全字段取证前一律 `NOT_TESTED/BLOCKED`，**PASS = 0**；8 条 `PROPOSED / NOT_FROZEN` 用例须评审冻结并同步 `MATRIX`。
6. I0 完成完整 40 位上游 SHA、许可证扫描与设备/性能基线，且 `ARCH §17` 门槛全绿前，不得放行真实集成或宣布基线完全冻结。

**模块 PRD 结束。**
