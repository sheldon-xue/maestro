# Maestro 迭代路线图 v1.0（Iteration Roadmap，I0–I12）

> **文档性质**：G0.3 签署后的执行级迭代路线（v1.0，2027-01-02 编制并落盘），把已冻结的产品基线、追踪矩阵、端到端验收与架构门槛落成可执行、可取证、可复核的迭代计划。  
> **依据**：`00_Product_Baseline/Maestro_L0_Product_Requirements_PRD_v1.0.md`、`04_Global_Specs/Decision_Record_v1.0.md`（SIGNED）、`04_Global_Specs/` 四项全局规格与 `G0_4_Blocker_Closure_Report.md`、`02_Traceability_and_Acceptance/Maestro_Requirements_Traceability_Matrix_v1.0.md`（下称 `MATRIX`）、`02_Traceability_and_Acceptance/Maestro_End_to_End_Acceptance_Scenarios_v1.0.md`（下称 `E2E`）、`source_baselines/Maestro_Technical_Solution_Architecture_v2.0.md`（下称 `ARCH`）§16–17、`source_baselines/Maestro_AI_Software_Organization_迭代规划.md`（下称 `ITER`）。  
> **配套**：`Maestro_Project_Milestones_v1.0.md`（里程碑、门禁与退出判据详卡）。两份文档中里程碑/时间盒/退出条件一一对应；如有冲突，以 L0、Decision_Record 为准。  
> **不改变**：不改变 I0–I12 编号、L0 决策（变更数 0）、24 项 XDR、E2E-01～20 与任何需求 ID。  
> **能力口径**：截至本稿，全部目标能力 `NOT_TESTED / BLOCKED`，原型模拟 `UNSUPPORTED`，Contract-POC 仅“策略契约验证 PASS”；**产品能力 `PASS = 0`**。

---

## 1. 规划基线

### 1.1 路线骨架

| 项 | 内容 | 依据 |
|---|---|---|
| 两阶段 | 第一阶段 MVP（I0–I8）；第二阶段能力扩展（I9–I12） | ITER §2 |
| MVP 定义 | I0–I8 的**累积成果**；只有 I8 完成并通过 G4 才认定 MVP 达成；单迭代不等于 MVP | ITER §1.2、§2.1 |
| 需求口径 | 423 个唯一 ID = P0 373 + P1 50；其中 P0 = 有效验收 313 条 + 历史别名 60 条（§5.2 处置列口径）；110 条 `XX-AT` 伪验收已废弃，替换为 296 条可执行用例 | MATRIX §3.2/§7.1；G0.4 报告 |
| 证据口径 | `E2E:7` 十五项字段 + 真实桌面客户端、真实后端、真实 CLI/Host、真实远端 Git；`PASS` 仅由真实运行且证据齐全产生 | E2E:7、73–77；XDR-09 |
| 执行纪律 | 主协调 + 子 Agent 逐任务领取；同一时刻仅 1 个任务在途；主协调负责规划/协调/验收，编码、独立 Review、测试与真实客户端验证委派子 Agent | 用户 2027-01-01 确认；ITER §6.3 |
| 规划窗口 | 相对周 `T0+Wn`（T0 = I0 启动日，待确认），仅作时间盒上限；M1 结束按实测校准 | 本路线 §6 |

### 1.2 I0 的定位调整（重要）

| 项 | 原规划假设 | 当前事实与调整后定义 |
|---|---|---|
| 前提 | 仓库已有可盘点的 Maestro 产品代码 | **用户 2027-01-01 确认：当前仓库无既有 Maestro 实现源码**（`D:\WWW\maestro` 仅 `.rules/` 与 `docs/`） |
| I0 定义 | “现有产品盘点与架构收敛” | **保留 I0 编号，定位改为“从零建立实现基线”**：把原盘点对象改为历史资产（PRD/原型/Contract-POC/源码复用审查）的边界确认，主体工作转为 P0-A 上游锁定 + 工具链/仓库/领域模型/设备性能基线/测试基线建立 |
| 不废弃 | — | 原 I0 的领域规则、ACP 处理原则、五层交付与统一 DoD 继续适用；历史编号映射要求保留（I0–I12 为逻辑编号，不覆盖历史编号） |
| 退出差异 | 原：审批现有功能盘点/迁移方案/回归现有功能 | 改后：40 位 Orca SHA 与许可证结论、可复现工具链、领域模型/Schema/事件骨架、设备与性能基线、`NOT_FROZEN` 项冻结评审、测试与能力台账（详见 I0 卡与 M1） |

### 1.3 两条维度的分级（不混用编号）

| 产品维度 | 意义 | 架构维度 | 意义 | 所在迭代 |
|---|---|---|---|---|
| 产品 P0 | MVP（I0–I8）必需 | P0-A | 源码闭包审查与工具链准备 | I0 |
| 产品 P0 | 同上 | P0-B | 可移植源码模块化（Process Host / PTY Host / Worktree & Git） | I1–I3（与产品迭代交替推进） |
| 产品 P0 | 同上 | P0-C | 真实执行集成测试与 ARCH §17 门槛 | I3 起取证，I5 主体，I7 收口 |
| 产品 P1 | MVP 后增强 | P1 | 组织协作与高级工作台 | I9–I11（部分质量/审批增强） |
| 产品 P1（I12） | 第二阶段 | P2 | 多设备与更高级能力 | I12；**远程 Runtime 不入 MVP 门禁** |
| 产品 P2 | 暂不承诺 | P2 | 同上 | 不承诺（不得隐式纳入迭代） |

> `ARCH §17` 11 条门槛的归属：I0 闭合 1（SHA/许可证）；M1 同时闭合 Process Host 构建/测试与 PTY Host 实编译（第 2、3 条归 P0-A/P0-B 工程验证）；I5 闭合第 4、5、6、8、10、11 条；I6 闭合第 9 条（Inbox）；I7 闭合第 7 条（真实远端 Claim/merge/cleanup）。**全部 11 条在 M5 前必须转绿**，此前不得宣称“ARCH §17 已通过”。

---

## 2. 路线总览

### 2.1 阶段与里程碑

| 阶段 | 迭代 | 里程碑 | 时间盒（建议上限） | 阶段目标 |
|---|---|---|---|---|
| **A 实现基线** | I0 + P0-A | M1 / G1 | T0+W1～W2（2 周） | 上游锁定、工具链可构建、模型/证据/测试基线就绪 |
| **B 产品骨架** | I1 → I2 → I3 + P0-B | M2 / G2 | T0+W3～W9（7 周） | 工作台壳、数字组织、项目/工作项/任务、真实 Git Claim 与可移植 Host 模块 |
| **C 真实执行** | I4 → I5 + P0-C | M3 / G3a | T0+W10～W15（6 周） | 可复用工作流 + ≥2 真实 CLI 的 Session/Attempt 闭环 |
| **D 协作与质量** | I6 → I7 → I8 | M4 / G3b、M5 / G3c、M6 / G4 | T0+W16～W22（7 周） | 多 Agent 协作、质量闭环、知识最小集、MVP 发布 |
| **E 能力扩展** | I9–I12 | M7 / M8（方向性） | M6 后重排 | 组织规模化、自动化、知识资产、分布式治理 |

### 2.2 依赖主线

