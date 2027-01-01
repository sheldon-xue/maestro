# 05 Workflow Management — 模块详细 PRD（L1）

> **G0.3 修订声明**｜依据 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，L0 决策变更 0）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`Global_State_Machines_v1.0.md`、`Global_Permission_Matrix_v1.0.md`、`Global_Performance_Metrics_v1.0.md`（下称 GFD / DSM / PM / GPM）及 `TextFix/Architecture_and_L1_Text_Patch_v1.0.md`、`Integration/ID_Authority_Mapping_v1.0.md`、`Acceptance/Acceptance_Cases_Replacement_v1.0.md` 对本模块（XDR-04 / XDR-11 / XDR-16）精准修订。
>
> - 状态：文本层规格与契约口径 **FROZEN**；运行层全部目标能力 **NOT_TESTED / BLOCKED**，**PASS = 0**；原型模拟一律 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS。
> - Orca 上游仅核实 7 位短 SHA、完整 40 位 SHA 未锁定；`ARCH §17` 门槛未全绿前，真实 Adapter / PTY / CLI / 远端 Git 集成一律 `BLOCKED/NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。
> - 性能仅冻结口径（分子/分母/窗口/排除条件/采集点），全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`；验收以 §6.2 可执行用例与 `E2E:7` 15 项证据字段为准。
> - ID 归属：`WF-001–010`、`WF-REQ-*` 为 05 定义侧唯一权威；原 `WFR-001–011` 运行态整体移交 06（本文件不定义 Run/NodeRun/Attempt/Session，仅只读引用版本哈希）；G0.3 PROPOSED 定义侧契约见矩阵冻结稿。

**文档版本：** v1.0  
**状态：** G0.3 精准修订（文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 05 / WF

---

## 1. 模块定位

将可复用研发工作方法定义为版本化流程模板，支持节点、依赖、角色要求、输入输出、门禁、校验和运行可观察性。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责（定义侧唯一权威，GFD §3.4 O-22～O-27）：** Workflow Definition、Workflow Version、Node Definition、Edge/Dependency、Node Contract、模板级 Workflow Policy（随版本快照冻结）、Canvas、DAG 静态校验、发布与导入导出。

**明确不负责（XDR-04/11/16）：**

- 运行态 `WFR-001–011` 整体移交 **06**：Workflow Run / Node Run / Assignment / Attempt / Maestro Session / Provider Session 与执行事件均由 06 唯一拥有；05 仅提供 `workflowVersionId` 与 `contentHash` 只读引用，不写运行态表。
- **Team 独立于 Workflow**（XDR-03/16）：Team Definition/Version 归 03，Workflow 不持有 `teamId` 永久外键；Team 与 Workflow 在 02 的 Work Item Revision / Execution Plan 中按版本组合。
- Node 声明 `Role Requirement` 与输入输出契约，**不写死 Employee / CLI / Agent Installation / Runtime**；资格只读匹配查询归 03，Assignment 资源快照归 06。
- 模板级策略归 05 随版本快照冻结；全局执行/权限策略归 11，质量门禁 `QualityGate/Result` 归 09，审批事实 `DecisionGate/ApprovalRecord` 归 07。

### 1.3 用户与使用角色

流程设计者、研发负责人、项目负责人、组织管理员。

### 1.4 入口与页面结构

Workflow Library；Workflow Editor/Canvas；Node Inspector；Workflow Version/History；校验结果；模板导入/导出。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

定义侧主流程：创建 Draft→添加节点/连线→配置 `Role Requirement`（不写死 Employee/CLI）、输入输出契约、模板级 Policy、超时与失败策略→DAG 静态校验→发布不可变 Published Version（含 `contentHash`）→02 Work Item 确认时固化 Workflow Version 快照与 Execution Plan（**不建 Run、不建 Session**，XDR-04）→人类显式启动 Execution Plan 后由 **06** 创建 Workflow Run 并只读引用本模块不可变版本快照。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `WF-REQ-NNN` 编号。

**旧标题→新标题映射（B-05）：** 原 `## 5.5 Workflow Library、Canvas 与执行` → `#### 4.1.1 Workflow Definition / Version`；原 `### 5.5.1 Workflow Definition / Version` 表保留为下表；原 `### 5.5.2 Workflow Run / Node Run` 运行态表（`WFR-001–011`）整体移交 06，本文件仅保留只读引用契约（见 `#### 4.1.2 Node Contract / DAG 校验与模板策略（定义侧契约）`）。`WF-*` 为继承定义侧需求、`WF-REQ-*` 为补充定义侧需求、`WFR-*` 为移交 06 的历史别名（不重复验收）。

