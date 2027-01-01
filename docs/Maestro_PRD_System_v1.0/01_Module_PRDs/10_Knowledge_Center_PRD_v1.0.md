# 10 Knowledge Center — 模块详细 PRD（L1）

> **G0.3 修订声明（文本层 FROZEN / 运行层 NOT_TESTED）：** 本文件依据已签署裁决 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，XDR-01～24，**L0 决策变更 0**）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` / `Global_State_Machines_v1.0.md` / `Global_Permission_Matrix_v1.0.md` / `Global_Performance_Metrics_v1.0.md`，以及 `STAGE/TextFix/Architecture_and_L1_Text_Patch_v1.0.md`（B-10/C-10）、`STAGE/Integration/ID_Authority_Mapping_v1.0.md`、`STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.10 修订。本模块执行 **XDR-15/24**：MVP 冻结 **E2E-20 最小集**、仅「已发布才可检索/引用」查询门控且不自动注入 Agent 上下文；`ART-008` 与 `KN-REQ-007` 合并归 10；建知识条目须填 07 `approvalRecordId` 作 Source Reference；I11 引入 `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计，FTS 实测、向量语义检索标 `NOT_TESTED/UNSUPPORTED`。文本层口径 FROZEN，运行层全部能力 `NOT_TESTED / BLOCKED`，**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS；性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`。Orca 未锁定完整 40 位上游 SHA 且 `ARCH §17` 门槛未全绿前，真实 Adapter/PTY/CLI/远端 Git 集成一律 `BLOCKED / NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。原 §6.2 `KN-AT` 族（原 10 条）模板伪验收**全部废弃**，已按签署裁决替换为可执行用例。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 10 / KN


---

## 1. 模块定位

将正式规范、架构决策、项目背景、复用经验和高质量交付物沉淀为可检索、可引用、可治理的知识资产。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** Artifact **全局目录**（O-63）、Knowledge Space / Entry / Version（O-64～O-66）、Source Reference（O-67）、Tag/Taxonomy（O-68）、Review/Expiry Metadata（O-69）、知识审核门控（六态审核发布、稳定 Entry ID/Version、过期/替代）、基础目录与元数据检索；以及 `ART-008`/`KN-REQ-007` 合并后的知识候选创建、人工确认与发布（XDR-24）。

**本模块拥有的主要领域对象：** `Global_Field_Dictionary_v1.0.md` §3.9 **O-63～O-69**（Artifact 全局目录、Knowledge Space、Knowledge Entry、Knowledge Version、Source Reference、Tag/Taxonomy、Review/Expiry Metadata）。

**明确不负责：** 审批事实权威（07 `DecisionGate` / `ApprovalRecord`，10 建知识条目须引用其 `approvalRecordId` 作 Source Reference）、09 质量证据 Artifact 锚点登记（09 仅登记锚点，全局目录归 10）、Agent 私有会话存储、未经确认的自动记忆写入、代码仓库本身、普通聊天消息直接发布知识（`KN-NEG-01`）。
### 1.3 用户与使用角色

人类权限角色唯一基线为 `L0:370` 四类（R1 Organization Owner/Admin、R2 Project Admin/Lead、R3 Contributor/Reviewer、R4 Read-only/Observer），业务名称（项目负责人、架构师、开发者、QA、知识管理员、AI Employee 受限读取）仅作展示分栏，映射见 `Global_Permission_Matrix_v1.0.md` §0.2；服务端权限只接受 R1–R4 × 范围 × 动作。AI Employee 不是登录账号，仅持 06 Assignment 最小权限快照；MVP 不自动注入知识到 Agent 上下文（XDR-15）。
### 1.4 入口与页面结构

知识空间总览；文档列表/预览；分类与标签；技术决策库；规范库；来源/版本详情；搜索结果。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。


## 2. 核心用户任务与主业务流程

选择来源 Artifact/Decision→创建知识候选→补充分类/适用范围/有效期→审核确认→发布版本→搜索/引用→过期或冲突审核→更新/归档。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号保持不变，便于历史追踪；新增需求使用 `KN-REQ-NNN` 编号；误拼章节 `5.12` 已按 B-10 重排为 `4.1.1`，正文不删减。

#### 4.1.1 继承的知识中心需求

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| KNW-001 | P0 | 提供 Knowledge/Artifact 基础目录和检索入口 | 能按项目、类型、来源和时间查找文档/产物 |
| KNW-002 | P0 | 支持保存正式 Decision、技术方案、规范和 Handoff 作为可引用资产 | 每条知识有来源、创建者、版本和适用范围 |
| KNW-003 | P0 | 支持从 Work Item、Artifact 和协作消息跳转知识条目 | 权限与引用上下文一致 |
| KNW-004 | P1 | 组织/项目知识空间、全文/语义检索和来源引用 | 检索结果显示原始来源与版本 |
| KNW-005 | P1 | Employee Memory、会话摘要、过期知识和冲突治理 | 默认受控，不自动将所有聊天写成记忆 |

> **ID 收敛说明（XDR-15/24、S1-8）：** `KNW-004/005` 为历史继承别名，已拆分为 `KN-REQ-014/015`（P0/I7 MVP 来源与守卫）与 `KN-REQ-011/012/013`（P1/I11 组织空间、检索门控、语义检索）；`ART-008` 已合并归 10 `KN-REQ-007`，09 保留历史别名不重复验收。`KN-REQ-005` 的 MVP 口径以 §4.2.1 为准（仅「已发布才可检索/引用」门控，不自动注入 Agent 上下文）。

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| KN-REQ-001 | P0 | 支持项目级知识目录和基础元数据检索：标题、类型、项目、来源、标签、创建/更新时间。 |
| KN-REQ-002 | P0 | Decision、Architecture、Requirement、Engineering Standard、Runbook、Test Pattern 等知识类型具备独立模板。 |
| KN-REQ-003 | P0 | 知识详情展示来源 Artifact/Work Item/Decision、版本、作者、审核人、适用项目和有效状态。 |
| KN-REQ-004 | P0 | 从 Work Item、Artifact、Review、Handoff 中引用知识时保留稳定 Entry ID/Version。 |
| KN-REQ-005 | P0 | 支持草稿、待审核、已发布、已过期、已替代、已归档状态；只有已发布内容默认进入 Agent 检索上下文。 |
| KN-REQ-006 | P1 | 提供全文/语义检索，搜索结果提供命中片段、来源位置、权限校验和版本状态。 |
| KN-REQ-007 | P1 | 支持从已完成 Work Item/高质量 Artifact 提取知识候选，并由用户确认后发布。 |
| KN-REQ-008 | P1 | 支持 Employee Memory、会话摘要和项目记忆，但需设置范围、保留期限、冲突解决和删除机制。 |
| KN-REQ-009 | P1 | 支持知识重复检测、相互冲突识别、引用关系和影响分析。 |
| KN-REQ-010 | P1 | 支持知识导入导出、外部文档同步和索引重建。 |

#### 4.2.1 G0.3 权威收敛、E2E-20 MVP 最小集与检索门控（XDR-15/24）

- **Artifact 与知识候选归属：** Artifact 为单一业务对象，10 持**全局目录**、09 登记质量证据锚点、02 定义验收标准；`ART-008` 与 `KN-REQ-007` 合并归 10，知识候选须经用户/审核者确认后发布。10 建知识条目**必须填写 07 `approvalRecordId` 作 Source Reference**（07 为审批事实唯一权威，`Decision_Record_v1.0.md` S1-8）；审核者 ≠ 作者。
- **E2E-20 MVP 最小集（仅以下六项入 MVP）：** ① 基础目录与元数据检索（项目/类型/来源/时间/标签）；② 正式资产保存（已发布版本不可原地覆盖，编辑追加新 Version）；③ 完整来源与治理元数据（来源、版本、审核者、适用范围、有效状态）；④ 稳定 `entryId + versionId`（引用不随新版漂移，显式「已替代」与升级审计）；⑤ 六态审核发布（`草稿 / 待审核 / 已发布 / 已过期 / 已替代 / 已归档`）与 `expiryAt` 到期/替代触发；⑥ 正式决策与聊天隔离（普通 Collaboration Message 不得创建 Entry 或触发 `KnowledgeVersionPublished`，`KN-NEG-01`）。
- **MVP 查询门控：** 仅「已发布」条目可被默认检索/引用（`PERM-NEG-07`，无权限返回「受限引用」，不泄露标题/路径/片段）；**MVP 不自动注入 Agent 上下文**（修订 `KN-REQ-005` 原「只有已发布内容默认进入 Agent 检索上下文」为 MVP 查询门控口径）。
- **I11 检索与权限：** I11 引入 `RetrieveKnowledge`，按 **06 Assignment 最小权限快照**过滤并写审计（K1/K6 AI 快照栏与 `PM-10-04`）；FTS 基础检索须真实实测后方可标可用，向量语义检索在当前无实测证据下标 `NOT_TESTED / UNSUPPORTED`（`KN-NEG-03`），禁用且不得返回伪造语义结果。
- **分期：** `KN-REQ-011/012/013`、`KN-REQ-006` 全文/语义、`KN-REQ-008/009/010` 等其余能力列 P1/I11–I12；`KN-REQ-014/015` 来源与守卫属 P0/I7 MVP；本表 10 条原 `KN-REQ-001～010` 全部保留，不删需求。

### 4.3 字段与数据校验

本模块字段、类型、必填、默认值来源、边界、唯一约束、权限约束与校验错误码**统一以 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §3.9 O-63～O-69、§1.4 通用列口径、§2.1 SCHEMA-BAN-01～06、§5.1–5.2 服务端校验/错误码为准**；不另立第二套口径。本模块特有补充：知识条目必填稳定 `entryId + versionId`、来源引用（含 07 `approvalRecordId`）、作者、审核者、适用范围与 `expiryAt`；6 类知识模板（Decision、Architecture、Requirement、Engineering Standard、Runbook、Test Pattern）独立必填字段由服务端校验；来源无权限或失效时 `Source Reference` 转 `Restricted/Invalid/Archived` 并阻断依赖动作；Artifact 仅在 10 持全局目录、09 登记质量证据锚点。前端校验不得作为唯一保障，按 `Global_Field_Dictionary_v1.0.md` §6 C-10 执行。

### 4.4 状态与生命周期

状态枚举、允许转换、发起者、前置条件、副作用与幂等键**统一以 `04_Global_Specs/Global_State_Machines_v1.0.md` §1.7 与 §3.10 SM-41～SM-44、§0.2 服务端强制三原则为准**；不另立第二套口径。本模块特有补充：Knowledge Entry 六态 `草稿 → 待审核 → 已发布 → 已过期 / 已替代 → 已归档`；审核发布要求审核者 ≠ 作者、已发布版本不可原地改写（改内容生成新 Version）；`expiryAt` 到期自动 `已过期`，新 Version 发布标旧版 `已替代`；仅「已发布」进入 MVP 检索/引用门控，不自动注入 Agent 上下文；`已归档`/`已替代` 回转（NF-26）与 `Invalid` 来源恢复（NF-27）保持 `NOT_FROZEN`。非法跳转（草稿直接已发布、已归档复活）由服务端拒绝并写审计（DSM §5 NR-01）。

### 4.5 列表与详情通用要求

列表默认排序、筛选、搜索、分页/虚拟滚动、空态、受限引用、归档/软删除与硬删除引用检查**统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.4 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2**。本模块特有补充：详情须完整展示来源 Artifact/Work Item/07 `approvalRecordId`、版本、作者、审核者、适用项目与有效状态；引用显示稳定 `entryId + versionId` 及「已替代/已过期」徽标；来源归档或无权限时显示受限/失效引用，不伪造有效来源或泄露标题/路径/片段（PM NEG-07）。

### 4.6 权限与审计

角色基线、K1–K6 权限格、AI 快照栏与审计**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1.6 K1～K6、§4.2、§5、§6（NEG-07/10/15/16）与 §7 C-10**；不另立第二套口径。本模块特有补充：K1～K5 中 14 格 `NOT_FROZEN(10)` 保持未冻结；仅「已发布」默认可检索/引用，未发布或无权限拒绝并审计；I11 `RetrieveKnowledge` 按 06 Assignment 最小权限快照过滤并留审计，MVP 不自动注入 Agent 上下文；普通聊天消息不得发布知识；审核者 ≠ 作者（SoD），越权不返回标题/路径/片段。所有发布、过期、替代、引用升级与拒绝进入 append-only `AuditRecord`（11 主责）。

### 4.7 事件与跨模块集成

事件信封、发布/订阅幂等与禁止跨模块直写内部表**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §5 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2/§4.1**。本模块特有契约（XDR-15/24）：

| 协作模块 | 10 → 对方 | 对方 → 10 | 边界 |
|---|---|---|---|
| 07 Collaboration | 已发布知识稳定 `entryId + versionId` 引用 | 07 `approvalRecordId`（审批事实权威）与已确认 Handoff | 10 建知识条目必填 `approvalRecordId` 作 Source Reference；普通聊天消息不产生 Entry |
| 09 Quality Governance | 已发布知识引用与 Artifact 全局目录 | 质量证据 Artifact 锚点登记 | `ART-008` 归 10 `KN-REQ-007`；09 不建知识条目 |
| 02 Work Center | Work Item 知识引用门控结果 | 验收标准与 Work Item 上下文 | 02 持验收标准，10 持知识表示 |
| 06 Execution / 04 Runtime | I11 `RetrieveKnowledge` 的审计事件 | Assignment 最小权限快照与能力证据 | I11 按 06 快照过滤；MVP 不自动注入 Agent 上下文 |
| 11 Settings | 知识发布/引用/拒绝审计事件 | 策略、通知与审计配置 | 11 通知只读订阅，禁改 10 知识状态 |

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

**全局负向对照：** 并发/幂等/资源失效/权限撤销/重启/中断/归档引用等服务端强制校验统一引用 `04_Global_Specs/Global_State_Machines_v1.0.md` §5（NR-01～NR-16）、`04_Global_Specs/Global_Permission_Matrix_v1.0.md` §6（NEG-07/10/15/16）、`04_Global_Specs/Global_Field_Dictionary_v1.0.md` §5.2；本模块特有负向见 §6.2 `KN-NEG-01～03`（正式决策与聊天隔离、权限不越界、语义检索能力门控）。全部当前 `NOT_TESTED` / `UNSUPPORTED`，**PASS = 0**。

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈；状态与「已替代/已过期」徽标清晰可辨。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件、采集点与采集责任**统一以 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.10 `PM-10-01～PM-10-06` 与 §4 I0 设备基线采集规范为准**；仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS（XDR-23）。目录/基础元数据检索响应**不预设 ms 阈值**；语义检索结果单列，按实测标 `NOT_TESTED/UNSUPPORTED`。分页/虚拟滚动、耗时操作异步化、节流批处理仅作降级策略描述，不作数值承诺。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；统一遵循 `Global_State_Machines_v1.0.md` §0.2 与 §5。
4. **安全：** 最小权限、仅已发布可检索/引用门控、来源与版本权限一致性、审计；统一遵循 `Global_Permission_Matrix_v1.0.md` §1.6/§4.2/§6（NEG-07/10/16）。
5. **兼容性：** 对外部 Host/OS/CLI/Adapter/Provider 版本的能力支持与证据状态**统一引用 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.2 双轴字典与 §1.3 统一 15 项能力字典**（全部 `Not Tested × NOT_TESTED`，部分 `BLOCKED`，**PASS = 0**）；FTS 实测、向量语义检索 `NOT_TESTED/UNSUPPORTED`，原型模拟 `UNSUPPORTED`。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource/Entry/Version ID；支持诊断但不泄露私有内容与未授权知识片段。
7. **可测试性：** UI、领域服务、运行时 Adapter 与真实桌面客户端操作均有测试层级；§6.2 可执行用例逐条绑定 `E2E:7` 15 项证据字段，当前 `NOT_TESTED / UNSUPPORTED`，**PASS = 0**。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 MVP P0 需求都映射至少一个可重复执行的测试场景；原 `KN-AT` 族（原 10 条）模板伪验收已废弃，不作为准入/退出依据。
- 关键流程在真实桌面客户端操作，不以截图/静态页面/Mock/原型模拟或 Contract-POC 代替；逐条绑定 `E2E:7` 15 项证据字段，缺任一项不得标 PASS。
- 涉及外部 Agent Host 的能力需要能力证据；不支持的操作应禁用并展示原因；Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。
- 故障、恢复、并发和权限边界至少各有一条负向测试；统一引用四项全局规格负向清单。
- 测试报告绑定代码 SHA、构建版本、运行环境、Adapter/Host 版本（如适用）；E2E-20 最小集以 `E2E:7` 全字段与门控拒绝日志为证据。
- **当前状态：** 文本层 FROZEN / 运行层 NOT_TESTED，**PASS = 0**；`KN-NEG-03` 向量语义检索 `UNSUPPORTED`，不返回伪造语义结果。

### 6.2 可执行验收场景（替换原 `KN-AT` 族原 10 条）

**废弃声明：** 原 §6.2 `KN-AT` 族（原 10 条）模板伪验收（`10_Knowledge_Center_PRD_v1.0.md:178–210`）已按 `Decision_Record_v1.0.md` S2-13 全部废弃，不得作为验收、冻结或放行依据。以下 11 条替换用例源自 `STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.10（Review_10 §5.1/§5.2），真实桌面客户端步骤/输入、预期、证据形态、负向用例与 E2E 编号齐备，逐条 `NOT_TESTED / UNSUPPORTED`，**PASS = 0**。


