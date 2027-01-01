# Maestro 全局规格｜角色 × 范围 × 动作权限矩阵 v1.0 — G0.3 已签署裁决配套规格（文本层 FROZEN / 运行层 NOT_TESTED，PASS=0）

- **产出性质**：G0.3-1 全局规格主笔专属输出；仅冻结文本层规格，**不修改**任何 L0/L1/追踪矩阵/E2E/原型/架构或线上知识库。
- **冻结声明**：**文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0**。本文件不含任何实测证据；原型模拟标 `UNSUPPORTED`，Contract-POC 仅标「策略契约验证 PASS」，真实 Adapter/PTY/CLI/远端 Git 集成按 `XDR-09` 维持 `BLOCKED/NOT_TESTED`，Agent 自报成功不作为权限判定或验收通过依据（`Decision_Record_v1.0` S0-1、S3-14；`E2E:7,73–77`）。
- **唯一角色基线**：`L0:370` 四类人类角色——**R1 Organization Owner/Admin、R2 Project Admin/Lead、R3 Contributor/Reviewer、R4 Read-only/Observer**。L0 变更数 = 0（`Decision_Record_v1.0:42`）。11 份 L1 §1.3 的业务角色（需求提出者、产品经理、开发者、QA、独立 Reviewer、知识管理员、System Admin、Security/Compliance 管理员等）**仅在 §0.2 分栏映射展示，不新增第五类人类权限角色**；`DR-11-03` 选项 A 已签署采纳（`Decision_Record_v1.0:23,64`）。
- **执行主体**：AI Employee 不是登录账号，仅持当前 `Assignment` 最小权限快照（`L0:374`）；矩阵中单列 `AI` 栏为**非人类执行主体**，不计入四类人类角色、不计入人类角色×范围组合数。

## 0. 基线、口径与冻结规则

### 0.1 引用基线（全部 grounded）

| 类别 | 文件与定位 |
|---|---|
| L0 | `Maestro_L0_Product_Requirements_PRD_v1.0.md` §8.1:370（四类人类角色）、§8.2:374（AI Employee 最小权限快照）、§8.3:378（高风险动作）、§9.1:384–390（三态分离）、§9.3:396–398（旧 Attempt）、§10:410–411（安全/隐私）、§14:485–499（L0-D01～D15） |
| 技术架构 | `Maestro_Technical_Solution_Architecture_v2.0.md` §2.5:253（Runtime `PermissionPart`）、§4.4:518（PTY Host 不是 sandbox）、§7.3:679（`.env` 不盲目共享）、§10.3:887（持久化前过滤敏感日志/密钥）、§11.2:903–905（`LaunchAttempt` 携带 `workspacePolicy`/`permissionPolicy`）、§13:956–964（安全与权限 9 条） |
| 已签署裁决 | `Decision_Record_v1.0.md`（SIGNED）：`XDR-07`（角色/SoD/四层优先级）、`XDR-14`（3 轮返工与 Waive）、`XDR-15`（10/11 MVP 切分与密钥隔离）、`XDR-20`（策略/通知/布局边界）、`S0-3`、`S0-4`、`S1-7`、`S2-10`、`S2-11`、`S3-14` |
| 集成审查 | `g0_2/Release_Readiness.md` §2.0:26–35（权限矩阵冻结缺口）；`g0_2/Cross_Module_PRD_Review.md` 清单 12:178–188、Top 5:192–198 |
| 模块审查 | `g0_1/Review_02` B-07/D.3:190–191、`Review_03` M-03-05/§6.3:180–188、`Review_08` B-03/D.3:219–232、`Review_09` BLK-06:82–86/BLK-08:94–98、`Review_10` §5.2:145–151/§6.3:179–190、`Review_11` BLK-03:44–47/BLK-04:49–52/BLK-07:64–67/BLK-08:69–72/§5:145–184/§6.3:213–225、`Decision_Requests_11` DR-11-02～07 |
| 验收场景 | `Maestro_End_to_End_Acceptance_Scenarios_v1.0.md` E2E-18:62–63、MVP 发布门禁:76 |

### 0.2 业务角色分栏（仅展示，不新增人类权限角色）

| 四类人类权限角色（唯一基线 `L0:370`） | 11 L1 §1.3 业务角色展示栏（映射到四类，非权限角色） |
|---|---|
| R1 Organization Owner/Admin | 组织所有者/管理员、Organization Admin、System Admin、Security/Compliance 管理员、运行时管理员（组织级职能） |
| R2 Project Admin/Lead | 项目负责人、研发负责人、团队负责人、项目管理员、流程设计者、知识管理员 |
| R3 Contributor/Reviewer | 需求提出者、产品经理、开发者、独立 Reviewer、QA、最终验收人、被分配员工对应的资源操作者、跨终端协作者 |
| R4 Read-only/Observer | 观察者、普通成员（只读态）、普通用户（只读态） |

> 业务名称可在 UI 与组织内职能集合中细化（`L0:370`「角色名称可在实现中细化」），但服务端权限校验只接受 R1–R4 四类 + 范围 + 动作三元组；任何业务角色不得绕过矩阵获得额外权限。

### 0.3 矩阵取值与冻结规则

| 取值 | 含义与冻结门槛 |
|---|---|
| `允许` | L0/L1 需求、SIGNED XDR 或 g0_1 明确授予且无未决冲突；受范围与 SoD 前置约束 |
| `禁止` | L0/L1/g0_1 明确禁止，或由默认拒绝原则（`L0:378`、`ARCH §13:958`、R4 只读、AI 仅快照）冻结 |
| `需审批` | `L0:378`、`ARCH §13:963`、`XDR-07/14`、g0_1 草案「按审批策略/需审批」明确要求人工审批；审批超时默认 `denied` |
| `NOT_FROZEN(XX)` | 原文仅「待冻结」或完全未定义角色-动作授予，且无签署裁决可直接推导；括号内为**责任模块**，须在 G0.3-2～G0.3-4 修订 L1 时补齐，**不得由实现默认选择** |

- **范围前提**：任何格均在「已由 03 授予对应 Organization/Project/Work Item 范围（`ORG-003`；`XDR-20`）且当前策略有效」前提下生效；范围外一律 `禁止` 或返回「受限引用」（`01:250`、`L0:370`）。
- **六类范围**：Organization / Project / Work Item / Workspace / Runtime / Knowledge；**39 项关键动作**覆盖 11 模块；人类矩阵 = 39 × 4 = **156 格**，另 **39 格 AI Employee 快照栏**（非人类角色），合计 **195 格**。

---

## 1. 角色 × 范围 × 动作矩阵（逐格冻结）

### 1.1 Organization 范围（O1–O7，7 动作 × 4 人类角色 = 28 格）