```text
产品主线（单任务串行推进，同一时刻 1 个任务在途）：
I0 ──> I1 ──> I2 ──> I3 ──> I4 ──> I5 ──> I6 ──> I7 ──> I8  ==> M6 / MVP
        \       \       \       \       \       \       \
         \       \       \       \       \       \       └─ E2E-14/15/16/20 收口
          \       \       \       \       \       └─ 协作闭环 + §17-9
           \       \       \       \       └─ 真实执行 + §17 可闭合 9 条
            \       \       \       └─ 工作流 + Role Match + Run 创建
             \       \       └─ 真实远端 Claim + Worktree + 四组合入口
              \       └─ 组织/员工/团队 + 真实 CLI Discovery
               └─ 7 导航壳 + 双 Pane + 布局恢复（不含真实业务数据）

技术与验证轨道（任务化插入主线，不另开并行在途任务）：
P0-A (I0) ──> P0-B (I1–I3 交替) ──> P0-C (I3 起取证 / I5 主体 / I7 收口) ──> ARCH §17 11/11 (M5)
证据轨道：E2E:7 模板(I0) → 逐迭代真实客户端证据 → 五类演练(I8) → 三方签字(M6)

扩展主线（M6 后按 MVP 反馈重排，不预先锁定顺序）：
M6 ──> I9 ──> I10 ──> I11 ──> I12（也可按反馈调整优先级或并行）
```

> 说明：`ITER §5.1` 允许 I0 后 I1 与 I2 并行，但用户 2027-01-01 已确认单任务串行纪律；本路线按 `I0 → I1 → I2 → I3` 排序执行。若后续要并行，必须先冻结相关领域模型/接口/事件契约，并明确放宽在途任务数，否则不得并行。

### 2.3 逐迭代总表

| 迭代 | 名称 | 里程碑 | 建议时间盒 | 主要模块 | 核心结果（退出时可见） | 门禁 |
|---|---|---|---|---|---|---|
| I0 | 实现基线建立（原“现有产品盘点与架构收敛”） | M1 | 2 周 | 04 / 11 / 全部 | 40 位 SHA + 许可证结论 + 可构建工具链 + 领域模型/Schema/事件骨架 + 设备/性能基线 + 冻结评审 + 测试与能力台账 | G1 |
| I1 | 统一工作空间与产品导航（壳） | M2 | 2 周 | 01 | 7 导航壳、双 Pane/Tab/Inspector/Dock、布局持久化与恢复、Chat 空态、原型违规清零 | G2 |
| I2 | 组织架构与 AI 员工体系 | M2 | 2 周 | 03 / 04 / 11 | Role/Employee/Team 版本化 CRUD、多对多、Schema 不绑 CLI、权限基线与 SoD、真实本机 CLI 扫描 | G2 |
| I3 | 项目、工作项与任务管理（含 Git Claim） | M2 | 3 周 | 02 / 08 | 项目/仓库绑定、Work Item/Task/看板、四组合入口、Execution Plan 快照、真实远端 Claim 防重复 + Worktree | G2 |
| I4 | 工作流设计与运行创建 | M3 | 2 周 | 05 / 06 | 7 类节点、DAG 校验、版本不可变、模板无员工/CLI、Role Match、显式启动建 Run/NodeRun、零 Session | G3a |
| I5 | Agent 会话工作台与真实执行 | M3 | 4 周 | 04 / 06 / 01 | ≥2 真实 CLI、Adapter 能力矩阵、Session 按需创建、Assignment 快照、Fence、取消/恢复、并行隔离；§17 9/11 | G3a |
| I6 | 多 Agent 团队协作 | M4 | 2 周 | 07 / 06 / 05 | Work Item 级 Room、12 类消息、逐收件人 Delivery 4+2、Inbox 6 态、Handoff、单级 Decision Gate；§17 10/11 | G3b |
| I7 | 执行监控、产物与质量闭环 | M5 | 3 周 | 06 / 08 / 09 / 10 | Execution Center、Artifact 版本、真实 Diff/Review/Test、Defect→Rework 3 轮、Waive 审计、三态分离、知识 MVP、真实远端 merge/cleanup；§17 11/11 | G3c |
| I8 | MVP 端到端验证与发布 | M6 | 2 周 | 全部 | E2E-01～19 + E2E-20 最小集全绿（或豁免）、五类演练、Critical/Blocker 清零、安装升级、三方签字 | G4 |
| I9 | 高级组织与资源调度 | M7 | M6 后评估 | 03 / 04 / 06 / 11 | 多团队/模板/负载/推荐/资源调度/竞争/绩效/组织变更；多层 Split 与多级审批链 | P1 |
| I10 | 智能工作流与组织自动化 | M7 | M6 后评估 | 05 / 06 / 07 | 事件触发、自动调度、动态任务、自动审核/交接/返工、定时任务、自动化规则与审计 | P1 |
| I11 | 知识、记忆与工程资产管理 | M7 | M6 后评估 | 10 / 07 / 09 | `RetrieveKnowledge` 最小权限过滤与审计、FTS 实测、语义检索按实测定状态、工作记忆/摘要/跨项目复用 | P1 |
| I12 | 分布式执行与企业级治理 | M8 | M6 后评估 | 04 / 06 / 08 / 11 | 远程 Runtime、跨设备调度、离线恢复、多设备策略、组织级权限模板、审计中心/合规导出、加密备份与凭证库 | P2（产品 P1） |

### 2.4 迭代负荷参考（`MATRIX §5.2` 逐 P0 映射统计）

| 迭代 | P0 映射出现次数（多迭代重复计） | 主 E2E 场景 |
|---|---:|---|
| I0 | 55 | E2E-01（Discovery 基线）、证据/工具链前置 |
| I1 | 16 | E2E-17 |
| I2 | 70 | E2E-01、E2E-02、E2E-03（组织侧） |
| I3 | 94 | E2E-02、E2E-03、E2E-04（预检入口）、E2E-13、E2E-14（前置） |
| I4 | 129 | E2E-03、E2E-04、E2E-05、E2E-11（DAG 侧） |
| I5 | 138 | E2E-05、06、07、08、11、12、18、19 |
| I6 | 44 | E2E-09、E2E-10 |
| I7 | 168 | E2E-14、E2E-15、E2E-16、E2E-20 |
| I8 | 190 | E2E-01～19 全量 + E2E-20 最小集 |
| I11 | 10 | E2E-20（增强） |
| I12 | 70 | 治理/远程 Runtime（MVP 仅基础治理在 I0–I8，远程部分不入 MVP） |

> 统计口径：同一 P0 可映射多个迭代，不可相加。423 唯一 ID（P0 373 / P1 50）；全部 P0 当前状态 `NOT_TESTED / BLOCKED`，`PASS = 0`。`MATRIX §3.1` 分模块统计与 §7.1 别名口径已于 2027-01-02 按 §3.2 逐表登记修正并对齐（P0 = 有效验收 313 + 历史别名 60）。

---

## 3. 迭代详卡