#### 4.1.1 Workflow Definition / Version

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WF-001 | P0 | 创建、编辑、复制、归档和复用 Workflow Template | Workflow 独立于 Team，支持多项目复用 |
| WF-002 | P0 | Workflow 有 Draft、Published 等版本状态 | 封闭为 `Draft→Published→Archived`（DSM §3.9 SM-40）；Published 为终态不可回退、已发布版本不可原地篡改 |
| WF-003 | P0 | Workflow Node 声明 Role Requirement、输入、输出、验收、超时和失败策略 | 不写入具体 Employee/CLI/Agent Installation/Runtime，执行 SCHEMA-BAN-03 |
| WF-004 | P0 | Canvas 支持节点拖放、编辑、删除、移动、连线和布局调整 | 编辑后可保存并重新打开 |
| WF-005 | P0 | 支持节点依赖、串行、并行和汇合 | 定义侧 DAG 静态校验无环、未连接/不可达/输入输出失配/无效分支均拒绝；运行顺序由 06 调度 |
| WF-006 | P0 | 首批节点类型支持 Agent Task、Parallel Group、Review、Human Approval、Condition、Handoff、Test | I4 MVP 首批 7 类（含 Parallel Group 容器），每类有独立数据契约与 Role Requirement，不含具体 Employee/CLI（XDR-11） |
| WF-007 | P0 | 支持 Workflow 校验 | 错误定位到未连接、缺少输入、角色未声明、循环依赖等位置 |
| WF-008 | P0 | 支持 Workflow Version 发布、复制和变更历史 | 发布生成 `contentHash`；既有 06 Run 仅只读引用原版本快照，模板更新不改变旧实例 |
| WF-009 | P0 | Workflow Template 不绑定固定 Team、Employee 或 CLI | Team 独立于 Workflow，在 Execution Plan 按版本组合；不允许将运行时分配写入模板定义（XDR-03/16） |
| WF-010 | P1 | 更丰富的动态子流程、表达式和扩展节点 SDK | 以安全沙箱与版本兼容为前提 |

#### 4.1.2 Node Contract / DAG 校验与模板策略（定义侧契约）

本小节仅定义 05 拥有的定义侧契约，不定义运行态行为：

1. **7 类节点独立数据契约（I4 MVP，XDR-11）：** Agent Task、Parallel Group（容器）、Review、Human Approval、Condition、Handoff、Test；每类节点声明 `Role Requirement`、输入输出 schema、Artifact 版本引用、超时与失败出口。Human Approval 节点契约含 `blocking=true` 与 07 Gate 引用字段，不持久化审批结果（结果由 07 `ApprovalRecord` 持久化）。
2. **DAG 静态校验（WF-005/WF-007）：** 发布前检查未连接/不可达节点、无出口、环路、缺失 Role、输入输出类型失配、缺失失败策略、Parallel Group 分支被 Condition 排除而汇合节点仍要求必需输出等，错误定位到具体 `nodeId/edgeId`。
3. **模板级策略随版本快照冻结（XDR-11）：** `defaultTimeout`、`retryPolicy`、`reworkMaxCycles`（XDR-14 默认最大 3 轮，超限 `Max Rounds Exceeded`）等模板级 Policy 归 05，随 `WorkflowVersion` 快照冻结，Published 后不可原地篡改；全局执行/权限策略归 11，质量门禁归 09。
4. **运行态移交（XDR-04）：** 原 `### 5.5.2 Workflow Run / Node Run` 表中的 `WFR-001–011` 整体移交 **06** 唯一拥有与验收；05 仅向 06 提供 `workflowVersionId`、`contentHash`、节点契约与模板策略快照的只读引用，不创建 Workflow Run / Node Run / Assignment / Attempt / Session，历史别名映射见 `Integration/ID_Authority_Mapping_v1.0.md` §3.2。

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| WF-REQ-001 | P0 | Workflow Editor 支持新建、编辑、复制、归档、导入/导出和版本比较。 |
| WF-REQ-002 | P0 | Canvas 节点需支持拖放、连线、删除、移动、缩放、自动布局、撤销/重做和保存状态。 |
| WF-REQ-003 | P0 | 节点属性至少包含名称、类型、角色/执行契约、输入、输出、验收标准、超时、重试策略、失败出口和权限要求。 |
| WF-REQ-004 | P0 | 首批节点类型包含 Agent Task、Parallel Group、Review、Human Approval、Condition、Handoff、Test；每类节点有独立数据契约。 |
| WF-REQ-005 | P0 | 静态校验检查未连接节点、不可达节点、无出口、环路、缺失 Role、输入/输出不匹配、缺失失败策略和无效分支。 |
| WF-REQ-006 | P0 | 发布前展示影响摘要；更新模板时说明不改变已引用旧版本的运行实例。 |
| WF-REQ-007 | P0 | 支持 Workflow 的默认变量、必需输入和输出映射，并在 Work Item Execution Plan 进行实例化。 |
| WF-REQ-008 | P0 | 提供从模板库创建、从现有 Workflow 复制、从 Work Item 临时新建三种来源。 |
| WF-REQ-009 | P1 | 支持子流程、动态分支、表达式、条件组和可扩展节点 SDK。 |
| WF-REQ-010 | P1 | 支持模板市场/团队共享和 Workflow 使用数据分析。 |