| ID | 关键动作（模块 / 需求 ID） | R1 Org Owner/Admin | R2 Project Admin/Lead | R3 Contributor/Reviewer | R4 Read-only/Observer | AI（非人类 / Assignment 快照） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| O1 | 查看 Organization/Role/Employee/Team 目录与组织概览（03 `ORG-002`、`EMP-005`） | NOT_FROZEN(03) | NOT_FROZEN(03) | NOT_FROZEN(03) | NOT_FROZEN(03) | 允许（仅当前 Assignment 授权范围只读投影） | `Review_03:184` 四格「待冻结」；`L0:374`；`Review_03:184` AI 列 |
| O2 | 创建/编辑 Organization 默认策略与 Role/Employee/Team 定义草稿（03 `ORG-001/ROLE-001/EMP-001/TEAM-001`；11 `SET-REQ-001`） | NOT_FROZEN(03/11) | NOT_FROZEN(03/11) | NOT_FROZEN(03) | 禁止 | 禁止 | `Review_03:185`（R4/AI 禁止）；`XDR-20` 策略归 11、资格归 03 |
| O3 | Role/Team 发布与归档（Draft→Published→Archived 不可变）（03 `ORG-REQ-006:145`；`XDR-16`） | NOT_FROZEN(03) | NOT_FROZEN(03) | 禁止 | 禁止 | 禁止 | `Review_03:186`（R3/R4/AI 禁止，R1/R2 待冻结）；`XDR-16` 版本不可变 |
| O4 | Human Member 邀请/停用/人类权限授予与变更（03 `ORG-003:98`；`XDR-20`） | NOT_FROZEN(03) | NOT_FROZEN(03)（仅项目范围） | 禁止 | 禁止 | 禁止 | `Review_03:187`；`XDR-20`「03 持 Human Member 授予」；`S1-7` SoD |
| O5 | 组织级 Permission/Execution Policy 配置、发布与回滚（11 `SET-003:96`、`SET-REQ-004:114/005:115`；`XDR-20`） | NOT_FROZEN(11)（受 §2 SoD 约束） | NOT_FROZEN(11)（项目范围） | 禁止 | 禁止 | 禁止 | `Review_11:218–219`；`DR-11-03/04/05`；`XDR-07` SoD |
| O6 | 审计配置、保留策略配置与备份/恢复演练（11 `SET-005:98`、`SET-REQ-010:120/014/016`；`XDR-15`） | NOT_FROZEN(11) | NOT_FROZEN(11) | 禁止 | 禁止 | 禁止 | `Review_11:223`；`DR-11-02`；`XDR-15` 拆 `SET-REQ-010`；`E2E:76` |
| O7 | 合规审计与日志/诊断包查看导出（11 `SET-007:100`、`SET-REQ-007:117/009:119`） | NOT_FROZEN(11) | NOT_FROZEN(11) | NOT_FROZEN(11)（诊断包待冻结；合规审计禁止） | 禁止 | 禁止 | `Review_11:221–222`；`AT-SET-005–009` |

### 1.2 Project 范围（P1–P6，6 动作 × 4 人类角色 = 24 格）

| ID | 关键动作（模块 / 需求 ID） | R1 | R2 | R3 | R4 | AI（非人类） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| P1 | 查看 Project / Repository Binding / 项目执行摘要（08 `PROJ-001/002/003`） | 允许 | 允许（本项目） | 允许（授权范围） | 允许（受限引用） | 允许（仅当前 Assignment 路径与引用） | `Review_08 D.3:223`；`01:250` 受限引用 |
| P2 | 创建/编辑/归档 Project 与 Repository Binding（08 `PROJ-001:94`、`PROJ-002:95`） | 允许 | 允许（本项目） | 禁止 | 禁止 | 禁止 | `Review_08 D.3:224`；`PROJ-001` 归档前检查活跃 Work Item |
| P3 | 项目级 Human Member 授予与项目角色分配（03 `ORG-003`；`XDR-20`） | NOT_FROZEN(03) | NOT_FROZEN(03) | 禁止 | 禁止 | 禁止 | `Review_03:187`；03 持授予，具体授权格待 03 冻结 |
| P4 | 授权 Waive（返工超 3 轮 / Quality Gate 豁免）（`XDR-14`、`S2-10`、`Review_09 BLK-06`） | 允许（须满足 §3 强制记录与 SoD） | 需审批（须为 Organization Owner 书面「授权 Project Admin」并留审计） | 禁止 | 禁止 | 禁止 | `XDR-14`；`S2-10`；`Decision_Record_v1.0:7,70,81` |
| P5 | Workflow Template 创建/编辑/发布/归档（模板策略随版本快照冻结）（05 `WF-001:96`、`WF-002:97`、`WF-008:103`；`XDR-11`） | NOT_FROZEN(05) | NOT_FROZEN(05) | NOT_FROZEN(05) | 禁止 | 禁止 | 05 §4.6:157–159 无角色-动作矩阵；`XDR-11` 模板策略归 05 |
| P6 | 通知设置（Notification Preference 分类开关/免打扰/汇总/审批升级）（11 `SET-004:97`、`SET-REQ-006:116/013`；`XDR-20`） | NOT_FROZEN(11) | NOT_FROZEN(11) | NOT_FROZEN(11)（仅自身偏好） | NOT_FROZEN(11)（仅自身偏好） | 禁止 | `Review_11:217`、`AT-SET-013`；`DR-11-06` 通知只读不改写来源 |

### 1.3 Work Item 范围（W1–W8，8 动作 × 4 人类角色 = 32 格）

| ID | 关键动作（模块 / 需求 ID） | R1 | R2 | R3 | R4 | AI（非人类） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| W1 | 创建 Work Item 草稿与编辑/版本修订（02 `WORK-010:106`、`WORK-022:118`） | NOT_FROZEN(02) | NOT_FROZEN(02) | NOT_FROZEN(02) | 禁止 | 禁止 | `Review_02 D.3:191` 全「待冻结」；R4 按只读基线禁止 |
| W2 | 确认 Work Item 执行方案（Revision + Team/Workflow Snapshot + Execution Plan；不建 Run/Session）（02 `WORK-018/019/020/021:114–117`；`S0-3`） | NOT_FROZEN(02) | NOT_FROZEN(02) | NOT_FROZEN(02) | 禁止 | 禁止 | `Review_02 D.3:191`；`S0-3` 时序链；`WORK-021` 不提前建 Session |
| W3 | Work Item / Work Task 状态更新与 Board 迁移（Claim 业务状态、main Completed 同步）（02 `WORK-005:100`、`TASK-003:127`；08 `WS-GIT-007`；`XDR-05/18`） | NOT_FROZEN(02) | NOT_FROZEN(02) | NOT_FROZEN(02) | 禁止 | 禁止（不得直接写业务状态；仅经 Daemon 领域命令） | `Review_02 D.3:191`；`XDR-05` 失败/Unknown 不得置权威 Claimed；`XDR-18` |
| W4 | 显式启动 Execution Plan 创建 Workflow Run（06 `WFR-001` 移交；`S0-3`） | NOT_FROZEN(06) | NOT_FROZEN(06) | NOT_FROZEN(06) | 禁止 | 禁止 | `XDR-04` WFR 归 06；06 §4.6:198–200 无角色矩阵 |
| W5 | Assignment 发起与锁定（Preflight Passed → Assignment Locked → `attemptId+fenceToken`；06 生成不可变权限快照）（06 `ASN-001–009:94–102`；`XDR-12/19/20`） | NOT_FROZEN(06/11)（受 §2 SoD 约束） | NOT_FROZEN(06/11)（受 §2 SoD 约束） | NOT_FROZEN(06/11)（受 §2 SoD 约束） | 禁止 | 禁止（不得自行发起或锁定 Assignment） | `XDR-07/20`、`S1-7`；`XDR-19` 06 在 Node Run Ready 后建 Assignment |
| W6 | Assignment 重新分配（建新 Assignment + Fence 旧 Attempt；停用员工不得新建后续 Assignment）（06 `ASN-010:103`；`S0-3`、`XDR-16`） | NOT_FROZEN(06) | NOT_FROZEN(06) | NOT_FROZEN(06) | 禁止 | 禁止 | `S0-3`；`XDR-16` 停用员工约束；06 §4.6 无角色矩阵 |
| W7 | Decision Gate 审批（代码/架构/权限/高风险命令/最终交付五类场景，P0 单级 Gate，超时保持阻塞）（07 `GATE-001–004:132–135`；`XDR-13`） | NOT_FROZEN(07)（须满足 §2 SoD） | NOT_FROZEN(07)（须满足 §2 SoD） | NOT_FROZEN(07)（须满足 §2 SoD，禁止自审自批） | 禁止 | 禁止 | `XDR-13` 07 持 DecisionGate/ApprovalRecord；`GATE-002` 人类确认；`S1-7` SoD |
| W8 | Business Acceptance 人类签收（Accept/Reject/Request Changes；Waive 不豁免）（09 `QLT-009:115`、§6.8:130–136；`XDR-14/18`） | NOT_FROZEN(09)（必须由授权人类签收） | NOT_FROZEN(09)（必须由授权人类签收） | NOT_FROZEN(09)（不得签收自身交付） | 禁止 | 禁止 | `S0-4`「必须授权人类签收」；`XDR-14`「不豁免 Business Acceptance」；`L0:390` |

