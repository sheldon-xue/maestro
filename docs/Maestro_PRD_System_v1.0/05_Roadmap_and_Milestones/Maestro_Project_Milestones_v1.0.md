# Maestro 项目里程碑基线 v1.0（Project Milestones）

> **文档性质**：G0.3 签署后的项目级里程碑与门禁基线（v1.0，2027-01-02 编制并落盘）。  
> **适用范围**：Maestro I0–I12 全路线；MVP 范围 = I0–I8 的累积成果，I8 完成并通过 G4 门禁后才可正式认定 MVP 达成。  
> **依据（均为已落盘基线）**：`04_Global_Specs/Decision_Record_v1.0.md`（SIGNED，2027-01-01，L0 决策变更 0）、`00_Product_Baseline/Maestro_L0_Product_Requirements_PRD_v1.0.md`、`02_Traceability_and_Acceptance/Maestro_Requirements_Traceability_Matrix_v1.0.md`、`02_Traceability_and_Acceptance/Maestro_End_to_End_Acceptance_Scenarios_v1.0.md`、`04_Global_Specs/G0_4_Blocker_Closure_Report.md`、`source_baselines/Maestro_Technical_Solution_Architecture_v2.0.md` §16–17、`source_baselines/Maestro_AI_Software_Organization_迭代规划.md`、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`、`04_Global_Specs/Global_State_Machines_v1.0.md`、`04_Global_Specs/Global_Field_Dictionary_v1.0.md`。  
> **约束**：本文件只把已签署裁决与基线转换为里程碑、门禁和验收条件，**不新增或修改任何 L0 决策、需求 ID、E2E 编号或能力状态**；与 L0/Decision_Record 冲突时，以后两者为准。  
> **随附文档**：`Maestro_Iteration_Roadmap_v1.0.md`（逐迭代范围、依赖、产出与时间盒）。

---

## 1. 里程碑规则

1. **里程碑是结果与门禁，迭代是时间盒。** 里程碑只在退出条件全部满足并有证据时判定“达成”；迭代结束不等于里程碑达成。
2. **状态分两层，不混用。**
   - 里程碑执行状态：`ACHIEVED / IN_PROGRESS / NOT_STARTED / BLOCKED`。
   - 产品能力状态：能力支持状态（`Supported / Unsupported / Not Tested`）× 证据状态（`PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`）。截至本稿，**产品能力 `PASS = 0`**。
3. **初始事实（2027-01-02）：**
   - G0.3 裁决已签署并全量落盘，L0 决策变更 0，24 项 XDR 生效；
   - 四项全局规格已落盘，但 75 条性能数值阈值、79 格权限矩阵、28 条状态转换 + SM-49、112 条 G0.3 新增/改名 ID 仍为 `NOT_FROZEN / PROPOSED`；
   - 80 项 Blocker 文本层闭环 57 / 部分闭环 23 / 未闭环 0；`PASS = 0`；
   - 当前仓库无任何既有 Maestro 实现源码，I0 定位为“从零建立实现基线”（用户 2027-01-01 确认），不沿用“盘点既有代码”的假设；
   - Contract-POC（5 组 18 项）仅代表“策略契约验证 PASS”，Orca `v1.4.327` 尚未锁定 40 位 SHA、未编译、无真实 Agent CLI 运行证据。
4. **每个里程碑必须同时具备五层证据：** 产品/交互、设计/契约、实现、验证（单元/集成/E2E + 真实桌面客户端）、交付（文档/合并/状态/证据包）。
5. **窗口表达：** 采用相对周 `T0+Wn`（T0 = I0 启动日，待确认），仅作规划用时间盒上限；不设定日历承诺。M1 达成时按实测速率校准后续时间盒，调整只允许改窗口，不允许降门槛。
6. **取消/重排规则：** I9–I12 为方向性规划，可在 M6 后按 MVP 反馈重排优先级；M1–M6 的 MVP 范围未经产品负责人 L0 决策记录不得削减。

---

## 2. 里程碑总览

| 里程碑 | 名称 | 覆盖迭代 / 架构阶段 | 相对窗口（建议上限） | 门禁 | 状态（2027-01-02） | 核心结果 |
|---|---|---|---|---|---|---|
| **M0** | 产品基线与裁决签署 | G0.1–G0.4（G0.3 SIGNED） | 已完成 2027-01-01 | G0（有条件通过） | **ACHIEVED（文本层）** | 24 项 XDR 签署、四项全局规格落盘、追踪矩阵与 11 份 L1 收敛；仅允许进入 I0 |
| **M1** | 实现基线与工具链就绪 | I0 + P0-A | T0+W1～W2（2 周） | **G1** | NOT_STARTED | 40 位 Orca SHA + 许可证结论 + 可复现工具链 + 设备/性能基线 + 领域模型/Schema/事件骨架 + NOT_FROZEN 冻结评审 + 证据与测试台账 |
| **M2** | 数字组织与研发任务闭环 | I1 → I2 → I3 + P0-B | T0+W3～W9（7 周） | **G2** | NOT_STARTED | 7 导航工作台壳、组织/角色/员工/团队、项目/工作项/任务/看板、真实远端 Git Claim 与 Worktree、Process/PTY Host 源码移植 |
| **M3** | 工作流与真实单 Agent 执行闭环 | I4 → I5 + P0-C | T0+W10～W15（6 周） | **G3a** | NOT_STARTED | 7 类节点可复用工作流、Role Match/预检、≥2 真实 CLI 执行、Session 按需创建、Attempt Fence、并行隔离；ARCH §17 9/11 条转绿 |
| **M4** | 多 Agent 协作闭环 | I6（§17 第 9 条） | T0+W16～W17（2 周） | **G3b** | NOT_STARTED | Work Item 级 Room、逐收件人投递、Inbox、结构化 Handoff、Question 与单级 Decision Gate；ARCH §17 10/11 条转绿 |
| **M5** | 质量、产物与交付闭环 | I7（§17 第 7 条收口 + E2E-20 最小集） | T0+W18～W20（3 周） | **G3c** | NOT_STARTED | 执行监控、Artifact/真实 Diff、Review/Test/Defect/Rework 3 轮、Waive 审计、三态分离、知识 MVP、真实远端 merge/cleanup；ARCH §17 11/11 条全绿 |
| **M6** | **MVP 发布（第一阶段完成）** | I8 | T0+W21～W22（2 周） | **G4** | NOT_STARTED | E2E-01～19 + E2E-20 最小集全绿（或有评审豁免）、五类演练完成、Critical/Blocker 清零、安装/升级/迁移通过、三方签字 |
| **M7** | 组织规模化与知识资产 | I9–I11（P1，方向性） | M6 后重排 | 阶段门禁 P1 | NOT_STARTED | 多团队/负载调度、事件自动化、知识检索与复用（语义检索按实测定状态） |
| **M8** | 分布式执行与企业治理 | I12（产品 P1 / 架构 P2，方向性） | M6 后重排 | 阶段门禁 P2 | NOT_STARTED | 远程 Runtime、多设备策略分发、组织级权限模板、审计中心与合规导出、自动化备份与凭证库 |

### 2.1 门禁口径说明

- 原“G0–G4”五门禁细化为：**G0 基线门**（M0）、**G1 实现基线门**（M1）、**G2 产品骨架门**（M2）、**G3 真实执行与质量门**（拆为 G3a/G3b/G3c，对应 M3/M4/M5）、**G4 MVP 发布门**（M6）。拆分只增加中途可验证性，不降低任何门禁、不放宽 MVP 范围。
- `ARCH §17` 11 条门槛按实际交付归属拆分：M3 需闭合可归属 I0–I5 的 **9 条**（SHA/许可证、Process Host 独立构建、PTY Host 实编译运行、≥2 真实 CLI、ID 映射、Fence/幂等、重启恢复、布局恢复不误杀 Session、权限/密钥威胁建模与测试）；第 9 条 Inbox 属 I6，在 **M4** 闭合；第 7 条真实远端 Claim/merge/cleanup 属 I3/I7，最迟在 **M5** 闭合。**11/11 全绿是 M5/G3c 的硬条件，也是进入 G4 的前置。**
- `XDR-05` 受保护分支直推可行性：必须在 I3 首个真实远端 Claim 任务前完成真实远端实测；若直推不可行，须在 I3 门禁前提交受控例外 ADR 并由产品负责人裁决，禁止用本地 bare remote Contract-POC 代替。

---

## 3. 里程碑详卡

### M0｜产品基线与裁决签署（ACHIEVED，文本层）

| 项 | 内容 |
|---|---|
| 覆盖 | G0.1 11 模块只读审查 → G0.2 跨模块集成审查 → G0.3 裁决签署与修订包 → G0.4 闭环复核与落盘 |
| 结果 | `Decision_Record_v1.0.md` SIGNED（2027-01-01）；24 项 XDR 生效，L0 决策变更 0；`04_Global_Specs/` 落盘 7 篇；11 份 L1、MATRIX、L0 文字标注、原型 HTML、技术方案修订落盘；线上知识库同步 39 篇子文档（另 1 篇总览与 6 个分组目录） |
| 证据 | 提交 `bb12b06`、`07bb9e0`、`b1e8077`；G0.4 闭环报告：80 Blocker 文本层 57 闭环 / 23 部分闭环 / 0 未闭环；296 条可执行验收用例替换 110 条 `XX-AT` 模板伪验收 |
| 退出判定 | **达成（有条件）**：G0.4 判定“有条件 GO，仅允许进入 I0”；不得宣布基线完全冻结或放行 I1–I8 标 PASS |
| 遗留 | 112 PROPOSED IDs、79 权限格、28 状态转换 + SM-49、75 性能数值 `NOT_FROZEN`；05/06 逐 P0 用例缺口 → 全部带入 M1，不阻塞 M1 启动（`MATRIX §3.1/§7.1` 统计口径已于落盘时修正对齐） |
| 下一门禁 | M1（G1） |

### M1｜实现基线与工具链就绪（G1）

| 项 | 内容 |
|---|---|
| 覆盖 | I0（从零建立实现基线）+ 架构 P0-A（源码闭包审查与工具链准备） |
| 目标结果 | 在写任何业务功能之前，建立可复现、可审计、可取证的实施起点：上游源码锁定、工具链可构建、设备与性能基线有实测、领域模型与仓库骨架定型、所有 `NOT_FROZEN` 项完成裁决 |
| 进入条件 | M0 达成；I0 启动日 T0 确认；仓库 main 工作区干净；目标开发设备与 OS 清单确认（至少 1 台主开发机；Windows/macOS 均可作为主平台，未测平台如实标 `UNSUPPORTED`） |
| 退出条件（全部满足） | 1. **Orca 锁定**：clone `v1.4.327` 记录完整 40 位 Commit SHA、tag 对应关系、许可证扫描结果、MIT NOTICE 保留方案、Process Host / PTY Host / Worktree 源文件与 import 闭包清单（P0-A）。<br>2. **工具链**：固定 Node/pnpm/Rust/Tauri/PostgreSQL/Temporal 版本并文档化；`pnpm install --frozen-lockfile` + Process Host 包测试通过；`cargo clippy --all-targets --locked -- -D warnings` 与 `cargo test --locked` 至少在开发目标平台实际通过并留原始日志。<br>3. **设备与性能基线**：按 `GPM §4` 采集硬件/OS/运行时/真实 CLI 基线，产出实测报告；75 条性能口径的数值阈值提出评审稿（能实测的按实测；不能测的保持 `NOT_FROZEN` 并登记责任人与计划）；此前不得标 PASS。<br>4. **仓库骨架**：Tauri 2 + React / NestJS / PostgreSQL / Temporal + 独立 Runtime Node 的目录、构建、lint、单测与 CI 基线可运行；数据库迁移框架、核心领域模型（Organization / Project / Work Item / Team / Role / Employee / Workflow / Execution Plan / Run / NodeRun / Assignment / Attempt / Maestro Session / Provider Binding / Room / Artifact / Knowledge）、事件 envelope 与稳定 ID 规则通过评审；Schema 级禁令写入迁移/模型约束（Employee/Team/Workflow/Runtime Node 无永久 CLI/Runtime/ProviderSession/Workflow 外键）。<br>5. **冻结评审**：112 条 PROPOSED/NOT_FROZEN ID 逐条裁决（冻结/改名/废弃/延后，延后者不得计入 MVP 通过率）；79 格权限矩阵与 28 条状态转换 + SM-49 完成产品/技术评审并签署（或明确标为不进入 MVP 验收）；补齐 05/06 逐 P0 用例缺口。<br>6. **台账**：能力状态台账（双轴 + 15 项能力字典）建立；测试台账把 296 条可执行用例与 MATRIX 373 P0 / 423 唯一 ID 对齐，并复核 §3.1/§7.1 与 §3.2 口径一致性（2027-01-02 已修正）；`E2E:7` 证据目录模板与 `skill`/脚本化采集方式就绪；Contract-POC 边界声明写入基线。<br>7. **建模决策**：P0-A 发现的平台/移植范围差异（如 PTY Host 平台支持、打包方式）形成 ADR；不得在此阶段改 L0 决策。<br>8. **禁止项确认**：未锁定 SHA 前不得声称“已集成 Orca v1.4.327”；不改写 Contract-POC 为真实能力 PASS |
| 必需证据 | I0 审计报告（从零基线版）、Orca 40 位 SHA 与许可证扫描报告、工具链构建与测试原始日志、设备/性能基线报告、领域模型与 Schema 评审记录、冻结评审记录、测试/能力台账、ADR 更新 |
| 主要模块 | 04 / 11 / 全部（模型与契约） |
| 关键风险 | GitHub 访问与上游 tag 解析；本机缺少 Rust/Cargo/pnpm 或安装受限；Windows 与 macOS 行为差异；性能基线样本不足；冻结评审拖延 |
| 里程碑判定 | G1 签字（产品负责人 + 技术负责人）；允许进入 I1/I2 与 P0-B 任务领取，但业务能力 `PASS` 仍为 0 |

### M2｜数字组织与研发任务闭环（G2）

| 项 | 内容 |
|---|---|
| 覆盖 | I1（统一工作空间与导航）→ I2（组织架构与 AI 员工体系）→ I3（项目、工作项与任务管理，含 Git Claim 基础）+ P0-B（可移植源码模块化） |
| 目标结果 | 用户能在真实桌面客户端中管理数字组织、项目、工作项与任务，并用真实远端 Git 完成首次 Claim/分支/Worktree 闭环；团队与工作流保持解耦；CLI 不作为员工档案属性 |
| 进入条件 | M1 达成；I1/I2/I3 所需契约与 Schema 基线已评审；受保护分支直推 spike 已在首个真实 Claim 任务前完成并形成 ADR（或产品负责人裁决） |
| 退出条件（全部满足） | 1. **I1 壳**：7 个一级导航全部可达；Global App Bar、Workspace Tree、双 Pane、Tab 新建/切换/拖拽/分栏比例、Inspector、Bottom Dock、⌘K 命令面板可用；`WorkspaceLayout` 按 `userId + organizationId + scope` 持久化并带 `schemaVersion`；重启恢复布局、坏 Tab/失效引用安全降级、后台运行不因关闭 Tab 停止；Chat 无有效 Assignment/Attempt 只显示空态与“执行分配”入口，**不生成**前端 Session ID；原型 6 类违规逻辑清零。<br>2. **I2 组织**：Organization、Human Member、Role Definition/Version（Draft→Published→Archived 不可变）、Employee Profile、Employee Qualification、Team Definition/Version、Team Member 全部真实 CRUD 与持久化；员工可加入多个团队、团队可含多个员工；Schema/API 断言 Employee/Team Member 无 CLI/Runtime/ProviderSession 永久外键；四类人类角色权限基线与 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）在服务端生效；停用员工当前 Attempt 可继续、不得新建后续 Assignment。<br>3. **I2 CLI Discovery**：真实启动扫描本机已安装 CLI，未知安装保留、损坏/失败项不阻塞、`Discovered/Identified` 与 `Executable` 严格区分；产出真实 `ScanID`/Discovery Record 证据；Adapter 真实能力实测不在此阶段主张（归 M3 / P0-C）。<br>4. **I3 业务**：Project 与真实 Git 仓库绑定；Work Item、Revision、Work Task、依赖、验收标准、看板/列表、合法状态转换与非法转换拒绝；四种 Team/Workflow 组合入口可创建并独立保存；确认方案只保存 Execution Plan Snapshot，**不创建 Workflow Run、不创建 Session**。<br>5. **I3 Git Claim**：`WS-GIT-001–010` 的 Claim 主链在**真实托管远端 + 真实桌面客户端**通过：两个独立 Clone 并发 Claim 同一 Task 仅先推 remote main 者获胜；失败或 Unknown 不置权威 Claimed、禁止建分支/Worktree、进入 `Needs Reconcile` 可 fetch 对账与幂等重试；`cleanup-pending` 默认阻塞下一 Claim；Task 级 Feature Branch + 首个 Attempt 隔离 Worktree 建立；真实远端操作日志与提交 SHA 留证。<br>6. **P0-B 移植**：Process Host 独立包/crate 可从 Maestro 仓库独立构建并保留原始与新增测试；Rust PTY Host 独立 sidecar 在开发目标平台实际编译运行（协议先兼容再版本化）；Worktree parser/Git operations 逐项移植且不移植 Orca Repo 数据模型；Runtime Part Contract 与装配器在 Maestro 新建；MIT NOTICE 完整。<br>7. **证据**：E2E-01、E2E-02、E2E-13 全流程真实证据包；E2E-03 四组合入口、E2E-14 Claim 前置段、E2E-17 壳恢复有证据；所有相关 P0 用例按 `E2E:7` 留证，不得以原型/静态页/Mock 计 PASS |
| 必需证据 | 真实桌面客户端录屏/截图 + 后端事件 + DB 断言 + Schema 检查 + 真实远端 Git 日志与 SHA + 本机 CLI Discovery 原始结果 + 独立构建/测试日志 |
| 主要模块 | 01 / 02 / 03 / 04 / 08 / 11（+ 05/06 仅契约预置） |
| 关键风险 | 受保护分支不允许直推（回退方案需裁决）；Git 并发与网络 Unknown 状态处理；组织权限格未冻结导致返工；I1 壳与 I2/I3 业务数据边界（XDR-10：I1 仅壳）；Worktree 与 Windows 路径语义 |
| 里程碑判定 | G2 签字；允许进入 I4/I5 与 P0-C |

### M3｜工作流与真实单 Agent 执行闭环（G3a）

| 项 | 内容 |
|---|---|
| 覆盖 | I4（工作流设计与运行）+ I5（Agent 会话工作台 / 真实执行）+ P0-C 主体 |
| 目标结果 | 工作流可设计、发布、复用并按显式启动运行；能在至少两种真实 Agent CLI 上完成真实会话、Attempt、Fence、取消/恢复闭环；Session 严格按需创建 |
| 进入条件 | M2 达成；ARCH §17 前 9 条中归属 I0–I5 的条目具备可验证基础；≥2 种真实 Agent CLI 可用（至少 1 种结构化接入、1 种 Terminal/ACP 接入）；P0-B sidecar 可被 Runtime Node 装配 |
| 退出条件（全部满足） | 1. **I4 定义侧**：Workflow Definition/Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy 完整；画布可编辑/保存/再打开；Draft→Published 不可变；7 类节点（Agent Task、Parallel Group、Review、Human Approval、Condition、Handoff、Test）可配置；DAG 无环校验与非法连线拒绝；Node 只声明 Role Requirement（模板 JSON/Schema 无 employeeId/cliId/agentInstallationId）；模板策略随版本快照冻结。<br>2. **I4 匹配与运行创建**：Role Match 展示资格理由、缺口、候选优先级，多候选不静默锁定；Blocker 阻断计划确认；显式启动后才由 06 创建 Workflow Run 与 Node Run；Run/NodeRun 状态机、并行/汇合、暂停派发语义生效。<br>3. **I5 真实执行**：≥2 种真实 CLI 经 Runtime Node 被发现、识别、预检并真实运行；完成 create / prompt / stream / interrupt / exit / resume（若声明支持）全链路；`Adapter × OS × Host 版本` 15 项能力矩阵逐项有 Verification Evidence，未测组合标 `UNSUPPORTED` 或 `NOT_TESTED`。<br>4. **I5 时序与 Session**：Preflight Passed → Assignment Locked（不可变资源快照含 agentInstallationId、cliFingerprint、adapterVersion、capabilitySnapshotVersion）→ `attemptId + fenceToken` → 才创建/唤醒 Maestro Session 与 Provider Session → LaunchAttempt → Running；Prepared 及之前 Session/Binding 计数为 0、无 Host 进程；Maestro Session 绑定 `Employee × Work Item × Workspace × 安全上下文`；Provider Binding 变化保留历史，Maestro Session ID 稳定；Chat 视图 + Inspector 呈现。<br>5. **Fence 与恢复**：Stale Attempt 迟到事件只入历史，不覆盖当前 Attempt 的状态、Provider Binding 或 Artifact；Pause Dispatch 与 Interrupt/Cancel Attempt 分离，取消需 termination proof（terminated / not-found / unknown）；原生 Resume 仅在实测 `resume=Supported` 组合验收，不支持时创建新 Binding 并标 `Reconstructed`；无法判定进入 `Needs Reconcile`；两个 Worktree 并行执行证明隔离；Runtime / Daemon / UI 分别重启后状态对账正确。<br>6. **ARCH §17 9/11 条转绿**：SHA 与许可证、Process Host 独立构建与测试、PTY Host 实编译运行、≥2 真实 CLI、ID 映射完整、Fence/幂等、重启恢复、布局恢复且关 Tab 不杀 Session、权限与密钥威胁建模/测试。其余 2 条（Inbox、真实远端 merge/cleanup）登记至 M4/M5，**不得宣称 §17 已全绿**。<br>7. **证据**：E2E-05、E2E-06、E2E-07、E2E-08、E2E-11、E2E-12 全流程证据；E2E-18/19 有专项证据；E2E-03/04 完成端到端取证 |
| 必需证据 | 真实 CLI 版本与调用日志、Host PID/进程树、Attempt/Fence 事件链、Session/Binding 表计数、终止证明、重启对账日志、Worktree 隔离与并行录制、DAG 与模板 Schema 断言、能力矩阵证据 |
| 主要模块 | 04 / 05 / 06（+ 01 Chat 视图、02 Work Item 入口、11 策略快照） |
| 关键风险 | 真实 CLI 能力差异与原生 Resume 缺失；PTY Host Windows 兼容；ADR-026 未实测导致 Diff Review 阻塞（归 M5）；受保护分支与真实远端前置；Schema 级禁令返工；时长超时 |
| 里程碑判定 | G3a 签字；允许进入 I6；**不得在 M5 前宣称 ARCH §17 全绿** |

### M4｜多 Agent 协作闭环（G3b）

| 项 | 内容 |
|---|---|
| 覆盖 | I6（Agent 协作中心）；闭合 ARCH §17 第 9 条（Inbox 投递/Ack/重试/去重/Gate 阻塞） |
| 目标结果 | 多个独立 Agent 围绕同一 Work Item 在协作室中完成结构化沟通、问题答复、正式交接与人工审批，且不改写正式业务状态 |
| 进入条件 | M3 达成；Room/Message/Delivery/Inbox/Handoff/DecisionGate 状态机与字段契约冻结；07 页面级规格与原型修订已落地 |
| 退出条件（全部满足） | 1. **Room 与消息**：仅 Work Item 级 Collaboration Room；成员（人类 + AI 员工）管理；12 类消息超集；消息带发送者、接收者、类型、关联 Work Item/Task/Artifact；时间线完整可追溯。<br>2. **逐收件人投递**：Delivery 4+2 态、Inbox 6 态；`dedupeKey` 幂等，重复投递不产生重复 Inbox；失败可重试，断开重连后状态正确；通知只读订阅领域事件，不回写来源业务状态。<br>3. **Question / Gate**：普通 Question 不暂停 Workflow；阻塞式 Decision Gate 仅单级（多级链 P1/I9+）；Gate 未通过下游 Node Run 等待；审批记录 append-only，含审批人、时间、证据、决策；审批超时保持阻塞；危险动作审批超时默认 `denied` 且经 Runtime 传播审计。<br>4. **Handoff**：结构化字段（来源/目标员工、Work Item、相关 Task、目标、输入 Artifact、相关决策、验收标准、来源 Session、状态、结果 Artifact）；接收方可确认、请求补充或拒绝；`Handoff.Accepted` 后由 05/06 解析后续 Assignment；**禁止 Session 转移与私有 Transcript 复制**。<br>5. **边界**：Agent 不得仅凭聊天文本修改正式业务状态；Room 与 Employee Session 独立；打开 Room 不创建 Host 进程。<br>6. **ARCH §17 第 9 条转绿**：Inbox 投递、Ack、重试、重复消息去重与 Gate 阻塞通过真实测试（10/11）。<br>7. **证据**：E2E-09、E2E-10 全流程证据；E2E-18 权限/敏感信息在协作面有专项证据 |
| 必需证据 | Room 时间线、逐收件人 Delivery/Inbox 状态与幂等键、断开重连日志、Handoff 记录、Gate 审批记录、下游等待事件、无 Host 进程断言 |
| 主要模块 | 07 / 06 / 05 / 01 / 11 / 03 |
| 关键风险 | 投递状态与 Gate 状态混淆；消息类型超集落地不全；审批超时/撤销传播；Agent 绕过结构化通道写状态 |
| 里程碑判定 | G3b 签字；允许进入 I7 |

### M5｜质量、产物与交付闭环（G3c）

| 项 | 内容 |
|---|---|
| 覆盖 | I7（执行监控、产物与质量闭环）+ 知识中心 MVP 最小集 + ADR-026 落地判断；闭合 ARCH §17 第 7 条，达成 11/11 |
| 目标结果 | 执行可观测、产物可追溯、质量可判定、返工可循环、知识可发布引用；三态严格分离；真实远端合并/清理可执行且可审计 |
| 进入条件 | M4 达成；ADR-026 提升路径与 Diff Review 实测方案明确；质量门禁状态机/字段/权限格已冻结；知识 MVP 最小集范围按 XDR-15 冻结 |
| 退出条件（全部满足） | 1. **执行监控**：Execution Center 展示真实 Workflow/Node/Attempt/Session 状态；日志、工具调用与事件可按 Work Item/NodeRun/Session 追溯；超时、失败、阻塞、进程退出可识别并处理；页面刷新/重启不丢历史。<br>2. **产物与版本**：Artifact 全局目录归 10；每个产物记录生成者、来源 Task、来源 Session、所属 NodeRun、版本、审核状态、验收状态；真实 Git Diff、Commit SHA、分支状态可见且与证据绑定。<br>3. **Review / Test**：Review Context/Comment/Result 绑定具体 SHA/版本；Test Plan/Run/Case/Report 绑定版本与执行 Assignment；旧 SHA 的 PASS 不适用于新 SHA；测试执行必须经真实执行链路（06）而非自报。<br>4. **质量门禁与三态**：`executionOutcome` 由 06 写，`qualityResult` 与 `businessAcceptance` 由 09 写；禁止单一 `completed`；下游解锁仅当 `Succeeded AND Quality Gate Passed/Waived AND 无阻塞 Decision Gate`；Business Acceptance 必须授权人类签收；main 上 `Completed` 仅表示代码合并与远端同步。<br>5. **Defect / Rework / Waive**：失败用例转 Defect、分配、修复、新 SHA 重新 Review/Test；Rework 默认最多 3 轮，超限 `Max Rounds Exceeded` 阻断自动 Cycle；Waive 仅 Organization Owner / 授权 Project Admin 可执行，记录理由、SHA 范围、有效期、风险承担人；`Waived` 与 `Passed` 区分展示，到期回退 `Failed`；不豁免业务验收。<br>6. **知识 MVP**：E2E-20 最小集全部通过——知识空间/条目/版本、来源引用（含 `approvalRecordId`）、标签/分类、六态审核发布与过期/替代、稳定 Entry ID/Version、正式决策与聊天隔离；查询门控“仅已发布可检索/引用”；不自动注入 Agent 上下文；语义检索标 `NOT_TESTED/UNSUPPORTED` 或留 I11。<br>7. **Workspace 与 Git 收口**：Workspace 隔离、合并 main、main 标记 Completed 并推送、清理 Feature Branch/Worktree 的严格顺序在**真实托管远端 + 真实桌面客户端**通过；脏目录/进程占用/未合并禁止清理；`cleanup-pending` 处理正确；ADR-026 若未完成实测则 Diff Review 维持 `BLOCKED` 且不得进入 G4。<br>8. **ARCH §17 第 7 条转绿 → 11/11 全绿**；`cleanup-pending`、真实远端 merge/cleanup 证据完整。<br>9. **证据**：E2E-14、E2E-15、E2E-16、E2E-20（最小集）全流程证据；质量/返工/Waive 审计链完整 |
| 必需证据 | Execution Center 实况、Artifact 版本与来源链、真实 Diff/SHA、旧 PASS 失效记录、Defect→Rework→新 SHA 复测链、Waive 记录与到期回退、三态字段与事件、真实远端 merge/cleanup 日志、知识发布/来源/查询门控证据 |
| 主要模块 | 06 / 08 / 09 / 10（+ 02/05/07/11） |
| 关键风险 | ADR-026 未提升导致 Diff Review 阻塞；三态字段归属回归；Waive 越权/到期不失效；知识审核门控被绕过；真实远端清理冲突 |
| 里程碑判定 | G3c 签字；ARCH §17 11/11 全绿；允许进入 I8 |

### M6｜MVP 发布（G4，第一阶段完成）

| 项 | 内容 |
|---|---|
| 覆盖 | I8（MVP 端到端验证与发布） |
| 目标结果 | 用一个真实但规模可控的软件需求，真实跑通“需求 → PRD → 方案 → 团队/工作流 → 员工/CLI 分配 → 并行开发 → 跨员工协作交接 → QA/缺陷/返工 → 人工验收 → 真实合并交付”的完整闭环；**只有此时才可宣布 MVP 达成** |
| 进入条件 | M5 达成（ARCH §17 11/11 全绿）；I1–I7 全部退出；Critical/Blocker 缺陷趋势收敛 |
| 退出条件（全部满足） | 1. **E2E 门禁**：E2E-01～E2E-19 P0 场景全部通过或有经评审签署的豁免；E2E-20 基础目录/来源引用按 MVP 范围通过；每条绑定 `E2E:7` 15 项证据字段与真实桌面客户端证据。<br>2. **五类演练**：中断恢复；旧 Attempt 迟到事件保护；双端并发 Claim；权限撤销传播；数据备份/恢复演练（P0 `SET-REQ-016`）全部有记录。<br>3. **能力矩阵**：至少在目标 OS/真实 Agent Host 组合完成实测；未验证组合明确列为不支持/未验证，不做泛化承诺；密钥隔离验证无明文泄露（日志/通知/Artifact/Room/诊断包）。<br>4. **缺陷**：Critical/Blocker 清零；High 缺陷有明确豁免负责人与计划；无未处理阻断级缺陷。<br>5. **工程与交付**：所有代码合并 main；数据库迁移在真实数据副本/升级路径通过；本地安装/升级/迁移通过；MVP 文档、操作手册、已知问题清单完成；单元/集成/E2E 回归通过。<br>6. **验收样本**：使用一个真实可控需求，覆盖 ≥2 名产品或方案类 Agent、1 名研发负责人、前端/后端各 1 名、1 名 QA，多个独立 Session、至少 1 个并行阶段、≥1 次跨员工 Handoff、≥1 次测试失败与返工、最终真实合并交付（ITER §I8 建议验收项）。<br>7. **签字**：产品、研发、QA 对同一构建版本与同一证据包签字；Release Readiness 归档。<br>8. **非目标确认**：I9–I12 能力未进入 MVP 门禁；I12 远程 Runtime 等保持 P1/P2，不计为 MVP 缺失 |
| 必需证据 | MVP 端到端验收报告（逐条 E2E 证据索引）、五类演练记录、缺陷清单与豁免、安装升级记录、回归报告、已知问题、三方签字页、发布构建 SHA |
| 主要模块 | 全部 11 个模块 |
| 关键风险 | E2E 证据链不完整；真实 Host/OS 组合覆盖不足；返工轮次超限；备份恢复/权限撤销演练不充分；时间盒超支但降门槛 |
| 里程碑判定 | G4 签字 → **MVP 达成**；未通过则回到未闭环迭代，不允许以“功能已完成”替代 |

### M7｜组织规模化与知识资产（P1，方向性）

| 项 | 内容 |
|---|---|
| 覆盖 | I9 高级组织与资源调度、I10 智能工作流与组织自动化、I11 知识、记忆与工程资产管理 |
| 目标结果 | 从单团队人工编排扩展到多团队/资源调度、事件驱动自动化与可追溯知识复用 |
| 进入条件 | M6 达成；MVP 使用反馈与瓶颈评估完成；I9–I11 优先级经产品负责人重排确认 |
| 退出条件（摘要） | I9：多团队参与同一 Work Item、团队依赖、真实负载、有理由的推荐、人工可覆盖、替换不丢成果、资源兼容识别；多级审批链与多层 Split 工作台。<br>I10：规则可真实触发、幂等不重复建任务、动态任务继承上下文、自动调度遵守能力与权限、失败可暂停/人工、全动作审计、规则版本化启停。<br>I11：`RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计；FTS 实测；向量语义检索按实测标状态；知识引用可追溯、过期不冒充最新；员工工作记忆与会话摘要可治理。<br>所有 P1 能力不得回溯计入 MVP 通过率 |
| 主要模块 | 03 / 04 / 05 / 06 / 07 / 09 / 10 / 11 |
| 判定 | 阶段门禁 P1（按迭代分别取证，不并入 G4） |