**定义侧收敛条款（XDR-04/11/16）：** 模板创建/编辑/导入导出表单与导出 JSON 不含 `defaultTeamId`、`teamId`、`employeeId`、`cliId`、`agentInstallationId`；Template/Node 不持有指向 Team/Employee/CLI/Runtime/Session/Workflow 的永久外键（GFD §2.1 `SCHEMA-BAN-03`）。模板级 Policy 随 `WorkflowVersion` 快照冻结；`Draft→Published→Archived` 不可变（DSM §3.9 SM-40）。Team 独立于 Workflow，二者在 02 Execution Plan 按版本组合；运行态 `WFR-001–011` 归 06，05 不设运行态需求或验收。ID 归属：`WF-001–010`（继承定义侧）、`WF-REQ-*`（补充定义侧）、`WFR-001–011`（06 历史别名）；G0.3 PROPOSED 定义侧契约（`WF-REQ-011–020`）见 `Integration/Traceability_Matrix_v1.0_Frozen_Draft.md` §3，待产品评审冻结，不计入 MVP 通过率。

### 4.3 字段与数据校验

统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（GFD）§6「05 Workflow Management」行、§3 对应对象表 **O-22～O-27**（Workflow Definition、Workflow Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy） 与 §1.4 通用列口径；执行 §2.1 `SCHEMA-BAN-01～06` 字段级永久外键禁令、§2.2 原型 6 类违规逻辑禁用台账（全部 `UNSUPPORTED`）、§5.1–§5.2 服务端校验与错误码。前端校验与 UI 隐藏不构成权限或数据边界，关联对象必须以稳定 ID 引用并验证存在、未归档、权限可访问与版本匹配。不另立第二套字段口径。

**本模块特有补充：** 执行 SCHEMA-BAN-03（Workflow 无 `teamId`、Node 无 `employeeId/cliId/agentInstallationId`）、§2.2 原型 6 类违规禁用台账；首批 7 类节点（含 Parallel Group 容器）各自独立契约字段，Node 声明 `Role Requirement` 而不写死 Employee/CLI；模板级 Policy 随 `WorkflowVersion` 快照冻结并记录 `contentHash`；发布前执行 DAG 无环/未连接/不可达/输入失配/无效分支静态校验与错误码。

### 4.4 状态与生命周期

统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（DSM）§6「05 Workflow Management」行、§3 逐对象转换表（§3.9 **SM-40** 与 §1.7 05 枚举）与 §0.2 服务端强制三原则（服务端校验、幂等、乐观锁），禁止前端拖拽、普通消息或直接字段更新绕过领域命令；未冻结转换按 §3.14 `NOT_FROZEN` 清单执行，不得自行补数值超时。不另立第二套状态口径。

**本模块特有补充：** §3.9 SM-40 `Draft→Published→Archived`，Published 为终态、已发布版本不可原地篡改、发布生成内容哈希；`Archived→RestoreWorkflowDraft` 为 `NOT_FROZEN（NF-25，责任模块 05）`。§4.1 ②确认 Work Item 执行方案仅保存 Revision + Team/Workflow Snapshot + Execution Plan（不建 Run/Session），显式启动后由 06 创建 Workflow Run；`WFR-001–011` 运行状态以 06 §3.2 SM-05～SM-10 为唯一权威，05 只读引用 `workflowVersionId` 与 `contentHash`。