### 1.4 Workspace 范围（S1–S6，6 动作 × 4 人类角色 = 24 格）

| ID | 关键动作（模块 / 需求 ID） | R1 | R2 | R3 | R4 | AI（非人类） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| S1 | 查看 Workspace / Worktree 状态、路径、Branch、Base SHA 与日志（08 `PROJ-005:98`、`PROJ-009:102`） | 允许 | 允许（本项目） | 允许（授权范围） | 允许（受限引用） | 允许（仅当前 Assignment 路径与引用） | `Review_08 D.3:223`；`PROJ-005` |
| S2 | Claim Task 并推送 remote main（远端成功才置权威 Claimed；失败/Unknown 进 `Needs Reconcile`）（08 `WS-GIT-001–004`；`L0-D14:498`；`XDR-05`） | 允许（经 Daemon 领域命令 + Claim Token 排他） | 允许（授权 Task） | 需审批（授权 Task + 高风险策略） | 禁止 | 需审批（仅经 Daemon 领域命令，禁止直接 push main；须审批） | `Review_08 D.3:226`；`XDR-05`；`S1-6`；`S1-7`；`Review_08 D.2:210–211` |
| S3 | 创建 Worktree / Feature Branch（Task 级 Feature Branch + 每 Attempt 独立 Worktree）（08 `PROJ-006:99`、`PROJ-007:100`；`XDR-06`） | 允许 | 允许 | 允许（授权 Workspace） | 禁止 | 允许（仅当前 Assignment 路径） | `Review_08 D.3:227`；`XDR-06`；`PROJ-006` |
| S4 | 删除/清理 Worktree 与 Feature Branch、强制操作与 `cleanup-pending` 重试（08 `PROJ-008:101`、`WS-GIT-008`；`L0:378`） | 需审批 | 需审批 | 需审批（默认拒绝，仅经审批例外） | 禁止 | 禁止 | `Review_08 D.3:229`；`L0:378`「删除/清理 Worktree 须明确策略和可审计确认/审批」；`Review_08 D.2:216–217` |
| S5 | 合并 main / 推送 Completed（高风险 Git merge/push；消费 09 `QualityGatePassed`）（08 `WS-GIT-006/007`；`ARCH §13:963`；`L0:378`） | 需审批 | 需审批（按策略） | 需审批 | 禁止 | 禁止（不得直接持有 main 写权限） | `Review_08 D.3:228`；`Review_08 D.2:213–215`；`ARCH:963` |
| S6 | `.env`/凭证引用与忽略文件白名单配置（禁止默认跨 Workspace 复制）（08 `PROJ-009:102`；`Review_11 BLK-04`） | 允许 | 允许 | 禁止 | 禁止 | 禁止 | `Review_08 D.3:230`；`ARCH §7.3:679`；`PROJ-009` |

### 1.5 Runtime 范围（T1–T6，6 动作 × 4 人类角色 = 24 格）

| ID | 关键动作（模块 / 需求 ID） | R1 | R2 | R3 | R4 | AI（非人类） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| T1 | 本机 CLI Discovery、扫描/禁用/启用与 Runtime 健康检查（04 `DISC-001–008:96–103`、`RUN-001–004:111–114`、`RT-REQ-007:142`） | NOT_FROZEN(04) | NOT_FROZEN(04) | NOT_FROZEN(04) | 禁止 | 禁止 | 04 §4.6:165–167 无角色矩阵；默认拒绝原则（`ARCH:958`） |
| T2 | Runtime Policy（设备约束）配置与策略下发至 Runtime Gateway（11 `SET-REQ-001:111`；`XDR-20`） | NOT_FROZEN(11) | NOT_FROZEN(11) | 禁止 | 禁止 | 禁止 | `DR-11-04/05`；`Review_11:218`；`XDR-20` 04 唯一执行判定 |
| T3 | Attempt 中断与恢复（Interrupt/Cancel、Pause Dispatch、Reconstructed/Resume，需 termination proof）（06 `SES-008–012:117–121`；`XDR-12`） | NOT_FROZEN(06) | NOT_FROZEN(06) | NOT_FROZEN(06) | 禁止 | 禁止（不得自行中断/恢复；Host 能力门控） | `XDR-12`、`S0-3`；06 §4.6 无角色矩阵 |
| T4 | Shell / 文件 / 网络 / 凭证访问高风险执行与审批回执（11 `SET-003:96`、`SET-REQ-004:114/011`；`ARCH §13`；`E2E-18:63`） | 需审批（须满足 §2 SoD：非策略配置人/非发起人） | 需审批（项目范围 + §2 SoD） | 需审批（仅授权审批人；禁止自审自批） | 禁止 | 需审批（默认拒绝；仅凭锁定快照 + OS sandbox 判定） | `L0:378`；`ARCH:958–963`；`XDR-07/20`；`Review_11 BLK-03`、`AT-SET-011` |
| T5 | 权限撤销传播至运行中 Attempt、审批超时默认 `denied`（`XDR-20`、`DR-11-05`、`AT-SET-011`、`E2E:76`） | 允许（仅收紧/撤销；经 Runtime Gateway 传播并审计） | 需审批（项目范围撤销须授权并留审计） | 禁止 | 禁止 | 禁止（不得绕过撤销；不得自行恢复权限） | `XDR-20`；`DR-11-04`「回滚禁止放宽已撤销权限」；`DR-11-05` |
| T6 | 诊断包/日志查看导出（脱敏、排除私有推理与未授权文件内容）（11 `SET-REQ-009:119/014`；`Review_11:221`） | NOT_FROZEN(11) | NOT_FROZEN(11) | NOT_FROZEN(11) | 禁止 | 禁止 | `Review_11:221`；`DR-11-03`；`AT-SET-009/014` |

### 1.6 Knowledge 范围（K1–K6，6 动作 × 4 人类角色 = 24 格）