### M8｜分布式执行与企业治理（P2 架构 / 产品 P1，方向性）

| 项 | 内容 |
|---|---|
| 覆盖 | I12 分布式执行与企业级治理 |
| 目标结果 | 从单机 AI 组织演进为多设备、可治理的组织级软件生产平台 |
| 进入条件 | M6 达成；M7 相关能力与安全基线就绪；远程 Runtime 架构方案与威胁建模通过评审 |
| 退出条件（摘要） | 多设备注册/注销与状态可见；远程 Worker 独立启停；跨设备调度遵守资源/能力约束；断线重连不重复执行、不丢成果；多设备/多项目隔离；高风险操作受策略控制；密钥不进普通 Agent 上下文；多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库；审计完整可追溯 |
| 说明 | 远程 Runtime 维持**产品 P1 / 架构 P2**，不进入 MVP 门禁（XDR-15/22） |
| 主要模块 | 04 / 06 / 08 / 11 |
| 判定 | 阶段门禁 P2 |

---

## 4. 里程碑—迭代—门禁对照

| 里程碑 | 迭代 | 架构阶段 | 门禁 | 关键 E2E | 需求/用例覆盖口径（参考） |
|---|---|---|---|---|---|
| M0 | G0.1–G0.4 | — | G0 | — | 24 XDR、423 唯一 ID（P0 373 / P1 50）、296 条可执行用例全部 `NOT_TESTED/BLOCKED`，PASS=0 |
| M1 | I0 | P0-A | G1 | 不单独计 E2E 通过；为 E2E-01 与后续证据链做基线预备 | I0 映射 55 次 P0 引用（多迭代重复计）；40 位 SHA、设备/性能基线、冻结评审 |
| M2 | I1 → I2 → I3 | P0-B | G2 | E2E-01/02/03/13/14（前置）/17 | I1 16 次、I2 70 次、I3 94 次 P0 引用（多迭代重复计） |
| M3 | I4 → I5 | P0-C | G3a | E2E-03/04/05/06/07/08/11/12/18/19 | I4 129 次、I5 138 次 P0 引用；ARCH §17 9/11 |
| M4 | I6 | P0-C → P1 过渡 | G3b | E2E-09/10 | I6 44 次 P0 引用；ARCH §17 10/11 |
| M5 | I7 | P1（工作台/质量） | G3c | E2E-14/15/16/20（最小集） | I7 168 次、I11 10 次 P0 引用；ARCH §17 11/11 |
| M6 | I8 | 全阶段验收 | G4 | E2E-01～19 + E2E-20 最小集 | I8 190 次 P0 引用；MVP 发布门禁 5 条 |
| M7 | I9–I11 | P1 扩展 | P1 阶段门禁 | 各迭代真实客户端证据 | P1 50 条需求；不计入 MVP 通过率 |
| M8 | I12 | P2 | P2 阶段门禁 | 各迭代真实客户端证据 | I12 70 次 P0 引用（含 15 条跨 I0–I8 基础治理项；治理 MVP 已含于 I0–I8） |

