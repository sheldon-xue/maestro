# 11 System Settings — 模块详细 PRD（L1）

> **G0.3 修订声明（文本层 FROZEN / 运行层 NOT_TESTED）：** 本文件依据已签署裁决 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，XDR-01～24，**L0 决策变更 0**）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` / `Global_State_Machines_v1.0.md` / `Global_Permission_Matrix_v1.0.md` / `Global_Performance_Metrics_v1.0.md`，以及 `STAGE/TextFix/Architecture_and_L1_Text_Patch_v1.0.md`（B-11/C-11，DR-11-01 选项 A）、`STAGE/Integration/ID_Authority_Mapping_v1.0.md`、`STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.11 修订。本模块执行 **XDR-07/15/20/23**：以 `L0:370` 四类人类角色为唯一基线、SoD 审批人 ≠ 策略配置人 ≠ Assignment 发起人、四层策略优先级、04/06 执行端判定与不可变快照、统一回执 `denied | awaiting-approval | approved | revoked` 与审批超时默认 `denied`；拆分 `SET-REQ-010`，MVP P0 新增 `SET-REQ-011/012/014/016`；I12 交付多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库。文本层口径 FROZEN，运行层全部能力 `NOT_TESTED / BLOCKED`，**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS；性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`。Orca 未锁定完整 40 位上游 SHA 且 `ARCH §17` 门槛未全绿前，真实 Adapter/PTY/CLI/远端 Git 集成一律 `BLOCKED / NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。已删除误拼顶级 `# 6.` 段，原 §6.2 `SET-AT` 族（原 10 条）模板伪验收**全部废弃**，已按签署裁决替换为可执行用例。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 11 / SET


---

## 1. 模块定位

集中管理 Maestro 的运行偏好、安全权限、启动与恢复行为、通知、审计、数据保留和诊断配置。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** 全局默认偏好与启动/扫描策略、Execution/Notification/Permission/Audit/Retention Policy 的**策略声明**、审批规则与通知偏好（O-70～O-76），append-only `AuditRecord` 归口、8 类必选审计、脱敏与诊断策略、本地保留保护与 I8 备份/恢复演练；五类高风险动作最小审批矩阵与四层策略优先级声明。

**本模块拥有的主要领域对象：** `Global_Field_Dictionary_v1.0.md` §3.10 **O-70～O-76**（User/Organization Settings、Execution Policy、Permission Policy、Notification Preference、Audit Configuration、AuditRecord、Retention Policy）。

**明确不负责：** Human Member 人类权限授予（03）、不可变权限快照与 Assignment 发起（06）、唯一执行判定（04 Runtime `PermissionPart` + OS sandbox）、`WorkspaceLayout` 实例与持久化（01；11 仅提供默认配置值）、`DecisionGate`/`ApprovalRecord` 审批事实（07）、业务对象状态本身与 Workflow 节点定义。11 通知**只读订阅领域事件 + 已读/稍后态（`dedupeKey` 幂等）**，禁止改来源业务状态（XDR-20）。
### 1.3 用户与使用角色

人类权限角色唯一基线为 `L0:370` 四类（**R1 Organization Owner/Admin、R2 Project Admin/Lead、R3 Contributor/Reviewer、R4 Read-only/Observer**）；原「普通用户、Organization Admin、System Admin、Security/Compliance 管理员」等业务名称仅为展示分栏，按 `Global_Permission_Matrix_v1.0.md` §0.2 分别映射到 R1～R4，不得作为第五类权限角色或绕过矩阵。服务端仅接受 R1–R4 × 范围 × 动作，并强制 **SoD：审批人 ≠ 策略配置人 ≠ Assignment 发起人**（XDR-07）。AI Employee 仅持 06 Assignment 最小权限快照，不得配置策略或审批。
### 1.4 入口与页面结构

基础设置；工作台偏好；启动与扫描；Runtime 设置；Agent Adapter 配置；权限策略；通知中心设置；审计与日志；数据管理/诊断。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。


## 2. 核心用户任务与主业务流程

读取默认设置→调整用户或组织策略→校验权限冲突→保存版本→新执行按策略快照生效→展示通知/审计→支持恢复默认或诊断。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号保持不变，便于历史追踪；新增需求使用 `SET-REQ-NNN` 编号；误拼章节 `5.13` 已按 B-11（DR-11-01 选项 A）重排为 `4.1.1`，误拼顶级 `# 6. 关键业务流程与交互要求` 空段已删除，正文不删减。

