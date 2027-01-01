# Maestro 需求追踪矩阵 v1.0（G0.3-2 收敛修订稿 · 可直接替换基线 MATRIX）

> **替换目标**：`D:/WWW/maestro/docs/Maestro_PRD_System_v1.0/02_Traceability_and_Acceptance/Maestro_Requirements_Traceability_Matrix_v1.0.md`（下称 `MATRIX`，原 §1 L3–L16、§2 L18–L35、§3 L37–L50、§4 L52–L67）。本稿为 G0.3-2 只读修订稿，**未改写**原 MATRIX、E2E、L0、11 份 L1、原型、架构或线上知识库。
> **依据**：`Decision_Record_v1.0.md`（SIGNED，XDR-01～24、S0/S1/S2/S3）；`g0_3/specs/` 四项全局规格 v1.0；`g0_2/Updated_Traceability_Matrix.md` §1–§5、`Release_Readiness.md` §2.2/§4；`g0_1/Traceability_Changes_01..11.md` 与 `Review_01..11`；基线 `L0`、`MATRIX`、`E2E`、11 份 L1。
> **权威映射**：`g0_3/Integration/ID_Authority_Mapping_v1.0.md`（唯一权威 ID、消歧 59 条、无重复 ID 校验）；**L0 决策变更数 0**（`Decision_Record:5,42`）。
> **能力状态硬规则**：能力支持状态 `Supported / Unsupported / Not Tested` × 证据状态 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；全部目标能力 **`NOT_TESTED / BLOCKED`，`PASS = 0`**；原型模拟 `UNSUPPORTED`；Contract-POC 仅「策略契约验证 PASS」，不计真实能力 PASS（`Decision_Record:11,48`、`E2E:7,73–77`）。`PROPOSED / NOT_FROZEN` ID 须经产品评审冻结后方可计入 MVP 通过率（`Updated_Traceability_Matrix.md:5,148`）。

---

## 1. 模块级追踪（替换 `MATRIX` §1 L3–L16）

「唯一权威」＝唯一写入/生命周期归属；「协作」仅只读引用、命令调用或事件消费（`L0:344`、`L0:535`、`Global_Field_Dictionary:830`）。

| 模块 | L1 文件 | 一级导航/入口 | 关键业务对象与权威范围 | 唯一权威对象族 | MVP 主要迭代 | 依赖/协作模块 |
|---|---|---|---|---|---|---|
| 01 Maestro Workbench | `01_Maestro_Workbench_PRD_v1.0.md` | 工作台 | WorkspaceLayout（`schemaVersion/ownerId/scope`）、View Reference(`resourceRef`)、Tab/Pane、Focus/Selection、Dock/Inspector UI State、最近工作上下文（仅对象引用，不存运行状态） | O-77～O-78（`Global_Field_Dictionary:844`） | I1（壳） | 11（全局默认值）、02–11（业务对象引用） |
| 02 Work Center | `02_Work_Center_PRD_v1.0.md` | 工作中心 | Work Item、Work Item Revision、Work Task、Priority、Dependency、Acceptance Criteria、Execution Plan Initiation（不含 Runtime Snapshot）；`WC-CLAIM-001–006` 业务状态约束 | O-10～O-14（`:835`） | I3/I4/I5/I8 | 01/03/05/06/07/08/09/11 |
| 03 AI Organization | `03_AI_Organization_PRD_v1.0.md` | AI 组织 | Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member | O-01～O-09（`:834`） | I2 | 02/04/05/06/11/01 |
| 04 Agent & Runtime Management | `04_Agent_Runtime_Management_PRD_v1.0.md` | AI 组织/系统资源 | Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence | O-15～O-21（`:836`） | I0/I2/I5 | 03/06/11/01 |
| 05 Workflow Management | `05_Workflow_Management_PRD_v1.0.md` | 工作流 | Workflow Definition/Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy（模板级）；运行态 WFR-* 归 06 | O-22～O-27（`:837`） | I4 | 02/03/06/09/11 |
| 06 Agent Execution Management | `06_Agent_Execution_Management_PRD_v1.0.md` | 工作台/工作流运行/执行中心 | Execution Plan Runtime Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event；承接 `WFR-001–011` | O-28～O-35（`:838`） | I4/I5/I7/I8 | 02/03/04/05/07/08/09/11/01 |
| 07 Agent Collaboration Center | `07_Agent_Collaboration_Center_PRD_v1.0.md` | 工作台/全局 Inbox | Collaboration Room、Collaboration Message、Message Delivery、Inbox Item、Question、Handoff、Decision Gate、Approval Record | O-36～O-43（`:839`） | I6 | 02/05/06/09/10/11/01/03 |
| 08 Workspace & Git | `08_Workspace_and_Git_PRD_v1.0.md` | 工作台 Workspace Tree/项目上下文 | Project Repository Binding、Workspace、Git Worktree、Git Claim Record、Branch/Commit Reference、Git Operation Record；`WS-GIT-001–010` 唯一 Git 原子操作权威 | O-44～O-50（`:840`） | I3/I7/I8（I12） | 02（协作，L0-D14）/06/09/11/01/07 |
| 09 Code Review & Quality Governance | `09_Code_Review_and_Quality_Governance_PRD_v1.0.md` | 质量治理/Workbench Review | Review Context/Comment/Result、Test Plan/Run/Case/Report、Quality Gate/Result、Defect、Rework Cycle、Acceptance Record；写 `qualityResult`/`businessAcceptance` | O-51～O-62（`:841`） | I7 | 02/06/07/08/10/11/01 |
| 10 Knowledge Center | `10_Knowledge_Center_PRD_v1.0.md` | 知识中心 | Artifact 全局目录、Knowledge Space/Entry/Version、Source Reference、Tag/Taxonomy、Review/Expiry Metadata；`ART-008`/`KN-REQ-007` 归 10 | O-63～O-69（`:842`） | I7（基础目录）/I11（治理与检索） | 02（验收标准）/07（approvalRecordId）/09（质量证据登记）/11 |
| 11 System Settings | `11_System_Settings_PRD_v1.0.md` | 设置 | User/Organization Settings、Execution/Notification/Permission/Audit/Retention Policy、AuditRecord；`SET-REQ-002` 全局默认配置值 | O-70～O-76（`:843`） | I0–I8（基础）/I12（增强） | 全模块；03 授予、04 判定、06 快照、01 布局实例 |

---

## 2. L0 决策到模块追踪（替换 `MATRIX` §2 L18–L35）

依据 `L0 §14:479–499`（决策内容不变）、`Updated_Traceability_Matrix.md §1:14–30`、`Global_Field_Dictionary.md §4.1:832–845`。**L0-D14 明确标「主责 08 / 协作 02」**（`XDR-17`、`Decision_Record:33,62`）。

| L0 决策 | 主责 / 协作 | 权威条款（内容不变） | 对应需求 ID 族 | 迭代 | E2E 场景 | 必须验证的真实客户端证据（当前状态） |
|---|---|---|---|---|---|---|
| L0-D01 | 主责 04；协作 01/11 | 启动优先扫描本机 Agent CLI/Host；扫描失败不阻塞 | `DISC-001–008`、`RT-REQ-001–008/011/012/015`（04）；`SET-REQ-007`（11） | I0/I2/I5 | E2E-01、E2E-19 | 真实桌面启动录屏 + `ScanID` 与失败项事件 + 损坏二进制注入仍可进入工作台 + 无 Employee/Session 表新增（`NOT_TESTED`） |
| L0-D02 | 主责 03；协作 04/06/01 | Employee Profile 不绑定 CLI、Runtime、Team 或 Session | `EMP-003/008`、`ORG-REQ-012`、`ORG-REQ-011`、`RT-REQ-014` | I2 | E2E-02、E2E-03 | 真实客户端新建员工表单/API/数据库 Schema 断言无 `cli_id/runtime_id/session_id/team_id/workflow_id` + 多 Team Member 关系（`BLOCKED`：原型一致性 FAIL，生产 `NOT_TESTED`） |
| L0-D03 | 主责 06；协作 04/08 | CLI/Runtime 只在执行分配时绑定 | `ASN-001–010`、`RT-REQ-011/013`、`EX-REQ-003/019` | I5 | E2E-06、E2E-01 | Assignment Locked 快照含 `agentInstallationId+cliFingerprint+adapterVersion+capabilitySnapshotVersion`，Preflight 仅列 `Executable` 且所需能力具备实测 PASS 证据（`BLOCKED`） |
| L0-D04 | 主责 02；协作 01/05/06/07/08/09 | Work Item 是需求和执行的顶层业务对象 | `WORK-001–022`、`WC-REQ-001–016` | I3→I8 | E2E-03、E2E-04、E2E-15、E2E-16 | 从 Work Item 创建到三态交付的单一 `workItemId` 关联链、Revision 与事件导出（`NOT_TESTED`） |
| L0-D05 | 主责 02；协作 03/05 | 新 Work Item 可选已有或新建 Team 与 Workflow，四种组合均支持 | `WORK-012–019`、`WC-REQ-003/004/013` | I3（入口）/I4（匹配与预检）/I5（执行） | E2E-03、E2E-04 | 四组合逐项真实客户端建单/独立保存/版本引用/失败回滚，模板 JSON 无 `teamId`（`NOT_TESTED`） |
| L0-D06 | 主责 03、05（各自定义）；协作 02/06 | Team 与 Workflow 独立复用、独立版本化 | `TEAM-001–008`、`ORG-REQ-006`、`WF-001–010`、`WF-REQ-013/015/020` | I2/I4 | E2E-02、E2E-03、E2E-04 | 独立编辑发布、旧 Work Item 使用旧版本快照、架构 `ARCH:91` 表述修订后无 `team.workflow_template_id`（`BLOCKED`） |
| L0-D07 | 主责 05（定义）、03（资格查询）；协作 02/06 | Workflow Node 声明 Role Requirement，不直接绑定 Employee/CLI | `WF-003/006`、`WF-REQ-014/015`、`ORG-REQ-011`、`WC-REQ-013` | I4 | E2E-04、E2E-11 | 导出模板 JSON/数据库断言无 `employeeId/cliId/agentInstallationId` + 候选解释与缺口证据（`BLOCKED`） |
| L0-D08 | 主责 06；协作 01/02/03/04 | Session 按需创建/唤醒，不因 Workflow Start 批量创建 | `SES-001–013`、`ASN-001–010`、`EX-REQ-018/019`、`WB-REQ-017`、`WC-REQ-016` | I5 | E2E-05、E2E-06 | Prepared Assignment 前后 Session/Binding 表计数=0、无 Host Agent 进程、仅 LaunchAttempt 时创建（`BLOCKED`） |
| L0-D09 | 主责 06；协作 04 | Maestro Session 与 Provider Session 分离并持久化映射 | `SES-002/003/005`、`EX-REQ-016`、`RT-REQ-016` | I5/I7 | E2E-07、E2E-09 | 逻辑 ID 稳定 + 多 Provider Binding 追加历史 + 换 CLI 不复用不兼容 Provider Session ID（`BLOCKED`） |
| L0-D10 | 主责 07；协作 06/01 | Collaboration Room 与 Employee Session 分离 | `COL-001–008`、`COL-REQ-011/014/015`、`INB-001–007`、`HOF-001–006` | I6 | E2E-09、E2E-10 | 一个 Work Item Room 对应多个独立 Session、打开 Room 无 Host 进程、无私有 Transcript 复制（`BLOCKED`） |
| L0-D11 | 主责 06；协作 05/08 | Execution Assignment、Attempt、Session 是独立层级 | `ASN-001–010`、`SES-001–013`、`EX-REQ-013–017/020`、`WFR-001–011`（迁入 06） | I4/I5/I7 | E2E-06、E2E-07、E2E-08、E2E-12 | 多次 Attempt 历史 + `fenceToken/previousAttemptId` + 迟到事件只入历史（`BLOCKED`） |
| L0-D12 | 主责 06（`executionOutcome`）、09（`qualityResult`/`businessAcceptance`）；协作 02/05/08 | 执行、质量、业务接受三维分离 | `EX-REQ-018`、`QG-REQ-008/009/012`、`QLT-008`、`WS-GIT-005/006/007`、`WC-CLAIM-001–006` | I7/I8 | E2E-15、E2E-16 | Agent 成功但测试失败、测试通过但待人类签收的两阶段持久化状态与事件；禁止合并 `completed`（`BLOCKED`） |
| L0-D13 | 主责 01；协作 02–11 | 七个一级导航与现有 Workbench 交互框架保持一致；能力不受原型入口限制 | `WB-REQ-001–021` | I1（壳）/I7（扩展） | E2E-17、E2E-05、E2E-18、E2E-19 | 7 导航联动矩阵、双 Pane/Tab/Inspector/Dock 重启恢复、原型禁用台账、无 Mock 计 PASS（`NOT_TESTED`） |
| L0-D14 | **主责 08（Git 原子操作与远端 main 推送/清理）/ 协作 02（Work Task 业务状态约束与门禁）** | Git Claim 必须先在 main 将 claimed 状态推到远端，成功后才创建功能分支 | `WS-GIT-001–010`（08 唯一）、`WC-CLAIM-001–006`（02）、`WS-REQ-011/015/016/017/019/020/021` | I3/I7/I8 | E2E-13、E2E-14 | 双 Clone 同时 Claim、仅先推远端 main 方获胜、remote main 状态文件推送事件、失败方不得建分支、Completed 推送后清理（`BLOCKED`：本地 bare remote POC 仅策略契约验证 PASS） |
| L0-D15 | 主责 全模块；11（证据与策略基线） | 所有迭代任务均需真实客户端操作验证并形成证据 | 各模块逐 P0 Case ID（见 §5.2）、`SET-REQ-011/012/014/016` | I0–I8 | E2E-01～E2E-20 | 逐用例绑定 `E2E:7` 11 项证据字段 + 构建 SHA/录屏/事件；**当前无一项 PASS** |