> 注：`P0 引用次数` 取自 `MATRIX §5.2` 逐 P0 映射总表的迭代列，同一 P0 可映射多个迭代，因此不可相加作为需求总数。全局需求口径以 `MATRIX §3.2` 为准：423 唯一 ID = P0 373（有效验收 313 + 历史别名 60，按 §5.2 处置列）+ P1 50。2027-01-02 落盘时已修正 `MATRIX §3.1` 分模块统计（01 现行 10、08 继承 20、10 G0.3 2/3，合计 199 + 112 + 112 = 423）与 §7.1 别名口径（60），I0 仅需复核，不再待修。

---

## 5. 时间盒、缓冲与校准

| 阶段 | 相对窗口 | 时长（建议上限） | 缓冲规则 |
|---|---|---|---|
| M1（I0） | T0+W1～W2 | 2 周 | 不含 20% 缓冲；T0 待确认 |
| M2（I1–I3 + P0-B） | T0+W3～W9 | 7 周 | 每迭代超期 >20% 即触发门禁复盘，不得静默顺延 |
| M3（I4–I5 + P0-C） | T0+W10～W15 | 6 周 | 真实 CLI 接入不确定，优先保证 I5 证据完整而非压缩 |
| M4（I6） | T0+W16～W17 | 2 周 | — |
| M5（I7） | T0+W18～W20 | 3 周 | ADR-026 未提升则 Diff Review 阻塞，不得降门槛 |
| M6（I8） | T0+W21～W22 | 2 周 | 发布门禁不设“打折通过”；不接受带 Critical/Blocker 发布 |
| **MVP 合计** | **W1～W22** | **22 周** | 建议另留 20% 管理缓冲（约 4–5 周，非承诺） |
| M7/M8 | M6 后评估 | 待重排 | 不预先锁定日期 |