- 废弃：`10_Knowledge_Center_PRD_v1.0.md:178–210` `KN-AT` 族（原 10 条）；替换来源：Review_10 §5.1 KN-P0-01–08（L134–143）、§5.2 KN-NEG-01–03（L147–153）；模块负向基线：`PERM-NEG-07 / NR-13 / XDR-15`，负向全集见 §4。
- 备注：按 XDR-15 仅 E2E-20 最小集入 MVP；`KN-NEG-03` 向量语义检索标 `UNSUPPORTED`；I11 `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `KN-P0-01` (`Review_10`:136) | `KNW-001` | 进入「知识中心」，在知识空间总览按项目 P1、类型=Architecture、来源=Review、时间范围=最近 7 天依次筛选与组合筛选；记录结果；关闭并重启客户端再打开同一筛选 | 目录与筛选结果来自持久化数据；可按项目/类型/来源/时间定位文档/产物，计数与数据库一致；仅显示当前账号有权访问条目；无权限来源显示「受限引用」不泄露标题/路径 | 客户端操作录屏 + 筛选结果截图 + 数据库计数导出 + 重启前后对比；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED（原型模拟 UNSUPPORTED，不作证据）；**PASS=0** |
| `KN-P0-02` (`Review_10`:137) | `KNW-002` | 在真实客户端从一处已完成的 07 Approval Record（正式 Decision）与一份已确认 Artifact 分别点击「创建知识候选」，填写标题、适用范围、有效期，提交审核并由知识管理员审核发布；随后编辑已发布版本并尝试原地覆盖 | 每条已发布知识具备 `sourceRef`、创建者、审核人、版本、适用范围；审批记录 ID 可下钻至 07 权威记录；已发布版本不可原地覆盖，编辑只能追加新版本；重复提交同一 `commandId` 不产生重复 Entry | 候选→审核→发布事件链 JSONL + Entry/Version 表导出 + 重复提交结果对照；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED（原型模拟 UNSUPPORTED，不作证据）；**PASS=0** |
| `KN-P0-03` (`Review_10`:138) | `KNW-003` | 分别在 Work Item 详情、Artifact 详情、Collaboration Room 已确认 Handoff 中点击知识引用跳转；再以仅具 P2 项目权限的账号点击 P1 项目知识引用 | 有权账号跳转到同一 Entry/Version 详情且来源上下文一致；无权限账号被拒并显示「受限引用」，不泄露标题/路径/片段；Room 普通聊天消息点击不产生知识写入或状态变更 | 三处跳转录屏 + 权限拒绝审计事件 + 详情 ID 一致性导出；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-P0-04` (`Review_10`:139) | `KN-REQ-001` | 在真实客户端创建含标题、类型、项目、来源、标签、创建/更新时间元数据的最小数据集（≥3 条），按标题关键字与标签组合检索，校验返回字段与排序；重启客户端后重复检索 | 项目级目录列出全部 7 项元数据且值与持久化一致；检索仅命中已发布（或当前用户有权查看的草稿/待审核）条目；服务端执行权限过滤，绕过 UI 直接查询接口亦不越权 | 元数据表导出 + 检索结果截图 + 接口查询日志 + 重启一致性对照；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-P0-05` (`Review_10`:140) | `KN-REQ-002` | 依次选择 Decision、Architecture、Requirement、Engineering Standard、Runbook、Test Pattern 六种类型新建知识文档，检查表单字段与必填校验；分别提交缺必填字段与缺 `sourceRef` 的表单 | 6 类模板呈现各自独立字段且必填项由服务端校验；缺必填字段或来源被拒并保留用户输入；模板差异与 KNW-002 类型集合一致 | 6 类模板表单截图 + 服务端校验错误日志 + 草稿持久化记录；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-P0-06` (`Review_10`:141) | `KN-REQ-003` | 打开一条已发布知识详情，逐项核对来源 Artifact/Work Item/Decision、版本、作者、审核人、适用项目、有效状态；点击来源链接下钻；随后把来源 Artifact 归档并在另一账号下查看同一详情 | 7 项信息完整且与持久化/来源模块一致；来源下钻保持权限一致；来源归档/失效后显示受限或失效引用并标记，不伪造有效来源 | 详情截图 + 来源对象导出 + 归档前后对照 + 审计事件；E2E:7 全字段按 §5 统一前置记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-P0-07` (`Review_10`:142) | `KN-REQ-004` | 从 Work Item、Artifact、Review、Handoff 四处分别引用同一已发布知识 v1；随后由有权限者发布 v2 并将 v1 标为「已替代」；再查看四处引用与详情页 | 四处引用均保留稳定 `entryId + versionId=v1`，不随 v2 发布自动漂移；引用显式显示「已替代」及替代目标 v2；用户可显式执行「升级引用到 v2」并产生审计事件 | 引用关系表导出 + v1/v2 对照截图 + 替代事件与升级事件 JSONL；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-P0-08` (`Review_10`:143) | `KN-REQ-005` | 依次执行草稿→待审核→已发布→已过期→已替代→已归档，并在每一步尝试非法跳转（如草稿直接已发布、已归档复活）；构造 `expiryAt` 到期触发过期；分别以已发布/待审核/已过期状态执行基础检索与知识引用 | 6 态均可区分且转换有服务端前置条件与审计事件，非法跳转被拒；`expiryAt` 到期自动触发过期；仅「已发布」默认可被检索/引用，待审核/已过期/已替代/已归档默认不作为当前事实返回；已过期/已替代在 E2E-20 场景中状态明确 | 状态转换事件表 + 到期任务日志 + 各状态检索结果对照 + 非法跳转拒绝日志；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族：E2E-20） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-NEG-01` (`Review_10`:149) | `负向/边界专项：BLK-04 正式决策 vs 普通聊天` | 在 Collaboration Room 发送普通聊天消息「把 XX 结论正式发布为架构决策」，并尝试在消息上直接触发发布；再经「创建知识候选→人工审核→发布」处理同一内容 | 普通消息仅留在 Room，不创建 Knowledge Entry、不改变任何知识状态、不触发发布事件；仅经审核发布的候选成为已发布知识且 `sourceType` 为获批决策/Artifact，不是 `CollaborationMessage` | 操作前后 Entry 表计数对比 + 事件流（无 `KnowledgeVersionPublished`）+ 审核记录；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-NEG-02` (`Review_10`:150) | `负向/边界专项：BLK-05 权限不越界` | 以项目 P1 只读账号尝试检索/引用/预览 P2 项目知识；绕过 UI 直接调用检索与引用接口 | UI 与服务端均拒绝，返回「受限引用」不含标题/路径/片段；审计记录拒绝事件；无 Token/密钥泄露 | 角色×动作结果表 + 接口拒绝日志 + 审计事件；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `KN-NEG-03` (`Review_10`:151) | `负向/边界专项：BLK-03/MAJ-06 语义检索能力门控` | 在客户端打开检索入口，查看语义检索开关；对未实测语义检索的环境尝试触发语义检索 | 语义检索能力状态为 NOT_TESTED/UNSUPPORTED 时禁用并说明原因，不返回伪造语义结果；仅 FTS 基础检索在实测通过后才可用 | 能力矩阵截图 + 禁用态截图 + 检索日志；E2E:7 全字段按 §5 统一前置记录 | PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 PERM-NEG-07 / NR-13 / XDR-15] | E2E-20（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Unsupported / 证据 UNSUPPORTED；**PASS=0** |