### I0｜实现基线建立（原“现有产品盘点与架构收敛”）

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M1 / G1；T0+W1～W2（2 周） |
| 目标 | 建立从零开始的实现基线：锁定上游源码与许可证、搭起可复现工具链和仓库骨架、冻结领域模型/数据库/事件契约、实测设备与性能基线、收尾 `NOT_FROZEN` 项、建立测试与证据台账 |
| 覆盖模块 | 04 / 11 / 全部（模型与契约） |
| 工作流 1：P0-A 上游锁定 | clone Orca `v1.4.327`，记录完整 40 位 Commit SHA 与 tag 对应；`pnpm install --frozen-lockfile` + Process Host 包测试；`rg`/依赖图确认 Process Host 全部 local imports 与 tests；固定 Rust toolchain 后跑 `cargo clippy --all-targets --locked -- -D warnings` 与 `cargo test --locked`（至少在开发目标平台）；检查 Cargo.lock、Rust 版本、条件编译与打包；逐文件核对 Agent Launch/Session/Worktree 源文件 import 闭包；完成许可证扫描与 MIT Notice 保留方案 |
| 工作流 2：工具链与骨架 | 固定 Node/pnpm/Rust/Tauri 2/React/NestJS/PostgreSQL/Temporal/独立 Runtime Node 版本；建立模块化单体 Control Plane + Runtime Node 目录与构建/lint/单测/CI 基线；数据库迁移框架与本地开发环境；健康检查与运行说明 |
| 工作流 3：模型与契约 | 领域模型覆盖 Organization / Project / Work Item / Team / Role / Employee / Workflow / Execution Plan / Run / NodeRun / Assignment / Attempt / Maestro Session / Provider Binding / Room / Artifact / Knowledge；Schema 级禁令（Employee、Team Member、Workflow、Runtime Node 不得持有 CLI/Runtime/ProviderSession/Workflow 永久外键）；事件 envelope 与稳定 ID 规则；引用四项全局规格 |
| 工作流 4：设备与性能基线 | 按 `GPM §4` 采集硬件/OS/工具链/真实 CLI/远端 Git 基线；75 条指标口径逐条给出实测值或 `NOT_FROZEN` 责任人与计划；性能数值回填需评审签署，不得自评 |
| 工作流 5：冻结评审收尾 | 112 条 PROPOSED/NOT_FROZEN ID 逐条裁决；79 格权限矩阵、28 条状态转换 + SM-49 评审签署；补齐 05/06 逐 P0 用例缺口；核对 296 条可执行用例与 373 P0 映射；复核 `MATRIX §3.1`/§7.1 与 §3.2 口径一致性（2027-01-02 已修正）；形成冻结评审记录 |
| 工作流 6：验证与证据基线 | 建立单元/集成/E2E 测试基线与真实桌面客户端冒烟路径；`E2E:7` 证据目录模板；能力状态台账（双轴 + 15 项能力字典）；Contract-POC 边界声明（5 组 18 项仅策略契约验证 PASS） |
| 明确不做 | 不交付 I1+ 业务页面；不宣称任何产品能力 `PASS`；不把 Contract-POC 写成真实集成；不称“已集成 Orca”；不改 L0 决策；不锁定未经实测的跨平台通用承诺 |
| 进入条件 | M0 达成；T0 与开发 OS/设备清单确认；repo main 干净 |
| 退出条件 | 见 `Maestro_Project_Milestones_v1.0.md` M1 的 8 条；G1 签字 |
| 交付物 | I0 实现基线报告（含历史资产边界）、P0-A 锁定报告与许可证扫描、工具链构建/测试原始日志、领域模型与 Schema/事件契约、设备与性能基线报告、冻结评审记录、测试台账与能力状态台账、ADR 更新（平台/移植范围/构建方式） |
| 主要风险 | 上游 GitHub 可达性/tag 解析；本机缺少 Rust/Cargo/pnpm；Windows 路径与 PTY 行为差异；性能基线样本不足；冻结评审拖延 → 对应缓解见 §7 |

### I1｜统一工作空间与产品导航（壳）

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M2 / G2；T0+W3～W4（2 周） |
| 目标 | 交付 7 导航统一工作台壳与布局恢复能力，为后续业务模块提供唯一交互框架；**本迭代只做壳、路由、布局与契约，不主张真实项目/工作项/员工 CRUD**（XDR-10） |
| 覆盖模块 | 01（协作 11 提供默认值，02–11 提供未来业务对象引用） |
| 范围 | ① Global App Bar、左侧 7 导航（工作台/工作中心/AI 组织/工作流/知识中心/质量治理/设置）、Workspace Tree；② 双 Pane：Tab 新建/切换/拖拽/关闭、分栏比例、聚焦 Pane；③ Inspector、Bottom Dock（Terminal/运行事件/Inbox/测试输出容器，含无数据空态）；④ ⌘K 命令面板、全局搜索入口（真实数据接入随 I2/I3）；⑤ `WorkspaceLayout` 按 `userId + organizationId + scope` 持久化，`schemaVersion` 迁移策略、坏 Tab/失效引用安全降级；⑥ 布局只存视图引用，不持 Session/运行态/三态业务字段；⑦ Chat 视图无有效 Assignment/Attempt 时显示空态与“执行分配”入口，禁止前端生成 Session ID；⑧ 原型 6 类违规逻辑按禁用台账清零并标 `UNSUPPORTED`；⑨ 页面级交互规格（15 个页面）中属壳的部分落地 |
| 明确不做 | 不真实创建项目/工作项/员工（归 I2/I3）；不创建任何 Session；不实现多层 Split/预设布局共享（P1/I9）；不以隐藏演示数据冒充真实数据 |
| 退出条件 | 7 导航全可达且有联动矩阵；布局重启后恢复、失效引用降级；关闭 Tab 不终止后台 Run/Session（有事件/状态断言）；Chat 空态与禁止前端 Session ID 断言；原型违规关键词/逻辑清零；E2E-17 真实桌面客户端证据；数据表断言 Session/Binding 计数为 0；所有 P0 用例按 `E2E:7` 标 `NOT_TESTED` 或实测证据 |
| 交付物 | 工作台壳、布局 Schema 与迁移/降级测试、7 导航联动矩阵、原型整改验证记录、真实客户端证据包 |
| 主要风险 | 壳与业务数据边界漂移；原型遗留“打开员工即建 Session”逻辑；布局 schema 过早复杂化 |

### I2｜组织架构与 AI 员工体系

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M2 / G2；T0+W5～W6（2 周） |
| 目标 | 建立真正的组织、角色、员工与团队模型，以及真实本机 CLI 发现；员工档案不绑定 CLI/Runtime/Session；团队与工作流独立 |
| 覆盖模块 | 03 / 04 / 11 |
| 范围 | ① Organization、Human Member 管理；② Role Definition/Version（Draft→Published→Archived 不可变，发布后不可原地改）；③ Employee Profile（名称、职责、工作说明、能力、启停状态）与 Employee Qualification（资格绑定 `role_id + qualified_role_version`）；④ Team Definition/Version、Team Member：员工可加入多个团队、团队可含多个员工；Team Member 资格为 Employee Qualification 子集；⑤ 停用员工：当前 Attempt 继续、不得新建后续 Assignment；⑥ 四类人类角色权限基线与 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）在服务端校验；⑦ CLI Discovery：启动扫描、失败不阻塞、未知安装保留、`Discovered/Identified` 与 `Executable` 区分、结果持久化与事件；⑧ 员工档案页、组织架构图、团队管理页、CLI/资源发现页与空态/负向提示；Schema 级禁令断言 |
| 明确不做 | 不把 CLI 存入 Employee/Team Member；不做 Adapter 真实能力实测（I5/P0-C，XDR-08）；不创建 Assignment/Session；不做智能调度/负载（I9） |
| 退出条件 | Role/Employee/Team CRUD 与持久化、版本不可变、多对多；Schema/API 断言无永久 CLI/Runtime/ProviderSession 外键；停用策略生效；SoD 服务端拒绝自审自批类请求；真实本机 CLI 扫描结果来自真实环境（含损坏二进制夹具、未知安装保留、失败不阻塞）；E2E-01、E2E-02 全流程真实证据；E2E-03 的组织侧（Team 版本化独立存在）就绪 |
| 交付物 | 组织/角色/员工/团队功能、权限基线、CLI Discovery 功能、Discovery 证据、负向用例与证据包 |
| 主要风险 | 角色/团队版本兼容；权限格仍有 `NOT_FROZEN`；未知 CLI 识别边界；UI 展示“当前分配 CLI”与档案字段混淆 |