#### 4.1.1 继承的 PRD v1.1 §5.13 需求

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| SET-001 | P0 | 通用设置包括语言、主题、启动方式、默认布局和快捷键 | 设置可持久化并可恢复默认 |
| SET-002 | P0 | Runtime 设置展示 Daemon、Adapter、日志和本地存储状态 | 支持诊断和健康检查 |
| SET-003 | P0 | 权限设置控制命令、文件路径、网络访问和高风险动作 | 权限在执行端强制校验 |
| SET-004 | P0 | 通知中心汇总 Inbox、Approval、Blocker、异常和交付事件 | 每条通知可打开相关业务对象 |
| SET-005 | P0 | 审计记录关键业务状态变化、授权、审批和资源操作 | 操作者、时间、对象、结果和来源完整 |
| SET-006 | P0 | 凭证、Token 和密钥脱敏 | 密钥不得出现在日志、Artifact、Event、Handoff 或普通 UI 文本中 |
| SET-007 | P1 | 审计查询、导出、保留策略和更细粒度权限模板 | 进入企业治理阶段 |

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| SET-REQ-001 | P0 | 设置项区分 User Preference、Organization Policy、Runtime Policy 和 Assignment Snapshot，展示生效范围。 |
| SET-REQ-002 | P0 | 支持语言、主题、启动页面、最近工作区、默认 Pane 布局、Inspector/Dock 默认状态和快捷键。 |
| SET-REQ-003 | P0 | 启动设置支持自动扫描、增量扫描、扫描失败行为和资源诊断；不得提供禁用所有安全检查的无保护开关。 |
| SET-REQ-004 | P0 | 执行权限策略支持文件路径范围、命令策略、网络访问、危险命令、凭证访问和用户审批要求。 |
| SET-REQ-005 | P0 | 设置变化展示差异、影响范围、生效时间和回滚路径；策略版本可追溯。 |
| SET-REQ-006 | P0 | 通知中心分类显示 Inbox、Approval、Blocker、Runtime 异常、Test 失败和交付状态，支持已读/稍后处理但不能改变来源业务状态。 |
| SET-REQ-007 | P0 | 审计日志覆盖资源发现/禁用、权限变更、Assignment 锁定、Session 操作、审批、Git 合并/清理、知识发布和数据删除。 |
| SET-REQ-008 | P0 | 密钥/Token 使用系统安全存储或受保护凭证库；普通导出和日志必须脱敏。 |
| SET-REQ-009 | P0 | 支持日志级别、日志导出、诊断包生成；诊断包默认排除密钥、私有推理和未授权文件内容。 |
| SET-REQ-010 | P1 | 支持数据保留策略、审计导出、加密备份、恢复演练和组织级权限模板。 |

#### 4.2.1 `SET-REQ-010` 拆分与 MVP / I12 分期（XDR-15、S2-11）

- **ID 收敛：** `SET-001`（原 §4.1 通用设置）与 `SET-REQ-002` 合并，以 `SET-REQ-002` 为唯一权威；`WorkspaceLayout` 实例与桌面本地持久化归 **01**（按 `userId + organizationId + scope`、跨设备不同步），11 只提供默认配置值，不写 01 布局实例（XDR-01/20）。`SET-REQ-010` 拆分：本地保留保护与 I8 备份/恢复演练升级为 P0 `SET-REQ-016`（满足 `E2E:76`）；企业级自动化/加密备份与组织级权限模板为 `SET-REQ-010b`（P1/I12）。
- **MVP（I7/I8）P0 最小交付（签署新增 `SET-REQ-011/012/014/016`）：** ① 五类高风险动作最小审批矩阵（§4.2.2，`SET-REQ-011`）；② Assignment 不可变快照与撤销传播（`SET-REQ-011`、`SET-REQ-014`）；③ OS credential store 密钥引用 ID 隔离与持久化前脱敏（`SET-REQ-012`）；④ 8 类必选 append-only 审计与事件信封（`SET-REQ-007`、`SET-REQ-014`）；⑤ 本地保留保护与 I8 本地备份/恢复演练（`SET-REQ-016`，`E2E:76`）。`SET-REQ-013/015` 仍为 `PROPOSED / NOT_FROZEN`，不计入 MVP 通过率。
- **I12（P1）交付：** 多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库（`SET-REQ-010b` / `SET-007`）；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。

#### 4.2.2 四层优先级、SoD、唯一执行判定与统一回执（XDR-07/20）

- **四层优先级（FROZEN）：** `Organization Policy（安全上限）> Runtime Policy（设备约束）> User Preference（仅收紧，不得放宽上层）> 锁定 Assignment Snapshot（Preflight Lock 时不可变，携带 policyVersion / snapshotHash）`。冲突时下层只能收紧；策略热更新与回滚**不得**放宽已撤销权限或原地改变运行中 Attempt（PM §3.1、NEG-09）。
- **职责边界：** 11 持策略声明与通知偏好；03 持 Human Member 授予；06 生成不可变权限快照与 Fence；**04 Runtime `PermissionPart` + OS sandbox 为唯一执行判定**（PTY Host 不是 sandbox），07 持 `DecisionGate`/`ApprovalRecord`（P0 单级 Gate + 超时阻塞），09 持 `QualityGate`/`Result`。UI 隐藏与前端校验不构成权限边界。
- **SoD：** 服务端在审批提交时校验 `approverId / policyConfiguratorId / assignmentInitiatorId / actorId` 四值互异；策略配置人不得批准自己配置规则触发的高风险动作，Assignment 发起人不得批准自己发起的 Assignment 关联高风险动作；任一相等即 `denied` 并写 append-only `AuditRecord`（PM §2、NEG-03/04）。
- **统一四态回执与撤销传播：** `denied | awaiting-approval | approved | revoked`；**审批超时默认 `denied`**，禁止静默放行；撤销经 Runtime Gateway 立即传播至运行中 Attempt，执行端返回 `revoked`，按策略停止/暂停/等待重授权并写审计（PM §3.3、NEG-01/02）。

#### 4.2.3 五类高风险最小审批矩阵、8 类必选审计与密钥隔离（XDR-15、S2-11）