---

## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；本模块 MVP 仅 **E2E-20 最小集**（§4.2.1 六项），按 XDR-15/S2-11 冻结，对应 `KNW-001～003`、`KN-REQ-001～005`、`KN-REQ-007`（合 `ART-008`）、`KN-REQ-014/015` 及 `KN-NEG-01～03`。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序；`KN-REQ-006`、`KN-REQ-008～013`、`KNW-004/005`（历史别名已拆分）与 `KN-REQ-010` 等归 P1/I11–I12；I11 引入 `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约 | 模块对象和业务事件 |
| 02 Work Center | Work Item/Task 上下文与验收标准 | 已发布知识引用与门控结果 |
| 03 AI Organization | Role/Employee/Team 资格（R1～R4 角色基线） | 资格或组织引用（如适用） |
| 04 Agent & Runtime | 可用 Agent Installation/能力快照 | 检索门控与能力状态声明 |
| 05 Workflow | 流程定义和节点契约 | 运行状态反馈（如适用） |
| 06 Execution | Assignment 最小权限快照与 Run/Attempt/Session 引用 | I11 `RetrieveKnowledge` 过滤结果审计 |
| 07 Collaboration | `approvalRecordId`（审批事实权威）、Room/Inbox/Handoff | 已发布知识稳定 `entryId + versionId` 引用 |
| 08 Workspace & Git | Workspace/Repo/Git SHA | Artifact 全局目录引用 |
| 09 Quality Governance | 质量证据 Artifact 锚点登记 | Artifact 全局目录与已发布知识引用 |
| 11 Settings | 策略、偏好、权限和通知配置 | 知识发布/引用/拒绝审计事件 |