### I3｜项目、工作项与任务管理（含 Git Claim）

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M2 / G2；T0+W7～W9（3 周） |
| 目标 | 建立软件生产业务基础：Project / Work Item / Task 与真实 Git 仓库、Claim 机制打通；Team 与 Workflow 独立、四种组合可建单；确认方案只存快照不启动执行 |
| 覆盖模块 | 02 / 08（协作 01/05/06/07/09/11） |
| 前置任务（本迭代首任务前完成） | **受保护分支直推真实远端 spike**：在真实托管仓库验证 remote main 直推可行性；输出实测记录与 ADR（受控例外或替代方案）；未经裁决不得进入首个真实 Claim 任务（XDR-05） |
| 范围 | ① Project 创建/编辑/归档/成员与 Project Repository Binding（真实仓库）；② Work Item（需求/功能/Bug/技术改造）与 Revision；Work Task、依赖、优先级、验收标准；看板/列表、合法状态转换与非法转换拒绝、活动历史；③ 四种 Team/Workflow 组合入口（已有+已有、已有+新、新+已有、新+新）可创建并独立保存；④ Execution Plan Initiation：只保存 Revision + Team/Workflow Snapshot（版本）+ 计划，**不建 Workflow Run、不建 Session**；⑤ Git Claim（`WS-GIT-001–010` 主责 08）：远端 main 按 Task 分片状态文件、单写者锁、Claim Token、幂等键；双 Clone 并发仅先推 remote main 者获胜；失败/Unknown 不置 Claimed、禁建分支/Worktree、进 `Needs Reconcile` 并对账重试；`cleanup-pending` 默认阻塞下一 Claim；Claim 后建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree；⑥ 员工分配入口（业务展示）与活动记录；P0-B 移植任务交替推进 |
| 明确不做 | 不运行工作流/不创建 Run/Session（I4/I5）；不做完整 merge/cleanup（I7）；不做 Role Match/方案级能力预检（I4）；不将 `GIT-001..010` 重复建表（唯一权威 `WS-GIT-001..010` 在 08） |
| 退出条件 | Project/Work Item/Task 真实持久化、看板与 DB 状态一致、非法状态转换被拒绝；四组合可创建且无 Team↔Workflow 绑定副作用；确认方案后 Run/Session 计数为 0；E2E-13 全流程通过（真实托管远端 + 真实桌面客户端）；E2E-14 的前置段（Claim→分支→Worktree）通过，完整 merge/cleanup 留 I7；E2E-03 入口部分通过；受保护分支 ADR 已签署或已按裁决执行 |
| 交付物 | 项目/工作项/任务/看板功能、Git Claim 与 Worktree 功能、受保护分支 spike 报告与 ADR、真实远端操作证据、负向用例证据 |
| 主要风险 | 受保护分支阻断直推；并发 Claim 与 Unknown 状态；Windows 路径/锁语义；四组合入口与 Team/Workflow 版本快照边界；规则“完成顺序”与 I7 的衔接 |

### I4｜工作流设计与运行创建

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M3 / G3a；T0+W10～W11（2 周） |
| 目标 | 让用户设计、发布、复用工作流，并在显式启动时由 06 创建 Workflow Run/NodeRun；完成 Role Match 与计划级预检；不创建 Session |
| 覆盖模块 | 05（定义侧）/ 06（运行创建）/ 03（资格只读查询）/ 02（展示） |
| 范围 | ① Workflow Definition/Version、Node Definition、Edge/Dependency、Node Contract、Workflow Policy；画布编辑/保存/再打开/复制/归档；Published 版本不可变；② 7 类节点：Agent Task、Parallel Group（容器）、Review、Human Approval、Condition、Handoff、Test；节点只声明 Role Requirement（Schema/导出 JSON 不得含 employeeId/cliId/agentInstallationId）；③ DAG 无环校验、未知依赖与非法连线拒绝、版本快照；④ 模板级策略随版本冻结；执行/权限策略归 11、质量门禁归 09；⑤ Role Requirement → Team Member Qualification → Employee Candidate 映射链：展示资格理由、缺口、候选优先级、并发状态；多候选不静默锁定；Blocker 阻断计划确认；⑥ 确认方案只存快照；用户显式“启动”后 06 创建 Workflow Run 与 Node Run（Ready 状态），暂停派发等状态机；⑦ 与 I1 壳、I2 组织、I3 Work Item/Execution Plan 的页面路由与事件贯通 |
| 明确不做 | 不启动真实 CLI/Session（I5）；不做动态工作流编程/自动触发（I10）；不做多层审批链/多级 Gate（I9+）；`WFR-001–011` 归 06，不在 05 建运行态表 |
| 退出条件 | 画布真实保存、模板复用、Published 不可变；DAG 校验与并行/汇合/暂停派发逻辑通过集成测试；模板 Schema 无员工/CLI 绑定断言；Role Match 展示理由/缺口/候选且不静默锁定；Blocker 阻断确认；“确认方案 → 无 Run/Session；显式启动 → 有 Run/NodeRun、无 Session”事件与表计数断言；E2E-03、E2E-04、E2E-05 全流程通过；E2E-11 的 DAG/控制流部分通过（真实 Agent 执行在 I5 完成） |
| 交付物 | 工作流定义/画布/版本、Node 契约与 7 类节点、Role Match 与计划预检、Run/NodeRun 创建与状态机、模板 Schema 断言证据、真实客户端证据包 |
| 主要风险 | 节点契约与 06 运行态边界；Role Match 多候选静默锁定；Parallel Group 容器语义；策略归属错位（05/11/09） |