### 4.5 列表与详情通用要求

列表空态、受限引用、归档保留与重启后重建统一对齐 GFD §1.4 通用列口径与 DSM §0.2 服务端强制三原则；无权限关联对象仅显示受限引用，不泄露标题、路径或敏感字段。下列 UI 展示基线不新增字段/状态口径：

- 列表默认排序、筛选、搜索、分页/虚拟滚动和批量操作（如适用）必须定义。
- 详情页应展示摘要、状态、创建/更新时间、创建者/责任人、版本、关联对象和事件历史。
- 空状态需给出下一步操作，不显示误导性的零数据统计。
- 关联对象无权限时显示受限引用，不泄露标题、路径或敏感字段。
- 删除优先使用归档/软删除；硬删除必须检查引用、保留策略和审计要求。

### 4.6 权限与审计

统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（PM）§7「05 Workflow Management」行与 §1 角色×范围×动作矩阵（**P5（`NOT_FROZEN` 责任 05）**、`NOT_FROZEN` 格按 §8.2 执行）、§0.2 `L0:370` 四类人类角色唯一基线与业务角色分栏、§2 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、§3 四层策略优先级与统一四态回执（`denied | awaiting-approval | approved | revoked`，超时默认 `denied`，04 Runtime `PermissionPart` + OS sandbox 唯一执行判定）、§4 五类高风险动作默认拒绝与密钥脱敏、§6 服务端负向用例。审计记录操作者、对象、动作、变更前后摘要、结果、时间与来源；AI Employee 权限仅来自本次 Assignment 最小权限快照。不另立第二套权限口径。

**本模块特有补充：** P5 角色格按 PM §8.2 维持 `NOT_FROZEN（责任模块 05）`；05 权限仅约束定义、校验、发布、归档、导入导出与模板级策略冻结，不包含运行态执行审批与 AI 权限扩权；SoD 要求审批人 ≠ 策略配置人 ≠ Assignment 发起人。

### 4.7 事件与跨模块集成

命令/事件 envelope 与唯一权威归属统一执行 GFD §4 权威归属总表、DSM §4 关键时序链与 PM §5 跨模块边界条款；订阅方必须按稳定幂等键消费、失败可重放，禁止直写其他模块内部表。不另立第二套跨模块口径。

**本模块特有补充：** 05 唯一拥有 GFD §4 的 O-22～O-27，发布 `WorkflowVersionPublished`（含 `definitionId/version/contentHash`）供 02/06 只读消费；06 消费不可变快照创建 Workflow Run 与节点调度；03 提供只读 `MatchNodeRoleRequirement` / `GetTeamVersionQualificationMatrix`；09 提供质量门禁事实。禁止 05 直写 06 Run/Attempt/Session 或 07/09 门禁结果。

### 4.8 异常与边界场景

服务端拒绝规则与负向用例统一执行 DSM §5 `NR-*`（非法状态转换/时序/伪证据）、PM §6 `NEG-*`（越权/SoD/密钥/纵深）、GPM §5 `NEG-*`（性能口径未冻结与伪证据）与 GFD §2 `SCHEMA-BAN-*`/§2.2 原型禁用台账；下表仅列本模块特有边界与定位，不另立第二套异常口径：