| ID | 关键动作（模块 / 需求 ID） | R1 | R2 | R3 | R4 | AI（非人类） | 冻结依据 / NOT_FROZEN 责任 |
|---|---|---|---|---|---|---|---|
| K1 | 查看知识目录/详情/基础检索（仅已发布、权限范围内）（10 `KN-REQ-001:105/003:107/005:109`；`XDR-15`） | NOT_FROZEN(10) | NOT_FROZEN(10) | NOT_FROZEN(10) | NOT_FROZEN(10)（受限引用） | 允许（仅已发布 + 06 Assignment 最小权限过滤并审计；MVP 不自动注入） | `Review_10:183` 四格「待冻结」；`XDR-15`；`S2-11` |
| K2 | 创建知识候选 / 编辑草稿 / 打标签（正式决策与普通聊天隔离）（10 `KN-REQ-002:106/005:109`；`Review_10 KN-NEG-01`） | NOT_FROZEN(10) | NOT_FROZEN(10) | NOT_FROZEN(10) | 禁止 | 禁止（仅可经确认流程产出候选，I11；普通聊天不建知识） | `Review_10:184`；`KN-NEG-01`；`XDR-24` 正式决策归 10 |
| K3 | 审核 / 发布 Knowledge Version（六态审核发布，填 07 `approvalRecordId` 作 Source Reference）（10 `KN-REQ-005:109`；`XDR-24`） | NOT_FROZEN(10) | NOT_FROZEN(10) | NOT_FROZEN(10)（Reviewer 边界待定） | 禁止 | 禁止 | `Review_10:185`；`XDR-24`；`S1-8` |
| K4 | 标记过期/替代/归档与硬删除（10 `KN-REQ-005:109`；`Review_10:186`） | NOT_FROZEN(10) | NOT_FROZEN(10) | 禁止 | 禁止 | 禁止 | `Review_10:186` |
| K5 | 跨项目引用 / 共享知识与 `RetrieveKnowledge` 门控（I11）（10 `KN-REQ-004:108`；`XDR-15`） | NOT_FROZEN(10) | NOT_FROZEN(10)（需授权） | 禁止 | 禁止 | 禁止（I11 仅按 Assignment 快照过滤检索，不得跨范围引用） | `Review_10:187–188`；`XDR-15`；`L0:374` |
| K6 | 质量证据 Artifact 与 Knowledge Entry 引用权限（10 持全局目录、09 持质量证据登记）（`XDR-24`；09 `ART-003:96`；10 `KN-REQ-003:107`） | NOT_FROZEN(10/09) | NOT_FROZEN(10/09) | NOT_FROZEN(09) | 禁止（受限引用） | 允许（仅当前 Assignment 快照授权的 Artifact 与已发布知识引用） | `XDR-24`；`L0:374`「Artifact 权限来自 Assignment 快照」；`01:250` |

### 1.7 矩阵规模与 NOT_FROZEN 分布

| 范围 | 动作数 | 人类格（4 角色） | 人类 NOT_FROZEN 格 | AI 快照格（非人类） |
|---|---:|---:|---:|---:|
| Organization | 7 | 28 | 18 | 7 |
| Project | 6 | 24 | 9 | 6 |
| Work Item | 8 | 32 | 24 | 8 |
| Workspace | 6 | 24 | 0 | 6 |
| Runtime | 6 | 24 | 11 | 6 |
| Knowledge | 6 | 24 | 17 | 6 |
| **合计** | **39** | **156** | **79** | **39** |

> **矩阵维度规模**：6 范围 × 4 人类角色 × 39 动作 = **156 人类权限格**（+ 39 格 AI 非人类快照栏，共 195 格）；**NOT_FROZEN = 79 格**（均在人类格，已逐格注明责任模块）；冻结 116 格 = 77 人类格 + 39 AI 格。**NOT_FROZEN 按主责任模块**：02 = 9、03 = 11、04 = 3、05 = 3、06 = 9、07 = 3、09 = 6、10 = 14、11 = 16（小计 74）；另有 5 格跨模块共同责任：`O2×R1/R2` = `NOT_FROZEN(03/11)`、`W5×R1/R2/R3` = `NOT_FROZEN(06/11)`；合计 **79 格**（逐格清单见 §8.2）。

---

## 2. 职责分离（SoD）与 Waive 硬边界

1. **三权分立（FROZEN）**：**审批人 ≠ 策略配置人 ≠ Assignment 发起人**（`XDR-07`、`S1-7`、`DR-11-03`）。服务端必须在审批提交时校验 `approverId / policyConfiguratorId / assignmentInitiatorId / actorId` 四值互不相等；任一相等即 `denied` 并写 append-only `AuditRecord`（`AT-SET-005/014`）。
2. **禁止自审自批（FROZEN）**：
   - 策略配置人不得批准自己配置规则触发的高风险动作（`DR-11-03` 选项 A）；
   - Assignment 发起人不得批准自己发起的 Assignment 关联高风险动作；
   - Review Result 提交者与 Defect 修复者不得为同一 Employee 自证通过，最终 Business Acceptance 不得由执行者或被豁免交付的责任人签收（`Review_09 BLK-08:97`、`S0-4`）；
   - `Decision Gate` 审批人不得为被审批对象（代码/权限/高风险命令）的提交人（`GATE-003/004`、`XDR-13`）。
3. **Waive（FROZEN，仅两类授权主体）**：
   - **授权范围**：仅 **Organization Owner（R1）** 或 **授权 Project Admin（R2，须 Organization Owner 书面授权并留审计）** 可执行 Waive；R3/R4/AI 一律 `禁止`（`XDR-14`、`S2-10`、`Decision_Record_v1.0:7,70,81`）。
   - **触发条件**：默认最大返工轮次 = **3 轮**；超限 `Max Rounds Exceeded` 阻断自动 Cycle，须授权人类显式 Waive 或终止交付，并计入 Acceptance Summary。
   - **强制记录字段**：理由（reason）、SHA 范围（shaRange）、有效期（expiresAt）、风险承担人（riskOwner），缺一即服务端拒绝；写入 append-only `AuditRecord` 与 Acceptance Summary。
   - **展示与到期**：`Waived` 与 `Passed` 区分展示；到期自动回退 `Failed`，不得静默续期。
   - **不可豁免**：Waive **不豁免 Business Acceptance 人类签收**（`XDR-14`、`S2-10`、`S0-4`），亦不豁免 SoD 与高风险动作审批。

---

## 3. 四层策略优先级、唯一执行判定与统一回执

### 3.1 优先级冻结（FROZEN，`XDR-07`、`S1-7`、`DR-11-04`）

```
Organization Policy（安全上限）
  > Runtime Policy（设备约束）
    > User Preference（仅收紧，不得放宽上层）
      > 锁定 Assignment Snapshot（Preflight Lock 时不可变）
```

- 冲突裁决：下层只能**收紧**上层上限；任何 User Preference 试图放宽 Organization Policy 即 `denied`（`AT-SET-REQ-001`）。
- 不可变约束：Assignment Lock 时绑定 `policyVersion` / `snapshotHash`（`06 ASN-004:97`、`ASN-009:102`）；资源配置变化与策略热更新**不得原地改变已运行 Attempt**（`L0:122,215`、`XDR-12`、`DR-11-04`）。
- 回滚约束：策略回滚须审批并留审计，**禁止放宽已撤销权限**、禁止改写已锁定的 Assignment 快照（`DR-11-04/05`、`AT-SET-REQ-005`、`AT-SET-015`）。