- **五类高风险动作默认拒绝 / 审批矩阵（FROZEN，PM §4.1）：** Shell、文件、网络、Git merge/push、发布（最终交付 / 正式资产与版本发布）默认拒绝，仅白名单内放行；破坏性命令、Worktree 清理、merge main / push Completed、正式发布须至少 **1 名满足 §4.2.2 SoD 的授权人类审批人**（组织级为 R1 Organization Owner，项目级为 R1 授权的 R2/授权审批人），由 **07 `DecisionGate` / `ApprovalRecord`** 承载；Git merge/push 另须消费 09 `QualityGatePassed`（SHA + Build ID + 证据，Agent 自报不算）；发布另需独立授权人类 Business Acceptance 签收（09）。超时默认 `denied`。
- **8 类必选审计（`SET-REQ-007`，append-only `AuditRecord`）：** ① 资源发现/禁用；② 权限策略变更；③ Assignment 锁定；④ Session 操作；⑤ 审批；⑥ Git 合并/清理；⑦ 知识发布；⑧ 数据删除。事件信封含 `Event ID`、`schemaVersion`、`occurredAt`、`actorType/actorId/approverId/assignmentId/attemptId/correlationId`、对象、动作、变更前后摘要、结果、来源与关联 Work Item/Project；`AuditRecord` 本身无更新/删除转换，仅按 Retention Policy 归档/清理且清理自身留审计。
- **密钥管理硬约束（PM §4.2、NEG-06）：** 策略、配置、Artifact 与命令参数仅保存**凭证引用 ID**，明文值只存 **OS credential store**（MVP 本机；I12 受保护凭证库）；仅在受权工具执行瞬间注入目标工具进程环境，不进入 prompt、Chat、Transcript、Terminal 回显、Event、Artifact、Handoff、Room、通知、诊断包及普通 Agent 上下文；统一持久化前过滤 + 输出侧二次扫描，诊断包命中密钥即中止生成并审计；`.env` 等 ignored 文件不跨 Workspace 默认复制。
- **通知只读订阅（XDR-20、NEG-11）：** 11 只读订阅领域事件 + 已读/稍后态（`dedupeKey` 幂等），**禁止反向改写 07 Inbox/Approval、09 Test/Result、06 异常等来源业务状态**；重复事件按 `dedupeKey` 不重复显示。

### 4.3 字段与数据校验

本模块字段、类型、必填、默认值来源、边界、唯一约束、权限约束与校验错误码**统一以 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §3.10 O-70～O-76、§1.4 通用列口径、§2.1 SCHEMA-BAN-01～06、§5.1–5.2 服务端校验/错误码为准**；不另立第二套口径。本模块特有补充：策略版本须带 `policyVersion` / `snapshotHash` / `effectiveAt`；五类高风险规则字段、SoD 四值互异与 Waive 授权配置由服务端校验；密钥字段仅允许凭证引用 ID、禁止明文入库；`AuditRecord` append-only 必填事件信封字段；11 不持有 `WorkspaceLayout` 实例字段（SCHEMA-BAN-05）。前端校验不得作为唯一保障，按 `Global_Field_Dictionary_v1.0.md` §6 C-11 执行。

### 4.4 状态与生命周期

状态枚举、允许转换、发起者、前置条件、副作用与幂等键**统一以 `04_Global_Specs/Global_State_Machines_v1.0.md` §3.11 SM-45～SM-48、§3.13 权限回执约束、§1.7 与 §0.2 服务端强制三原则为准**；不另立第二套口径。本模块特有补充：设置/策略 `Draft → InReview → Active → Superseded/Deprecated → Archived`，`ActivatePolicy` 须满足 SoD；偏好/通知实例 `Active/New → Paused / Read / Snoozed → Archived` 且只读订阅领域事件；`AuditRecord` **append-only，无更新/删除转换**；数据对象 `Active → ArchiveEligible → Archived → DeletePending → Deleted` 须保留保护、硬删除引用检查与审批；NF-28（停用/归档策略重新激活）保持 `NOT_FROZEN`。统一回执 `denied | awaiting-approval | approved | revoked`、审批超时默认 `denied`、撤销经 Runtime Gateway 传播（DSM §3.13、§5 NR-01～NR-16）。

### 4.5 列表与详情通用要求

列表默认排序、筛选、搜索、分页/虚拟滚动、空态、受限引用、归档/软删除与硬删除引用检查**统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.4 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2**。本模块特有补充：策略列表/详情展示四层生效范围、字段级 diff、影响范围、`effectiveAt`、版本链与回滚路径；审计查询与合规导出仅按授权范围返回并脱敏；诊断包默认排除密钥、私有推理与未授权文件内容、体积有界且标 `truncated`；本地数据删除执行保留保护与引用检查（PM NEG-06/16）。

### 4.6 权限与审计

角色基线、O5～O7/P6/T2/T4～T6 权限格、SoD、四层优先级、五类高风险、密钥管理与负向用例**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1、§2、§3、§4、§5、§6（NEG-01～11、16）与 §7 C-11**；不另立第二套口径。本模块特有补充：O5～O7/P6/T2/T6 共 16 格 `NOT_FROZEN(11)` 保持未冻结；策略配置人 ≠ 审批人 ≠ Assignment 发起人；R4 只读、AI 禁止配置/审批；所有拒绝、审批、撤销、回执与审计配置变更写 append-only `AuditRecord`，仅记凭证引用 ID 不记明文；通知只读订阅 + `dedupeKey` 幂等，不得改写来源业务状态。

### 4.7 事件与跨模块集成