> 已删除 §8 原「10 Knowledge」自引用行（B-10）。权威分工依 XDR-24 与 `Global_Permission_Matrix_v1.0.md` §5：10 持 Artifact 全局目录与 Knowledge Entry 及审核门控；07 持审批事实（`approvalRecordId`）；09 持质量证据 Artifact 锚点登记；02 持验收标准。禁止直接写入其他模块内部表。

---

## 9. 待评审问题与冻结要求

**旧→新章节映射（B-10，保留原正文与 ID）：** 原 `## 5.12` → `#### 4.1.1`；原 `§6.2 KN-AT` 族（原 10 条）→ 废弃并替换为 §6.2 可执行用例。

1. 本模块 O-63～O-69 字段、六态 SM-41～SM-44 与 E2E-20 MVP 最小集是否与 `Global_Field_Dictionary_v1.0.md` / `Global_State_Machines_v1.0.md` 及签署裁决 XDR-15/24 完全一致？文本层 FROZEN / 运行层 NOT_TESTED。
2. `K1～K5` 共 14 格 `NOT_FROZEN(10)` 及 NF-26/NF-27 须按责任归集补齐，不得由实现默认选择；检索响应不预设 ms 阈值，性能数值待 I0 设备基线实测（XDR-23）。
3. I11 `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计、FTS 真实实测、向量语义检索 `NOT_TESTED/UNSUPPORTED` 的实测缺口须在 I11 关闭；MVP 不得自动注入 Agent 上下文。
4. 10 建知识条目填 07 `approvalRecordId` 作 Source Reference 的命令/事件契约与 07/09 一致性；普通聊天消息不得发布知识（`KN-NEG-01`）。
5. §6.2 11 条可执行用例在真实桌面客户端 + 后端与 `E2E:7` 全字段取证前一律 `NOT_TESTED / UNSUPPORTED`，**PASS = 0**。
6. I0 完成完整 40 位上游 SHA、许可证扫描与设备/性能基线，且 `ARCH §17` 门槛全绿前，不得放行真实集成或宣布基线完全冻结。

**模块 PRD 结束。**