### 3.2 权威归属与唯一执行判定（FROZEN，`XDR-20`、`S1-7`、`DR-11-05`）

| 职责 | 唯一权威模块 | 依据 |
|---|---|---|
| 策略声明、审批规则、通知偏好 | **11 Settings** | `SET-003/SET-REQ-001/004/005/006`；`XDR-20` |
| Human Member 人类权限授予 | **03 AI Organization** | `ORG-003:98`；`XDR-20` |
| 生成不可变权限快照 | **06 Agent Execution** | `ASN-004:97`、`ASN-009:102`；`XDR-20`；`S0-3` |
| **唯一执行与判定** | **04 Runtime `PermissionPart` + OS sandbox** | `ARCH §2.5:253`、`§4.4:518`（PTY Host 不是 sandbox）、`§11.2:905`（`LaunchAttempt` 携带 `workspacePolicy`/`permissionPolicy`）、`§13:956–964`；`L0:410` |
| 决策门与审批记录 | **07 Collaboration**（`DecisionGate`/`ApprovalRecord`） | `GATE-001–004`；`XDR-13/24` |
| 质量门禁与结果 | **09 Quality Governance**（`QualityGate`/`Result`） | `XDR-13/18/24` |

> UI 隐藏与前端校验不构成权限边界；服务端领域命令 + 执行端 `PermissionPart`/OS sandbox 双重强制校验（`L0:374/378`、`ARCH §13`、`Review_08:232`）。Agent Host 自身权限提示不得被 Maestro 静默绕过（`L0:378`）。

### 3.3 统一回执、超时与撤销传播（FROZEN，`XDR-07/20`、`S1-7`、`DR-11-05`）

- **统一四态回执**：`denied | awaiting-approval | approved | revoked`（契约：`LaunchAttempt`、`ApprovalDecisionRecorded`、`PermissionRevoked`）。
- **审批超时默认 `denied`**：禁止静默放行或自动升级为 `approved`；P0 单级 Decision Gate 超时保持阻塞（`XDR-13`）。
- **撤销传播**：权限撤销立即经 **Runtime Gateway** 传播至运行中 Attempt，执行端返回 `revoked`，按策略停止/暂停/等待重授权并写审计；回滚不得恢复已撤销权限（`DR-11-05`、`AT-SET-011`、`E2E:76`）。
- 所有拒绝、审批、撤销、回执均进入 append-only `AuditRecord`，含 `actorType/actorId/approverId/assignmentId/attemptId/correlationId`（`AT-SET-014`）。

---

## 4. 五类高风险动作与密钥管理

### 4.1 五类高风险动作默认拒绝 / 审批矩阵（FROZEN）

> **最小审批联系人口径**（不编造具体人名）：至少 **1 名满足 §2 SoD 的授权人类审批人**（非策略配置人、非 Assignment 发起人、非动作触发者），由 **07 `DecisionGate` / `ApprovalRecord`** 承载；组织级高风险动作最小联系人为 **Organization Owner（R1）**，项目级为 **Organization Owner 授权的 Project Admin（R2）/ 授权审批人**；P0 仅单级 Gate（`XDR-13`、`GATE-004`、`DR-11-03`）。超时默认 `denied`。

| 类别 | 默认动作 | R1 / R2 / R3 / R4 | AI（Assignment 快照） | 最小审批联系人 | 依据 |
|---|---|---|---|---|---|
| **Shell** | 默认拒绝（仅 `commandAllow` 白名单内放行；破坏性命令一律需审批） | 需审批 / 需审批 / 需审批（仅授权审批人）/ 禁止 | 需审批（执行端唯一判定） | 非策略配置人且非发起人的 R1 或授权 R2（1 名授权人类审批人） | `L0:378`、`ARCH:958/963`、`SET-003:96`、`SET-REQ-004:114`、`E2E-18:63` |
| **文件** | 默认拒绝（路径边界 + 防 symlink/path traversal；仅快照授权路径；删除/清理 Worktree 需审批） | 需审批（删除/清理时）/ 需审批 / 需审批（默认拒绝）/ 禁止 | 需审批；越界一律 `denied` | 同上 | `L0:378`、`ARCH:959`、`PROJ-008:101`、`Review_08 D.3:227–229` |
| **网络** | 默认拒绝（仅按任务授权域名/端口；环境变量按任务授权） | 需审批 / 需审批 / 需审批 / 禁止 | 需审批；未授权网络访问 `denied` | 同上 | `ARCH:960`、`L0:378`、`SET-REQ-004:114` |
| **Git merge / push** | 默认拒绝自动执行；merge main / push Completed 必须审批；Claim 推送 remote main 需高风险策略 + Claim Token 排他 | 需审批 / 需审批 / 需审批 / 禁止 | 禁止直接持有 main 写权限；Claim 仅经 Daemon 领域命令且需审批 | 同上 + 消费 09 `QualityGatePassed`（SHA+Build ID+证据，Agent 自报不算） | `L0:378`、`ARCH:963`、`XDR-05`、`Review_08 D.2:213–215`、`D.3:226–228` |
| **发布**（最终交付 / 正式资产与版本发布） | 默认拒绝自动发布；必须审批；Business Acceptance 另需授权人类签收 | 需审批（Waive/发布须 §2 约束）/ 需审批 / 禁止 / 禁止 | 禁止 | R1 或授权 R2 + 独立授权人类签收人（SoD） | `L0:378`、`ARCH:963`、`XDR-14/16/18`、`S0-4`、`09 §6.8:133–136` |

### 4.2 密钥管理硬约束（FROZEN，`XDR-15`、`Review_11 BLK-04`、`ARCH §13:960/§10.3:887/§7.3:679`）

1. **引用 ID**：策略、配置、Artifact 与命令参数中只允许出现凭证**引用 ID**；明文值只存 **OS credential store**（MVP 本机；I12 受保护凭证库）。
2. **瞬间注入**：仅在**受权工具执行瞬间**注入目标工具进程环境；**不进入 prompt、Chat、Transcript、Terminal 回显、Event、Artifact、Handoff、Room、通知、诊断包及普通 Agent 上下文**（`ITER I12:892`、`E2E-18:63`）。
3. **持久化前脱敏**：统一在持久化前过滤（`ARCH:887`）+ 输出侧二次扫描；诊断包命中密钥即中止生成并审计（`SET-006:99`、`SET-REQ-008:118/009:119`、`AT-SET-006/009/012`）。
4. **跨 Workspace 隔离**：`.env` 等 ignored 文件禁止默认跨 Workspace 复制，共享须白名单 + 权限策略（`08 PROJ-009:102`、`ARCH:679`）。
5. **审计**：append-only `AuditRecord` 只记录引用 ID、注入对象、执行者、时间与结果，**不记录明文**（`AT-SET-005/014`）。
6. **证据状态**：相关能力当前 `BLOCKED / NOT_TESTED`，`PASS = 0`；不得以原型内存模拟或 Contract-POC 宣称密钥隔离已通过。

---

## 5. 跨模块边界条款（FROZEN，`XDR-20/24`、`S1-8`、`DR-11-06/07`）