| 定义侧并发修改 | 检测版本冲突（`VERSION_CONFLICT`），显示最新版本和冲突字段，不覆盖他人变更 | 并发编辑测试记录 |
| 已发布版本被原地 UPDATE/DELETE | 服务端拒绝并返回不可变错误码；旧 Run 快照哈希不变 | API 请求/响应日志与哈希对照 |
| 导入/导出含解耦禁令字段 | 按 `SCHEMA-BAN-03` 拒绝含 `teamId/employeeId/cliId/agentInstallationId` 的模板并审计 | 导入校验响应与导出 JSON |
| 非法 DAG 图发布 | 拒绝含环、不可达、输入/输出失配、Parallel Group 汇合缺必需输出的发布并高亮 `nodeId/edgeId` | 服务端校验响应与客户端高亮截图 |

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件与采集点统一执行 `04_Global_Specs/Global_Performance_Metrics_v1.0.md`（GPM）§6「05 Workflow Management」行与 §3 指标 **`PM-05-01～05`（定义侧）**；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、耗时操作异步化、实时事件节流/批处理仅为降级策略，不构成数值承诺。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；遵循 DSM §0.2 与 §4 关键时序链。
4. **安全：** 最小权限、敏感字段脱敏、路径/命令范围校验、审批和审计；遵循 PM §2–§4 与 GFD §2.1 Schema 禁令。
5. **兼容性：** 对外部 Host/OS/版本能力以真实兼容矩阵为准；能力与证据双轴状态统一按 GFD §1.2–§1.3（15 项能力字典）与 DSM §1.1 标注，原型模拟 `UNSUPPORTED`，Contract-POC 仅策略契约验证 PASS。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource ID；支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 和真实客户端操作均有测试层级；关键 P0 以 §6.2 可执行用例与 `E2E:7` 15 项证据字段验收，当前 `NOT_TESTED/BLOCKED`，**PASS = 0**。

**本模块特有补充：** PM-05-01～05（05 定义侧），PM-05-06 由 06 采集（定义侧快照交付与 Node Run Ready 调度延迟）；图规模/DAG 校验耗时/保存往返/分页/节流窗口数值均 `NOT_FROZEN（待 I0 设备基线实测）`；NF-25 状态转换与 P5 权限格 `NOT_FROZEN`；EC-B5 要求按合并后 P0 逐条补齐用例覆盖（`Review_05` 仅 6 条 Blocker 专项用例）。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行、含明确输入与断言的测试场景（§6.2）。
- 关键流程在真实桌面客户端操作，绑定 `E2E:7` 15 项证据字段；不以截图、静态页面、Mock 或原型模拟代替（原型模拟 `UNSUPPORTED`）。
- 涉及外部 Agent Host 的能力需要真实能力证据；`ARCH §17` 门槛与 Orca 40 位 SHA 未锁定前，真实集成维持 `BLOCKED/NOT_TESTED`，**PASS = 0**。
- 故障、恢复、并发和权限边界至少各有一条负向测试，对照 DSM §5、PM §6、GPM §5 与 GFD §2。
- 性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS；Contract-POC 仅「策略契约验证 PASS」。

### 6.2 可执行验收场景（G0.3 替换）

> **废弃声明：** 原 §6.2 的 10 条模板伪验收（`<模块>-AT` 01–10 族）无输入数据、无具体桌面客户端步骤、无字段/状态/事件断言、无服务端与运行时证据形态、无负向分支、无 `E2E:7` 字段绑定，**全部作废**，不得作为任何验收、冻结或放行依据（`Decision_Record_v1.0.md` S2-13、`Acceptance_Cases_Replacement_v1.0.md` §1）。以下逐条替换自 `Acceptance_Cases_Replacement_v1.0.md` §2 本模块用例（XDR-04/11/16）。
>
> **统一口径：** 每条用例须在真实桌面客户端执行并绑定 `E2E:7` 15 项证据字段（场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID），缺任一项不得标 PASS。全部条目能力状态 `Not Tested`、证据状态 `NOT_TESTED` 或 `BLOCKED`（依赖未解锁），**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。