**校准点：**
1. **M1 结束时**：以 I0 实际数据校准 I1–I8 时间盒与人员/工具假设；只调整窗口与顺序，不降低门禁。
2. **每个里程碑结束时**：复核下一里程碑进入条件；若某门禁不通过，里程碑保持 `IN_PROGRESS/BLOCKED`，不开新迭代的验收放行。
3. 时间盒仅作规划上限，实际进度以里程碑证据为准，**任何情况下不得用时间已到替代证据不足**。

---

## 6. 里程碑级别的追踪与变更控制

1. **基线文件**：本文件与 `Maestro_Iteration_Roadmap_v1.0.md` 均不改变 L0/DR 决策；如需调整 MVP 范围、里程碑门禁或 I0–I12 编号，必须走 L0 决策记录流程（Decision Record + 产品负责人签署 + 影响分析）。
2. **进度记录**：每个里程碑/迭代维护“状态、开始/完成日期、证据目录、偏差与处理”台账；状态取值限于 `ACHIEVED / IN_PROGRESS / NOT_STARTED / BLOCKED`，不得用百分比或“基本完成”。
3. **证据存储**：每项验证按 `E2E:7` 15 项字段归档（场景 ID、Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 与版本、Adapter/协议版本、前置数据、执行人、步骤、预期/实际、日志/事件（含 Event ID）、Artifact/截图或录屏、缺陷 ID）。
4. **单任务推进**：按用户 2027-01-01 确认的“主协调 + 子 Agent 逐任务领取”执行：同步 main → main 标记 Claimed 并推远端 → 建分支/Worktree → 实现/独立 Code Review → 真实客户端验证 → 合并 main → 标记 Completed 并推送 → 清理分支 → 才能领下一个；同一时刻仅 1 个任务在途。
5. **文档联动**：里程碑文件落盘后，需同步更新 `README.md` 阅读顺序、`manifest.json`、`document_inventory.tsv` 与 `.rules/feishu-wiki-sync.md` 清单；线上知识库同步按分层目录创建新分组并回读校验。