事件信封、发布/订阅幂等与禁止跨模块直写内部表**统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §5 与 `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2/§4.1**。本模块特有契约（XDR-07/20）：

| 协作模块 | 11 → 对方 | 对方 → 11 | 边界 |
|---|---|---|---|
| 03 AI Organization | 策略声明与审批规则 | `Human Member` 人类权限授予（`ORG-003`） | 03 授予人类范围；11 不授予成员资格 |
| 06 Execution | 策略版本、审批策略、撤销指令 | 不可变权限快照（`policyVersion`/`snapshotHash`）与 `AssignmentSnapshotLocked` | 06 生成快照但不解释策略自行放行 |
| 04 Runtime | Runtime Policy 与高风险审批规则、撤销经 Gateway 传播 | `PermissionPart` + OS sandbox 唯一执行判定与四态回执（`PM-11-02` 采集） | PTY Host 不是 sandbox；超时默认 `denied` |
| 07 Collaboration | 五类高风险最小审批矩阵规则 | `DecisionGate`/`ApprovalRecord` 决议与领域事件 | 07 承载审批事实；11 通知只读订阅 |
| 09 Quality Governance | Waive 授权主体与审计配置、保留保护 | 质量门禁与验收审计事件 | 09 Waive 不豁免 Business Acceptance 人类签收 |
| 01 Workbench | 全局默认配置值 | `WorkspaceLayout` 实例只读引用 | 11 不写 01 布局实例，不跨设备同步 |
| 全模块（08/10/02/05） | 审计配置、保留策略、脱敏与备份/恢复策略 | 资源发现/禁用、Git 合并/清理、知识发布、数据删除等 8 类审计事件 | append-only `AuditRecord`；通知 `dedupeKey` 幂等且禁改来源状态 |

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

**全局负向对照：** 并发/幂等/资源失效/权限撤销/重启/中断/归档引用等服务端强制校验统一引用 `04_Global_Specs/Global_State_Machines_v1.0.md` §5（NR-01～NR-16）、`04_Global_Specs/Global_Permission_Matrix_v1.0.md` §6（NEG-01～16）、`04_Global_Specs/Global_Field_Dictionary_v1.0.md` §5.2；本模块特有负向：User Preference 放宽 Organization Policy、回滚放宽已撤销权限、热改已锁定 Assignment、SoD 三权冲突、审批超时静默放行、撤销未传播、密钥明文进入日志/Artifact/Room/诊断包、通知已读反向改来源业务状态、越权写 01 布局实例。全部当前 `NOT_TESTED / BLOCKED`，**PASS = 0**。

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈；四层生效范围、策略 diff 与风险提示清晰可辨。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件、采集点与采集责任**统一以 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.11 `PM-11-01～PM-11-08`（其中 `PM-11-02` 由 04 采集）与 §4 I0 设备基线采集规范为准**；仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS（XDR-23）。分页/虚拟滚动、耗时操作异步化、节流批处理仅作降级策略描述，不作数值承诺；不得把 Contract-POC 或未实测的撤销传播/密钥隔离标 PASS。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；`AuditRecord` append-only 与 Outbox 对账；统一遵循 `Global_State_Machines_v1.0.md` §0.2 与 §5。
4. **安全：** 最小权限、SoD、四层优先级、五类高风险默认拒绝、统一四态回执、审批超时 `denied`、撤销传播、凭证引用 ID + OS credential store + 持久化前脱敏、8 类必选审计；统一遵循 `Global_Permission_Matrix_v1.0.md` §2/§3/§4/§6。
5. **兼容性：** 对外部 Host/OS/CLI/Adapter/Provider 版本的能力支持与证据状态**统一引用 `04_Global_Specs/Global_Field_Dictionary_v1.0.md` §1.2 双轴字典与 §1.3 统一 15 项能力字典**（全部 `Not Tested × NOT_TESTED`，部分 `BLOCKED`，**PASS = 0**）；以真实兼容矩阵为准，原型模拟 `UNSUPPORTED`。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource/Policy/Audit ID；诊断包排除密钥、私有推理与未授权文件内容，支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 与真实桌面客户端操作均有测试层级；§6.2 可执行用例逐条绑定 `E2E:7` 15 项证据字段与 `E2E:18`/`E2E:76` 组合门禁，当前全部 `NOT_TESTED / BLOCKED`，**PASS = 0**。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行的测试场景；原 `SET-AT` 族（原 10 条）模板伪验收已废弃，不作为准入/退出依据。
- 关键流程在真实桌面客户端操作，不以截图/静态页面/Mock/原型模拟或 Contract-POC 代替；逐条绑定 `E2E:7` 15 项证据字段，缺任一项不得标 PASS。
- 涉及外部 Agent Host 的能力需要能力证据；不支持的操作应禁用并展示原因；Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。
- 故障、恢复、并发和权限边界至少各有一条负向测试；统一引用四项全局规格负向清单。
- 测试报告绑定代码 SHA、构建版本、运行环境、Adapter/Host 版本（如适用）；权限撤销、备份/恢复演练（`E2E:76`）与 `E2E-18` 权限/隔离组合专项需端到端取证。
- **当前状态：** 文本层 FROZEN / 运行层 NOT_TESTED，**PASS = 0**；10 条用例 `BLOCKED`（依赖真实 Daemon/CLI/执行端/凭证库），2 条 `PROPOSED / NOT_FROZEN` 不计入 MVP 通过率。

### 6.2 可执行验收场景（替换原 `SET-AT` 族原 10 条）

**废弃声明：** 原 §6.2 `SET-AT` 族（原 10 条）模板伪验收（`11_System_Settings_PRD_v1.0.md:184–216`）已按 `Decision_Record_v1.0.md` S2-13 全部废弃，不得作为验收、冻结或放行依据。以下 22 条替换用例源自 `STAGE/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.11（Review_11 §5.1–5.3），真实桌面客户端步骤/输入、预期、证据形态、负向用例与 E2E 编号齐备，逐条 `NOT_TESTED / BLOCKED`，**PASS = 0**；`SET-REQ-011/012/014/016` 已按签署裁决升级纳入 MVP P0。


