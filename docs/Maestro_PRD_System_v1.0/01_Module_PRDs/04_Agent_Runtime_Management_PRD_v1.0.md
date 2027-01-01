# 04 Agent & Runtime Management — 模块详细 PRD（L1）

> **G0.3 修订声明（L1 文本层 · 04 Agent & Runtime Management）**
> - 裁决依据：`g0_3/Decision_Record_v1.0.md`（**SIGNED**，2027-01-01，24 项 XDR，**L0 决策变更 0**），本模块涉及 XDR-03/08/09/19/20/22/23；四项全局规格：`04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`04_Global_Specs/Global_State_Machines_v1.0.md`、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`。
> - 口径：**文本层 FROZEN / 运行层 NOT_TESTED**（部分 BLOCKED），**PASS = 0**；原型模拟及 6 类原型违规逻辑一律 `UNSUPPORTED`，静态「已验证」CLI 与模拟扫描不得作为验收证据。
> - 集成门槛：Orca `v1.4.327` 完整 40 位上游 SHA 未锁定（仅公开页面短 SHA 信息，不得作为版本锁定或集成证据），`ARCH §17` 门槛未全绿，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`；Contract-POC 仅「策略契约验证 PASS」，不得宣称 Orca v1.4.327 集成完成；性能数值一律 `NOT_FROZEN（待 I0 设备基线实测）`。
> - 本模块收敛（XDR-08/09/20）：CLI Discovery 区分 `Discovered/Identified` 与 `Executable`、未知安装保留、单条失败不阻塞，仅 `Executable` + 有效真实运行 PASS + 健康非 Offline/Unknown 可进 Preflight；04 `PermissionPart` + OS sandbox 为**唯一执行判定**，统一四态回执与撤销传播；`SCHEMA-BAN-04` 禁永久员工↔CLI 外键。

**文档版本：** v1.0  
**状态：** 详细需求基线候选版（待模块评审）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 04 / RT

---

## 1. 模块定位

发现、识别、连接和管理本机可用的 Agent CLI/Host 与 Runtime，形成带能力证据的执行资源目录。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责：** 启动扫描、增量发现、Detector、Agent Installation、Adapter、Runtime Node、能力矩阵、认证/健康、诊断、安装资源可用状态。

**本模块拥有的主要领域对象：** Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence。

**明确不负责：** Employee 身份、Team 成员关系、Work Item 任务分配和 Agent 推理本身。

### 1.3 用户与使用角色

普通用户、系统管理员、运行时管理员、开发者。

### 1.4 入口与页面结构

启动扫描状态；CLI/Agent 安装目录；资源详情；能力与兼容矩阵；Runtime 节点详情；诊断日志；Adapter 管理。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

启动扫描→发现候选→识别路径/版本/类型→连接/认证→能力探测→实测验证→标记可执行→Assignment 选择→运行期间健康监控→异常诊断。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `RT-REQ-NNN` 编号。

#### 4.1.1 启动流程与本机 Agent CLI Discovery

**目标：** Maestro 启动后优先扫描当前 Runtime Node 可用的 Agent CLI/Host，使用户知道可以调用哪些真实执行资源，同时不因扫描失败阻塞进入产品。

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| DISC-001 | P0 | 应用首次启动自动触发本机 Agent CLI/Host 扫描 | 可看到扫描开始、进度、完成和异常状态；扫描结果可持久化 |
| DISC-002 | P0 | 后续启动执行增量扫描和健康检查 | 新增/升级/删除的 CLI 能被识别；旧发现记录保留历史 |
| DISC-003 | P0 | 支持通用发现机制，不限于硬编码固定清单 | 可通过 PATH、常见位置、注册信息、用户添加路径及扩展 Detector 发现资源 |
| DISC-004 | P0 | 区分 `Discovered/Identified` 与 `Executable`，以及连接、能力探测、真实运行验证和可执行状态（XDR-08/DSM §3.3 SM-11～13） | UI 不将「发现可执行文件」误显示为「可执行」；仅 `Executable` + 有效 `real-run` PASS + 健康非 Offline/Unknown 可进 04/06 Preflight；自动探测 `auto-probe` 不得标 PASS |
| DISC-005 | P0 | 展示 CLI 名称、路径、版本、来源、Adapter、协议、能力、认证、健康和最近检查时间 | 信息来自扫描/Adapter 实际结果，不以静态品牌列表代替 |
| DISC-006 | P0 | 支持重新扫描、手动添加路径、忽略/禁用和诊断 | 每项操作有明确反馈；手动添加项能重新探测 |
| DISC-007 | P0 | 未知 CLI 保留发现记录（XDR-08） | 显示 Unknown/Needs Adapter；可查看路径和探测失败原因；不静默删除或伪装可执行 |
| DISC-008 | P0 | 单个 CLI 扫描失败不阻塞应用启动；I2 仅真实扫描+未知保留+失败不阻塞（XDR-08） | 可继续进入工作台；失败按资源项展示；不以静态品牌列表或模拟扫描代替真实扫描 |
| DISC-009 | P1 | 支持远程 Runtime Node 的 Agent 资源目录 | 仅在 I12 多设备能力中启用 |


#### 4.1.2 Runtime Resource Management

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| RUN-001 | P0 | 展示本机 Runtime Node 身份、版本、健康和连接状态 | 状态由 Daemon 心跳/探测提供 |
| RUN-002 | P0 | Runtime Node 资源列表显示 Agent Installation 和能力快照 | 能追溯 OS、版本和 Adapter 证据 |
| RUN-003 | P0 | 展示 Process、PTY、Workspace 和活动 Session 的运行摘要 | 不暴露不必要的敏感环境信息 |
| RUN-004 | P0 | 支持 Runtime 诊断、重连和健康检查 | 错误可定位到 Runtime/Adapter/Host 层 |
| RUN-005 | P1 | 注册和管理多个远程 Runtime Node | 进入 I12 |


#### 4.1.3 Agent Adapter

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ADP-001 | P0 | 支持 Native Structured Adapter、ACP Adapter、Terminal Adapter 三种接入类型 | 业务层统一使用能力契约，不按品牌写死流程 |
| ADP-002 | P0 | Adapter 支持发现/识别、版本探测、健康检查和能力快照 | 未验证能力不能标为支持 |
| ADP-003 | P0 | 能力统一 15 项字典（同 `GFD §1.3`）：launch、streaming、structuredChat、terminal、terminalBackedChat、transcript、resume、cancel、permissionRequests、toolEvents、fileChanges、subagents、modelSelection、forkSession、surfaceSwitch | 按 `GFD §1.2` 双轴标注能力支持状态 `Supported/Unsupported/Not Tested` × 证据状态 `PASS/FAIL/BLOCKED/NOT_TESTED/UNSUPPORTED`；当前全部 `Not Tested × NOT_TESTED`，PASS = 0 |
| ADP-004 | P0 | Agent 公开活动、工具事件和文件变化可映射为统一事件模型 | 事件保留来源和原始关联信息 |
| ADP-005 | P0 | 不支持结构化能力的 CLI 可用 Terminal Adapter 提供受限交互 | 不得伪装具有 Transcript/Resume/Permission 等能力 |
| ADP-006 | P0 | Adapter 错误分类、取消、超时、断连和资源清理 | 不遗留可疑进程或错误状态 |
| ADP-007 | P0 | 不同 Host/OS/版本能力具有真实运行实测证据（`GFD §1.2`、`XDR-09`） | 兼容矩阵按双轴区分 `PASS/FAIL/BLOCKED/NOT_TESTED/UNSUPPORTED`；Orca 40 位 SHA 与 `ARCH §17` 门槛前真实 Adapter/PTY/CLI 集成 `BLOCKED/NOT_TESTED`；Contract-POC 仅策略契约验证 PASS |
| ADP-008 | P1 | 允许第三方扩展 Adapter/Detector | 插件安全模型另行评审 |


### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| RT-REQ-001 | P0 | 首次启动执行全量发现，后续启动执行增量扫描并保留历史安装/版本记录。 |
| RT-REQ-002 | P0 | 扫描任务需显示进度、来源、发现数、失败数和取消/重试状态；单条失败不得中断其他资源扫描。 |
| RT-REQ-003 | P0 | 允许用户添加可执行文件路径、指定参数、工作目录和检测器配置；输入需做路径/权限校验。 |
| RT-REQ-004 | P0 | 资源详情展示来源、绝对路径、版本、签名/来源可信度（若可得）、Adapter、协议、认证、健康、最近检测时间。 |
| RT-REQ-005 | P0 | 能力维度统一 15 项字典，补齐 `terminalBackedChat`（且 `surfaceSwitch` 取 `same-session / new-session-with-context / unsupported` 三值枚举）：launch、streaming、structuredChat、terminal、terminalBackedChat、transcript、resume、cancel、permissionRequests、toolEvents、fileChanges、subagents、modelSelection、forkSession、surfaceSwitch。 |
| RT-REQ-006 | P0 | 能力测试记录区分 `auto-probe` 自动探测与 `real-run` 真实运行验证，并保留环境、测试用例、结果、时间、`E2E:7` 证据；`auto-probe` 不得标 PASS，Adapter 实测归 I5/P0-C；Contract-POC 仅策略契约验证 PASS。 |
| RT-REQ-007 | P0 | 支持忽略/禁用/启用资源；禁用资源不得出现在新 Assignment 的可选列表，但历史执行仍可追溯。 |
| RT-REQ-008 | P0 | Runtime Health 需区分 Online/Degraded/Offline/Unknown，并提供进程/PTY/磁盘/Workspace/Adapter 诊断。 |
| RT-REQ-009 | P1 | 支持注册远程 Runtime Node 和多设备资源池，但需独立权限、心跳和凭证策略。 |
| RT-REQ-010 | P1 | 提供 Adapter/Detector 扩展机制和兼容性回归套件。 |

### 4.3 字段与数据校验

**统一引用：** 字段、类型、必填、唯一键、服务端二次校验与错误码统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（下称 `GFD`）§1.2–1.3 双轴与 15 项能力字典、§1.4 通用列口径、§2.1 `SCHEMA-BAN-01～06`、§5.1–5.2，对象字段表对应 `§6` 04 行：**O-15～O-21**（Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence）；不另立第二套字段/枚举/校验口径。

**本模块特有补充：**
- `SCHEMA-BAN-04`：04 七对象不含 `employeeId → cliId/runtimeNodeId/providerSessionId` 永久绑定；CLI/Runtime/权限外键仅存在于 06 `ExecutionAssignment` 不可变快照，运行态归 `ExecutionAttempt`/`HostSessionBinding`。
- `DISC-004`/`RT-REQ-011/013`：仅 `Discovered/Identified` 与 `Executable` 分离、`Executable` + 有效 `real-run` PASS + 健康非 Offline/Unknown 可进 Preflight；未知安装保留、单条失败不阻塞（XDR-08）。
- 能力字典以 `GFD §1.3` 15 项为准（`RT-REQ-005` 补 `terminalBackedChat`、`surfaceSwitch` 三值枚举）；能力状态按 `GFD §1.2` 双轴，全部 `Not Tested × NOT_TESTED`，**PASS = 0**。

### 4.4 状态与生命周期

**统一引用：** 状态枚举、允许转换、发起者词表与服务端强制规则统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（下称 `DSM`）§0.2 服务端拒绝/幂等/乐观锁、§1.1 `SM-01` 双轴、§3.3 **SM-11～SM-13**（Discovery/健康/证据）、§1.5 健康态↔`ARCH:490` 对账态映射及 §6 04 行；不另立第二套状态机。

**本模块特有补充：** `DISC-004` 的 `Discovered/Identified → Executable` 门禁与 `RUN-001`/`RT-REQ-008` 的 `Online/Degraded/Offline/Unknown` 按 DSM §3.3 转换；健康 Unknown 须对账不得推断为可用；`RT-REQ-011/013` 硬门禁阻止非 Executable 资源进入 06 Preflight；Oracle/Orca 上游 40 位 SHA 与 ARCH §17 门槛未闭环前，真实 Adapter/PTY/CLI 集成标 `BLOCKED/NOT_TESTED`；Contract-POC 仅策略契约验证 PASS。

### 4.5 列表与详情通用要求

**统一引用：** 列表排序、筛选、搜索、分页/虚拟滚动、空态与受限引用统一遵循 `GFD §1.4` 与 `DSM §0.2`，不另立口径；受限引用不泄露标题、路径或敏感字段，诊断视图不暴露凭据与不必要环境变量。

**本模块特有补充：** CLI/Agent 安装目录须展示来源、绝对路径、版本、签名/来源可信度（若可得）、Adapter、协议、认证、健康与最近检测时间，全部来自真实扫描/Adapter 结果；未知项展示 Unknown/Needs Adapter 与失败原因，禁用资源不出现在新 Assignment 可选列表但历史执行仍可追溯（`RT-REQ-007`）；Runtime Console 为只读诊断视图，非一级导航。

### 4.6 权限与审计

**统一引用：** 人类权限以 `L0:370` 四类角色（R1/R2/R3/R4）为**唯一基线**，业务角色仅分栏展示；角色×范围×动作矩阵、SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、四层策略优先级、五类高风险、密钥管理、统一回执与审计统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（下称 `PM`）§0.2、§1.5（T1 `NOT_FROZEN` 责任 04，R4/AI 禁止）、§2、§3、§4、§6 与 `§7` 04 行；不另立第二套权限口径。

**本模块特有补充（XDR-20 / S1-7）：** **04 Runtime `PermissionPart` + OS sandbox 为唯一执行判定**（PTY Host 不是 sandbox）；11 持策略声明、03 持 Human Member 授予、06 生成不可变权限快照；统一四态回执 `denied | awaiting-approval | approved | revoked`，审批超时默认 `denied`，撤销经 Runtime Gateway 传播至运行中 Attempt 并返回 `revoked`、写 append-only `AuditRecord`；禁用「禁用所有安全检查」类无保护开关；UI 隐藏与前端校验不构成权限边界。

### 4.7 事件与跨模块集成

**统一引用：** 命令/API/IPC 与领域事件 envelope、幂等去重、重放与跨模块集成统一遵循 `DSM §0.2`、`PM §5` 与 `GFD §1.4`；禁止直接写其他模块内部表或反向改写来源业务状态。

**本模块特有补充：** 工具能力只在 04/06 Preflight 按 06 Assignment 不可变能力快照匹配（XDR-19）；04 输出发现/健康/诊断事件与 `Verification Evidence`，供 06 Preflight、11 策略生效与 01 只读诊断订阅；04 自身不创建 Employee/Team/Assignment/Run/Session；Contract-POC 与真实集成边界须在证据中分列声明。

### 4.8 异常与边界场景

**统一引用：** 并发冲突、重复提交、资源失效、权限撤销、重启恢复、网络/Runtime 中断与受限引用的服务端拒绝及负向用例统一执行 `DSM §5`（NR-07/NR-13 等）、`PM §6`、`GFD §2`、`GPM §5`；下表仅列本模块特有表现。

| 场景 | 本模块特有表现（依据全局规格） | 验收证据形态 |
|---|---|---|
| 单个 CLI 扫描失败/未知安装 | 保留 Unknown/Needs Adapter 发现记录，失败不阻塞启动与其余扫描（XDR-08、`DISC-007/008`） | 扫描日志与发现记录 |
| 发现即误显示可执行 | `Discovered/Identified ≠ Executable`，无有效真实运行 PASS 与健康证据不得进 Preflight | Preflight 拒绝日志与能力快照 |
| 上游 SHA/§17 门槛未闭环 | 真实 Adapter/PTY/CLI 集成 `BLOCKED/NOT_TESTED`；Contract-POC 仅策略契约验证 PASS（XDR-09） | Contract-POC 边界声明与 40 位 SHA 扫描记录 |
| 权限撤销/审批超时 | `PermissionPart` + OS sandbox 返回 `revoked`/`denied`，超时默认 `denied` 并审计（XDR-20） | Runtime Gateway 传播日志与审计事件 |

---

## 5. 非功能要求

**统一引用：** 本模块全部非功能口径统一引用四项全局规格，不另立第二套口径：
1. **字段与 Schema：** `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（§1.2–1.3 能力双轴与 15 项能力字典、§2 Schema 禁令、§6 04 行）。
2. **性能：** 指标口径、分子/分母/统计窗口/排除条件/采集点按 `04_Global_Specs/Global_Performance_Metrics_v1.0.md` §3.4（**PM-04-01～07**）执行；I2 仅真实扫描+未知保留+失败不阻塞，Adapter 实测归 I5/P0-C，Contract-POC 不得计入；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。
3. **状态与可靠性：** `04_Global_Specs/Global_State_Machines_v1.0.md` §0.2、§1.1 SM-01、§3.3 SM-11～SM-13、§1.5、§5。
4. **安全与权限：** `04_Global_Specs/Global_Permission_Matrix_v1.0.md` §0.2、§1.5 T1、§2 SoD、§3 四层优先级与 `PermissionPart`+OS sandbox 唯一执行判定、§3.3 四态回执与撤销传播、§4、§6。
5. **兼容性与能力状态：** `GFD §1.2–1.3` 双轴字典与 15 项能力字典；全部 `Not Tested × NOT_TESTED`，真实集成 `BLOCKED/NOT_TESTED`，原型模拟与静态「已验证」CLI `UNSUPPORTED`，**PASS = 0**；不得宣称 Orca v1.4.327 集成完成。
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