---

## 7. 当前起点与待确认事项

| 序号 | 事项 | 状态 / 建议 |
|---|---|---|
| 1 | T0（I0 启动日）与首个里程碑目标日期 | **待确认**；建议确认后把相对窗口映射为日历日期并写入项目任务 |
| 2 | 执行资源假设（主协调 1 人 + 子 Agent 并发上限、可用设备/OS） | **待确认**；直接影响 M1 工具链实测平台与时间盒校准 |
| 3 | 是否把 M1–M8 / I0–I12 创建为 WorkBuddy 项目任务 | **已确认暂不创建**（2027-01-02）；规划文档保留任务 ID 作为后续领取底稿 |
| 4 | 受保护分支直推 spike 排期 | 建议列入 M2 的 I3 前置任务，最迟首真实 Claim 任务前 |
| 5 | MATRIX §3.1 / §7.1 统计口径差异 | **已修正（2027-01-02 落盘时）**：§3.1 合计 423，§7.1 有效 313 + 历史别名 60；I0 数据核对时复核 |
| 6 | 本文件落盘位置与线上知识库同步范围 | **已确认**：落入 `docs/Maestro_PRD_System_v1.0/05_Roadmap_and_Milestones/`，线上新建「06 里程碑与迭代路线」分组并登记清单 |

**文档结束。**