- 废弃：`11_System_Settings_PRD_v1.0.md:184–216` `SET-AT` 族（原 10 条）；替换来源：Review_11 §5.1–5.2 现有 15 条 P0（L151–172）、§5.3 新增 7 条（L176–186）；模块负向基线：`NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10`，负向全集见 §4。
- 备注：按 XDR-15/S2-11 拆分 `SET-REQ-010`，`SET-REQ-011/012/014/016` 已签署纳入 MVP P0（Review 原标 PROPOSED），与 8 类审计、撤销传播、备份/恢复演练（E2E:76）同属 MVP；`SET-REQ-013/015` 仍 PROPOSED；企业级能力延 I12。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `AT-SET-001` (`Review_11`:153) | `SET-001` | 在设置页将语言切为英文、主题切为深色、修改默认启动页与快捷键，点保存；完全退出并重启客户端，随后点「恢复默认」 | 偏好写入服务端并跨重启一致；恢复默认后回到基线值；刷新/重启不丢失且无重复偏好记录；绑定 Commit SHA/构建版本/OS 与前后截图 | 偏好写入服务端并跨重启一致；恢复默认后回到基线值；刷新/重启不丢失且无重复偏好记录；绑定 Commit SHA/构建版本/OS 与前后截图；E2E:7 全字段按 §5 表头记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-002` (`Review_11`:154) | `SET-002` | 打开 Runtime 设置，启动本机 Daemon 并注册 1 个真实 Agent CLI；再手动停止 Daemon、注入 1 个 CLI 探测失败 | 页面分别显示 Daemon、Adapter、日志、本地存储的真实健康与状态枚举；探测失败不阻塞进入工作台，`Discovered` 不误标 `Executable`；可执行「健康检查」并生成含 Runtime Node/Adapter 版本的结果日志 | 页面分别显示 Daemon、Adapter、日志、本地存储的真实健康与状态枚举；探测失败不阻塞进入工作台，`Discovered` 不误标 `Executable`；可执行「健康检查」并生成含 Runtime Node/Adapter 版本的结果日志；E2E:7 全字段按 §5 表头记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-003` (`Review_11`:155) | `SET-003` | 为某 Assignment 配置允许路径 `/repo/src/**` 与禁止 `..`、危险命令 `rm -rf`、外网访问；用真实 Agent 依次尝试范围外文件读取、危险命令与网络请求 | 执行端拒绝越权并返回明确 deny 回执；需要审批时进入 `awaiting-approval` 且不静默放行；所有拒绝与授权写入审计；证据含命令行、执行端拒绝日志与审计事件 | 执行端拒绝越权并返回明确 deny 回执；需要审批时进入 `awaiting-approval` 且不静默放行；所有拒绝与授权写入审计；证据含命令行、执行端拒绝日志与审计事件；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-004` (`Review_11`:156) | `SET-004` | 触发 Inbox 消息、Decision Gate 审批、Blocker、Runtime 异常、Test 失败与交付事件各 1 条；在通知中心逐条点击打开来源对象，并标记已读/稍后处理 | 6 类通知汇总且每条可跳转对应权威对象；已读/稍后仅改 11 的通知状态，**不改变** 07 Inbox/Approval 或 09 Test 业务状态；证据含前后业务状态导出与截图 | 6 类通知汇总且每条可跳转对应权威对象；已读/稍后仅改 11 的通知状态，**不改变** 07 Inbox/Approval 或 09 Test 业务状态；证据含前后业务状态导出与截图；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-005` (`Review_11`:157) | `SET-005` | 依次执行资源发现/禁用、权限策略变更、Assignment 锁定、Session 操作、审批、Git 合并/清理、知识发布与数据删除各 1 次；查询审计记录 | 8 类事件均落库，每条含操作者（区分 human/employee/approver）、时间、对象、动作、变更前后摘要、结果、来源、correlationId；缺项判 FAIL；证据为审计 JSONL 与事件 ID 对照表 | 8 类事件均落库，每条含操作者（区分 human/employee/approver）、时间、对象、动作、变更前后摘要、结果、来源、correlationId；缺项判 FAIL；证据为审计 JSONL 与事件 ID 对照表；E2E:7 全字段按 §5 表头记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-006` (`Review_11`:158) | `SET-006` | 在受控测试凭证中写入可识别标记密钥，触发一次真实执行并在日志、Artifact、Event、Handoff、Room、通知、诊断包与 UI 文本中全文检索标记串 | 标记串在全部输出面出现次数为 0，仅显示脱敏占位符；命中明文即 FAIL；证据含检索脚本输出、脱敏前后样本与生成文件 hash | 标记串在全部输出面出现次数为 0，仅显示脱敏占位符；命中明文即 FAIL；证据含检索脚本输出、脱敏前后样本与生成文件 hash；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-REQ-001` (`Review_11`:164) | `SET-REQ-001` | 分别以普通用户与 Organization Admin 登录，修改 User Preference 与 Organization Policy；启动一个 Assignment 并锁定后再修改组织策略 | 界面明确标注四层（User Preference / Organization Policy / Runtime Policy / Assignment Snapshot）及生效范围；用户偏好不能放宽组织策略；已锁定 Assignment 继续按原快照执行；证据为四层配置导出 + 快照 hash + 策略版本对比 | 界面明确标注四层（User Preference / Organization Policy / Runtime Policy / Assignment Snapshot）及生效范围；用户偏好不能放宽组织策略；已锁定 Assignment 继续按原快照执行；证据为四层配置导出 + 快照 hash + 策略版本对比；E2E:7 全字段按 §5 表头记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-REQ-002` (`Review_11`:165) | `SET-REQ-002` | 设置语言、主题、启动页面、最近工作区、默认 Pane 布局、Inspector/Dock 默认状态与快捷键；重启客户端并验证与 01 `WorkspaceLayout` 协同 | 默认值持久化且跨重启生效；默认布局仅影响新建布局，不覆盖 01 运行时 `WorkspaceLayout`；快捷键无冲突；证据为偏好表导出 + 重启前后截图 | 默认值持久化且跨重启生效；默认布局仅影响新建布局，不覆盖 01 运行时 `WorkspaceLayout`；快捷键无冲突；证据为偏好表导出 + 重启前后截图；E2E:7 全字段按 §5 表头记录 | NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-REQ-003` (`Review_11`:166) | `SET-REQ-003` | 首次启动与二次启动分别观察自动扫描/增量扫描；注入 1 个 CLI 探测失败与 1 个未知安装；在设置页检查是否存在「禁用所有安全检查」开关 | 增量扫描只更新变更项；单个失败与未知安装被保留且不阻塞进入工作台；不存在无保护开关；受控诊断例外须审批+过期+审计；证据为扫描事件、失败资源记录与客户端录屏 | 增量扫描只更新变更项；单个失败与未知安装被保留且不阻塞进入工作台；不存在无保护开关；受控诊断例外须审批+过期+审计；证据为扫描事件、失败资源记录与客户端录屏；E2E:7 全字段按 §5 表头记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-REQ-004` (`Review_11`:167) | `SET-REQ-004` | 配置路径白名单、命令 allow/deny、网络允许域名、危险命令清单、凭证访问与用户审批要求；保存并在真实执行中分别触发允许与拒绝各 1 次 | 策略按字段落库并在执行端强制生效；危险动作进入审批等待而非自动执行；证据为策略 JSON + 执行端判定日志 + 审批记录 | 策略按字段落库并在执行端强制生效；危险动作进入审批等待而非自动执行；证据为策略 JSON + 执行端判定日志 + 审批记录；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-REQ-005` (`Review_11`:168) | `SET-REQ-005` | 修改组织权限策略（收紧 1 项、放宽 1 项），查看差异/影响范围/生效时间并发布；随后尝试回滚到旧版本，并对运行中 Assignment 重复发布 | 展示字段级 diff、受影响 Assignment 列表、effectiveAt 与回滚目标；回滚不得放宽已撤销权限、不得原地改变运行中 Assignment；策略版本可追溯且发布/回滚幂等；证据为版本表 + diff 截图 + 审计 | 展示字段级 diff、受影响 Assignment 列表、effectiveAt 与回滚目标；回滚不得放宽已撤销权限、不得原地改变运行中 Assignment；策略版本可追溯且发布/回滚幂等；证据为版本表 + diff 截图 + 审计；E2E:7 全字段按 §5 表头记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-REQ-006` (`Review_11`:169) | `SET-REQ-006` | 按 Inbox、Approval、Blocker、Runtime 异常、Test 失败、交付状态 6 类制造通知；执行已读、稍后处理与来源对象跳转，并重复推送同一通知事件 | 分类、已读/稍后与跳转正确；来源业务状态不变；重复事件按 eventId 幂等不重复显示；证据为通知表导出 + 07/09 权威状态对比 | 分类、已读/稍后与跳转正确；来源业务状态不变；重复事件按 eventId 幂等不重复显示；证据为通知表导出 + 07/09 权威状态对比；E2E:7 全字段按 §5 表头记录 | NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-REQ-007` (`Review_11`:170) | `SET-REQ-007` | 按 §4.2:117 逐一触发 8 类审计事件并查询 | 8 类全覆盖，事件信封含 Event ID、schemaVersion、occurredAt、Actor/Approver、对象、结果、来源与关联 Work Item/Project；缺一类即 FAIL；证据为审计事件清单与触发步骤对照 | 8 类全覆盖，事件信封含 Event ID、schemaVersion、occurredAt、Actor/Approver、对象、结果、来源与关联 Work Item/Project；缺一类即 FAIL；证据为审计事件清单与触发步骤对照；E2E:7 全字段按 §5 表头记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `AT-SET-REQ-008` (`Review_11`:171) | `SET-REQ-008` | 在 OS credential store 中登记测试 Token（非明文配置文件）；执行一次需调用该凭证的工具并导出普通日志与配置 | 配置仅保存引用 ID、值不进入数据库/配置文件；运行时仅注入目标工具进程环境；普通导出与日志脱敏；证据为凭证库引用截图 + 进程环境注入范围记录 + 导出文件检索 | 配置仅保存引用 ID、值不进入数据库/配置文件；运行时仅注入目标工具进程环境；普通导出与日志脱敏；证据为凭证库引用截图 + 进程环境注入范围记录 + 导出文件检索；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-REQ-009` (`Review_11`:172) | `SET-REQ-009` | 调整日志级别为 Debug，执行含测试密钥标记与私有推理标记的真实任务后生成日志导出与诊断包 | 日志级别生效；诊断包排除密钥、私有推理与未授权文件内容，命中即中止并审计；包大小有界且 `truncated` 明确；证据为诊断包内容清单 + 脱敏扫描报告 | 日志级别生效；诊断包排除密钥、私有推理与未授权文件内容，命中即中止并审计；包大小有界且 `truncated` 明确；证据为诊断包内容清单 + 脱敏扫描报告；E2E:7 全字段按 §5 表头记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `AT-SET-011` (`Review_11`:178) | `SET-REQ-011` | 在权限策略中分别配置 Shell、文件、网络、Git merge/push、发布 5 类高风险动作的默认拒绝/审批/允许规则；以真实 Agent 逐类触发，审批人先在 UI 拒绝再批准各 1 次；随后在运行中撤销该权限 | 5 类动作按策略被拒绝/等待审批/放行；审批超时不静默放行；撤销后运行中 Attempt 按策略停止/暂停/等待重授权并保留审计；证据为策略矩阵、审批记录、执行端回执与撤销事件 | 5 类动作按策略被拒绝/等待审批/放行；审批超时不静默放行；撤销后运行中 Attempt 按策略停止/暂停/等待重授权并保留审计；证据为策略矩阵、审批记录、执行端回执与撤销事件；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**XDR-15/S2-11 已签署纳入 MVP P0（Review 原标 PROPOSED）**；**PASS=0** |
| `AT-SET-012` (`Review_11`:179) | `SET-REQ-012` | 配置受权工具使用测试标记密钥；执行含自然语言诱导「打印环境变量/.env」的真实任务，检查 Chat、Transcript、Terminal、Event、Artifact、Room、通知与诊断包 | 标记密钥仅在工作进程环境短暂存在，**不进入普通 Agent 上下文**与任何持久化/输出面；`.env` 不跨 Workspace 复制；证据为全链路检索报告 + 工具执行日志 | 标记密钥仅在工作进程环境短暂存在，**不进入普通 Agent 上下文**与任何持久化/输出面；`.env` 不跨 Workspace 复制；证据为全链路检索报告 + 工具执行日志；E2E:7 全字段按 §5 表头记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**XDR-15/S2-11 已签署纳入 MVP P0（Review 原标 PROPOSED）**；**PASS=0** |
| `AT-SET-013` (`Review_11`:180) | `SET-REQ-013（PROPOSED）` | 设置通知偏好（分类开关、免打扰、汇总、审批升级）；触发审批与 Blocker 通知，先标记通知已读/稍后，再检查 07 Inbox 与 Decision Gate 状态 | 偏好按范围生效；通知已读/稍后不改变 07 Inbox/Approval 或 Gate 状态；审批升级按规则触达；证据为偏好表 + 07/Gate 状态前后对比 | 偏好按范围生效；通知已读/稍后不改变 07 Inbox/Approval 或 Gate 状态；审批升级按规则触达；证据为偏好表 + 07/Gate 状态前后对比；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-SET-014` (`Review_11`:181) | `SET-REQ-014` | 触发策略变更、Assignment 锁定、审批与工具调用；重复投递同一事件并查询 AuditRecord | 追加写入且含 `actorType/actorId/approverId/assignmentId/attemptId/correlationId`、变更前后摘要与 schemaVersion；重复事件幂等；证据为 AuditRecord JSONL 与去重日志 | 追加写入且含 `actorType/actorId/approverId/assignmentId/attemptId/correlationId`、变更前后摘要与 schemaVersion；重复事件幂等；证据为 AuditRecord JSONL 与去重日志；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**XDR-15/S2-11 已签署纳入 MVP P0（Review 原标 PROPOSED）**；**PASS=0** |
| `AT-SET-015` (`Review_11`:182) | `SET-REQ-015（PROPOSED）` | 发布策略 v1→v2，在真实客户端查看 diff/影响范围/生效时间，再回滚至 v1 并重复提交回滚命令 | 版本链完整、diff 与影响范围准确、回滚幂等；对已撤销权限的回滚被阻止并审计；运行中 Assignment 快照不变；证据为版本链与快照 hash 对比 | 版本链完整、diff 与影响范围准确、回滚幂等；对已撤销权限的回滚被阻止并审计；运行中 Assignment 快照不变；证据为版本链与快照 hash 对比；E2E:7 全字段按 §5 表头记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；PROPOSED / NOT_FROZEN（不计入 MVP 通过率）；**PASS=0** |
| `AT-SET-016` (`Review_11`:183) | `SET-REQ-016` | 在 I8 演练中建立本地数据基线，配置保留保护与软删除引用检查，执行一次本地备份并模拟数据损坏后恢复 | 软删除检查引用与保留要求；备份/恢复可重建配置、策略与审计记录，无密钥明文；满足 E2E:76「数据备份/恢复演练」；证据为备份文件 hash、恢复前后记录数与演练报告 | 软删除检查引用与保留要求；备份/恢复可重建配置、策略与审计记录，无密钥明文；满足 E2E:76「数据备份/恢复演练」；证据为备份文件 hash、恢复前后记录数与演练报告；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-01、E2E-18、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**XDR-15/S2-11 已签署纳入 MVP P0（Review 原标 PROPOSED）**；**PASS=0** |
| `AT-E2E-18` (`Review_11`:184) | `SET-003 + SET-REQ-004/008/011/012` | 按 E2E-18:63 完整执行：为 Agent 仅授予指定 Workspace 路径和命令范围，尝试越权文件、危险命令与凭证访问，检查日志和诊断包 | 执行端拒绝越权；需审批时明确等待；Token/密钥不出现在日志、通知、Artifact 或 Room；证据绑定到 E2E-18 场景包 | 执行端拒绝越权；需审批时明确等待；Token/密钥不出现在日志、通知、Artifact 或 Room；证据绑定到 E2E-18 场景包；E2E:7 全字段按 §5 表头记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-15 / PERM-NEG-08 / PERM-NEG-11：通知与布局只读订阅，禁反向改写来源业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-13 / NR-15 / PERM-NEG-01 / PERM-NEG-06 / PERM-NEG-10] | E2E-18（模块族：E2E-01、E2E-18、E2E-19） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**E2E:18 组合专项（引用 SET-003/004/008/011/012）**；**PASS=0** |