- 废弃：`05_Workflow_Management_PRD_v1.0.md:201–233` 原 `WF-AT` 01–10 模板伪验收族（已全部作废）；替换来源：Review_05 §2 EC-B1–EC-B6（L53/60/67/74/81/88）；模块负向基线：`SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13`，负向全集见 §4。
- 备注：**覆盖缺口（责任模块 05）**：Review_05 仅给出 6 条 Blocker 专项 P0 用例，未逐条覆盖 `WF-001–009`、`WF-REQ-001–010` 全量 P0；须由 05 按 EC-B5 合并 ID 并补齐逐 P0 用例。Updated_Traceability_Matrix §4.2 误指「§3 用例表」，实际位于 §2。
| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `EC-B1` (`Review_05`:53) | `WFR-001–011→06（XDR-04）；WF-001–009 快照只读` | 在真实桌面客户端用已有 Workflow v1 与 Team 创建 Work Item 并确认 Execution Plan，启动 Workflow Run；随后在编辑区修改同一 Workflow、发布 v2；关闭并重启桌面客户端，重新打开该 Run 的 Workflow/NodeRun 详情。 | (1) Run/NodeRun 快照中的 `workflowVersionId` 与版本哈希仍指向 v1；(2) 数据库审计中 05 模块领域服务未写入 NodeRun/Attempt/Session 表，写入方唯一为 06；(3) 依赖满足顺序与重启后重建结果一致。 | 客户端操作录屏、数据库快照与审计事件导出、重启后详情截图、Commit SHA/构建版本。；E2E:7 全字段按 §5/B5 要求补齐 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-03、E2E-04、E2E-11（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EC-B2` (`Review_05`:60) | `WF-002/008、WF-REQ-003/006（Workflow Policy）` | 在真实客户端创建 Workflow Draft 并配置 Policy（`defaultTimeout=30m`、`retryPolicy=1`、`reworkMaxCycles=2`），发布 v1 并记录版本内容哈希；编辑草稿将 `reworkMaxCycles` 改为 5、超时改为 10m 并发布 v2；基于 v1 的执行方案触发第 3 轮返工与 45m 超时。 | (1) 直接对 v1 的 UPDATE/DELETE 请求被服务端拒绝并返回不可变错误码；(2) 第 3 轮返工被 v1 Policy 阻断并给出可定位提示；(3) 超时按 v1 的 30m 生效，Run 快照哈希等于 v1；(4) 失败与恢复路径有审计记录。 | API 请求/响应日志、数据库版本行与哈希、客户端提示截图。；E2E:7 全字段按 §5/B5 要求补齐 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-12：第 4 轮自动 Cycle 被 Max Rounds Exceeded 阻断；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-03、E2E-04、E2E-11（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EC-B3` (`Review_05`:67) | `WF-005/007、WF-REQ-005（DAG 校验）` | 在真实客户端依次构造四张测试图并尝试发布：(a) A→B→C→A 含条件边的环；(b) 含孤立节点与从起点不可达节点；(c) Parallel Group 内前端分支被 Condition 排除，而汇合节点要求该分支必需输出；(d) 上游输出类型与下游输入契约不匹配。 | 四次发布均被拒绝，响应含对应错误码并高亮到具体 nodeId/edgeId；逐一修正后发布成功且可重新打开校验结果；证据为服务端校验响应、客户端高亮截图与持久化版本记录。当前状态：**NOT_TESTED**。 | ；E2E:7 全字段按 §5/B5 要求补齐 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-03、E2E-04、E2E-11（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EC-B4` (`Review_05`:74) | `WF-006、WF-REQ-003/004（7 类节点契约）` | 在真实客户端拖入全部 7 类节点并逐一打开 Node Inspector 配置属性；构建"Parallel Group（含前端与后端两个 Agent Task，均声明 Role Requirement）→汇合 Test→Human Approval"流程并执行发布；导出模板 JSON。 | (1) 7 类节点契约字段齐全且每类有独立 schema；(2) 模板 JSON 与数据库中均不含 `employeeId`、`cliId`、`teamId`、`agentInstallationId` 字段；(3) Parallel Group 子图通过 DAG 校验；(4) Human Approval 节点契约含 `blocking=true` 与 07 Gate 引用字段且不包含审批结果状态（结果由 07 持久化）。 | 导出模板 JSON、服务端校验事件、Inspector 截图；运行期等待/审批闭环在 06/07 的 E2E-10/E2E-11 中验收。；E2E:7 全字段按 §5/B5 要求补齐 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-10、E2E-11（模块族：E2E-03、E2E-04、E2E-11） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EC-B5` (`Review_05`:81) | `原模板伪验收族（01–10）已废弃 / WF-001–009 合并后 P0` | 以合并后的 P0 清单逐条在真实桌面客户端执行并生成验收报告：核对每一条 P0 在追踪矩阵中有唯一 ID 与对应 Case ID；每条用例记录前置数据、分步操作、预期与实际结果、数据库/事件证据、Commit SHA、OS、构建版本；对"刷新/重启后重建"类断言以关闭进程后重新打开并查询持久化记录为准。 | 无重复 ID、无模板化空断言、无缺证据的 PASS 标记。 | P0↔Case↔Evidence 对照表、测试报告与客户端录屏。；E2E:7 全字段按 §5/B5 要求补齐 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-03、E2E-04、E2E-11（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `EC-B6` (`Review_05`:88) | `WF-009、L0-D06/D07/D02（原型违规隔离）` | 在真实客户端走完"新建 Workflow→配置节点→发布→创建 Work Item 选择 Team→Assignment 选择 Employee 与 CLI→启动"全链路，分别检查创建表单字段、导出模板 JSON、Employee Profile 详情与数据库差异。 | (1) 模板创建/编辑表单与导出 JSON 不含 `defaultTeamId`、`teamId`、`employeeId`、`cliId`、`agentInstallationId`；(2) 模板画布节点只展示 Role Requirement 与契约，不展示具体员工/CLI/Attempt；(3) Assignment 提交后 Employee Profile 的 CLI/Runtime/Session 字段无变化；(4) Prepared Assignment 阶段无 Host Session 进程创建事件（L0-D08）。 | 字段清单、导出 JSON、Employee Profile 前后数据库 diff、Host 进程与 Session 表查询截图。；E2E:7 全字段按 §5/B5 要求补齐 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 SCHEMA-BAN-03 / NR-01 / NR-12 / PM-NEG-13] | E2E-03、E2E-04、E2E-11（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