### I5｜Agent 会话工作台与真实执行

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M3 / G3a；T0+W12～W15（4 周） |
| 目标 | 至少两种真实 Agent CLI 经 Runtime Node 完成真实执行闭环：Preflight → Assignment Locked → Session 按需创建 → LaunchAttempt → 流式/工具事件 → 取消/恢复；建立 Stale-Attempt Fence 与并行隔离 |
| 覆盖模块 | 04 / 06 / 01（+ 05/03/11/08） |
| 范围 | ① Adapter 真实能力矩阵：`Adapter × OS × Host 版本` 15 项能力逐项实测并写 `Verification Evidence`；未测组合标 `UNSUPPORTED`/`NOT_TESTED`；至少 1 种结构化接入 + 1 种 Terminal/ACP 接入；② 04 Runtime PermissionPart + OS sandbox 执行判定；四层策略优先级；统一回执 `denied/awaiting-approval/approved/revoked`；审批超时默认 `denied`；撤销传播；③ Preflight（CLI 必须 `Executable` 且有 PASS 能力证据）→ Assignment Locked 不可变资源快照（agentInstallationId、cliFingerprint、adapterVersion、capabilitySnapshotVersion 等）→ `attemptId + fenceToken` → 才创建/唤醒 Maestro Session 与 Host Binding/Provider Session → LaunchAttempt；④ Maestro Session 绑定 `Employee × Work Item × Workspace × 安全上下文`；Provider Session 可变但保留历史；更换 CLI 不复用不兼容 Provider ID；⑤ 成功/超时/取消/退出；Pause Dispatch 与 Interrupt/Cancel Attempt 分离，取消需 termination proof（terminated / not-found / unknown）；原生 Resume 仅实测 `resume=Supported` 组合验收，否则新 Binding 标 `Reconstructed`；无法判定 → `Needs Reconcile`；⑥ 旧 Attempt 迟到事件只入历史，不改当前状态/Binding/Artifact；⑦ 并行：至少两个 Worktree 同时执行证明隔离；Runtime/Daemon/UI 分别重启对账；⑧ 工作台 Chat 视图 + Inspector + Terminal/日志/工具调用展示，取消/重试/人工干预；Chat 无有效 Assignment/Attempt 空态；⑨ P0-B 的 PTY Host sidecar、Process Host 被 Runtime Node 实际装配；ARCH §17 可闭合 9 条实测 |
| 明确不做 | 不做多 Agent 协作室（I6）；不做质量门禁/缺陷返工（I7）；不做原生 Resume 泛化承诺；不做“打开员工即对话”；不用 Mock/演示数据计 PASS |
| 退出条件 | ≥2 真实 CLI 全链路证据；Prepared 前后 Session/Binding 计数=0 → LaunchAttempt 后=1；Stale Attempt 注入实验通过；Pause/Interrupt/Cancel 与 termination proof 通过；Resume 仅支持组合通过、其他 `Reconstructed`；双 Worktree 并行隔离证据；三进程分别重启对账正确；E2E-05/06/07/08/11/12 全流程通过；E2E-18/19 有真实证据（最终门禁在 I8 汇总）；**ARCH §17 9/11 条转绿**（第 7、9 条登记至 I7/I6） |
| 交付物 | 真实 Adapter/能力矩阵、Assignment/Attempt/Session/Fence 功能、Chat 工作台、并行执行证据、重启对账证据、§17 9 条证据索引 |
| 主要风险 | 真实 CLI 能力差异与原生 Resume 不确定；Windows PTY/终止语义；Provider Session 映射；取消与进程树清理；时间盒 4 周偏紧（不降门槛，宁可重排） |

### I6｜多 Agent 团队协作

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M4 / G3b；T0+W16～W17（2 周） |
| 目标 | 多个独立 Agent 围绕同一 Work Item 进行结构化协作：消息投递可追踪、问题与决策门禁清晰、交接有正式记录与验收标准 |
| 覆盖模块 | 07 / 06 / 05 / 01 / 11 / 03 |
| 范围 | ① 仅 Work Item 级 Collaboration Room；成员管理、时间线、历史；② 12 类消息超集、消息类型/发送者/接收者/关联对象；③ Delivery 逐收件人 4+2 态、Inbox 6 态，`dedupeKey` 幂等、重试、断线重连；④ Question/Answer 不暂停 Workflow；单级 Decision Gate 阻塞下游、append-only ApprovalRecord、超时保持阻塞；多级审批链留 I9+；⑤ 结构化 Handoff（字段齐全）与接受/请求补充/拒绝；`Handoff.Accepted` 后由 05/06 解析后续 Assignment；禁止 Session 转移与私有 Transcript 复制；⑥ 通知只读订阅领域事件，按 `dedupeKey` 幂等，禁止改来源业务状态；⑦ 人类成员可参与、提问、决策；⑧ Agent 不得凭聊天文本修改正式业务状态；⑨ Room 页面与 Inbox 页面补齐；⑩ ARCH §17 第 9 条实测 |
| 明确不做 | 不做临时人类—员工直接对话（XDR-02 已确认不做）；不做多级审批链、跨 Work Item Room；不让 Room 持有或转移 Provider Session |
| 退出条件 | E2E-09、E2E-10 全流程通过；Delivery/Inbox 状态枚举与幂等键断言；Gate 阻塞下游与超时保持阻塞证据；Handoff 接收上下文与无 Transcript 复制证据；打开 Room 零 Host 进程；**ARCH §17 10/11 条转绿**（仅剩第 7 条） |
| 交付物 | Room/Message/Delivery/Inbox/Question/Handoff/DecisionGate/ApprovalRecord、通知订阅、页面与真实客户端证据 |
| 主要风险 | 消息类型/状态超集覆盖不全；Gate 超时与审批撤销语义；Handoff 与 Assignment 触发边界；Agent 通过普通聊天越权写状态 |

### I7｜执行监控、产物与质量闭环

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M5 / G3c；T0+W18～W20（3 周） |
| 目标 | 把执行、产物、审查、测试、缺陷、返工、验收整合为可观察、可追溯、可判定的交付闭环；收口真实远端合并/清理与 ARCH §17 最后一条；交付知识 MVP 最小集 |
| 覆盖模块 | 06 / 08 / 09 / 10（+ 02/05/07/11） |
| 范围 | ① Execution Center：真实 Workflow/Node/Attempt/Session 状态、实时活动、日志/工具事件按 Work Item/NodeRun/Session 追溯、异常（超时/失败/阻塞/进程退出）；② Artifact 全局目录（10）与版本/来源/生成者/来源 Task/Session/NodeRun/审核状态/验收状态；③ 真实 Git Diff/Commit/分支状态，Review Context/Comment/Result 绑定具体 SHA/版本；旧 SHA PASS 不用于新 SHA；④ Test Plan/Run/Case/Report 经真实执行链路；Defect → 修复 → 新 SHA → Review/Test 复测；Rework 默认最多 3 轮，超限 `Max Rounds Exceeded`；⑤ 三态：06 写 `executionOutcome`，09 写 `qualityResult`/`businessAcceptance`；禁单一 `completed`；下游解锁条件严格；Business Acceptance 由授权人类签收；⑥ Waive 权限、理由、SHA 范围、有效期、风险承担人；`Waived` 与 `Passed` 区分、到期回退 `Failed`、不豁免业务验收；⑦ Workspace 隔离、真实远端 merge main → main 标 Completed 并推送 → 清理 Feature Branch/Worktree 的严格顺序与失败可恢复；脏目录/占用/未合并禁清理；`cleanup-pending` 收口；⑧ ADR-026 提升路径与 Diff Review：未实测前维持 `BLOCKED`，不得进入 G4；⑨ 知识 MVP（XDR-15）：Space/Entry/Version/Source Reference/Tag/Review/Expiry 六态、`approvalRecordId`、E2E-20 最小集、仅已发布可检索、不自动注入 Agent 上下文；语义检索留 I11；⑩ ARCH §17 第 7 条实测 → **11/11 全绿** |
| 明确不做 | 不做向量语义检索/跨项目知识复用（I11）；不做多级质量审批/外部 CI（P1）；不做自动化返工规则（I10）；不将 Agent 自报成功当测试通过或业务验收 |
| 退出条件 | E2E-14、E2E-15、E2E-16、E2E-20（最小集）全流程通过；三态独立与不可合并断言；Defect→Rework→新 SHA 复测与 3 轮超限证据；Waive 到期回退与越权拒绝证据；真实远端 merge/cleanup + 桌面客户端证据；ADR-026 状态明确；**ARCH §17 11/11 全绿**；所有新增 P0 用例按 `E2E:7` 留证 |
| 交付物 | Execution Center、Artifact/Review/Test/Defect/Rework/Waive、三态质量门禁、真实 merge/cleanup、知识 MVP、§17 全量证据索引 |
| 主要风险 | ADR-026 未提升阻塞 Diff Review；三态字段回归；Waive 到期/越权；知识审核门控被绕过；真实远端清理冲突；3 周承载面大，需严格按 P0 边界交付 |