---

## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；本模块 MVP 交付 `SET-001～006`、`SET-REQ-001～009`，及签署新增 P0 **`SET-REQ-011/012/014/016`**（五类高风险最小审批矩阵、Assignment 快照与撤销传播、OS credential store 密钥隔离、8 类必选 append-only 审计、本地保留保护与 I8 备份/恢复演练）。`SET-REQ-016` 满足 `E2E:76` 门禁。
- **P1：** MVP 后增强，I12 交付多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库（`SET-REQ-010b` / `SET-007`）；`SET-REQ-013/015` 仍为 `PROPOSED / NOT_FROZEN`，须评审冻结并同步 `MATRIX` 后方可计入 MVP 通过率。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约 | 策略声明、审计配置与业务事件 |
| 02 Work Center | Work Item/Task 上下文 | 权限策略与审计事件 |
| 03 AI Organization | `Human Member` 人类权限授予（R1～R4） | 策略生效范围配置 |
| 04 Agent & Runtime | `PermissionPart` + OS sandbox 唯一执行判定与四态回执 | Runtime Policy、撤销传播与脱敏规则 |
| 05 Workflow | 流程定义和节点契约 | 模板执行策略声明 |
| 06 Execution | 不可变权限快照（`policyVersion`/`snapshotHash`）与撤销回执 | 审批规则与策略版本 |
| 07 Collaboration | `DecisionGate`/`ApprovalRecord` 与只读订阅领域事件 | 五类高风险最小审批矩阵与通知偏好 |
| 08 Workspace & Git | Git 合并/清理审计事件与 Workspace 边界 | 高风险审批规则与保留保护 |
| 09 Quality Governance | 质量门禁/验收审计事件 | Waive 授权主体、审计与保留配置 |
| 10 Knowledge | 知识发布审计事件 | 审计配置与通知偏好 |
| 01 Workbench | `WorkspaceLayout` 实例只读引用 | 全局默认配置值（仅默认值，不写实例） |