**双维度映射（XDR-22）：** 产品 `P0/P1` 与架构实施阶段 `P0-A/B/C、P1、P2` 属不同维度，映射以 `02_Traceability_and_Acceptance` 追踪矩阵为准；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。G0.3 新增/改名 PROPOSED 需求须经产品评审冻结后方可计入 MVP 通过率。

**本模块分期要点：** I4 交付定义侧 7 类节点（含 Parallel Group 容器）、模板级 Policy 快照冻结与 DAG 静态校验；I9 交付 P1 子流程/表达式/节点 SDK、版本差异与影响摘要。
## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约（GFD / DSM / PM / GPM） | 定义侧对象与 `WorkflowVersionPublished` 领域事件 |
| 02 Work Center | Work Item/Task 上下文、Execution Plan 固化请求 | 不可变 Workflow Version 快照、`contentHash`、模板级 Policy |
| 03 AI Organization | Role/Team 版本与只读资格匹配查询；Team 独立于 Workflow | 节点 `Role Requirement` 声明与模板版本引用 |
| 04 Agent & Runtime | 能力字典与可执行资源目录（只读，不入模板定义） | 节点契约与能力要求声明 |
| 06 Agent Execution（唯一承接 `WFR-001–011`） | 只读引用运行态反馈；本模块不写 Run/NodeRun/Attempt/Session | 发布 `WorkflowVersionPublished` 不可变定义、DAG 语义与快照哈希 |
| 07 Collaboration | Human Approval 节点 Gate 引用（只读） | 节点阻塞语义与版本锚点 |
| 09 Quality | 质量门禁事实只读引用（`QualityGate/Result` 归 09） | 节点验收标准与版本锚点定义侧契约 |
| 11 Settings | 全局执行/权限策略声明（Policy 归 11，模板级策略归 05） | 模板级策略随版本快照冻结 |

实际依赖按模块职责裁剪；表格仅列唯一权威与协作边界，不代表每个模块必须直接依赖全部模块。

---

## 9. 待评审问题与冻结要求

1. **定义侧冻结口径：** GFD O-22～O-27、DSM §3.9 SM-40、PM §7 P5、GPM §3.5 PM-05-01～05 已按签署裁决收敛；其中 P5 权限格、NF-25（`Archived→RestoreWorkflowDraft`）与全部性能数值阈值 `NOT_FROZEN`，须经 I0 设备基线实测与产品评审冻结，I0 前不得标 PASS。
2. **ID 与权威收敛：** `WF-001–010` / `WF-REQ-*` 归 05；`WFR-001–011` 归 06（本文件无运行态表）；G0.3 PROPOSED `WF-REQ-011–020` 待产品评审冻结后方可计入 MVP 通过率。
3. **I4 验收缺口：** `Review_05` 仅提供 6 条 Blocker 专项 P0 用例（§6.2 EC-B1～B6），未逐条覆盖 `WF-001–009`、`WF-REQ-001–010` 全量 P0；须按 EC-B5 合并 ID 并补齐逐 P0 可执行用例。
4. **I0/I4 实测要求：** 真实桌面客户端 + 后端持久化下验证 7 类节点独立契约、DAG 校验拒绝、模板策略随版本快照冻结、定义侧 Schema 解耦与客户端刷新/重启重建；原型对应 6 类违规逻辑标 `UNSUPPORTED`，不得以模拟行为验收。

**模块 PRD 结束。**