| 模块 | 权威持有 | 明确禁止 / 边界 |
|---|---|---|
| **11 Settings** | `User/Organization Settings`、`Execution Policy`、`Permission Policy`、`Notification Preference`、`Audit Configuration` 的策略声明、审批规则与通知偏好（默认配置值） | 只读订阅领域事件 + 已读/稍后态，`dedupeKey` 幂等；**禁止改来源业务状态**（07 Inbox/Approval、09 Test/Result、06 异常），禁止拥有 `WorkspaceLayout` 实例，禁止直接执行权限判定 |
| **03 AI Organization** | `Human Member` 人类权限授予（`ORG-003`）；只读资格匹配查询（`S1-8`） | 不绑定 CLI/Runtime/Workflow/Session（`L0-D02`），不发起 Assignment |
| **01 Workbench** | `WorkspaceLayout` 实例运行时持久化（桌面本地按 `userId+organizationId+scope`；`XDR-01`、`DR-11-07`、`ARCH §8.3:717–749`） | 不拥有 Workflow/Session/Task 权威状态；仅按受限引用展示无权限对象（`01:250`） |
| **07 Collaboration** | `DecisionGate` / `ApprovalRecord`、Room/Message/Inbox/Delivery/Handoff（五类审批场景编排；P0 单级 Gate + 超时保持阻塞，多级链 P1/I9+） | 不拥有 Agent 私有会话上下文（`L0:358`）；普通消息不改业务状态（`COL-008:103`）；不复制私有 Transcript（`XDR-21`） |
| **09 Quality Governance** | `QualityGate` / `Result`、`Review`/`Test`/`Defect`/`Rework`/`Acceptance` 与质量证据 Artifact 登记；发布事件供 07 只读引用 | 不把 Agent 自报成功视为质量通过（`L0:360`）；不拥有全局 Artifact 目录与 Knowledge Entry（`XDR-24`） |
| **10 Knowledge Center** | Artifact 全局目录与 Knowledge Entry、知识条目审核门控（六态审核发布、稳定 Entry ID/Version） | 仅「已发布」进入检索/引用；MVP 不自动注入 Agent 上下文（`XDR-15`、`KN-REQ-005:109`）；普通聊天消息不得直接发布知识（`KN-NEG-01`） |
| **06 Agent Execution** | 生成不可变权限快照（`ASN-004/009`）、Assignment/Attempt/Session 与 `executionOutcome` | 不解释策略自行放行；不定义员工长期身份 |
| **04 Runtime** | 唯一执行判定（`PermissionPart` + OS sandbox） | 不拥有策略配置权威；PTY Host 不是 sandbox（`ARCH:518`） |
| **02 Work Center** | Work Item 验收标准与候选映射展示/人工调整（`XDR-19`） | 不直接绑定 CLI/Runtime；`GIT-001..010` 重复表删除，改 `WC-CLAIM-001..006`（`XDR-17`） |
| **08 Workspace & Git** | 唯一主责 `WS-GIT-001..010`、Workspace/Worktree 隔离与 Git 证据（`XDR-17/06`） | 不决定 Agent 模型行为；不默认复制 ignored/凭证文件 |
| **AI Employee** | **仅持当前 Assignment 最小权限快照**（Work Item、Workspace 路径、命令/工具白名单、网络能力、Artifact 权限、审批策略；`L0:374`） | 不是登录账号；不因 Role 资格自动扩权；不得直接持有 main 写权限、不得自行发起 Assignment 或改写人类业务状态 |

> 禁止直接写入其他模块内部表；跨模块只允许稳定命令/API/IPC 与领域事件（`L0 §7:344`、各 L1 §4.7）。

---

## 6. 服务端强制校验与负向用例清单

> 所有用例状态均为 `NOT_TESTED` 或 `BLOCKED`（依赖真实桌面客户端 + Daemon + CLI/Runtime/凭证库），`PASS = 0`；证据字段绑定 `E2E:7`。审批超时阈值数值按 `XDR-23` 维持 `NOT_FROZEN（待 I0 设备基线实测）`，不得编造。

| 编号 | 负向场景 | 服务端 / 执行端强制校验点 | 预期拒绝、回执与审计 | 依据 | 当前状态 |
|---|---|---|---|---|---|
| NEG-01 | 运行中撤销 Assignment 权限后继续触发越权工具调用 | 04 Runtime Gateway 传播 `PermissionRevoked`；执行端按 `snapshotHash`/`policyVersion` 重判 | `revoked`；Attempt 停止/暂停/待重授权；append-only `AuditRecord` | `XDR-20`、`DR-11-05`、`AT-SET-011`、`E2E:76` | BLOCKED / NOT_TESTED |
| NEG-02 | 高风险动作审批超时未决 | 07 Gate 超时 + 04 执行端等待边界 | 默认 `denied`，禁止静默放行；Gate 保持阻塞 | `XDR-07/13/20`、`DR-11-05` | NOT_TESTED |
| NEG-03 | 自审自批（审批人 = 提交人 / Reviewer 自证通过） | 07 `ApprovalRecord` + 09 Review 校验 `approverId ≠ actorId` | `denied`；写审计 | `XDR-07`、`Review_09 BLK-08:97`、`GATE-003` | NOT_TESTED |
| NEG-04 | SoD 三权冲突（审批人 = 策略配置人 或 = Assignment 发起人） | 服务端校验 `approverId / policyConfiguratorId / assignmentInitiatorId` 互异 | `denied`；写审计 | `XDR-07`、`S1-7`、`DR-11-03` | NOT_TESTED |
| NEG-05 | 未授权 Waive（R3/R4/AI，或缺理由/SHA 范围/有效期/风险承担人） | 09/07 服务端校验授权主体 + 四字段 + 3 轮上限 | 拒绝并阻断自动 Cycle；`Waived` 不豁免 Business Acceptance 签收；到期回退 `Failed` | `XDR-14`、`S2-10` | NOT_TESTED |
| NEG-06 | 诱导 Agent 打印密钥 / `.env` 或查日志、Artifact、Room、通知、诊断包 | 持久化前脱敏 + 输出侧二次扫描 + 诊断包中止 | 标记密钥命中次数 = 0；仅显示引用 ID/脱敏占位；写审计 | `SET-006:99`、`SET-REQ-008/009/012`、`Review_11 BLK-04`、`E2E-18:63` | BLOCKED |
| NEG-07 | 未发布知识被检索 / 引用 / 注入 Agent 上下文；普通聊天消息直接发布知识 | 10 查询门控 `status=已发布` + `approvalRecordId` Source Reference；I11 按 06 快照过滤 | 拒绝并返回「受限引用」，不泄露标题/路径/片段；无 `KnowledgeVersionPublished` 事件 | `XDR-15/24`、`KN-REQ-005:109`、`KN-NEG-01/02` | NOT_TESTED |
| NEG-08 | 越权 `WorkspaceLayout`（11 或用户直接改写 01 布局实例 / 跨设备同步） | 01 权威持久化校验 `userId+organizationId+scope`；11 只提供默认配置值 | 拒绝写 01 实例；不跨设备同步 | `XDR-01/20`、`DR-11-07`、`ARCH §8.3:717–749` | NOT_TESTED |
| NEG-09 | User Preference 放宽 Organization Policy；回滚放宽已撤销权限；热改已锁定 Assignment | 11 四层优先级计算 + 06 不可变快照 `snapshotHash` | `denied`；运行中 Attempt 快照不变 | `DR-11-04/05`、`L0:122,215`、`AT-SET-REQ-001/005` | NOT_TESTED |
| NEG-10 | AI Employee 访问快照外文件路径 / 危险 Shell / 外网 / 直接 push main | 04 `PermissionPart` + OS sandbox，路径边界防 symlink/traversal | `denied`；写审计 | `L0:374/378`、`ARCH §13`、`E2E-18:63`、`Review_08 D.3:226–228` | BLOCKED |
| NEG-11 | 11 通知「已读/稍后」反向改写 07 Inbox/Approval 或 09 Test 状态 | 11 只读事件订阅 + `dedupeKey` 幂等，写接口不暴露来源业务状态 | 来源业务状态前后一致；重复事件不重复显示 | `XDR-20`、`DR-11-06`、`SET-REQ-006:116`、`AT-SET-004/006` | NOT_TESTED |
| NEG-12 | Claim 远端推送失败或回执 Unknown 后本地置权威 Claimed / 建分支 | 08 服务端按 `RemoteMainClaimedPushed` 成功事件 + Claim Token 排他 | 进入 `Needs Reconcile`，禁建分支/Worktree；错误码 `TaskAlreadyClaimed`/`MainAdvancedConflict` | `XDR-05`、`S1-6`、`L0-D14:498`、`Review_08 D.2:206,210–211` | BLOCKED |
| NEG-13 | Agent 自报成功即解锁下游 / 合并 main / 标记业务接受 | 08 `MergeToMain` 消费 09 `QualityGatePassed`（SHA+Build ID）；09 三态分离 | 阻断合并与下游解锁；`executionOutcome` ≠ `qualityResult` ≠ `businessAcceptance` | `XDR-18`、`L0-D12:496`、`QLT-008:114`、`Review_08 D.2:213` | NOT_TESTED |
| NEG-14 | 旧 Attempt 迟到事件覆盖当前状态或已确认 Artifact 指针 | 06 `attemptId + fenceToken` + 09 版本锚点校验 | 迟到事件仅入历史/审计，不改当前状态 | `L0 §9.3:396–398`、`OBS-007:135`、`XDR-12` | NOT_TESTED |
| NEG-15 | 以原型内存模拟、Contract-POC 或 Agent 自报充当权限测试 PASS | 证据状态双轴校验，`E2E:7` 字段与真实客户端/执行端日志对照 | 标 `UNSUPPORTED` / `BLOCKED/NOT_TESTED`，禁止 PASS | `XDR-09`、`S0-1`、`E2E:7,73–77`、`Decision_Record_v1.0:48` | NOT_TESTED |
| NEG-16 | 以 UI 隐藏代替服务端权限校验（直接调接口/跨模块写表） | UI + 应用服务 + 执行端纵深防护；禁止跨模块内部表写入 | 服务端拒绝并返回受限引用/deny；写审计 | `L0:374/378`、`L0 §7:344`、`Review_08:232`、`10 §4.6:136` | NOT_TESTED |