> **L0-D14 文字同步**：见 `g0_3/Integration/L0_D14_Annotation_Patch.md`；仅「主责/协作」标注与 XDR-12 时序措辞同步，L0 决策内容不变，决策变更数 0。

---

## 3. 全量需求登记（替换 `MATRIX` §3 L37–L50）

现行 `MATRIX:40–50` 仅索引 L1 §4.2 的 112 条，漏登至少 146 条继承 P0（实际 §4.1 唯一 199 条、其中 P0 **180 条**；`Release_Readiness.md:16`、`L0:23`、`MATRIX:2`）。下表全量登记 **423 唯一 ID**，覆盖继承 P0/P1、现行新增 P0/P1、G0.3 新增/改名 P0/P1 与旧→新 ID 映射；`PROPOSED / NOT_FROZEN` 不等同已冻结/已实现。

### 3.1 按模块全量统计（旧→新对照见 §3.3 与 `ID_Authority_Mapping_v1.0.md §3`）

| 模块 | 继承 §4.1 唯一（P0/P1） | 现行 §4.2（P0/P1） | G0.3 新增/改名（P0/P1） | 全量唯一 ID | 权威对象族 |
|---|---|---|---|---|---|
| 01 | 0（0/0） | 12（10/2） | 11（8/3） | **23** | O-77～O-78 |
| 02 | 25（24/1） | 10（8/2） | 12（12/0） | **47** | O-10～O-14 |
| 03 | 23（19/4） | 10（7/3） | 9（9/0） | **42** | O-01～O-09 |
| 04 | 22（19/3） | 10（8/2） | 10（8/2） | **42** | O-15～O-21 |
| 05 | 21（19/2） | 10（8/2） | 10（9/1） | **41** | O-22～O-27 |
| 06 | 32（30/2） | 12（11/1） | 8（8/0） | **52** | O-28～O-35（含迁入 WFR） |
| 07 | 26（25/1） | 10（8/2） | 11（11/0） | **47** | O-36～O-43 |
| 08 | 10（9/1） | 10（9/1） | 22（22/0） | **42** | O-44～O-50 |
| 09 | 18（16/2） | 10（9/1） | 8（8/0） | **36** | O-51～O-62 |
| 10 | 5（3/2） | 10（5/5） | 5（5/0） | **20** | O-63～O-69（ART-008 迁入） |
| 11 | 7（6/1） | 10（9/1） | 6（6/0） | **23** | O-70～O-76 |
| **合计** | **189（170/19）** | **114（92/22）** | **112（106/6）** | **415** | O-01～O-78 |

> 核对：基线 `199 唯一继承 + 112 现行新增 = 311 唯一`（`g0_1/g0_2` 与 L1 §4.1/§4.2 逐行核对）；G0.3 收敛新增/改名 112（P0 103 / P1 9），全量 **423 唯一**（P0 373 / P1 50）。其中 02/08 `GIT-001..010` 重复仅计一次（权威归 08 `WS-GIT-001..010`），`ART-008` 权威归 10 `KN-REQ-007`。

### 3.2 逐模块全量 ID 登记表（423 条，含处置与证据状态）

列说明：`处置/状态` 中「历史别名」「移动」「改名」的 ID 不再作为独立权威主键重复验收；「保留」为基线权威 ID；「新增 PROPOSED / NOT_FROZEN」须产品评审冻结。E2E 列仅使用 `E2E:11–69` 现有 **E2E-01～E2E-20**（不编造编号）。

#### 模块 01 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `WB-REQ-001` | P0 | 保留 | 应用启动恢复上次有效布局和最后访问上下文；无效资源引用应降级为空视图并保留其余布局。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-002` | P0 | 保留 | 支持打开视图时选择目标 Pane；若 Pane 已最大化，应明确是加入隐藏 Pane 还是恢复双 Pane。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-003` | P0 | 保留 | 支持 Tab 资源定位和跨导航回跳；打开同一 resourceId 的策略应配置为复用已有 Tab 或新开 Tab。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-004` | P0 | 保留 | Tab 关闭前对未保存编辑内容执行确认；关闭只影响视图，不终止会话或工作流。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-005` | P0 | 保留 | 支持 Inspector 对 Work Item、Node Run、Employee、Assignment、At… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-006` | P0 | 保留 | Dock 可聚合 Terminal、Runtime Events、Agent Inbox、Test Output… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-007` | P0 | 保留 | 全局搜索/命令面板需按用户权限检索并支持跳转 Work Item、Employee、Workflow、Artif… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-008` | P0 | 保留 | 提供布局默认值、重置、保存命名布局和项目级布局偏好；布局 schema 需要版本升级策略。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-009` | P1 | 保留 | 支持可配置多层 Split、Pane 拖放、跨窗口/显示器和布局模板共享。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-010` | P1 | 保留 | 支持最近访问、收藏视图、快捷键自定义和工作区快速切换。 | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | UI Layout 字段白名单与业务状态隔离：仅持久化布局与视图引用/UI 状态，禁止写入或由布局派生 Maes… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | WorkspaceLayout Schema Version、迁移、失效引用降级与权限重校验：每记录带 sche… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 视图引用模型与跨导航定位：WorkspaceTab{tabId,viewType,resourceRef{obj… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | Global App Bar 与组织切换联动契约：组织/面包屑/通知/Runtime 状态/CLI 数量均来自真… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 7 个一级导航 × 壳区域联动矩阵与 Tree 目标交互规格：逐导航定义 Tree 数据源、Context He… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | 跨模块命令/事件契约清单与幂等：明确 openView/locateResource/saveWorkspace… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | 原型模拟行为禁用台账与真实能力状态标注：逐条登记原型 L151/L207/L239/L257/L266/L284… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-05、E2E-07 | NOT_TESTED |
| `WB-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 关闭应用窗口与 Daemon 分离及运行中 Attempt 交互处理：区分关闭工作台/Tab/Dock/Insp… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-019` | P1 | 新增 PROPOSED / NOT_FROZEN | 窄屏响应式、键盘替代拖拽与无障碍规格：视口自适应与用户显式布局状态优先级、单列 applyShellLayout… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-020` | P1 | 新增 PROPOSED / NOT_FROZEN | Dock 单 Tab 故障隔离与订阅幂等：Terminal/Runtime Events/Agent Inbox… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |
| `WB-REQ-021` | P1 | 新增 PROPOSED / NOT_FROZEN | 扩展 Inspector 对象类型：Defect、Approval、Artifact、Runtime Node、… | **01** | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | NOT_TESTED |

#### 模块 02 全量需求登记

> 02 内重复表 `GIT-001..010`（`02:136–145`）已按 `XDR-17` 删除；其历史别名随唯一权威 `WS-GIT-001..010` 登记于模块 08，02 仅保留 `WC-CLAIM-001–006`。

| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `TASK-001` | P0 | 保留 | 创建、编辑、删除/取消、查看 Work Task | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `TASK-002` | P0 | 保留 | 任务支持依赖、前置、后置、阻塞关系 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `TASK-003` | P0 | 保留 | Board 展示 To Do、Ready、In Progress、Blocked、In Review、Done … | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `TASK-004` | P0 | 保留 | 支持任务优先级、标签、估计信息、负责人和计划日期 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `TASK-005` | P0 | 保留 | 状态更新有历史、操作者和时间 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `TASK-006` | P0 | 保留 | 任务与 Node Run、Assignment、Attempt 关联 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-001` | P0 | 新增 PROPOSED / NOT_FROZEN | 仅当远端 main 成功推送 Claimed 后，Work Task 业务状态才转为 Claimed；推送失败保… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-002` | P0 | 新增 PROPOSED / NOT_FROZEN | 单执行者排他：当前任务未完成、main Completed 未同步且分支/Worktree 未清理前，不得领取下… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-003` | P0 | 新增 PROPOSED / NOT_FROZEN | 验证门禁：自测、独立审查、自动化测试与真实桌面客户端验证未全部 PASS 前，禁止标记任务可完成/Complet… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-004` | P0 | 新增 PROPOSED / NOT_FROZEN | 合入 main 并在 main 推送 Completed 后，Work Task 业务状态才置 Complete… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-005` | P0 | 新增 PROPOSED / NOT_FROZEN | Claimed/Completed 与 Work Task 看板状态机的合法转换与冲突拒绝，防止看板与 Git … | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-006` | P0 | 新增 PROPOSED / NOT_FROZEN | 按 Task ID 提供业务状态变更历史，与 08 Git 操作日志按 Correlation ID 对账，可还… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | NOT_TESTED / BLOCKED |
| `WC-REQ-001` | P0 | 保留 | Work Item 草稿允许不完整保存；确认执行前必须补全标题、目标、项目上下文或明确无项目策略、验收条件。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-002` | P0 | 保留 | 支持父子 Work Item/关联工作项，但需要区分拆分、阻塞、重复、依赖和关联关系。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-003` | P0 | 保留 | Execution Plan Wizard 需逐节点列出 Role Requirement、候选员工、资格证据、… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-004` | P0 | 保留 | 预检结果按 Blocker/Warning/Pass 分类，并提供定位到字段、节点或资源的修复动作。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-005` | P0 | 保留 | Work Item 可关联 PRD、设计、代码库、迭代、外部 Issue ID 和附件 Artifact。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-006` | P0 | 保留 | 状态看板提供 To Do/Ready/In Progress/Blocked/In Review/Done/Ca… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-007` | P0 | 保留 | 我的待办汇总任务、审批、问题回复、Handoff 接收和阻塞处理；每项都能跳转来源对象。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-008` | P0 | 保留 | 支持 Work Item Revision 比较、差异摘要、修改人/时间和执行中变更影响提示。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-009` | P1 | 保留 | 提供模板化需求表单、AI 辅助任务拆解和执行方案推荐，但 AI 建议必须由用户确认后生效。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-010` | P1 | 保留 | 支持跨项目组合工作项、里程碑和交付包视图。 | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 确认执行方案仅创建 Work Item Revision、Team/Workflow Snapshot 与 Ex… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 用户显式启动 Execution Plan 后才创建 Workflow Run；02 发起命令并消费 Run 引… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 定义 Role Requirement → Employee Qualification → Team Memb… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 定义方案级预检 Blocker/Warning/Pass 判定口径与定位到字段/节点/资源的修复动作；与 06 … | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | Work Item/Work Task 领域状态机服务端强制校验、看板列映射与 Claimed/Complete… | **02** | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | NOT_TESTED / BLOCKED |
| `WC-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | 准备阶段「零 Session/进程」可验证口径：Maestro Session、Provider Session… | **02** | I3/I4/I5/I8 | E2E-05、E2E-07 | NOT_TESTED / BLOCKED |
| `WORK-001` | P0 | 保留 | 提供 Work Item 看板和列表视图 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-002` | P0 | 保留 | 支持按 Project、状态、类型、优先级、负责人、Team、Workflow、阻塞状态筛选 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-003` | P0 | 保留 | 支持排序、分组、搜索和分页/虚拟滚动 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-004` | P0 | 保留 | 提供我的待办、待审批、待回复、阻塞项和异常执行入口 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-005` | P0 | 保留 | 工作项状态以合法状态机变更 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-010` | P0 | 保留 | 创建 Work Item，字段包含标题、类型、背景、目标、范围、约束、优先级、Project、附件和验收标准 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-011` | P0 | 保留 | Work Item 类型至少支持 Requirement/Feature/Bug/Technical Impro… | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-012` | P0 | 保留 | 可选择已有 Team 和已有 Workflow | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-013` | P0 | 保留 | 可新建 Team、复用 Workflow | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-014` | P0 | 保留 | 可复用 Team、新建 Workflow | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-015` | P0 | 保留 | 可同时新建 Team 和 Workflow | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-016` | P0 | 保留 | 系统根据 Workflow Node 的 Role Requirement 与 Team Member 资格生成… | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-017` | P0 | 保留 | 唯一合格候选人可建议预选；多个候选需展示排序理由并允许人工调整 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-018` | P0 | 保留 | 缺少角色覆盖、必需输入或权限时阻止确认执行方案 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-019` | P0 | 保留 | 执行预检包括 Workflow DAG、Team 角色覆盖、输入材料、Repository/Workspace、… | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-020` | P0 | 历史别名 → WC-REQ-011 + WC-REQ-012 | 确认后创建 Work Item Revision、Team/Workflow Snapshot、Executio… | **02** | I3/I4/I5/I8 | E2E-13、E2E-14 | 历史别名（不重复验收） |
| `WORK-021` | P0 | 保留 | 创建/编辑 Work Item 与保存 Execution Plan 不创建 Employee Session … | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-022` | P0 | 保留 | Work Item 支持版本修订与变更说明 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | NOT_TESTED / BLOCKED |
| `WORK-023` | P1 | 历史别名 → WC-REQ-009 | 自动生成候选任务拆解和执行方案建议 | **02** | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 历史别名（不重复验收） |

#### 模块 03 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `EMP-001` | P0 | 保留 | 创建、编辑、启用、停用和查看 Employee Profile | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-002` | P0 | 保留 | Employee Profile 保存名称、头像/标识、介绍、职责、技能、角色资格、状态和并发策略 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-003` | P0 | 保留 | Employee Profile 不绑定 Agent CLI、Runtime、Team 或 Session | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-004` | P0 | 保留 | 员工可加入多个 Team | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-005` | P0 | 保留 | 展示员工参与的 Work Item、历史 Assignment、Attempt、Session 和产物 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-006` | P0 | 保留 | 同一 Employee 的前台写任务并发冲突可见 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-007` | P1 | 保留 | 员工工作负载、表现指标和容量管理 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `EMP-008` | P0 | 新增 PROPOSED / NOT_FROZEN | Employee 停用后对运行中 Assignment/Attempt 的策略（继续/暂停/改派）及审计（吸收 … | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-001` | P0 | 保留 | 创建、查看、编辑和归档 Organization | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-002` | P0 | 保留 | 组织概览展示项目、Team、Employee、Workflow、执行摘要 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-003` | P0 | 历史别名 → ORG-003a + ORG-003b | 管理 Human Member 与组织权限 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-003a` | P0 | 新增 PROPOSED / NOT_FROZEN | Human Member 生命周期（邀请/接受/停用/最后 Owner 保护） | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-003b` | P0 | 新增 PROPOSED / NOT_FROZEN | Human Member 权限授予、范围与生效校验 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-004` | P1 | 保留 | 部门/多层组织架构 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-005` | P0 | 新增 PROPOSED / NOT_FROZEN | 组织默认执行策略、资产归属与归档保护（吸收 ORG-REQ-001） | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-REQ-001` | P0 | 历史别名 → ORG-001 + ORG-005 | Organization 支持默认执行策略、成员权限、资产归属和归档保护；归档前检查活跃 Work Item/R… | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-002` | P0 | 历史别名 → ROLE-002 | Role 编辑器应包含职责、适用范围、技能、必需工具能力、输入契约、输出契约、质量标准、禁区和提示模板引用。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-003` | P0 | 历史别名 → EMP-003 + EMP-005 | Employee 详情展示角色资格、团队关系、参与的 Work Item、Assignment/Attempt/… | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-004` | P0 | 历史别名 → EMP-001 + EMP-008 | Employee 停用后不得被新的 Assignment 选中；已运行任务需按策略继续、暂停或改派。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-005` | P0 | 历史别名 → TEAM-003/005/008 | Team Editor 提供成员资格矩阵、角色覆盖、缺口提示、主备关系和容量/并发策略。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-006` | P0 | 保留 | Team/Role 的发布版本不可被运行中的 Execution Plan 追溯修改；编辑应生成新版本。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-REQ-007` | P0 | 历史别名 → ROLE-001 + TEAM-001 | 支持复制 Team/Role，并在复制时明确处理成员引用、权限和版本继承。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-008` | P1 | 历史别名 → ORG-004 | 支持部门/多层组织、组织单元负责人和策略继承。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-009` | P1 | 历史别名 → TEAM-007 | 支持跨 Team 联合执行同一 Work Item，并区分责任范围和协作权限。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-010` | P1 | 历史别名 → EMP-007 | 支持基于可追溯执行数据的工作负载/容量视图，不使用 Agent 自评分作为员工绩效单一依据。 | **03** | I2 | E2E-02、E2E-03、E2E-04 | 历史别名（不重复验收） |
| `ORG-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 资格映射链与候选解释契约：定义 Workflow Node Role Requirement → Employe… | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 领域对象冻结规格：冻结 7 类对象字段字典、状态机、权限矩阵与可测 NFR；显式禁止 Employee Prof… | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 原型交互纠偏与 UI-G 规格补齐：移除原型创建员工"所属团队"单选与 Assignment 写回 a.cli/… | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ORG-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 跨模块命令/查询/事件契约：发布组织与资格领域事件；提供只读资格查询与历史投影（EMP-005/ORG-REQ-… | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ROLE-001` | P0 | 保留 | 创建、编辑、复制、停用和查看 Role Definition | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ROLE-002` | P0 | 保留 | Role 描述职责、技能、必需能力、输入要求、输出契约和验收规则 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ROLE-003` | P0 | 保留 | 一个 Employee 可关联多个 Role Qualification | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ROLE-004` | P0 | 保留 | Role 支持版本或修订历史 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `ROLE-005` | P1 | 保留 | Role 模板库和组织级能力模型 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-001` | P0 | 保留 | 创建、编辑、复制、归档和复用 Team | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-002` | P0 | 保留 | Team 包含多个 Employee，可添加/移除成员 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-003` | P0 | 保留 | 每个 Team Member 可设置团队内 Role Qualification、优先级、主备标记和参与状态 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-004` | P0 | 保留 | Team 支持版本/快照 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-005` | P0 | 保留 | 展示 Team 的角色覆盖情况和缺口 | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-006` | P0 | 保留 | Team 不能固定绑定一个 Workflow 或 CLI | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-007` | P1 | 保留 | 多团队联合执行同一 Work Item | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |
| `TEAM-008` | P0 | 新增 PROPOSED / NOT_FROZEN | Team Member 容量/并发策略与 Team 级容量汇总（吸收 ORG-REQ-005 容量部分） | **03** | I2 | E2E-02、E2E-03、E2E-04 | BLOCKED / NOT_TESTED |