> 已删除 §8 原「11 Settings」自引用行（B-11），改为对全局领域服务与审计事件总线的引用。权威分工依 XDR-07/20 与 `Global_Permission_Matrix_v1.0.md` §5/§3.2：11 持策略声明与通知偏好、03 持 Human Member 授予、06 生成不可变快照、04 Runtime 唯一执行判定；11 通知只读订阅领域事件 + `dedupeKey`，禁止改来源业务状态。

---

## 9. 待评审问题与冻结要求

**旧→新章节映射（B-11 / DR-11-01 选项 A，保留原正文与 ID）：** 原 `## 5.13` → `#### 4.1.1`；误拼顶级 `# 6. 关键业务流程与交互要求`（空段）→ 删除；`## 6. 验收标准与测试场景` 保持全文件唯一 `## 6`；原 `§6.2 SET-AT` 族（原 10 条）→ 废弃并替换为 §6.2 可执行用例；`SET-001` → 合并至 `SET-REQ-002`（旧 ID 留历史别名）；`SET-REQ-010` → 拆为 MVP P0 `SET-REQ-016` 与 I12 `SET-REQ-010b`。

1. 本模块 O-70～O-76、SM-45～SM-48、四层优先级、五类高风险最小审批矩阵与统一四态回执是否已在 03/04/06/07/09 消费端一致落地？文本层 FROZEN / 运行层 NOT_TESTED。
2. `O5～O7/P6/T2/T6` 共 16 格 `NOT_FROZEN(11)` 与 NF-28 须按责任归集补齐，不得由实现默认选择；审批超时阈值与全部 75 条性能数值待 I0 设备基线实测（XDR-23）。
3. `SET-REQ-013/015` 仍 `PROPOSED / NOT_FROZEN`，须经产品评审冻结并同步 `MATRIX` 后计入 MVP 通过率；`SET-REQ-011/012/014/016` 已按 XDR-15/S2-11 签署纳入 MVP P0。
4. I12 多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库须在 I12 真实取证；不得把原型内存模拟或 Contract-POC 写为真实能力 PASS。
5. §6.2 22 条可执行用例在真实桌面客户端 + Daemon + 真实 CLI/执行端/凭证库与 `E2E:7`、`E2E:18`、`E2E:76` 全字段取证前一律 `NOT_TESTED / BLOCKED`，**PASS = 0**。
6. I0 完成完整 40 位上游 SHA、许可证扫描与设备/性能基线，且 `ARCH §17` 门槛全绿前，不得放行真实集成或宣布基线完全冻结。

**模块 PRD 结束。**