---

## 7. 11 份 L1 §4.3 / §5 权限段逐条修订映射

> **定位校正**：`Release_Readiness §2.0:34` 所列权限矩阵行号为 Draft 定位（如 `01:245–251`），实际各 L1「§4.6 权限与审计」行号为下表所列；修订以实际行号为准。所有修订由 G0.3-2～G0.3-4 执行，本文件不改写 L1。S2-13 要求 11 份 `XX-AT-01–10` 模板伪验收全部废弃并替换为 g0_1 `Review_XX` 可执行用例。

| 模块 | 现行权限段定位 | 需替换 / 补充条目与行号定位（§4.3 / §5） | 修订动作与引用本矩阵条款 | 裁决 / 责任依据 |
|---|---|---|---|---|
| 01 Workbench | §4.6:253–255；§4.5:245–251 | §4.3 字段与数据校验:235（改 `:235` 重复编号）、§4.5:250「受限引用」、§5:275；`WB-AT-01–10`:299+ | 替换泛化模板为：`01` 持 `WorkspaceLayout` 实例，11 只提供默认配置；无权限关联对象仅显示受限引用；UI 按钮不作为权限边界 | `XDR-01/07/20`、`DR-11-07`、本文件 §1.6 K6、§5、NEG-08/16 |
| 02 Work Center | §4.6:199–201 | §4.3:181、§5 需求表 `WORK-010:106`、`WORK-018/019/020/021:114–117`、`TASK-001:125`、重复 `GIT-001..010:136–145`、`§6.2:148`；`WORK-AT-01–10` | 删除重复 Git 表保留 `WC-CLAIM-001..006`；补 Work Item 创建/确认/状态迁移/Claim 业务状态角色格（W1–W3 NOT_FROZEN 责任 02）；确认执行方案不建 Run/Session；补 §2 SoD 引用 | `XDR-04/05/07/17/18`、`Review_02 B-02/B-03/D.3:190–191`、本文件 §1.3、§2 |
| 03 AI Organization | §4.6:169–171 | §4.3:151、§5 `ORG-001:96`、`ORG-003:98`、`ROLE-001:105`、`EMP-001:115`、`TEAM-001:127`、`ORG-REQ-006:145`；`ORG-AT-01–10`:215+ | 角色名严格对齐 `L0:370`；补 O1–O4/P3 角色格（NOT_FROZEN 责任 03）；冻结 Role/Team `Draft→Published→Archived` 不可变与 Plan 固化版本；明确 03 持 Human Member 授予、只读资格匹配查询 | `XDR-07/16/19/20`、`Review_03 M-03-05/§6.3:180–188`、`DR-11-03`、本文件 §0.2、§1.1 |
| 04 Agent Runtime Management | §4.6:165–167 | §4.3:147、§5 `DISC-006:101`、`RT-REQ-007:142`、`ADP-003:124`、`RUN-004:114`；`RT-AT-01–10`:211+ | 补 T1 NOT_FROZEN(04) 责任与 R4/AI 禁止；明确 04 Runtime `PermissionPart` + OS sandbox 为**唯一执行判定**、统一四态回执、撤销传播；禁用「禁用所有安全检查」无保护开关 | `XDR-09/20`、`ARCH §2.5:253/§4.4:518/§13`、`Review_11 BLK-03`、`DR-11-05`、本文件 §3.2/§3.3 |
| 05 Workflow Management | §4.6:157–159 | §4.3:139、§5 `WF-001:96`、`WF-002:97`、`WF-003:130`、`WF-008:103`、`WF-REQ-006:133`；`WF-AT-01–10`:203+ | 补 P5 角色格 NOT_FROZEN(05)；冻结模板级策略归 05 且随版本快照冻结、已发布版本不可原地篡改；`WFR-001–011` 全部移交 06（XDR-04） | `XDR-04/07/11`、`Review_05 B1`、本文件 §1.2 P5、§5 |
| 06 Agent Execution Management | §4.6:198–200 | §4.3:180、§5 `ASN-004:97`、`ASN-008:101`、`ASN-009:102`、`ASN-010:103`、`SES-008–012:117–121`、`OBS-007:135`；`EX-AT-01–10` | 冻结 06 生成不可变权限快照（`policyVersion`/`snapshotHash`）、Assignment 发起与重新分配 + Fence 旧 Attempt 的 SoD 约束（W4–W6 NOT_FROZEN 责任 06/11）；中断/恢复 Host 门控 + termination proof；不自行解释策略放行 | `XDR-07/12/19/20`、`S0-3`、`S1-7`、`DR-11-05`、本文件 §1.3、§3.2 |
| 07 Agent Collaboration Center | §4.6:192–194 | §4.3:174、§5 `COL-008:103`、`INB-006:114`、`GATE-002:133`、`GATE-003:134`、`GATE-004:135`、`GATE-005:136`；`COL-AT-01–10` | 冻结 07 拥有 `DecisionGate`/`ApprovalRecord` 与五类审批场景、P0 单级 Gate + 超时保持阻塞；W7 角色格 NOT_FROZEN(07) 并承载 §2 SoD 校验；普通消息不改业务状态 | `XDR-13/20/21/24`、`GATE-001–004`、本文件 §1.3 W7、§2、§5 |
| 08 Workspace & Git | §4.6:182–184 | §4.3:164、§5 `PROJ-006:99`、`PROJ-008:101`、`PROJ-009:102`、重复 `GIT-001..010:110–119` → `WS-GIT-001..010`；`WS-AT-01–10`:228+；`Review_08 D.3:219–232` | 以 `Review_08 D.3` 为底冻结 S1–S6 全部 24 人类格 + AI 快照栏；将 `D.3` 业务角色列替换为 R1–R4 并加 SoD；`Claim`/`merge main`/`清理` 写入高风险审批与 `Needs Reconcile`/`cleanup-pending` | `XDR-05/06/07/17`、`L0:378`、`ARCH §13`、`Review_08 B-02/B-03/D.2/D.3`、本文件 §1.4 |
| 09 Code Review & Quality Governance | §4.6:172–174 | §4.3:154、§5 `ART-003:96`、`QLT-001:107`、`QLT-008:114`、`QLT-009:115`、`§6.8:130–136`、`QG-REQ-008/009:150–151`；`QG-AT-01–10`（废弃）；`Review_09 BLK-08:94–98` | 补 §4.6.1 角色×动作矩阵（W8/K6 NOT_FROZEN 责任 09）；冻结禁止自审自批、Waive 仅 R1/授权 R2 且四字段齐备、不豁免 Business Acceptance 签收；`Waived`/`Passed` 区分、到期回退 `Failed`；弃用模板伪验收 | `XDR-13/14/18/24`、`S2-10`、`L0:389/390`、`Review_09 BLK-06/BLK-08`、本文件 §2.3 |
| 10 Knowledge Center | §4.6:134–136 | §4.3:116、§5 `KNW-001:94`、`KN-REQ-003:107`、`KN-REQ-004:108`、`KN-REQ-005:109`、`KN-REQ-006:110`；`KN-AT-01–10`:180+；`Review_10 §6.3:179–190` | 补 K1–K6 角色格（NOT_FROZEN 责任 10）；冻结六态审核发布 + 「仅已发布可检索/引用」门控、正式决策与聊天隔离、10 持审核门控与全局 Artifact 目录、I11 `RetrieveKnowledge` 按 06 快照过滤并审计；向量语义检索维持 `NOT_TESTED/UNSUPPORTED` | `XDR-15/24`、`S2-11`、`Review_10 BLK-04/05/06`、`KN-NEG-01–03`、本文件 §1.6 |
| 11 System Settings | §4.6:140–142（另 §4.1 嵌 §5.13:90、误拼 `# 6.`:104） | §4.3:122、§5 `SET-001:94`、`SET-003:96`、`SET-004:97`、`SET-005:98`、`SET-006:99`、`SET-REQ-001:111`、`SET-REQ-004:114`、`SET-REQ-005:115`、`SET-REQ-006:116`、`SET-REQ-007:117`、`SET-REQ-008:118`、`SET-REQ-010:120`；`SET-AT-01–10`:186+；`§6.3:213–225` | 修复章节拼接与重号（DR-11-01）；§1.3:33 角色名改对齐 `L0:370`；补 O5–O7/P6/T2/T4–T6 角色格（NOT_FROZEN 责任 11）；冻结四层优先级、五类高风险默认拒绝矩阵、四态回执与超时 denied、撤销传播、密钥引用 ID + OS credential store + 持久化前脱敏 + append-only `AuditRecord`、只读通知订阅；拆 `SET-REQ-010` 并新增 P0 `SET-REQ-011/012/014/016`；合并 `SET-001` 至 `SET-REQ-002` 并标清 01 布局所有权 | `XDR-07/14/15/20`、`S1-7`、`S2-10/11`、`DR-11-01–07`、`Review_11 BLK-03/04/07/08`、本文件 §2/§3/§4/§5 |