#### 模块 04 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `ADP-001` | P0 | 保留 | 支持 Native Structured Adapter、ACP Adapter、Terminal Adapte… | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-002` | P0 | 保留 | Adapter 支持发现/识别、版本探测、健康检查和能力快照 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-003` | P0 | 保留 | 能力至少包含 launch、streaming、structuredChat、terminal、terminal… | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-004` | P0 | 保留 | Agent 公开活动、工具事件和文件变化可映射为统一事件模型 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-005` | P0 | 保留 | 不支持结构化能力的 CLI 可用 Terminal Adapter 提供受限交互 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-006` | P0 | 保留 | Adapter 错误分类、取消、超时、断连和资源清理 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-007` | P0 | 保留 | 不同 Host/OS/版本能力具有实测证据 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `ADP-008` | P1 | 保留 | 允许第三方扩展 Adapter/Detector | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-001` | P0 | 保留 | 应用首次启动自动触发本机 Agent CLI/Host 扫描 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-002` | P0 | 保留 | 后续启动执行增量扫描和健康检查 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-003` | P0 | 保留 | 支持通用发现机制，不限于硬编码固定清单 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-004` | P0 | 保留 | 区分发现、识别、连接、能力探测、验证和可执行状态 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-005` | P0 | 保留 | 展示 CLI 名称、路径、版本、来源、Adapter、协议、能力、认证、健康和最近检查时间 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-006` | P0 | 保留 | 支持重新扫描、手动添加路径、忽略/禁用和诊断 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-007` | P0 | 保留 | 未知 CLI 保留发现记录 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-008` | P0 | 保留 | 单个 CLI 扫描失败不阻塞应用启动 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `DISC-009` | P1 | 保留 | 支持远程 Runtime Node 的 Agent 资源目录 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-001` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 首次启动执行全量发现，后续启动执行增量扫描并保留历史安装/版本记录。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-002` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 扫描任务需显示进度、来源、发现数、失败数和取消/重试状态；单条失败不得中断其他资源扫描。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-003` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 允许用户添加可执行文件路径、指定参数、工作目录和检测器配置；输入需做路径/权限校验。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-004` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 资源详情展示来源、绝对路径、版本、签名/来源可信度（若可得）、Adapter、协议、认证、健康、最近检测时间。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-005` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 能力维度至少覆盖 launch、streaming、structuredChat、terminal、transc… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-006` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 能力测试记录区分自动探测与真实运行验证，并保留环境、测试用例、结果、时间和证据。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-007` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 支持忽略/禁用/启用资源；禁用资源不得出现在新 Assignment 的可选列表，但历史执行仍可追溯。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-008` | P0 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | Runtime Health 需区分 Online/Degraded/Offline/Unknown，并提供进程… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-009` | P1 | 保留（重定义） | 支持注册远程 Runtime Node 和多设备资源池，但需独立权限、心跳和凭证策略。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-010` | P1 | 历史别名 → DISC/RUN/ADP + RT-REQ-011–020 | 提供 Adapter/Detector 扩展机制和兼容性回归套件。 | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 历史别名（不重复验收） |
| `RT-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | Discovery 状态机与 Discovered≠Executable 服务端硬门禁：冻结 Discovere… | **04** | I0/I2/I5 | E2E-06 | NOT_TESTED / BLOCKED |
| `RT-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | Agent Installation 唯一键与增量对账/未知安装保留策略：(runtimeNodeId, abs… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | Verification Evidence 结构与双轴能力状态判据（支持状态 × 证据状态 PASS/FAIL/… | **04** | I0/I2/I5 | E2E-06 | NOT_TESTED / BLOCKED |
| `RT-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 7 个领域对象字段字典、Discovery/Health/Snapshot/Evidence 状态机、权限矩阵与… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 扫描非阻塞隔离、超时、取消与重试契约：Daemon 异步扫描不进入 UI 启动关键路径；单资源超时/崩溃隔离；进… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | Runtime Node 健康态 Online/Degraded/Offline/Unknown 与架构对账态 … | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | 04→06/11 命令与领域事件契约：DiscoverAgents、Heartbeat、ListExecutab… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 每项 P0 至少一条可执行验收用例（替换 RT-AT-01…10 模板），绑定真实桌面客户端、真实 CLI/故障… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-019` | P1 | 新增 PROPOSED / NOT_FROZEN | Adapter/Detector 兼容性回归套件（拆分自 RT-REQ-010），覆盖 Host×OS×版本×A… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RT-REQ-020` | P1 | 新增 PROPOSED / NOT_FROZEN | 第三方 Adapter/Detector 插件安全模型（拆分自 ADP-008/RT-REQ-010）：沙箱、签… | **04** | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | NOT_TESTED / BLOCKED |
| `RUN-001` | P0 | 保留 | 展示本机 Runtime Node 身份、版本、健康和连接状态 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `RUN-002` | P0 | 保留 | Runtime Node 资源列表显示 Agent Installation 和能力快照 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `RUN-003` | P0 | 保留 | 展示 Process、PTY、Workspace 和活动 Session 的运行摘要 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `RUN-004` | P0 | 保留 | 支持 Runtime 诊断、重连和健康检查 | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |
| `RUN-005` | P1 | 保留 | 注册和管理多个远程 Runtime Node | **04** | I0/I2/I5 | E2E-01、E2E-19 | NOT_TESTED / BLOCKED |

#### 模块 05 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `WF-001` | P0 | 保留 | 创建、编辑、复制、归档和复用 Workflow Template | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-002` | P0 | 保留 | Workflow 有 Draft、Published 等版本状态 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-003` | P0 | 保留 | Workflow Node 声明 Role Requirement、输入、输出、验收、超时和失败策略 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-004` | P0 | 保留 | Canvas 支持节点拖放、编辑、删除、移动、连线和布局调整 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-005` | P0 | 保留 | 支持节点依赖、串行、并行和汇合 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-006` | P0 | 保留 | 首批节点类型支持 Agent Task、Parallel Group、Review、Human Approval… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-007` | P0 | 保留 | 支持 Workflow 校验 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-008` | P0 | 保留 | 支持 Workflow Version 发布、复制和变更历史 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-009` | P0 | 保留 | Workflow Template 不绑定固定 Team、Employee 或 CLI | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-010` | P1 | 保留 | 更丰富的动态子流程、表达式和扩展节点 SDK | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-001` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | Workflow Editor 支持新建、编辑、复制、归档、导入/导出和版本比较。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-002` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | Canvas 节点需支持拖放、连线、删除、移动、缩放、自动布局、撤销/重做和保存状态。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-003` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 节点属性至少包含名称、类型、角色/执行契约、输入、输出、验收标准、超时、重试策略、失败出口和权限要求。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-004` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 首批节点类型包含 Agent Task、Parallel Group、Review、Human Approval… | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-005` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 静态校验检查未连接节点、不可达节点、无出口、环路、缺失 Role、输入/输出不匹配、缺失失败策略和无效分支。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-006` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 发布前展示影响摘要；更新模板时说明不改变已引用旧版本的运行实例。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-007` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 支持 Workflow 的默认变量、必需输入和输出映射，并在 Work Item Execution Plan … | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-008` | P0 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 提供从模板库创建、从现有 Workflow 复制、从 Work Item 临时新建三种来源。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-009` | P1 | 历史别名 → WF-001–010 + WF-REQ-011–020 | 支持子流程、动态分支、表达式、条件组和可扩展节点 SDK。 | **05**（承接 `WF-001–010 + WF-REQ-011–020`） | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-010` | P1 | 保留 | 支持模板市场/团队共享和 Workflow 使用数据分析。 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 定义 Workflow Policy 领域对象与字段（默认超时、重试、失败出口、reworkMaxCycles、… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 定义 Edge/Dependency 字段与 DAG 静态校验规则集（含 Parallel Group 子图展开… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | Published Version append-only 不可变保障与内容哈希；Execution Plan/… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 首批 7 类节点各自独立数据契约（Role Requirement、输入输出 schema、Artifact 版… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 模板定义/导入的静态解耦禁止校验：禁止 teamId、employeeId、cliId、agentInstall… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | 05→02/03/06/07/09 的命令与领域事件契约及载荷、Schema Version、幂等键、失败重放要… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | 冻结 05 的字段字典、封闭状态机、动作×范围×人类角色权限矩阵，以及待 I0 基线实测的性能/容量 NFR 清… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 导入模板的安全与解耦校验（非法字段、循环依赖、版本兼容、来源审计），与 DR-06 迭代归属联动 | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-019` | P1 | 新增 PROPOSED / NOT_FROZEN | Workflow Version 差异比较与发布前影响摘要（含被引用 Run 仍使用旧版本的显式说明） | **05** | I9/I10（P1） | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WF-REQ-020` | P0 | 新增 PROPOSED / NOT_FROZEN | 从 Work Item 临时新建 Workflow 的独立化规则：生成独立 Definition/Version… | **05** | I4 | E2E-03、E2E-04、E2E-11 | NOT_TESTED |
| `WFR-001` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 从 Work Item Execution Plan 创建 Workflow Run | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-002` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 节点依赖满足后自动进入 Ready | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-003` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 并行节点可并发执行，汇合节点等待全部必需输入 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-004` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 支持暂停、恢复、取消、重试和失败处理 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-005` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 支持人工审批节点 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-006` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 支持 Condition 分支 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-007` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 支持节点输入输出 Artifact 和结构化数据 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-008` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | Workflow Run/Node Run 在应用刷新或重启后可重建 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-009` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 节点失败、超时、取消、阻塞和未知结果有明确状态 | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-010` | P0 | 历史别名 → 06（EX-REQ-013–020 承接） | 每次节点真实执行都有 Attempt | **06** / 05（只读引用） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |
| `WFR-011` | P1 | 历史别名 → 06（EX-REQ-013–020 承接） | 事件触发流程、动态拆解和自动返工 | **06** / 05（只读引用） | I9/I10（P1） | E2E-03、E2E-04、E2E-11 | 历史别名（不重复验收） |

#### 模块 06 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `ASN-001` | P0 | 保留 | Node Run Ready 后进入 Assignment 准备流程 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-002` | P0 | 保留 | 分配面板展示候选 Employee、Role Match、占用状态和备选员工 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-003` | P0 | 保留 | 用户选择具体 Agent Installation、Runtime Node 和交互 Surface | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-004` | P0 | 保留 | Assignment 配置 Workspace、路径授权、输入 Artifact、工具权限和验收条件 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-005` | P0 | 历史别名 → EX-REQ-002 | 状态支持 Draft/Prepared/Preflight/Locked/Released 等阶段 | **06** | I4/I5/I7/I8 | E2E-06 | 历史别名（不重复验收） |
| `ASN-006` | P0 | 保留 | Prepared 阶段可调整 Employee、CLI、Runtime、Workspace 和权限 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-007` | P0 | 保留 | Start 前执行 Preflight，检查 CLI 健康、权限、路径、依赖、工作目录、Session 能力 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-008` | P0 | 历史别名 → EX-REQ-004 | Preflight 通过后锁定 Assignment，创建 Attempt 并派发 | **06** | I4/I5/I7/I8 | E2E-06 | 历史别名（不重复验收） |
| `ASN-009` | P0 | 保留 | Assignment 保存 Employee/CLI/Runtime/Workspace/Permission/… | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `ASN-010` | P0 | 保留 | 执行中允许有权限的用户暂停、取消、重新分配或补充指令 | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `EX-REQ-001` | P0 | 保留 | Node Run 状态机至少区分 Pending/Waiting Dependencies/Ready/Wait… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-002` | P0 | 保留 | Assignment 状态机至少区分 Draft/Prepared/Preflight/Blocked/Lock… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-003` | P0 | 保留 | Preflight 校验 Employee Active/Role Match/并发、CLI 可执行性、Runt… | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `EX-REQ-004` | P0 | 保留 | Start 命令必须幂等；重复点击、重试网络请求不得创建多个相同 Attempt。 | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-005` | P0 | 保留 | Session Manager 根据 Employee、Project/Work Item、安全上下文、CLI … | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-006` | P0 | 保留 | Session Lost/Provider Disconnect/Runtime Offline 时进入 Nee… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-007` | P0 | 保留 | 恢复流程先判断原 Host Resume 能力和绑定有效性；不满足时创建新 Attempt 并构造恢复上下文。 | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-008` | P0 | 保留 | Execution Center 展示每个 Employee 当前任务、阶段、最近公开活动、运行时间、资源、阻塞… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-009` | P0 | 保留 | 支持按权限暂停、恢复、取消、重试、补充指令、重新分配和人工接管；按钮状态由真实 Host 能力和领域状态决定。 | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-010` | P0 | 保留 | 执行结果提交前检查 Attempt 是否仍为有效 Fence；失效 Attempt 只能保存历史结果。 | **06** | I4/I5/I7/I8 | E2E-12 | BLOCKED / NOT_TESTED |
| `EX-REQ-011` | P0 | 保留 | 事件按游标补拉、去重、排序和关联对象；UI 断开重连不重复显示或丢失关键状态。 | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-012` | P1 | 拆分（保留 P1 高级调度） | 支持并发配额、队列优先级、资源成本/使用量估算和自动调度策略。 | **06**（承接 `EX-REQ-020`） | I9/I10（P1） | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | Execution Plan Runtime Snapshot 不可变：绑定 Work Item Revisio… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | Workflow Run 状态机与依赖/并行/汇合/暂停/恢复/取消规则，Node Run 从属关系明确 | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | Execution Attempt 独立实体：attemptId、attemptNumber、fenceToke… | **06** | I4/I5/I7/I8 | E2E-12 | BLOCKED / NOT_TESTED |
| `EX-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | Host Session Binding 追加历史：bindingId、maestroSessionId、pro… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | Execution Event envelope、持久化 Event Cursor、schemaVersion … | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 三态分离字段与下游解锁条件：06 只写 executionOutcome，qualityResult/busin… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `EX-REQ-019` | P0 | 新增 PROPOSED / NOT_FROZEN | Adapter 能力门控与能力状态口径：按 Adapter×OS×Host版本 逐项标 PASS/FAIL/BL… | **06** | I4/I5/I7/I8 | E2E-06 | BLOCKED / NOT_TESTED |
| `EX-REQ-020` | P0 | 新增 PROPOSED / NOT_FROZEN | 并行隔离与并发冲突裁决：同 Employee 多 Session/Worktree 隔离、排队/改派/阻塞策略（… | **06** | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | BLOCKED / NOT_TESTED |
| `OBS-001` | P0 | 保留 | 提供 Execution Center 汇总 Workflow Run、Node Run、Employee、CL… | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-002` | P0 | 保留 | 展示每个员工正在执行的任务、当前阶段、最近公开活动和阻塞原因 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-003` | P0 | 保留 | 展示执行时间线和状态变更 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-004` | P0 | 保留 | 日志/事件支持按 Project、Work Item、Workflow Run、Employee、Session… | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-005` | P0 | 保留 | 展示超时、退出码、断连、取消结果、权限请求和失败诊断 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-006` | P0 | 保留 | 应用刷新后可以恢复事件列表与当前状态 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-007` | P0 | 历史别名 → EX-REQ-010 | 旧 Attempt 事件不能覆盖当前 Attempt 状态 | **06** | I4/I5/I7/I8 | E2E-12 | 历史别名（不重复验收） |
| `OBS-008` | P0 | 保留 | 支持手动重试、恢复、重新分配和人工接管 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `OBS-009` | P1 | 保留 | 运行效率、成功率、失败原因、等待时长和资源使用统计 | **06** | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | BLOCKED / NOT_TESTED |
| `SES-001` | P0 | 保留 | 创建 Agent Task 时按需创建或唤醒 Employee Session | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-002` | P0 | 保留 | 持久化 Maestro Session ID 和 Provider Session Binding | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-003` | P0 | 保留 | 一个 Employee 可有多个不同 Work Item/Assignment 的独立 Session | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-004` | P0 | 保留 | Session 列表支持按 Employee、Project、Work Item、状态、Host 筛选 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-005` | P0 | 保留 | Session 状态至少表达 Creating、Running、Idle、Needs Input、Stopped… | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-006` | P0 | 保留 | 支持流式响应或终端输出 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-007` | P0 | 保留 | 展示公开工具调用、命令、文件变化和执行状态 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-008` | P0 | 保留 | 用户可向运行中的员工补充指令、暂停、恢复或取消（以 Host 能力为准） | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-009` | P0 | 保留 | 支持查看相关 Terminal、Diff、Artifact 和运行日志 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-010` | P0 | 保留 | Session/Host 中断时明确显示恢复能力和状态 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-011` | P0 | 保留 | 恢复/重启使用新的 Attempt 记录或明确恢复链路 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-012` | P0 | 保留 | 真实 Host 不支持 Resume 时，允许用 Artifact/摘要/事件重建新上下文 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |
| `SES-013` | P1 | 保留 | Session Fork、跨 Host 迁移和更丰富 Transcript 管理 | **06** | I4/I5/I7/I8 | E2E-05、E2E-07 | BLOCKED / NOT_TESTED |

#### 模块 07 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `COL-001` | P0 | 保留 | 每个 Work Item 可拥有独立 Collaboration Room | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-002` | P0 | 保留 | Room 时间线聚合人类、员工和系统的消息、问题、决策、评审、进度和交接 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-003` | P0 | 保留 | 每个 Employee 保持自己的 Session | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-004` | P0 | 保留 | 消息支持明确发送者、接收者、类型和关联 Work Item/Task/Attempt/Artifact | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-005` | P0 | 历史别名 → COL-REQ-005 | 支持 Question/Answer，回答可关联原问题 | **07** | I6 | E2E-09、E2E-10 | 历史别名（不重复验收） |
| `COL-006` | P0 | 保留 | 支持 Review Request/Result 和 Decision | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-007` | P0 | 保留 | 支持人类加入讨论、补充需求、确认决策和提出阻塞 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-008` | P0 | 保留 | 普通消息不会直接修改业务状态 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-001` | P0 | 保留 | Room 时间线支持按发送者、消息类型、Task、Attempt、Artifact 和时间筛选，并能定位关联执行… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-002` | P0 | 保留 | 消息类型至少支持 Discussion、Question、Answer、Progress、Review Requ… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-003` | P0 | 保留 | 消息投递采用稳定 Delivery ID 和幂等策略；重试不能重复生成业务任务。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-004` | P0 | 保留 | Inbox 支持优先级、待处理/已确认/处理中/已完成/失败/关闭，离线员工重新上线后可领取未处理项。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-005` | P0 | 保留 | Question 支持负责人、截止时间、回答、补充、关闭和重开；不因提问自动暂停整个 Workflow。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-006` | P0 | 保留 | Handoff 接收人可 Accept/Reject/Request Changes；每次决定记录原因和时间。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-007` | P0 | 拆分 | Gate 支持审批主体、所需证据、通过/拒绝/退回补充、超时和升级策略。 | **07**（承接 `COL-REQ-007a + COL-REQ-007b`） | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-008` | P0 | 保留 | 从 Room 创建的命令必须调用领域服务校验，不允许直接用普通文本覆盖任务状态。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-009` | P1 | 保留 | 支持跨 Work Item/Project 的协作链接，但需要明确授权和脱敏引用。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-010` | P1 | 保留 | 支持消息模板、Handoff 模板和协作效率统计。 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | Room 与 Employee Session 分离的数据主键与禁止条款（打开 Room 不创建 Host Se… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 逐收件人 MessageDelivery 状态机与稳定去重键 (messageId, recipientType… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 离线/未运行员工重新上线后领取未处理 Inbox；投递重试触发、退避、上限、重试耗尽转人工告警与恢复入口 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 结构化 Handoff 扩展字段（交接原因、未解决问题、是否需要接管 Workspace、当前 Attempt … | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 普通聊天文本与正式业务状态隔离：结构化命令白名单、拒绝语义、审计事件；所有快捷指令经 Core API 与领域服… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | Decision Gate 阻塞契约与解锁条件：绑定 workflowRunId/nodeRunId/polic… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | Approval Record 不可篡改字段与审计：approvalId/gateId/approverId/d… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 跨模块命令/事件契约：Inbox.DeliveryRequested/Acked/Failed、Handoff.… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-019` | P0 | 新增 PROPOSED / NOT_FROZEN | 8 个自有对象字段字典、状态枚举与转换表、权限矩阵、性能指标口径冻结（阈值 NOT_FROZEN 待 I0 设备… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-020` | P0 | 新增 PROPOSED / NOT_FROZEN | Question 完整生命周期（负责人、截止时间、回答、补充、关闭、重开）与负向约束：不写 NodeRun 等待… | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `COL-REQ-021` | P0 | 新增 PROPOSED / NOT_FROZEN | 原型交互 / 目标交互 / 纯演示三分表与页面级交互规格补全；原型内存模拟不得作为真实客户端验收证据 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `GATE-001` | P0 | 保留 | Question 与 Decision Gate 分离 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `GATE-002` | P0 | 保留 | Decision Gate 可要求人类确认/拒绝/补充信息 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `GATE-003` | P0 | 保留 | 审批记录包含审批人、内容、依据、时间和结果 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `GATE-004` | P0 | 保留 | 支持代码、架构、权限、高风险命令和最终交付等审批场景 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `GATE-005` | P1 | 保留 | 可配置审批策略和审批链 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `HOF-001` | P0 | 保留 | 员工可向其他 Employee/Role/Team 发起正式 Handoff | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `HOF-002` | P0 | 保留 | Handoff 至少包含目标、背景、已完成事项、未完成事项、决策、风险、输入 Artifact 和验收条件 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `HOF-003` | P0 | 历史别名 → COL-REQ-006 | 接收方可确认、拒绝或请求补充 | **07** | I6 | E2E-09、E2E-10 | 历史别名（不重复验收） |
| `HOF-004` | P0 | 保留 | 接收确认后才按规则创建后续 Assignment/Attempt | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `HOF-005` | P0 | 保留 | Handoff 关联来源员工/任务/Session/Attempt 和目标员工/任务/Role | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `HOF-006` | P0 | 保留 | Handoff 的输入/输出 Artifact 需可访问且版本明确 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-001` | P0 | 保留 | 每个 Employee 有待处理消息/任务 Inbox 视图 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-002` | P0 | 保留 | 支持发送、投递、接收确认、处理和关闭等独立状态 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-003` | P0 | 保留 | 离线/未运行员工重新上线后能够获取未处理 Inbox | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-004` | P0 | 保留 | 重复投递不得重复创建业务任务 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-005` | P0 | 保留 | 消息体支持 Artifact Reference，较大文件不直接塞入消息体 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-006` | P0 | 保留 | 默认限制跨 Workflow Run/Work Item 的消息访问 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |
| `INB-007` | P0 | 保留 | 用户可从全局或 Work Item 视图查看需自己处理的 Inbox 项 | **07** | I6 | E2E-09、E2E-10 | NOT_TESTED / BLOCKED |

#### 模块 08 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `GIT-001` | P0 | 历史别名 → WS-GIT-001 | 研发任务领取只能从主分支最新状态执行 | **08** / 02（协作）（承接 `WS-GIT-001`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-002` | P0 | 历史别名 → WS-GIT-002 | Claim 先将任务状态改为 Claimed 并推送远程 main | **08** / 02（协作）（承接 `WS-GIT-002`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-003` | P0 | 历史别名 → WS-GIT-003 | 多端并发领取同一任务时，只有远程 main 成功推送的一方获得 Claim | **08** / 02（协作）（承接 `WS-GIT-003`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-004` | P0 | 历史别名 → WS-GIT-004 | Claim 成功后才创建 Feature Branch / Worktree | **08** / 02（协作）（承接 `WS-GIT-004`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-005` | P0 | 历史别名 → WS-GIT-005 | 开发后必须执行自测、独立审查、自动化测试和真实客户端验证 | **08** / 02（协作）（承接 `WS-GIT-005`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-006` | P0 | 历史别名 → WS-GIT-006 | 全部验证通过后才能合入 main | **08** / 02（协作）（承接 `WS-GIT-006`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-007` | P0 | 历史别名 → WS-GIT-007 | 合并回 main 后，才在 main 更新任务为 Completed 并同步远端 | **08** / 02（协作）（承接 `WS-GIT-007`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-008` | P0 | 历史别名 → WS-GIT-008 | Completed 同步后才清理 Worktree/Feature Branch | **08** / 02（协作）（承接 `WS-GIT-008`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-009` | P0 | 历史别名 → WS-GIT-009 | 一个执行者在一个任务完成、清理和证据同步前不能领取下一个任务 | **08** / 02（协作）（承接 `WS-GIT-009`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-010` | P0 | 历史别名 → WS-GIT-010 | 领取、分支、提交、合并、完成标记和清理均有可查询记录 | **08** / 02（协作）（承接 `WS-GIT-010`） | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-001` | P0 | 保留 | 创建、编辑、归档和查看 Project | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-002` | P0 | 历史别名 → WS-REQ-001 | Project 可绑定一个或多个 Repository | **08**（承接 `WS-REQ-001`） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-003` | P0 | 保留 | Project Workspace 展示概览、Work Items、Repository、迭代、产物和团队执行情况 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-004` | P0 | 保留 | Workspace 可表示 Git Worktree 或普通工作目录 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-005` | P0 | 历史别名 → WS-REQ-002 | 展示 Workspace 状态、路径、Repository、Branch、Base SHA 和所属 Attempt | **08**（承接 `WS-REQ-002`） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-006` | P0 | 保留 | 默认每个代码执行 Attempt 使用独立 Worktree | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-007` | P0 | 历史别名 → WS-REQ-003 | Worktree 创建/删除异步执行并展示进度与错误 | **08**（承接 `WS-REQ-003`） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-008` | P0 | 保留 | 清理前检查未合并提交、脏工作区和进程占用 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-009` | P0 | 保留 | .env、凭证等 ignored 文件不得默认跨 Workspace 复制 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-010` | P1 | 历史别名 → WS-REQ-010 | 容器化/远程 Workspace Provider | **08**（承接 `WS-REQ-010`） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-001` | P0 | 改名（XDR-17） | 重命名自 GIT-001（08 Git 原子操作唯一权威）：研发任务领取只能从主分支最新状态执行 | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-002` | P0 | 改名（XDR-17） | 重命名自 GIT-002（08 Git 原子操作唯一权威）：Claim 先将任务状态改为 Claimed 并推送远程 main | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-003` | P0 | 改名（XDR-17） | 重命名自 GIT-003（08 Git 原子操作唯一权威）：多端并发领取同一任务时，只有远程 main 成功推送的一方获得 Claim | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-004` | P0 | 改名（XDR-17） | 重命名自 GIT-004（08 Git 原子操作唯一权威）：Claim 成功后才创建 Feature Branch / Worktree | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-005` | P0 | 改名（XDR-17） | 重命名自 GIT-005（08 Git 原子操作唯一权威）：开发后必须执行自测、独立审查、自动化测试和真实客户端验证 | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-006` | P0 | 改名（XDR-17） | 重命名自 GIT-006（08 Git 原子操作唯一权威）：全部验证通过后才能合入 main | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-007` | P0 | 改名（XDR-17） | 重命名自 GIT-007（08 Git 原子操作唯一权威）：合并回 main 后，才在 main 更新任务为 Completed 并同步远端 | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-008` | P0 | 改名（XDR-17） | 重命名自 GIT-008（08 Git 原子操作唯一权威）：Completed 同步后才清理 Worktree/Feature Branch | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-009` | P0 | 改名（XDR-17） | 重命名自 GIT-009（08 Git 原子操作唯一权威）：一个执行者在一个任务完成、清理和证据同步前不能领取下一个任务 | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-010` | P0 | 改名（XDR-17） | 重命名自 GIT-010（08 Git 原子操作唯一权威）：领取、分支、提交、合并、完成标记和清理均有可查询记录 | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-001` | P0 | 保留 | Project 支持一个或多个 Repository，记录默认分支、远程 URL、认证方式引用和仓库健康状态。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-002` | P0 | 保留 | Workspace 展示类型、路径、Repository、Branch、Base SHA、Attempt、创建者… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-003` | P0 | 保留 | Worktree 创建/删除为异步操作，具备进度、幂等、取消策略和失败恢复。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-004` | P0 | 保留 | Claim 前必须 fetch/同步 remote main 并确认工作树 clean；不能基于过期 main … | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-005` | P0 | 保留 | Claim 写入任务标识、执行者、时间、基线 SHA 和状态；推送失败时回滚本地 Claimed 或标记待协调，… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-006` | P0 | 保留 | Feature Branch/Worktree 命名策略可配置但必须包含稳定 Task/Work Item 标识。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-007` | P0 | 保留 | 开发分支合并前需验证最新 main；冲突、审查未通过或测试失败时保持未完成状态。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-008` | P0 | 保留 | 合并、完成状态同步和清理分开记录；任何一步失败都提供可恢复操作，不伪装整体成功。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-009` | P0 | 保留 | 提供 Git 操作日志和多端 Claim 冲突视图，能够还原两个客户端的领取竞态。 | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-010` | P1 | 保留 | 支持容器化/远程 Workspace Provider、跨设备 Worktree 移交和更细粒度缓存策略。 | **08** | I12（P1，MVP 不承诺） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 冻结 remote main 上任务状态载体（路径/字段/版本/按 Task 分片）与 main 单写者锁；Cl… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 冻结六大领域对象字段字典与服务端校验：Project Repository Binding、Workspace、… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 冻结 Workspace/Git Worktree/Git Claim Record 状态枚举、允许转换、发起者… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 冻结角色×动作 Git 权限矩阵、AI Employee Assignment 最小权限快照与高风险动作（mer… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 并发 Claim 原子性与执行者 fencing：Claim Token 绑定执行者+基线 SHA；区分 Tas… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | 推送失败/Unknown 唯一对账口径：远端推送失败或回执 Unknown 时业务状态不置 Claimed、禁止… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | Attempt 级独立 Worktree 与命名策略冲突消解：Claim 后创建 Task 级 Feature … | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | 质量门禁与业务接受事件消费：仅凭 09 QualityGatePassed（SHA+Build ID+证据）允许… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-019` | P0 | 新增 PROPOSED / NOT_FROZEN | 单执行者服务端排他：当前任务未完成、main Completed 未同步且分支/Worktree 未清理前禁止领… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-020` | P0 | 新增 PROPOSED / NOT_FROZEN | Git Operation Record 与多端 Claim 冲突视图：两端成功/失败/Unknown 事件均落… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-021` | P0 | 新增 PROPOSED / NOT_FROZEN | 清理前置检查与恢复：未合并提交、脏工作区、进程占用三项检查；合并/完成同步/清理分段记录；失败进入 cleanu… | **08** | I3/I7/I8（I12） | E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-022` | P0 | 新增 PROPOSED / NOT_FROZEN | 性能指标口径与采集点冻结：Worktree 创建/删除、Claim push 端到端、列表查询、事件节流/批处理… | **08** | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |

#### 模块 09 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `ART-001` | P0 | 保留 | 支持登记和查看 PRD、架构设计、任务计划、代码报告、测试报告、日志、截图等 Artifact | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `ART-002` | P0 | 保留 | Artifact 有版本和来源追踪 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `ART-003` | P0 | 保留 | 支持 Artifact 预览、下载、版本对比和权限控制 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `ART-004` | P0 | 保留 | 支持真实 Git Diff、Commit、Branch、Worktree 信息展示 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `ART-005` | P0 | 历史别名 → QG-REQ-002 | 支持行级评论、文件级评论、Review Request/Result | **09** | I7 | E2E-15、E2E-16 | 历史别名（不重复验收） |
| `ART-006` | P0 | 历史别名 → QG-REQ-001 + QG-REQ-003 | 支持代码审查状态和修改后重新审查 | **09** | I7 | E2E-15、E2E-16 | 历史别名（不重复验收） |
| `ART-007` | P0 | 保留 | Artifact 删除/归档有引用检查和审计 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `ART-008` | P1 | 历史别名 → KN-REQ-007 | 知识条目自动从高质量 Artifact/Decision 中提取候选 | **10** / 07/09/02 | I7（MVP）/I11 | E2E-15、E2E-16 | 历史别名（不重复验收） |
| `QG-REQ-001` | P0 | 保留 | Review Context 固定仓库、Branch、Base SHA、Head SHA、变更文件和执行 Att… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-002` | P0 | 保留 | Diff 支持文件/行级评论、线程回复、状态标记、Reviewer 和审查清单。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-003` | P0 | 保留 | Review Result 至少区分 Approved/Changes Requested/Rejected/B… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-004` | P0 | 保留 | Test Run 记录测试环境、工具版本、命令、用例、输入版本、开始结束时间、退出码和日志 Artifact。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-005` | P0 | 保留 | Test Report 必须引用运行版本和环境；版本变化后旧 PASS 失效或明确标记为非当前版本结果。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-006` | P0 | 保留 | Defect 支持严重级别、优先级、状态、责任人、复现步骤、期望/实际和关联 Test/Review 证据。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-007` | P0 | 保留 | Rework Cycle 有最大轮次策略、终止原因、修复 Attempt、复测 Attempt 和结果链。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-008` | P0 | 拆分 | Quality Gate 可配置必需 Review、Test、Artifact 和审批条件；缺少证据时不得通过。 | **09**（承接 `QG-REQ-008a + QG-REQ-008b`） | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-009` | P0 | 保留 | 最终 Acceptance Summary 显示通过项、未通过项、豁免项、已知风险和签收人。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-010` | P1 | 保留 | 支持质量趋势、缺陷分类统计、自动化门禁策略和外部 CI 集成。 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 统一版本锚点元组与 Stale 防护：Review Context、Test Run/Report、Qualit… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | L0-D12 三态字段归属与写入权限：executionOutcome 由 06 拥有，qualityResul… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | 质量领域对象字段字典与服务端校验：6 组对象逐字段冻结类型、必填、默认值来源、长度/格式边界、唯一性、权限约束、… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 质量领域对象状态机与审计事件：Review Context/Comment/Result、Test Run/Re… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | Quality Gate 策略、证据完整性判定与豁免契约：机器可判定的必需 Review/Test/Artifa… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | 缺陷→返工→新版本复测闭环：Defect→Rework Cycle（轮次/maxRounds/终止原因）→修复 … | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-017` | P0 | 新增 PROPOSED / NOT_FROZEN | 09 权限矩阵与审计：人类角色×Organization/Project/Work Item 范围×查看/创建/… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QG-REQ-018` | P0 | 新增 PROPOSED / NOT_FROZEN | Test Run 真实执行与证据契约：由 QA Employee 的 06 Assignment/Attempt… | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-001` | P0 | 保留 | Work Item 可定义验收标准和质量门禁 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-002` | P0 | 保留 | QA/测试任务可记录测试环境、测试范围、版本 SHA、用例和结果 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-003` | P0 | 保留 | 支持 Test Report Artifact | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-004` | P0 | 保留 | 测试失败可创建 Defect | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-005` | P0 | 保留 | Defect 可分配到开发任务或形成独立 Rework Task | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-006` | P0 | 保留 | 支持有界 Rework Cycle | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-007` | P0 | 保留 | 修复后 QA 能针对新 SHA/新版本重新测试 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-008` | P0 | 历史别名 → QG-REQ-012 | 区分 Execution Outcome、Quality Result 和 Business Acceptance | **09** | I7 | E2E-15、E2E-16 | 历史别名（不重复验收） |
| `QLT-009` | P0 | 保留 | 最终验收关联代码版本、Diff、Test Report、审批、Artifact 和未解决风险 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |
| `QLT-010` | P1 | 保留 | 质量趋势、缺陷归因和团队/员工质量分析 | **09** | I7 | E2E-15、E2E-16 | BLOCKED / NOT_TESTED |

#### 模块 10 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `KN-REQ-001` | P0 | 保留 | 支持项目级知识目录和基础元数据检索：标题、类型、项目、来源、标签、创建/更新时间。 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-002` | P0 | 保留 | Decision、Architecture、Requirement、Engineering Standard、R… | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-003` | P0 | 保留 | 知识详情展示来源 Artifact/Work Item/Decision、版本、作者、审核人、适用项目和有效状态。 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-004` | P0 | 保留 | 从 Work Item、Artifact、Review、Handoff 中引用知识时保留稳定 Entry ID/… | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-005` | P0 | 保留（收窄） | 支持草稿、待审核、已发布、已过期、已替代、已归档状态；只有已发布内容默认进入 Agent 检索上下文。 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-006` | P1 | 保留（收窄） | 提供全文/语义检索，搜索结果提供命中片段、来源位置、权限校验和版本状态。 | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-007` | P1 | 保留 | 支持从已完成 Work Item/高质量 Artifact 提取知识候选，并由用户确认后发布。 | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-008` | P1 | 保留 | 支持 Employee Memory、会话摘要和项目记忆，但需设置范围、保留期限、冲突解决和删除机制。 | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-009` | P1 | 保留 | 支持知识重复检测、相互冲突识别、引用关系和影响分析。 | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-010` | P1 | 保留 | 支持知识导入导出、外部文档同步和索引重建。 | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-011` | P1 | 新增 PROPOSED / NOT_FROZEN | 组织级知识空间与跨项目受控复用（P1/I11） | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-012` | P1 | 新增 PROPOSED / NOT_FROZEN | 已发布知识进入 Agent 检索上下文的授权门控（P1/I11） | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-013` | P1 | 新增 PROPOSED / NOT_FROZEN | 语义/向量检索与能力状态门控（P1/I11） | **10** | I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | 来源引用模型与稳定 Entry ID/Version 解析规则（P0/I7 MVP） | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KN-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 正式决策与普通聊天消息隔离守卫（P0/I7 MVP） | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KNW-001` | P0 | 保留 | 提供 Knowledge/Artifact 基础目录和检索入口 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KNW-002` | P0 | 保留 | 支持保存正式 Decision、技术方案、规范和 Handoff 作为可引用资产 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KNW-003` | P0 | 保留 | 支持从 Work Item、Artifact 和协作消息跳转知识条目 | **10** | I7（MVP）/I11 | E2E-20 | NOT_TESTED |
| `KNW-004` | P1 | 历史别名 → KN-REQ-011–015 | 组织/项目知识空间、全文/语义检索和来源引用 | **10** | I7（MVP）/I11 | E2E-20 | 历史别名（不重复验收） |
| `KNW-005` | P1 | 历史别名 → KN-REQ-011–015 | Employee Memory、会话摘要、过期知识和冲突治理 | **10** | I7（MVP）/I11 | E2E-20 | 历史别名（不重复验收） |

#### 模块 11 全量需求登记


| 需求 ID | 优先级 | 处置 / 状态 | 需求摘要（grounded） | 唯一权威模块 / 承接 ID | 迭代 | E2E 场景 | 证据状态 |
|---|---|---|---|---|---|---|---|
| `SET-001` | P0 | 历史别名 → SET-REQ-002 | 通用设置包括语言、主题、启动方式、默认布局和快捷键 | **11** / 01（布局实例） | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-002` | P0 | 保留 | Runtime 设置展示 Daemon、Adapter、日志和本地存储状态 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-003` | P0 | 历史别名 → SET-REQ-011 | 权限设置控制命令、文件路径、网络访问和高风险动作 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-004` | P0 | 历史别名 → SET-REQ-013 | 通知中心汇总 Inbox、Approval、Blocker、异常和交付事件 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-005` | P0 | 历史别名 → SET-REQ-014 | 审计记录关键业务状态变化、授权、审批和资源操作 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-006` | P0 | 历史别名 → SET-REQ-012 | 凭证、Token 和密钥脱敏 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-007` | P1 | 历史别名 → SET-REQ-010b | 审计查询、导出、保留策略和更细粒度权限模板 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | 历史别名（不重复验收） |
| `SET-REQ-001` | P0 | 保留 | 设置项区分 User Preference、Organization Policy、Runtime Policy… | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-002` | P0 | 保留 | 支持语言、主题、启动页面、最近工作区、默认 Pane 布局、Inspector/Dock 默认状态和快捷键。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-003` | P0 | 保留 | 启动设置支持自动扫描、增量扫描、扫描失败行为和资源诊断；不得提供禁用所有安全检查的无保护开关。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-004` | P0 | 保留 | 执行权限策略支持文件路径范围、命令策略、网络访问、危险命令、凭证访问和用户审批要求。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-005` | P0 | 保留 | 设置变化展示差异、影响范围、生效时间和回滚路径；策略版本可追溯。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-006` | P0 | 保留 | 通知中心分类显示 Inbox、Approval、Blocker、Runtime 异常、Test 失败和交付状态，… | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-007` | P0 | 保留 | 审计日志覆盖资源发现/禁用、权限变更、Assignment 锁定、Session 操作、审批、Git 合并/清理… | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-008` | P0 | 保留 | 密钥/Token 使用系统安全存储或受保护凭证库；普通导出和日志必须脱敏。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-009` | P0 | 保留 | 支持日志级别、日志导出、诊断包生成；诊断包默认排除密钥、私有推理和未授权文件内容。 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-010` | P1 | 拆分 | 支持数据保留策略、审计导出、加密备份、恢复演练和组织级权限模板。 | **11**（承接 `SET-REQ-016 + SET-REQ-010b`） | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-011` | P0 | 新增 PROPOSED / NOT_FROZEN | 高风险动作审批策略矩阵与执行端强制校验契约 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 + MVP 门禁 E2E:76 | BLOCKED / NOT_TESTED |
| `SET-REQ-012` | P0 | 新增 PROPOSED / NOT_FROZEN | 密钥隔离：引用 ID 存配置、OS credential store 瞬间注入与脱敏 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 + MVP 门禁 E2E:76 | BLOCKED / NOT_TESTED |
| `SET-REQ-013` | P0 | 新增 PROPOSED / NOT_FROZEN | Notification Preference 配置项与 07 Inbox/Approval 状态分离 | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-014` | P0 | 新增 PROPOSED / NOT_FROZEN | AuditRecord 结构与 Outbox 事件订阅（append-only） | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-015` | P0 | 新增 PROPOSED / NOT_FROZEN | 策略版本与发布模型（Draft/InReview/Active/Deprecated/Archived） | **11** | I0–I8（MVP 基础）/I12 | E2E-18 | BLOCKED / NOT_TESTED |
| `SET-REQ-016` | P0 | 新增 PROPOSED / NOT_FROZEN | MVP 数据保留保护与备份/恢复演练（P0/I8 门禁） | **11** | I8（MVP 门禁） | E2E-18 + MVP 门禁 E2E:76 | BLOCKED / NOT_TESTED |

### 3.3 旧→新 ID 对照摘要

完整 59 条重复/冲突 ID 消歧表见 `ID_Authority_Mapping_v1.0.md §3`。关键对照：

| 旧 ID | 新 ID / 唯一权威归属 | 权威模块 | 处置 |
|---|---|---|---|
| `GIT-001..010`（02/08 逐字重复） | `WS-GIT-001..010`；02 仅留 `WC-CLAIM-001..006` | 08（主责）/ 02（协作） | 改名 + 02 删除重复表 |
| `WFR-001–011`（05 运行态） | 移交 06（`EX-REQ-013–020` 承接） | 06 | 移动 |
| `WORK-020` | `WC-REQ-011` + `WC-REQ-012` | 02 / 06 | 拆分，废弃原文 |
| `ART-008`（09） | `KN-REQ-007` | 10 | 合并迁移 |
| `PROJ-002/005/007/010` | `WS-REQ-001/002/003/010` | 08 | 合并删除重复 |
| `RT-REQ-001–010` | `DISC-001–008`、`RUN-001–004`、`ADP-001–008`、`RT-REQ-009`、`RT-REQ-011–020` | 04 | 历史别名/重定义 |
| `SET-001` | `SET-REQ-002`（默认值）；布局实例 `WB-REQ-008/012` 归 01 | 11 / 01 | 合并 + 分层保留 |
| `WF-REQ-001..009` | `WF-001–010` + `WF-REQ-011–020` | 05 | 合并重编 |
| `COL-REQ-007` / `GATE-005` | `COL-REQ-007a`（P0/I6）+ `COL-REQ-007b`（P1，与 `GATE-005` 合并） | 07 | 拆分 + 合并 |
| `QG-REQ-008` | `QG-REQ-008a` + `QG-REQ-008b` | 09 | 拆分 |
| `SET-REQ-010` | `SET-REQ-016`（P0/I8）+ `SET-REQ-010b`（P1/I12） | 11 | 拆分 |

---

## 4. 产品 P0/P1 与架构 P0-A/B/C、P1、P2 分维映射（XDR-22 / S1-9）

两套维度**独立建立映射，不混用编号**（`Updated_Traceability_Matrix.md:74`、`Global_Field_Dictionary:869`）：产品维度见 `04 §7:244–245`（P0＝I0–I8 MVP 必需；P1＝MVP 后增强 I9–I12；P2＝暂不承诺）与 `L0:23`；架构维度见 `ARCH §16:1089–1125` 与 `§17:1129–1143`（P0-A 源码闭包审查与工具链准备 / P0-B 可移植源码模块化 / P0-C 真实执行集成测试 / P1 组织协作和工作台 / P2 多设备和更高级能力）。

| 产品维度 | 架构维度 | 对应需求 ID 族 / 架构任务 | 迭代 | MVP 门禁判定与证据口径（当前状态） |
|---|---|---|---|---|
| 产品 P0（I0–I8 MVP 必需） | P0-A | `RT-REQ-012/014`、`SET-REQ-014`、`WS-REQ-012`（完整 40 位上游 SHA、许可证扫描、固定 Rust toolchain、Process Host 包测试） | I0 | 门禁前置，非真实能力 PASS；`NOT_TESTED`（`ARCH:1089–1099`、`Decision_Record:77`） |
| 产品 P0 | P0-B | `RT-REQ-011/013`、`EX-REQ-019`、`WS-REQ-012/013`、`SET-REQ-011/012`（Process Host 独立 crate、PTY Host、Worktree parser/Git ops、Runtime Part Contract） | I0/I5 | 源码级移植与契约验证；无真实 CLI/PTY 实测前 `BLOCKED`（`ARCH:1101–1110`） |
| 产品 P0 | P0-C | `ASN-001–010`、`SES-001–013`、`EX-REQ-007/010/013–020`、`WS-GIT-001–010`、`WS-REQ-011/015–021`、`QG-REQ-011/012/016/018`、`SET-REQ-011/012/016`（≥2 真实 CLI、重启对账、双 Worktree 并行、真实远端 Git Claim 全流程、旧 Attempt 迟到事件隔离） | I3/I5/I7/I8 | `ARCH §17:1129–1143` 11 项门槛未全绿；`BLOCKED/NOT_TESTED`，Contract-POC 仅策略契约验证 PASS |
| 产品 P0 | P1（架构） | `WORK-001–022`、`WC-REQ-001–016`、`ORG-*`、WF/WF-REQ 定义侧、`COL-*`/`COL-REQ-011–021`、`QG-*`、`KNW-001–003`、`KN-REQ-001–005/014/015`、`WB-REQ-001–018` | I2/I3/I4/I6/I7 | 产品 P0 功能闭环在 I8 取证；须真实桌面客户端 + 后端/CLI/远端证据（`E2E:7,73–77`） |
| 产品 P1（MVP 后增强） | P1（架构） | `WB-REQ-019–021`、`RT-REQ-019/020`、`WF-REQ-019`、`EX-REQ-012`、`COL-REQ-007b`/`GATE-005`、`KN-REQ-006/011/012/013`、`SET-REQ-010b` | I9/I10/I11 | 不进入 I8 MVP 必过；语义检索按实测标 `NOT_TESTED/UNSUPPORTED`（`XDR-15`） |
| 产品 P1（I12） | P2（架构） | `RT-REQ-009`（远程 Runtime 注册/目录/心跳/凭证）、`WS-REQ-010`（容器化/远程 Workspace Provider）、`SET-REQ-010b`（多设备策略分发、组织级模板、审计中心、受保护凭证库） | I12 | **远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁**（`Decision_Record:66`、`Updated_Traceability_Matrix:74`） |
| 产品 P2（暂不承诺） | P2（架构） | `WB-REQ-009` 跨窗口/显示器与布局模板共享（`Traceability_Changes_01.md:41` 建议移出 MVP） | 不承诺 | 不得隐式加入迭代范围（`04:246`） |

---

## 5. 每个 P0 → 迭代（I0–I12）→ E2E 场景 → 真实证据包形态对照

### 5.1 证据包统一模板（强制，`E2E:7`）

场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件（含 Event ID）、Artifact/截图或录屏、缺陷 ID；`E2E:73–77` MVP 门禁另需中断恢复、旧 Attempt 事件、重复 Claim、权限撤销、数据备份/恢复演练证据。

> **证据形态口径**：下表「真实证据包形态」取 `g0_2/Updated_Traceability_Matrix.md §4.2:87–99` 的逐模块形态；「E2E 场景」取 `g0_2 §4.3:101–124` 的 ID 族覆盖表与 `g0_1 Traceability_Changes_01–11` 的显式引用，均仅使用现有 `E2E-01～E2E-20`；逐用例可执行步骤以 `g0_1 Review_01..11` 逐 P0 用例表为准（11 份 `XX-AT-01–10` 模板伪验收全部废弃，`Decision_Record:73`）。

#### 5.2.1 逐 P0 映射总表（1/2）

| P0 需求 ID | 处置 / 承接 | 迭代 | E2E 场景 | 真实客户端 / 后端 / CLI / 远端证据包形态 | 证据状态 |
|---|---|---|---|---|---|
| `ADP-001` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-002` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-003` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-004` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-005` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-006` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ADP-007` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `ART-001` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ART-002` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ART-003` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ART-004` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ART-005` | 历史别名（不重复验收） → `QG-REQ-002` | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | 历史别名（不重复验收） |
| `ART-006` | 历史别名（不重复验收） → `QG-REQ-001 + QG-REQ-003` | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | 历史别名（不重复验收） |
| `ART-007` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ASN-001` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-002` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-003` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-004` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-005` | 历史别名（不重复验收） → `EX-REQ-002` | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `ASN-006` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-007` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-008` | 历史别名（不重复验收） → `EX-REQ-004` | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `ASN-009` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ASN-010` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `COL-001` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-002` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-003` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-004` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-005` | 历史别名（不重复验收） → `COL-REQ-005` | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | 历史别名（不重复验收） |
| `COL-006` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-007` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-008` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-001` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-002` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-003` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-004` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-005` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-006` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-007` | 拆分 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-008` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-019` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-020` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `COL-REQ-021` | 新增 PROPOSED / NOT_FROZEN | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `DISC-001` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-002` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-003` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-004` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-005` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-006` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-007` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `DISC-008` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `EMP-001` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-002` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-003` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-004` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-005` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-006` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EMP-008` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `EX-REQ-001` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-002` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-003` | 保留 | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-004` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-005` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-006` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-007` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-008` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-009` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-010` | 保留 | I4/I5/I7/I8 | E2E-12 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-011` | 保留 | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-12 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-019` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `EX-REQ-020` | 新增 PROPOSED / NOT_FROZEN | I4/I5/I7/I8 | E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `GATE-001` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `GATE-002` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `GATE-003` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `GATE-004` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `GIT-001` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-002` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-003` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-004` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-005` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-006` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-007` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-008` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-009` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `GIT-010` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `HOF-001` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `HOF-002` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `HOF-003` | 历史别名（不重复验收） → `COL-REQ-006` | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | 历史别名（不重复验收） |
| `HOF-004` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `HOF-005` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `HOF-006` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-001` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-002` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-003` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-004` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-005` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-006` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `INB-007` | 保留 | I6 | E2E-09、E2E-10 | 真实客户端逐收件人 Delivery/Ack/重试/去重 + Handoff 结构化包与禁止 Transcript 复制 + 阻塞 Gate 与 append-only ApprovalRecord + 普通文本拒绝改状态 | NOT_TESTED / BLOCKED |
| `KN-REQ-001` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-002` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-003` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-004` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-005` | 保留（收窄） | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KN-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KNW-001` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KNW-002` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `KNW-003` | 保留 | I7（MVP）/I11 | E2E-20 | 真实客户端来源引用 `sourceRef/sourceVersionOrSha/snapshotHash/linkStatus` + 审核发布六态 + 受限引用不泄标题路径 + 正式 Decision 与普通聊天隔离 | NOT_TESTED |
| `OBS-001` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-002` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-003` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-004` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-005` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-006` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `OBS-007` | 历史别名（不重复验收） → `EX-REQ-010` | I4/I5/I7/I8 | E2E-12 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `OBS-008` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-19 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `ORG-001` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-002` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-003` | 历史别名（不重复验收） → `ORG-003a + ORG-003b` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-003a` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-003b` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-005` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-REQ-001` | 历史别名（不重复验收） → `ORG-001 + ORG-005` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-002` | 历史别名（不重复验收） → `ROLE-002` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-003` | 历史别名（不重复验收） → `EMP-003 + EMP-005` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-004` | 历史别名（不重复验收） → `EMP-001 + EMP-008` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-005` | 历史别名（不重复验收） → `TEAM-003/005/008` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-006` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-REQ-007` | 历史别名（不重复验收） → `ROLE-001 + TEAM-001` | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | 历史别名（不重复验收） |
| `ORG-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ORG-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `PROJ-001` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-002` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-003` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-004` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-005` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-006` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-007` | 历史别名（不重复验收） | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-008` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `PROJ-009` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `QG-REQ-001` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-002` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-003` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-004` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-005` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-006` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-007` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-008` | 拆分 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-009` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QG-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-001` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-002` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-003` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-004` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-005` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-006` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-007` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `QLT-008` | 历史别名（不重复验收） → `QG-REQ-012` | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | 历史别名（不重复验收） |
| `QLT-009` | 保留 | I7 | E2E-15、E2E-16 | 真实 Diff/Commit SHA 锚定 + Test Run 经 06 Assignment 执行的报告与脱敏日志 + 旧 SHA PASS 失效 + Defect→Rework→新 SHA 复测 + 三态独立与 Waive 审计 | BLOCKED / NOT_TESTED |
| `ROLE-001` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ROLE-002` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ROLE-003` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `ROLE-004` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |

#### 5.2.2 逐 P0 映射总表（2/2）

| P0 需求 ID | 处置 / 承接 | 迭代 | E2E 场景 | 真实客户端 / 后端 / CLI / 远端证据包形态 | 证据状态 |
|---|---|---|---|---|---|
| `RT-REQ-001` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-002` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-003` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-004` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-005` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-006` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-007` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-008` | 历史别名（不重复验收） → `DISC/RUN/ADP + RT-REQ-011… | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | 历史别名（不重复验收） |
| `RT-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-06 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-06 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RT-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I0/I2/I5 | E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RUN-001` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RUN-002` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RUN-003` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `RUN-004` | 保留 | I0/I2/I5 | E2E-01、E2E-19 | 真实本机 CLI 安装与损坏二进制夹具 + `ScanID`/`Discovery Record`/`Capability Snapshot`/`Verification Evidence` ID + `Host×OS×版本×Adapter` 实测证据哈希 | NOT_TESTED / BLOCKED |
| `SES-001` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-002` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-003` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-004` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-005` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-006` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-007` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-008` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-009` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-010` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-011` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SES-012` | 保留 | I4/I5/I7/I8 | E2E-05、E2E-07 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | BLOCKED / NOT_TESTED |
| `SET-001` | 历史别名（不重复验收） → `SET-REQ-002` | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | 历史别名（不重复验收） |
| `SET-002` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-003` | 历史别名（不重复验收） → `SET-REQ-011` | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | 历史别名（不重复验收） |
| `SET-004` | 历史别名（不重复验收） → `SET-REQ-013` | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | 历史别名（不重复验收） |
| `SET-005` | 历史别名（不重复验收） → `SET-REQ-014` | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | 历史别名（不重复验收） |
| `SET-006` | 历史别名（不重复验收） → `SET-REQ-012` | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | 历史别名（不重复验收） |
| `SET-REQ-001` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-002` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-003` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-004` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-005` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-006` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-007` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-008` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-009` | 保留 | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I0–I8（MVP 基础）/I12 | E2E-18 + MVP 门禁 E2E:76 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I0–I8（MVP 基础）/I12 | E2E-18 + MVP 门禁 E2E:76 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I0–I8（MVP 基础）/I12 | E2E-18 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `SET-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I8（MVP 门禁） | E2E-18 + MVP 门禁 E2E:76 | 真实客户端越权路径/危险命令/凭证注入被拒 + OS credential store 瞬间注入与日志零密钥 + append-only 审计 + I8 备份/恢复与权限撤销演练 | BLOCKED / NOT_TESTED |
| `TASK-001` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TASK-002` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TASK-003` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TASK-004` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TASK-005` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TASK-006` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `TEAM-001` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-002` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-003` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-004` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-005` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-006` | 保留 | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `TEAM-008` | 新增 PROPOSED / NOT_FROZEN | I2 | E2E-02、E2E-03、E2E-04 | 真实客户端创建 Role/Employee/Team → 数据库 Schema/API 无永久 CLI/Team/Session 外键 + 发布 v2 后 W1 快照仍 v1 + 资格匹配/停用生效 | BLOCKED / NOT_TESTED |
| `WB-REQ-001` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-002` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-003` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-004` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-005` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-006` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-007` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-008` | 保留 | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-05、E2E-07 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WB-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I1（壳）/I7（扩展）/I8（联调） | E2E-17、E2E-05 | 真实桌面双 Pane/Tab/Inspector/Dock 操作录屏 + `schemaVersion` 布局持久化查询 + 关闭 Tab 前后 Host PID/Run 查询 + 坏 Tab 占位截图 | NOT_TESTED |
| `WC-CLAIM-001` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-002` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-003` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-004` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-005` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-CLAIM-006` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-001` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-002` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-003` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-004` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-005` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-006` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-007` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-008` | 保留 | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WC-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I3/I4/I5/I8 | E2E-05、E2E-07 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WF-001` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-002` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-003` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-004` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-005` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-006` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-007` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-008` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-009` | 保留 | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-001` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-002` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-003` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-004` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-005` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-006` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-007` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-008` | 历史别名（不重复验收） | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WF-REQ-020` | 新增 PROPOSED / NOT_FROZEN | I4 | E2E-03、E2E-04、E2E-11 | 真实客户端 7 类节点契约与发布校验 + 导出模板 JSON 无 `teamId/employeeId/cliId` + 环/不可达/契约失配拒绝码与高亮 + v1/v2 版本哈希 | NOT_TESTED |
| `WFR-001` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-002` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-003` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-004` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-005` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-006` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-007` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-008` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-009` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WFR-010` | 历史别名（不重复验收） | I4/I5/I7/I8 | E2E-03、E2E-04、E2E-11 | 真实 Host PID 与 Attempt/Fence 四元组事件 + Resume vs `Reconstructed=true` 新 Binding 历史 + 注入旧 Attempt 迟到事件仅入历史 + 终止证明 `terminated/not-found/unknown` | 历史别名（不重复验收） |
| `WORK-001` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-002` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-003` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-004` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-005` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-010` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-011` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-012` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-013` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-014` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-015` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-016` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-017` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-018` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-019` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-020` | 历史别名（不重复验收） → `WC-REQ-011 + WC-REQ-012` | I3/I4/I5/I8 | E2E-13、E2E-14 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | 历史别名（不重复验收） |
| `WORK-021` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WORK-022` | 保留 | I3/I4/I5/I8 | E2E-03、E2E-04、E2E-05 | 真实客户端四组合建单与 Revision/Snapshot 持久化 + 候选解释/覆盖缺口截图 + 零 Session/CLI 进程查询 + 远端 Claim 事件驱动状态转换 | NOT_TESTED / BLOCKED |
| `WS-GIT-001` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-002` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-003` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-004` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-005` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-006` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-007` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-008` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-009` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-GIT-010` | 改名（XDR-17） | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-001` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-002` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-003` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-004` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-005` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-006` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-007` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-008` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-009` | 保留 | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-011` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-012` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-013` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-014` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-015` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-016` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-017` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-018` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-019` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-020` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-021` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |
| `WS-REQ-022` | 新增 PROPOSED / NOT_FROZEN | I3/I7/I8（I12） | E2E-08、E2E-13、E2E-14 | 真实桌面客户端 + 真实远端 Git（非本地 bare remote POC）：双 Clone 同时 Claim、远端 main 状态文件推送、失败方零分支、每 Attempt 独立 Worktree、合并→Completed 推送→清理顺序与 `cleanup-pending` 恢复 | NOT_TESTED（Contract-POC 仅策略契约验证 PASS） |

---

## 6. 迭代到模块映射（替换 `MATRIX` §4 L52–L67）

依据 `g0_2/Updated_Traceability_Matrix.md §5:128–142`、`Decision_Record` S0–S3。

| 迭代 | 目标能力 | 主要模块 | 退出证据要求 | 依赖与门禁提醒 |
|---|---|---|---|---|
| I0 | 现状盘点、产品/架构规则收敛、迁移和验证基线 | 04/11/全部 | 现状审计、既有 ACP/Contract-POC 证据边界声明、完整 40 位上游 SHA 与许可证扫描、指标口径与采集点冻结（75 条数值待基线） | 禁止把 Contract-POC PASS 写为真实能力 PASS（`Decision_Record:77`） |
| I1 | Workbench 壳、导航、布局和恢复 | 01 | 壳、7 导航联动矩阵、双 Pane/Tab/Inspector/Dock、SchemaVersion 迁移与坏 Tab 降级、原型禁用台账、零 Session 提前创建 | 真实项目/工作项/员工 CRUD 与全局搜索依赖 02/03，I8 联调验收；Mock 不计 PASS（`XDR-01/10`） |
| I2 | Organization/Role/Employee/Team 与真实本机 CLI 扫描 | 03/04 | CRUD、版本不可变、资格覆盖、Schema 级不绑定 CLI；真实本机 CLI 扫描与未知保留 | Adapter 实测归 I5/P0-C（`XDR-08`） |
| I3 | Project/Work Item/Task/Git Claim 基础 | 02/08 | Work Item/Task/看板/状态机、四组合入口与配置保存、`WS-GIT-001–003` Claim 业务约束与双端防重复（真实远端门槛） | Role Match/方案级预检延 I4；受保护分支直推可行性须真实远端实测并补 ADR（`XDR-05`） |
| I4 | Workflow 定义/画布/策略与 Run/NodeRun | 05/06 | Workflow 7 类节点契约（含 Parallel Group 容器）、DAG 校验、Policy 与 Published 不可变、Role Match 候选解释；Run/NodeRun 由 06 创建 | `WFR-001–011` 移交 06（`XDR-04`） |
| I5 | Assignment/Adapter/Session/Attempt 真实启动 | 04/06 | Assignment Preflight、Adapter×OS×版本实测、真实 CLI 启动、Session 按需创建与 Binding、Fence 与超时/取消、并行隔离 | 原生 Resume 仅对实测 `resume=Supported` 组合验收；Chat 无有效 Assignment 显空态（`XDR-02/12`） |
| I6 | Room/Inbox/Handoff/Gate | 07 | Room/Inbox/逐收件人 Delivery 4+2 态/Handoff/单级 Decision Gate 与 append-only ApprovalRecord | 页面规格与原型补图先行（`XDR-13/21`） |
| I7 | 执行监控/Artifact/Review/QA/Defect/知识 MVP/Workspace 隔离 | 06/08/09/10 | Artifact、Diff/SHA 锚定 Review、真实 Test Run/Report、Defect→Rework→新 SHA 复测、质量豁免审计、10 基础目录与来源引用（E2E-20 最小集）、Workspace 隔离与合并 | ADR-026 未实测前 Diff Review 标 `BLOCKED`；10 不自动注入 Agent 上下文（`XDR-14/15`） |
| I8 | MVP E2E 验收和发布 | 全部 | E2E-01～19 P0 全闭环、中断恢复、旧 Attempt 事件、重复 Claim、权限撤销、密钥隔离、备份/恢复演练（P0 `SET-REQ-016`） | `E2E:73–77`；`PASS = 0` 不得前置 |
| I9 | 高级组织与资源调度 | 03/04/06/11 | 多 Runtime/容量/资源池和调度策略；多层 Split 列；多级审批链 | P1，不进 MVP 门禁（`XDR-01/13`） |
| I10 | 智能工作流和组织自动化 | 05/06/07 | 自动拆解、事件触发和可治理自动执行 | P1（`WFR-011`） |
| I11 | Knowledge/Memory/工程资产管理 | 10/07/09 | `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计；FTS 实测，向量语义检索按实测标 `NOT_TESTED/UNSUPPORTED` | `XDR-15` |
| I12 | 分布式执行和企业治理 | 04/06/08/11 | 远程 Runtime（架构 P2）、多设备策略分发、组织级权限模板、审计中心、合规导出、自动化加密备份与受保护凭证库 | **不入 MVP 门禁**（`XDR-15/22`） |

---

## 7. 能力状态双轴与证据状态列（XDR-09 / S0-1）

| 轴 | 取值 | 判据 | 当前结果 |
|---|---|---|---|
| 能力支持状态 | `Supported / Unsupported / Not Tested` | 仅真实运行验证可产生 `Supported`；原型模拟与静态 Toast 一律 `Unsupported` | 目标能力均 `Not Tested` 或 `Unsupported` |
| 证据状态 | `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED` | `PASS` 仅由真实桌面客户端 + 真实后端/CLI/远端操作且具备 `E2E:7` 全量证据产生 | **`PASS = 0`**；全部为 `NOT_TESTED / BLOCKED` |
| Contract-POC 例外 | 仅「策略契约验证 PASS」 | 本地 bare remote、静态契约/策略 POC 不代表真实集成 | 不得写入真实能力 PASS（`Decision_Record:48`） |
| 原型模拟 | `UNSUPPORTED` | `PROTO:151,207,221,239,257,262,266,267,284,287,289,292,295,304,309,347,352–354` 6 类违规逻辑禁用台账 | `UNSUPPORTED`（`Global_Field_Dictionary §2.2:82–94`） |
| 15 项能力字典 | `ADP-003`、`ARCH §2.7:294`、`ARCH §5.1:543–555` | `terminalBackedChat` 等 15 项逐项按 `Adapter×OS×Host版本` 取证 | `NOT_TESTED / BLOCKED`（`Global_Field_Dictionary:30–51`） |

### 7.1 证据状态列汇总（本稿 §2/§3/§5）

| 证据状态 | 条目数（P0 373） | 说明 |
|---|---:|---|
| `NOT_TESTED / BLOCKED`（含原型 `UNSUPPORTED` 与 Contract-POC 策略契约验证） | 334 | 均须按 `E2E:7` 真实取证；**PASS = 0** |
| 历史别名（不重复验收，已由承接 ID 举证） | 39 | `GIT-*`、`WFR-*`、`WORK-020/023`、`RT-REQ-001–008/010`、`WF-REQ-001–009`、`ORG-REQ-*`、`KNW-004/005` 等 |
| **`PASS`** | **0** | 无任何真实桌面/后端/CLI/远端实测证据包 |

---

## 8. 冻结禁令与未冻结项

1. 未经产品评审冻结的 `PROPOSED / NOT_FROZEN` ID（112 条 G0.3 新增/改名）不得计入 MVP 通过率（`Updated_Traceability_Matrix.md:148`）。
2. 不得将 `MATRIX:2`「不得留空却声称完成」解释为可由模板验收替代；每条 P0 必须绑定 `E2E:7` 证据包。
3. 不得把 `NOT_TESTED`、`BLOCKED`、`UNSUPPORTED` 或本地 Contract-POC 策略契约 PASS 改写为真实能力 PASS；`PASS = 0`。
4. L0 决策变更数 0；L0-D14 主/协作标注与 L0:260 时序措辞同步见 `L0_D14_Annotation_Patch.md`。
5. 未冻结项：112 条 PROPOSED ID、75 条性能数值阈值（`Global_Performance_Metrics:277–283`）、79 格权限矩阵（`Global_Permission_Matrix:284`）、28 条状态转换 + SM-49（`Global_State_Machines:564–595`）、受保护分支直推 ADR、原型/架构/用例整改与 80 项 Blocker。

**文档结束。**