### I8｜MVP 端到端验证与发布

| 项 | 内容 |
|---|---|
| 里程碑 / 门禁 | M6 / G4；T0+W21～W22（2 周） |
| 目标 | 以真实软件需求完整跑通 MVP 闭环，完成发布门禁与三方签字；**只有 I8 通过才可宣布第一阶段 MVP 达成** |
| 覆盖模块 | 全部 11 个模块 |
| 范围 | ① 全链路整合：需求 → PRD → 方案 → 选择团队/工作流 → 分配员工/CLI → 并行开发 → 协作交接 → QA/缺陷/返工 → 人工验收 → 真实合并交付；② E2E-01～E2E-19 P0 场景 + E2E-20 最小集逐条验收；豁免项须有评审签署与负责人/计划；③ 五类演练：中断恢复、旧 Attempt 迟到事件、双端并发 Claim、权限撤销传播、数据备份/恢复（P0 `SET-REQ-016`）；④ 权限与密钥：日志/通知/Artifact/Room/诊断包零明文，权限撤销传播；⑤ 并发与异常：多员工/多任务/多 Session、进程退出、应用重启、网络中断；⑥ 安装/升级/数据迁移验证（真实数据副本或既有安装）；回归测试；⑦ 文档/操作手册/已知问题/Release Notes；缺陷收敛（Critical/Blocker=0，High 有豁免负责人与计划）；⑧ 三方（产品/研发/QA）对同一构建版本与证据包签字；⑨ MVP 样本覆盖 `ITER §I8` 建议项（≥2 产品或方案 Agent、1 研发负责人、前端/后端/QA 各 1、多独立 Session、≥1 并行阶段、≥1 跨员工 Handoff、≥1 测试失败与返工、最终真实合并） |
| 明确不做 | 不把 I9–I12 能力纳入 MVP 门禁；不以单元测试/静态页替代真实客户端；不在未实测 OS/Host 组合上做泛化承诺；不带 Critical/Blocker 发布 |
| 退出条件 | E2E 门禁满足；五类演练完成；能力矩阵与未测组合清单签字；缺陷标准满足；安装/升级/迁移与回归通过；文档齐全；三方签字；Release Readiness 归档 → G4 通过 → **MVP 达成** |
| 交付物 | MVP 端到端验收报告（逐条证据索引）、五类演练记录、发布构建与安装包、升级/迁移记录、回归报告、已知问题、Release Notes、三方签字页 |
| 主要风险 | 证据链补齐不足；真实 Host/OS 组合覆盖缺口；演练不充分；时间盒压力下降低门禁（禁止） |

### I9｜高级组织与资源调度（P1，方向性）

| 项 | 内容 |
|---|---|
| 里程碑 | M7（M6 后重排）；建议时间盒 2 周（仅供评估，不锁定） |
| 目标 | 从固定团队、人工分配升级到多团队协同与基于能力/负载的资源调度 |
| 覆盖模块 | 03 / 04 / 06 / 11（+ 01/05/07） |
| 范围 | 多团队参与同一 Work Item、团队模板、团队编排；员工负载与真实容量；智能分配（角色/能力/负载推荐 + 理由 + 人工可覆盖）；执行资源调度（识别不兼容 CLI/环境）；多 Agent 竞争；团队绩效；组织变更/员工替换与任务迁移；**多层 Split 工作台与命名布局共享**（XDR-01 列 I9）；**多级审批链**（XDR-13 列 I9+） |
| 退出条件 | `ITER §I9` 验收标准全部实测：多团队与依赖、真实负载、推荐理由、人工覆盖、替换不丢成果、资源兼容识别；多级审批链与多层 Split 有真实客户端证据 |
| 明确不做 | 不回溯计入 MVP 通过率；不将 P1 需求伪装为 I0–I8 交付 |

### I10｜智能工作流与组织自动化（P1，方向性）

| 项 | 内容 |
|---|---|
| 里程碑 | M7；建议时间盒 2 周（评估用） |
| 目标 | 从人工启动升级为事件驱动的组织自动化，且可治理、可审计 |
| 覆盖模块 | 05 / 06 / 07（+ 09/11） |
| 范围 | 事件触发（需求/任务/提交/测试结果）、自动调度、动态工作流与任务、智能拆解、自动审核、自动交接、条件分支、自动返工、定时任务、自动化规则（可视化配置、启用/停用、版本管理）；幂等与事件去重；自动动作审计；失败暂停/人工接管 |
| 退出条件 | `ITER §I10` 验收标准：规则真实触发、事件不重复产生任务、动态任务继承上下文、调度遵守能力与权限、失败可暂停、全动作审计、规则版本化启停 |
| 明确不做 | 不绕过 11 策略与 09 质量门禁；不自动改变人类业务验收结论 |

### I11｜知识、记忆与工程资产管理（P1，方向性）