---

## 8. 冻结范围与 NOT_FROZEN 清单

### 8.1 能力与证据状态

- **文本层 FROZEN**：本矩阵、SoD、四层优先级、五类高风险与密钥约束、边界条款、负向用例清单均冻结为文本规格。
- **运行层 NOT_TESTED / PASS = 0**：所有服务端校验、执行端拒绝、撤销传播、密钥脱敏与备份恢复演练均须在真实桌面客户端 + Daemon + CLI/Runtime + OS credential store 上按 `E2E:7` 取证（`L0-D15:499`、`XDR-09`、`S3-14`）。原型模拟 `UNSUPPORTED`；Contract-POC 仅「策略契约验证 PASS」，不代表真实集成通过。

### 8.2 NOT_FROZEN 格逐格清单（79 格，按责任模块归集）

| 责任模块 | NOT_FROZEN 格编号 | 数 |
|---|---|---:|
| 02 Work Center | W1×R1, W1×R2, W1×R3, W2×R1, W2×R2, W2×R3, W3×R1, W3×R2, W3×R3 | 9 |
| 03 AI Organization | O1×R1, O1×R2, O1×R3, O1×R4, O2×R3, O3×R1, O3×R2, O4×R1, O4×R2, P3×R1, P3×R2 | 11 |
| 04 Agent Runtime | T1×R1, T1×R2, T1×R3 | 3 |
| 05 Workflow | P5×R1, P5×R2, P5×R3 | 3 |
| 06 Agent Execution | W4×R1, W4×R2, W4×R3, W6×R1, W6×R2, W6×R3, T3×R1, T3×R2, T3×R3 | 9 |
| 07 Collaboration | W7×R1, W7×R2, W7×R3 | 3 |
| 09 Quality Governance | W8×R1, W8×R2, W8×R3, K6×R1(10/09), K6×R2(10/09), K6×R3 | 6 |
| 10 Knowledge | K1×R1, K1×R2, K1×R3, K1×R4, K2×R1, K2×R2, K2×R3, K3×R1, K3×R2, K3×R3, K4×R1, K4×R2, K5×R1, K5×R2 | 14 |
| 11 System Settings | O5×R1, O5×R2, O6×R1, O6×R2, O7×R1, O7×R2, O7×R3, P6×R1, P6×R2, P6×R3, P6×R4, T2×R1, T2×R2, T6×R1, T6×R2, T6×R3 | 16 |
| 跨模块共同责任（03/11、06/11） | O2×R1(03/11), O2×R2(03/11), W5×R1(06/11), W5×R2(06/11), W5×R3(06/11) | 5 |
| **合计** | — | **79** |

> 核对说明：74 格主责任 + 5 格跨模块共同责任 = **79 格**，与 §1.7 及 §1 各表逐格标注完全一致；K6×R4 与 W5×R4 已冻结为「禁止」，不计入。S1–S6（Workspace 范围）24 个人类格已全部冻结，无 NOT_FROZEN。

---

**文件结束｜G0.3-1 角色×范围×动作权限矩阵 v1.0（文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0）**