> **原 XX-AT-01–10 已废弃**（10 条模板伪验收无输入、步骤、状态/事件断言、负向分支与 `E2E:7` 证据绑定，不得作为验收或放行依据；依据 `Decision_Record_v1.0.md` S2-13 与 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §1）。以下用例逐条取自 `g0_3/Acceptance/Acceptance_Cases_Replacement_v1.0.md` §2.4（来源 `Review_04` §3 逐项 27 条 P0，以需求 ID 标识；证据状态 `NOT_TESTED 16 / BLOCKED 11` 如实保留），均绑定 `E2E:7` 15 项证据字段；依赖真实 CLI/PTY/Daemon 的用例全部 `BLOCKED`，**PASS = 0**。模块负向基线：`NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11`（负向全集见替换清单 §4）。`Review_04` §5 Contract-POC 仅「策略契约验证 PASS」，不得写真实 Adapter/PTY/CLI/远端集成 PASS。


- 废弃：`04_Agent_Runtime_Management_PRD_v1.0.md:209–241` 原 XX-AT-01–10；替换来源：Review_04 §3 逐项 27 条 P0（L78–106）；模块负向基线：`NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11`，负向全集见 §4。
- 备注：Review 无独立用例号，以需求 ID 标识；`ADP-*`/`RT-REQ-006/008` 等依赖真实 CLI/PTY/Daemon，全部 `BLOCKED`；§5 Contract-POC 仅策略契约验证 PASS，不得写真实集成 PASS。

| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `DISC-001` (`Review_04`:80) | `DISC-001` | 夹具：清空 `Discovery Record` 表，保留 PATH 中 1 个真实 CLI；启动真实桌面客户端。步骤：观察 App Bar/AI 组织→Agent CLI 安装页扫描状态，等待完成，关闭并重启客户端。 | 预期以"可验证持久化/运行时证据"列为断言 | 扫描开始/进度/完成事件含 `ScanID`；持久化 `Discovery Record` 数 ≥1；重启后无重复记录。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-002` (`Review_04`:81) | `DISC-002` | 夹具：首次扫描后新增 1 个 CLI 到 PATH、升级 1 个 CLI 版本、移除 1 个 CLI；重启客户端。步骤：查看增量扫描结果与历史版本。 | 预期以"可验证持久化/运行时证据"列为断言 | `Discovery Record` 含 Added/Updated/Missing 归并结果；旧版本记录仍可查询；`Event ID` 可追溯。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-003` (`Review_04`:82) | `DISC-003` | 夹具：在 PATH 外自定义目录放 1 个可执行文件、1 个系统常见安装位置文件、1 个需扩展 Detector 的文件；不更新任何品牌白名单。步骤：启动扫描并检查三类来源。 | 预期以"可验证持久化/运行时证据"列为断言 | 记录 `discoverySource` 分别为 PATH/常见位置/用户路径/扩展 Detector；无硬编码品牌清单命中。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-004` (`Review_04`:83) | `DISC-004` | 夹具：1 个仅可执行的未知二进制、1 个完成版本+Adapter 探测但未跑验证的 CLI、1 个完成真实运行验证的 CLI。步骤：在资源列表与 Assignment Preflight 面板分别检查状态与可选性。 | 预期以"可验证持久化/运行时证据"列为断言 | 三记录状态分别为 `Discovered`/`Capability Detected`/`Executable`；Preflight 仅列出 `Executable`；服务端拒绝非 Executable 资源 ID。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-005` (`Review_04`:84) | `DISC-005` | 夹具：1 个真实 CLI。步骤：打开资源详情，逐项核对名称、绝对路径、版本、来源、Adapter、协议、能力、认证、健康、最近检查时间；对比 `which`/`--version` 与 Adapter 输出。 | 预期以"可验证持久化/运行时证据"列为断言 | 详情各字段与本机实测一致；`lastCheckedAt` 随重扫更新；无静态品牌表字段。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-006` (`Review_04`:85) | `DISC-006` | 夹具：1 个真实 CLI + 1 个手动路径；步骤：点击重新扫描；手动添加路径并填参数/工作目录；执行忽略→禁用→启用；触发诊断并重试探测。 | 预期以"可验证持久化/运行时证据"列为断言 | 每次操作有命令返回与审计事件；禁用项从新 Assignment 候选消失；手动添加项产生新 `Discovery Record` 并可重探测。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-007` (`Review_04`:86) | `DISC-007` | 夹具：1 个未知可执行文件（无 Adapter）。步骤：启动扫描，打开该资源详情，查看路径与探测失败原因；卸载后重启检查记录是否仍在。 | 预期以"可验证持久化/运行时证据"列为断言 | 记录保留且状态 `Unknown/Needs Adapter`；含 `failureReason`；不自动删除；无 Employee/Session 创建事件。；E2E:7 全字段按 §3 执行前提记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `DISC-008` (`Review_04`:87) | `DISC-008` | 夹具：注入 1 个扫描超时/崩溃的损坏二进制与 1 个不存在路径。步骤：启动客户端，等待扫描异常，直接进入工作台并打开 AI 组织页。 | 预期以"可验证持久化/运行时证据"列为断言 | 失败以资源项展示；工作台可进入；应用进程与 Daemon 未退出；失败事件入日志；其余 CLI 扫描继续完成。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RUN-001` (`Review_04`:88) | `RUN-001` | 夹具：运行本机 Runtime Daemon。步骤：打开 AI 组织→Runtime Nodes，查看本机节点身份、版本、健康与连接状态；停止 Daemon 后刷新，再重启。 | 预期以"可验证持久化/运行时证据"列为断言 | 状态来自 Daemon 心跳/探测事件；`runtimeNodeId`、协议版本、心跳时间持久化；离线后显示 Offline/Unknown。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RUN-002` (`Review_04`:89) | `RUN-002` | 夹具：本机至少 1 个真实 CLI 与 1 份 Capability Snapshot。步骤：打开 Runtime Node 资源列表与详情，下钻 Agent Installation 与能力快照。 | 预期以"可验证持久化/运行时证据"列为断言 | 列表按稳定 ID 引用安装与快照；可追溯 OS、Host 版本、Adapter 版本与证据 ID。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RUN-003` (`Review_04`:90) | `RUN-003` | 夹具：1 个正在运行的真实 Attempt（由 06 创建）。步骤：在 Runtime Node 详情查看 Process/PTY/Workspace/活动 Session 摘要；导出诊断视图。 | 预期以"可验证持久化/运行时证据"列为断言 | 摘要为 06 Session/Attempt 只读投影（含 ID）；不暴露环境变量、Token、私有推理链；关闭 Tab 不影响运行。；E2E:7 全字段按 §3 执行前提记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `RUN-004` (`Review_04`:91) | `RUN-004` | 夹具：注入 Adapter 超时与 Daemon 断连。步骤：点击 Runtime 诊断、健康检查、重连，查看错误层级定位。 | 预期以"可验证持久化/运行时证据"列为断言 | 错误分别标记 Runtime/Adapter/Host 层；重连后产生对账事件；无虚假 Online。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-001` (`Review_04`:92) | `ADP-001` | 夹具：分别准备 Native Structured、ACP、Terminal 三类接入的测试 CLI/模拟协议端点（真实 CLI 待 P0-C）。步骤：对三类安装逐一执行探测与受限启动。 | 预期以"可验证持久化/运行时证据"列为断言 | Adapter Profile 记录 `adapterType`；业务层仅读能力契约，无按品牌分支的启动代码。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-002` (`Review_04`:93) | `ADP-002` | 夹具：1 个真实 CLI + 1 个版本探测失败项。步骤：执行 Adapter 发现/识别、版本探测、健康检查、能力快照生成。 | 预期以"可验证持久化/运行时证据"列为断言 | 识别失败项不生成能力快照；`Adapter Profile` 含版本与探测结果；未验证能力不标 Supported。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-003` (`Review_04`:94) | `ADP-003` | 夹具：1 个真实 CLI。步骤：在兼容矩阵逐项检查 15 项能力（含 `terminalBackedChat`、`surfaceSwitch` 枚举）的支持状态与证据状态。 | 预期以"可验证持久化/运行时证据"列为断言 | 15 项均有独立状态；无实测证据项为 `NOT_TESTED`；不得整体标 Supported。；E2E:7 全字段按 §3 执行前提记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-004` (`Review_04`:95) | `ADP-004` | 夹具：1 个可产生公开工具/文件事件的真实 CLI。步骤：运行受限任务，查看事件流映射。 | 预期以"可验证持久化/运行时证据"列为断言 | 统一事件保留来源 Adapter、原始关联 ID、Attempt ID；无私有推理链采集。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-005` (`Review_04`:96) | `ADP-005` | 夹具：仅有 Terminal 接入能力的 CLI。步骤：通过该 CLI 执行一次受限交互并查看能力矩阵。 | 预期以"可验证持久化/运行时证据"列为断言 | `terminal=true`；`transcript/resume/permissionRequests` 等为 `UNSUPPORTED` 或 `NOT_TESTED`；UI 禁用对应按钮并说明原因。；E2E:7 全字段按 §3 执行前提记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-006` (`Review_04`:97) | `ADP-006` | 夹具：启动后注入超时、取消、断连。步骤：触发取消/等待超时，检查子进程与 PTY 资源。 | 预期以"可验证持久化/运行时证据"列为断言 | 错误分类明确；`terminate` 返回 `terminated/not-found/unknown` 与进程树退出证明（`ARCH` §4.2 L477）；无遗留进程。；E2E:7 全字段按 §3 执行前提记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `ADP-007` (`Review_04`:98) | `ADP-007` | 夹具：至少 2 种不同 Host×OS×版本×Adapter 组合（含 1 个不支持组合）。步骤：逐项执行真实运行验证并导出兼容矩阵。 | 预期以"可验证持久化/运行时证据"列为断言 | 每格绑定 `Verification Evidence` ID、环境、用例、结果、时间、证据；区分 PASS/FAIL/BLOCKED/NOT_TESTED/UNSUPPORTED；无实测不得 PASS。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `RT-REQ-001` (`Review_04`:99) | `RT-REQ-001` | 夹具：空记录 + 新增/升级/移除 CLI。步骤：首次全量扫描→重启增量扫描。 | 预期以"可验证持久化/运行时证据"列为断言 | 全量/增量 `ScanID` 分开；历史安装/版本记录可查；无重复实体。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-002` (`Review_04`:100) | `RT-REQ-002` | 夹具：1 个正常 CLI + 1 个损坏 CLI + 1 个超时 CLI。步骤：启动扫描并观察进度、取消后重试。 | 预期以"可验证持久化/运行时证据"列为断言 | 进度事件含来源/发现数/失败数；单条失败不影响其他资源；取消/重试状态持久化。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-003` (`Review_04`:101) | `RT-REQ-003` | 夹具：自定义目录可执行文件；准备越权路径与 symlink 越界各 1 个。步骤：添加路径、参数、工作目录、Detector 配置；再提交两类非法输入。 | 预期以"可验证持久化/运行时证据"列为断言 | 合法项持久化并可重探测；非法输入被服务端拒绝并给出错误码；无越权执行。；E2E:7 全字段按 §3 执行前提记录 | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-004` (`Review_04`:102) | `RT-REQ-004` | 夹具：1 个真实 CLI。步骤：打开详情核对来源、绝对路径、版本、签名/可信度（若可得）、Adapter、协议、认证、健康、最近检测时间。 | 预期以"可验证持久化/运行时证据"列为断言 | 各字段来源于实际探测；签名不可得时明确显示「不可用」而非伪造值；审计记录查看操作。；E2E:7 全字段按 §3 执行前提记录 | NR-11 / NR-14：旧 SHA PASS 不得用于新版本，并发修改报 VERSION_CONFLICT；NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-005` (`Review_04`:103) | `RT-REQ-005` | 夹具：1 个真实 CLI。步骤：打开能力矩阵核对全部 15 项能力维度与 `surfaceSwitch` 取值。 | 预期以"可验证持久化/运行时证据"列为断言 | 能力字典与 `ARCH` §5.1 L294/L553 完全一致（含 `terminalBackedChat`）；每项独立状态。；E2E:7 全字段按 §3 执行前提记录 | NR-02 / PM-NEG-08：Prepared Assignment 与无 Assignment Chat 零 Session/CLI 进程；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-006` (`Review_04`:104) | `RT-REQ-006` | 夹具：1 个仅自动探测项 + 1 个完成真实运行验证项。步骤：分别执行能力探测与真实运行验证，查看证据记录。 | 预期以"可验证持久化/运行时证据"列为断言 | 两类记录 `verificationMethod` 不同；真实验证项含环境、用例、结果、时间、证据哈希；自动探测项不得标 PASS。；E2E:7 全字段按 §3 执行前提记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |
| `RT-REQ-007` (`Review_04`:105) | `RT-REQ-007` | 夹具：1 个可用 CLI 与 1 个待禁用 CLI。步骤：禁用待禁用项→在 06 Assignment Preflight 打开候选列表→启用后重开。 | 预期以"可验证持久化/运行时证据"列为断言 | 禁用期间该项不出现在新 Assignment 候选；历史 Attempt 仍能追溯该安装 ID；启用事件入审计。；E2E:7 全字段按 §3 执行前提记录 | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `RT-REQ-008` (`Review_04`:106) | `RT-REQ-008` | 夹具：Daemon 正常→降级→离线→状态未知四种注入。步骤：查看 Runtime Health 与进程/PTY/磁盘/Workspace/Adapter 诊断。 | 预期以"可验证持久化/运行时证据"列为断言 | 四种健康态可区分且与 `ARCH` §4.3 L490 对账态映射；诊断包脱敏；不显示虚假 Online/Running。；E2E:7 全字段按 §3 执行前提记录 | NR-07 / PM-NEG-11：Discovered≠Executable，未知/损坏 CLI 不得进入 Preflight；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-07 / NR-13 / PM-NEG-05 / PM-NEG-11] | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested（依赖未解锁）/ 证据 BLOCKED；**PASS=0** |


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
| `## 5.1 启动流程与本机 Agent CLI Discovery` | `#### 4.1.1 启动流程与本机 Agent CLI Discovery` | 消除误拼 `## 5.x` 嵌入 `### 4.1` 的拼接 |
| `### 5.6.2 Runtime Resource Management` | `#### 4.1.2 Runtime Resource Management` | 连续编号 |
| `### 5.6.3 Agent Adapter` | `#### 4.1.3 Agent Adapter` | 连续编号 |
| `### 4.2～4.8` 通用模板段 | `### 4.2～4.8` 统一引用四项全局规格 + 本模块特有补充 | 不另立第二套口径 |
| `### 6.2 重点模块验收场景` | `### 6.2 可执行验收场景（真实桌面客户端）` | 逐 P0 可执行用例替换 |

**废弃声明：** 原 XX-AT-01–10 已废弃；保留全部 `DISC-*`、`RUN-*`、`ADP-*`、`RT-REQ-001～010` 需求 ID 不变，不删需求、不编造 ID。

**模块 PRD 结束。**