| 项 | 内容 |
|---|---|
| 里程碑 | M7；建议时间盒 3 周（评估用） |
| 目标 | 在知识 MVP（I7）基础上实现可治理的组织记忆、检索与复用 |
| 覆盖模块 | 10 / 07 / 09 |
| 范围 | 组织/项目知识库、员工工作记忆、会话摘要、决策记录、知识检索（FTS 实测；向量语义检索按实测定状态，可为 `NOT_TESTED/UNSUPPORTED`）、知识引用与来源、过期/版本/替代、工程资产、跨项目复用；`RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计（XDR-15）；跨项目访问权限 |
| 退出条件 | `ITER §I11` 验收标准：归属清晰、跨项目权限、Agent 检索真实知识并引用源、正式决策与聊天区分、更新有版本历史、过期不作最新事实；权限过滤与审计证据 |
| 明确不做 | 不将语义检索能力在未实测时标 `Supported/PASS`；不让知识注入绕过 Assignment 权限/上下文策略 |

### I12｜分布式执行与企业级治理（产品 P1 / 架构 P2，方向性）

| 项 | 内容 |
|---|---|
| 里程碑 | M8（M6 后重排）；建议时间盒 3 周（评估用） |
| 目标 | 多设备、多 Runtime、可治理的组织级平台；**远程 Runtime 维持产品 P1 / 架构 P2，不入 MVP 门禁**（XDR-15/22） |
| 覆盖模块 | 04 / 06 / 08 / 11 |
| 范围 | 设备注册/发现/状态、远程 Runtime Worker 部署与启停、跨设备调度、心跳/断线/重连/离线队列、远程 Workspace 管理与隔离、远程执行监控、组织/项目/团队/任务多级授权、多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库、资源配额与安全策略 |
| 退出条件 | `ITER §I12` 验收标准全部实测：设备注册注销、Worker 独立启停、中心状态准确、跨设备调度受资源/能力约束、断线恢复不重复不丢、隔离、高风险策略、密钥不进普通上下文、审计完整；`SET-REQ-010` I12 条目的真实证据 |
| 明确不做 | 不将其作为 I8 的前置；不将 MVP 基础治理（五类高风险最小审批矩阵、Assignment 快照、撤销传播、OS credential store、8 类审计、备份/恢复演练）推迟到 I12——这些已是 I7/I8 的 P0 |

---

## 4. 跨迭代工作流与门槛归属

| 工作流 | 迭代分布 | 门槛/证据 | 禁止 |
|---|---|---|---|
| P0-A 源码闭包与工具链 | I0 | 40 位 SHA、tag、许可证扫描、MIT Notice、Process Host 测试、Rust clippy/test、import 闭包清单 | 7 位短 SHA；未锁定即称“已集成 Orca”；未测平台承诺通用兼容 |
| P0-B 源码模块化 | I1–I3 交替（任务化插入） | Process Host 独立包、PTY Host 独立 sidecar 实编译运行、Worktree parser/Git ops 逐项移植、Runtime Part 契约与装配器、MIT Notice 保留 | Fork 整库；移植 Orca Repo 数据模型；替代 Temporal |
| P0-C 真实执行集成 | I3 取证（真实远端 Claim/受保护分支）、I5 主体、I7 收口 | ≥2 真实 CLI、真实 PTY、create/prompt/stream/interrupt/exit/resume、三次重启对账、双 Worktree 并行、真实远端 Claim/merge/cleanup、旧 Attempt 迟到事件隔离 | 本地 bare remote POC 替代真实远端；Mock/静态页计 PASS |
| 证据与能力台账 | I0 建立，I1–I8 逐迭代积累，I8 汇总 | `E2E:7` 15 项字段；双轴状态；15 项能力字典按 `Adapter×OS×Host版本`；证据包目录 | `PASS = 0` 前任何“已通过”口径；Agent 自报当证据 |
| 规格冻结与变更控制 | I0 完成遗留冻结评审；此后按需 | 112 PROPOSED ID、79 权限格、28 状态转换 + SM-49、75 性能数值；L0 变更须 Decision Record | 改 L0 决策；用实现默认值反向覆盖冻结规格；性能数值编造 |
| 安全与权限 | I2 基线，I5 快照/执行判定，I8 演练 | 四类人类角色、SoD、四层策略优先级、五类高风险最小审批矩阵、`denied/awaiting-approval/approved/revoked`、OS credential store、8 类审计 | 密钥进入普通 Agent 上下文/日志/通知/Artifact/Room；自审自批 |
| 知识治理 | I7 MVP 最小集，I11 增强 | 六态审核发布、来源引用、已发布才可检索、不自动注入 Agent 上下文、`RetrieveKnowledge` 权限过滤 | 未发布知识被检索引用；正式决策与聊天混淆 |

---

## 5. 迭代执行的硬规则

1. **五层交付缺一不可**：产品（故事/交互/原型/验收条件）→ 设计（领域模型/接口/数据结构/异常）→ 实现（前端/后端/Runtime/DB）→ 验证（单元/集成/E2E/真实客户端）→ 交付（文档/报告/合并/状态更新）。代码写完不算完成。
2. **单任务闭环**（用户 2027-01-01 确认）：`同步 main → 检查任务未领取 → main 更新 Claimed 并推远端 → 建 Feature Branch/Worktree → 子 Agent 实现 → 独立 Code Review → 真实客户端验证 → 合并 main → main 标记 Completed 并推送 → 清理分支 → 才能领下一个`。同一时刻仅 1 个任务在途；主协调不直接跳过子 Agent 实现/审查分工（除流程/文档类任务外）。
3. **真实证据门禁**：能力状态如实标 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；无真实桌面客户端 + 后端/CLI/远端证据不得标 PASS；原型模拟 `UNSUPPORTED`；Contract-POC 只写“策略契约验证 PASS”。
4. **禁止项**（摘自签署裁决，始终有效）：Employee/Team Member/Workflow/Runtime Node 不得持有 CLI/Runtime/ProviderSession/Workflow 永久外键；不得在 Prepared/打开 Chat 时创建 Session；不得合并 Maestro Session 与 Provider Session；不得用单一 `completed` 表达三态；不得让 Agent 自报成功等同测试通过或业务验收；不得 Team 固定绑定 Workflow；不得 Node 写死 Employee/CLI；不得默认团队/临时人类—员工对话；不得绕过审批/审计。
5. **迭代 DoD**（`ITER §6.4`）：本迭代任务全完成并合并 main；迁移可执行；前端页面真实可操作；后端接口与持久化正常；相关 Agent 能力真实验证；单测/集成/E2E 通过；真实客户端验证通过；异常与失败场景测试；文档/操作说明更新；无未处理阻断级缺陷；迭代验收报告已提交。
6. **未达门禁的处理**：迭代时间盒到期但退出条件未满足 → 里程碑保持 `IN_PROGRESS/BLOCKED`，不得进入下一阶段验收放行；复盘后调整时间盒或任务拆分，不降低门禁。
7. **范围控制**：I0–I8 只做产品 P0；P1（MVP 后）不得插入 MVP 验收；产品 P2 不承诺。需求变更必须回到 L0/Decision Record 流程并发影响分析。

---

## 6. 时间盒与校准

| 迭代 | 相对窗口 | 时间盒上限 | 对应里程碑 | 说明 |
|---|---|---|---|---|
| I0（+P0-A） | T0+W1～W2 | 2 周 | M1 / G1 | I0 需完成冻结评审与工具链实测，若上游访问受限优先解决访问与许可证 |
| I1 | T0+W3～W4 | 2 周 | M2 / G2 | 仅壳，不承担业务 CRUD |
| I2 | T0+W5～W6 | 2 周 | M2 / G2 | 组织 + 真实 CLI Discovery |
| I3 | T0+W7～W9 | 3 周 | M2 / G2 | 首任务前完成受保护分支 spike；含真实远端 Claim 与 Worktree |
| I4 | T0+W10～W11 | 2 周 | M3 / G3a | 定义侧 + Role Match + Run 创建，不启动 CLI |
| I5 | T0+W12～W15 | 4 周 | M3 / G3a | ≥2 真实 CLI 的整套执行/恢复/隔离；时间盒偏紧，优先保证据完整 |
| I6 | T0+W16～W17 | 2 周 | M4 / G3b | 协作、投递、Handoff、单级 Gate |
| I7 | T0+W18～W20 | 3 周 | M5 / G3c | 监控/产物/质量/知识 MVP/真实 merge cleanup；§17 收口 |
| I8 | T0+W21～W22 | 2 周 | M6 / G4 | 端到端验收、演练、发布；不设“打折通过” |
| **MVP 合计** | **W1～W22** | **22 周** | M1–M6 | 建议另留 20% 管理缓冲（约 4–5 周，非承诺） |
| I9–I12 | M6 后重排 | 评估用 2+2+3+3 周 | M7/M8 | 方向性，不入 MVP 门禁 |

**校准规则**：M1 结束时以实测速率校准 I1–I8 时间盒与资源假设；每个里程碑结束时复核下一次进入条件；时间盒可调，门禁和 MVP 范围不可调。

---

## 7. 风险与待决项

| 编号 | 风险 / 待决项 | 影响 | 触发/判据 | 缓解 / 下一步 | 责任 |
|---|---|---|---|---|---|
| R-01 | 当前仓库无既有源码，I0 从零建立 | 基线工作量重排 | 已确认 | I0 定位已改；原“盘点/迁移”改为 P0-A + 骨架 + 基线；不沿用旧 I0 交付物口径 | 主协调 |
| R-02 | Orca 上游不可达 / 缺 Rust、pnpm、Cargo | M1 阻塞 | I0 启动即验证 | 先解决网络与工具链；记录未测平台；不得以短 SHA/未编译代替 | 子 Agent |
| R-03 | 受保护分支禁止 remote main 直推 | I3 阻塞 / 需改 L0-D14 | 首个真实 Claim 任务前 spike | 先实测 + ADR；受控例外或产品负责人裁决；禁止 bare remote POC 代替 | 架构 / 产品 |
| R-04 | 真实 CLI 能力差异、原生 Resume 不可用 | I5 时间盒与能力范围 | Adapter 实测 | 至少 2 个 CLI；只对实测 `resume=Supported` 组合验收；其余 `Reconstructed`；能力矩阵如实标 | 04/06 |
| R-05 | ADR-026 未提升，Diff Review 证据不足 | I7 门禁 / G4 | I7 开始前 | 完成实测提升路径；未实测前 Diff Review 维持 `BLOCKED`，不得进 G4 | 09 |
| R-06 | 遗留 `NOT_FROZEN`：112 PROPOSED ID、79 权限格、28 状态转换 + SM-49、75 性能数值 | I0/I1 返工与口径争议 | I0 冻结评审 | 在 M1 集中评审签署；未决项明确排除出 MVP 通过率并登记责任人；性能数值按实测回填 | 产品 / 11 |
| R-07 | 追踪矩阵统计口径回归（§3.1 / §7.1 vs §3.2） | 覆盖率/通过率失真 | 后续需求变更时 | **已修正（2027-01-02）**：§3.1 合计 423、§7.1 按处置列 313 有效 + 60 别名；后续以 §3.2 逐表登记为核对基线，每次变更复核 | 主协调 |
| R-08 | 范围蔓延（把 I9–I12/P1 提前） | MVP 延期 | 迭代评审 | 严格执行 XDR-15 与产品 P0/P1 边界；P1 只登记不排入 I0–I8 | 产品 |
| R-09 | 单任务串行吞吐不足 | 总周期拉长 | M1 校准 | 先保门禁与证据；时间盒校准；如要并行须先冻结契约并显式调整纪律 | 主协调 |
| R-10 | 原型模拟/Contract-POC 被误读为真实能力 | 验收失真 | 任何状态更新 | 禁用台账 + 双轴台账 + 证据模板；PASS=0 基线；评审抽查 | 全员 |
| R-11 | Windows / macOS / Linux 平台差异 | 兼容性泛化 | I0 工具链 + I5 PTY | 明确主开发平台；未测平台标 `UNSUPPORTED/NOT_TESTED`，不作通用承诺 | 架构 |
| R-12 | I7 承载面过大（监控+产物+质量+知识 MVP+merge） | M5 超期 | I6 结束评估 | 严格按 P0 边界；知识只做 E2E-20 最小集；必要时只调整窗口不降门禁 | 主协调 |

---

## 8. I0 启动任务清单（建议直接转为项目任务）

| 建议任务 ID | 任务 | 产出 / 验收 | 依赖 |
|---|---|---|---|
| I0-01 | 确认 T0、开发设备/OS 清单、执行资源与子 Agent 并发上限 | 启动确认记录；主/次平台声明 | 用户确认 |
| I0-02 | P0-A：clone Orca `v1.4.327`，记录 40 位 SHA 与 tag，许可证扫描、MIT Notice、源文件 import 闭包 | 锁定报告 + 许可证扫描报告 + 文件映射 | I0-01 |
| I0-03 | P0-A：安装/固定工具链；Process Host 包测试；Rust clippy/test；记录平台与失败项 | 原始构建/测试日志；未测平台清单 | I0-02 |
| I0-04 | 仓库骨架：目录、构建、lint、单测、CI、PostgreSQL 迁移框架、Runtime Node 骨架 | 可运行骨架 + CI 绿 + 迁移示例 | I0-03 |
| I0-05 | 领域模型/数据库 Schema/事件 envelope/稳定 ID 与 Schema 禁令 | 评审通过的模型与迁移基线 | I0-04 |
| I0-06 | 设备与性能基线采集；75 条口径实测/补值建议；`GPM §4` 记录 | 性能基线报告（数值未测保持 `NOT_FROZEN`） | I0-03 |
| I0-07 | 冻结评审：112 PROPOSED ID、79 权限格、28 状态转换 + SM-49、05/06 用例缺口 | 签署冻结评审记录；未决项清单 | I0-05 |
| I0-08 | 测试/需求台账：296 条可执行用例 ↔ 373 P0 ↔ 423 唯一 ID；复核 §3.1/§7.1 口径（2027-01-02 已修正） | 对齐后的测试台账 | I0-07 |
| I0-09 | 证据模板、能力状态台账、Contract-POC 边界声明 | `E2E:7` 目录模板 + 15 项能力字典台账 + 边界声明 | I0-05 |
| I0-10 | I0 基线报告与 G1 门禁评审 | G1 签字或退回项清单 | I0-02～09 |
| I3-00（前置） | 受保护分支 remote main 直推真实远端 spike | 实测日志 + ADR（受控例外/替代方案/裁决请求） | I0-03 后尽早 |

> 单任务纪律：以上任务按序逐个 Claim/实现/审查/验证/合并/Completed/清理，同一时刻仅 1 个在途。每个任务在真实证据入账前保持 `NOT_TESTED/BLOCKED`，不得提前标 PASS。

---

## 9. 文档关系与变更记录

| 项 | 说明 |
|---|---|
| 与 `ITER` 的关系 | `ITER` 仍是原始迭代规划源基线；本路线是其 G0.3 后的执行级细化：I0 定位调整、里程碑/门禁拆分、时间盒与任务化清单。两者冲突时以 L0/Decision_Record 为准，其次 `ITER`；本路线不改变 I0–I12 编号 |
| 与 `MATRIX`/`E2E` 的关系 | 需求、迭代归属与场景编号均引用 `MATRIX`/`E2E`，不新增需求 ID 或 E2E 编号；`MATRIX §5.2` 的 P0 映射是逐条验收底稿 |
| 与原型的关系 | 原型仅作交互参考与禁用台账来源；原型模拟 `UNSUPPORTED`，不作为能力证据 |
| 变更流程 | 路线调整（范围、顺序、时间盒）由主协调在里程碑评审提出；涉及 MVP 范围/门禁/L0 决策的变更必须走 Decision Record 并取得产品负责人签署 |
| 版本 | v1.0 2027-01-02 落盘版；未改变任何 L0 决策、既有需求 ID、E2E 编号或线上基线正文（本次仅随落盘修正 `MATRIX §3.1/§7.1` 统计口径） |

**文档结束。**
