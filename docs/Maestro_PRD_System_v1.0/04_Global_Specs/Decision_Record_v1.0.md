# Maestro 产品决策记录（G0.3 裁决清单 v1.0 · 已签署）— G0.3 已签署裁决配套规格（文本层 FROZEN / 运行层 NOT_TESTED，PASS=0）

- 依据：`g0_2/L0_Decision_Requests.md`（24 项 XDR，归并自 78 条模块级 Decision Request）、`L0` §14 冻结决策（L0-D01～D15）、`Agent_Task_00` 12 条清单
- 裁决方式：用户 2027-01-01 确认「按推荐方案批量裁决」，随后确认「按此裁决签署」——16 项用户裁决项采纳推荐方案 A，8 项集成裁定项采纳集成规则裁定
- 状态：**SIGNED / 已签署生效（2027-01-01，签署人：产品负责人薛帅辉）**；本记录是 G0.3 修订的唯一裁决依据，L0 决策变更数 0
- 签署时一并确认的三处特别关注项：
  1. **XDR-14**：返工默认最大轮次 = **3 轮**（采纳推荐数值）；超限阻断自动 Cycle，Waive 仅 Organization Owner / 授权 Project Admin 且须记录理由、SHA 范围、有效期与风险承担人，不豁免人类业务签收。
  2. **XDR-05**：维持 L0-D14 remote main Claim 直推；受保护分支可行性由架构在 I3/I7 前真实远端实测并补受控例外 ADR，禁止以本地 bare remote Contract-POC 代替；失败/Unknown 不得置权威 Claimed。
  3. **XDR-02**：采纳 A，**不做**人类与员工直接临时对话；员工 Chat 必须有有效 Assignment/Attempt，否则显示空态与执行分配入口。
- 本记录尚未改写 L0/L1/追踪矩阵/E2E/原型/架构或线上知识库；上述基线修订由 G0.3-1～G0.3-4 按签署条款执行
- 能力口径：全部目标能力维持 `NOT_TESTED / BLOCKED`，`PASS = 0`；原型模拟标 `UNSUPPORTED`

## 一、裁决总表

| 编号 | 主题 | 裁决 | 变更 L0 | 影响模块 |
|---|---|---|---|---|
| XDR-01 | 7 导航壳、双 Pane、布局存储 | A：维持 L0-D13；I5 用 Chat 视图+Inspector；布局桌面本地按 `userId+organizationId+scope` 持久化 | 否 | 01、02–11、I1/I5/I9 |
| XDR-02 | Session 触发边界 | A：仅 Preflight 通过、Assignment Locked、Attempt 创建时创建/唤醒；Chat 无有效 Assignment 显空态 | 否 | 01/02/03/04/06/07、I5 |
| XDR-03 | 原型 6 类违规与「默认团队」 | A 必选：6 类标 `UNSUPPORTED` 并强制整改，Schema 级禁永久外键；B 不立项 | 否 | 01/03/04/05/06、ARCH |
| XDR-04 | Workflow Run 时机与 WFR 归属 | A：维持 L0；`WORK-020` 拆 `WC-REQ-011/012`；`WFR-001–011` 整体移交 06 | 否 | 02/05/06、I3/I4/I5 |
| XDR-05 | remote main Claim 载体与失败对账 | A + B 可行性验证：失败/Unknown 不得置权威 Claimed、禁建分支、进 `Needs Reconcile`；保护分支例外须先验证并补 ADR | 否 | 02/08/11、ARCH、E2E-13/14 |
| XDR-06 | Worktree 分层粒度 | A：Claim 建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree；后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 建独立 Worktree | 否 | 08/06/02、I3/I7 |
| XDR-07 | 人类权限角色、SoD、策略优先级 | A：`L0:370` 四类角色唯一基线；业务角色分栏展示；审批人≠策略配置人≠Assignment 发起人；四层优先级冻结 | 否 | 02/03/08/09/11、E2E-18 |
| XDR-08 | I2 CLI Discovery 退出条件 | A：I2 仅真实扫描+未知保留+失败不阻塞+Discovered/Identified 与 Executable 区分；Adapter 实测归 I5/P0-C | 否 | 03/04/11、I2/I5 |
| XDR-09 | 能力双轴与 SHA/Contract-POC 禁令 | A：能力支持状态 × 证据状态双轴；仅真实运行可 PASS；40 位 SHA 与 §17 门槛前真实集成一律 `BLOCKED/NOT_TESTED` | 否 | 全模块、I0/I5/I8 |
| XDR-10 | P0/P1 分级与原型补图顺序 | A：I1 仅壳/路由/双 Pane/布局持久化；真实业务数据依赖 02/03/07、I8 联调；按 `ALIGN §4` 先页面规格再原型 | 否 | 全 11 L1、I1/I3/I4/I5/I7/I8 |
| XDR-11 | MVP 节点集与 Policy 边界 | A：I4 MVP 首批 7 类（含 Parallel Group 容器）；模板策略归 05、执行/权限归 11、质量门禁归 09；ADR 补 09 六组实体 | 否 | 05/06/09/11、ARCH |
| XDR-12 | Maestro Session 作用域与 Resume 门槛 | A：Session 绑 `Employee × Work Item × Workspace × 安全上下文`；强制 Attempt 时序；拆 Pause Dispatch 与 Interrupt/Cancel；原生 Resume 仅实测组合验收 | 否（L0:260 时序措辞如需调整另发 L0 决策记录） | 06/04/05/08/01/11、I5/I7/I8 |
| XDR-13 | Room 作用域与 Gate 所有权 | A：仅 Work Item 级 Room；07 拥有 DecisionGate/ApprovalRecord，09 拥有 QualityGate/Result；P0 必过单级 Gate，多级链 P1/I9+ | 否 | 07/09/11/06/05/01/03、I6/I9 |
| XDR-14 | Rework 轮次与 Waived 授权 | A：默认 **3 轮**（数值待最终拍板）；超限 `Max Rounds Exceeded` 阻断自动 Cycle；仅 Owner/授权 Project Admin 可 Waive，不豁免人类业务签收 | 否 | 09/05/11/07/08/02、I7/I8 |
| XDR-15 | MVP 与 I11/I12 范围切分 | A：10 MVP 仅 E2E-20 最小集、不自动注入 Agent 上下文；11 拆 `SET-REQ-010`，MVP 交付最小审批/撤销传播/密钥隔离/8 类审计/备份恢复演练 | 否 | 10/11/06/07/09、E2E、I7/I8/I11/I12 |
| XDR-16 | Role/Team 版本兼容与员工停用 | A：Draft→Published→Archived 不可变；Plan 固化版本与资格证据；停用默认当前 Attempt 继续、不得新建后续 Assignment | 否 | 03/02/05/06/11、I2/I4/I5 |
| XDR-17 | `GIT-001..010` 主责 | 集成裁定：08 唯一主责改 `WS-GIT-001..010`；02 删除重复表保留 `WC-CLAIM-001..006`；L0-D14 标「主责 08 / 协作 02」 | 否 | 02/08、MATRIX |
| XDR-18 | 三态字段归属与下游解锁 | 集成裁定：06 写 `executionOutcome`，09 写 `qualityResult`/`businessAcceptance`；禁止单一 `completed`；解锁需 Succeeded + Quality Passed/Waived + 无阻塞 Gate；main Completed 仅代码合并 | 否 | 06/09/08/05/02/07 |
| XDR-19 | 资格映射链契约 | 集成裁定：03 提供只读匹配查询；02 展示与人工调整；06 在 Node Run Ready 后建 Assignment；工具能力只在 04/06 Preflight 匹配；多候选不静默锁定 | 否 | 03/02/05/06/04 |
| XDR-20 | 策略/通知/布局边界 | 集成裁定：11 持策略声明与通知偏好、03 持 Human Member 授予、06 生成不可变权限快照、04 Runtime 唯一执行判定；回执统一，超时默认 denied；01 持布局实例 | 否 | 11/03/04/06/07/01/08/09/10 |
| XDR-21 | Handoff/Delivery/消息词表 | 集成裁定：07 只校验接收确认并发事件，06/05 解析后续 Assignment；Delivery 逐收件人 4+2 态、Inbox 6 态、消息类型 12 类超集 | 否 | 07/06/05/01/04/09 |
| XDR-22 | 矩阵索引与章节修订 | 集成裁定：矩阵全量登记继承+新增+PROPOSED 及 ID 映射；产品 P0/P1 与架构 P0-A/B/C/P1/P2 分维映射；修章节拼接；架构补 09 六组实体 | 否 | MATRIX、全 L1、ARCH |
| XDR-23 | 性能阈值冻结时机 | 集成裁定：仅冻结口径/分子分母/窗口/排除条件/采集点；数值标 `NOT_FROZEN`，待 I0 设备基线实测；此前不得标 PASS | 否 | 全 11 L1 §5、I0 |
| XDR-24 | Artifact/知识候选/Decision 归属 | 集成裁定：02 拥有验收标准、09 拥有质量证据 Artifact 登记、10 拥有 Artifact 全局目录与 Knowledge Entry（`ART-008`/`KN-REQ-007` 合并归 10）、07 拥有 Decision Gate/ApprovalRecord | 否 | 02/07/09/10/06/11 |

**L0 变更数：0。** 24 项裁决均在不修改 L0 §14 冻结决策的前提下收敛，L0 仅在 XDR-12 时序措辞、XDR-17 主/协作标注上做文字同步（不改决策内容）。

## 二、裁决执行条款（按实施顺序）

### S0｜全局边界与禁令（立即生效，写入 L1 与 Schema 规范）

1. **XDR-09 双轴状态**：能力支持状态 `Supported / Unsupported / Not Tested` × 证据状态 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；仅真实运行验证产生 PASS；统一 15 项能力字典。Orca 未锁定 40 位 SHA 与 `ARCH §17` 门槛未全绿前，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`，禁止写「已集成 Orca v1.4.327」；Contract-POC 仅标「策略契约验证 PASS」。
2. **XDR-03 Schema 禁令**：Employee / Team Member / Workflow / Runtime Node 不得持有指向 CLI / Runtime / Provider Session / Workflow 的永久外键；CLI 仅存于 `06 ExecutionAssignment` 不可变快照。原型 6 类违规逻辑标 `UNSUPPORTED` 并列入禁用台账。`ARCH:91,122` 修订为 Team↔Workflow 在 Execution Plan 组合、Employee 经 Team Member 多对多加入多 Team。「默认团队」便捷入口不立项。
3. **XDR-02 / XDR-04 / XDR-12 时序链**：
   - Work Item 确认 → 保存 Revision + Team/Workflow Snapshot + Execution Plan（不建 Run、不建 Session）
   - 显式启动 Execution Plan → 06 创建 Workflow Run
   - Node Run Ready → Preflight Passed → Assignment Locked → `attemptId + fenceToken` → 创建/唤醒 Maestro Session 与 Provider Session → LaunchAttempt → Running
   - Chat Tab 无有效 Assignment/Attempt 显示空态与执行分配入口，禁止前端生成 Session ID
   - Maestro Session 绑定 `Employee × Work Item × Workspace × 安全上下文`，可跨 Attempt/跨 Provider 复用；Provider Session ID 不作全局员工 ID
   - Assignment 仅资源快照生命周期，运行态归 Attempt；重新分配建新 Assignment 并 Fence 旧 Attempt
   - 拆 `Pause Dispatch`（领域层）与 `Interrupt/Cancel Attempt`（Host 能力门控、需 termination proof）；原生 Resume 仅实测 `resume=Supported` 组合验收，不支持时 `Reconstructed` 标注
4. **XDR-18 三态**：`executionOutcome`（06 写） / `qualityResult`、`businessAcceptance`（09 写）；禁止合并单一 `completed`；Business Acceptance 必须授权人类签收；下游解锁需 `Succeeded AND Quality Gate Passed/Waived AND 无阻塞 Decision Gate`；main 上 `Completed` 仅代码合并与远端同步，不等于业务接受。

### S1｜权威归属、ID 收敛与契约

5. **XDR-17**：`GIT-001..010 → WS-GIT-001..010`（08 主责）；02 删除重复表改 `WC-CLAIM-001..006`；`WFR-001–011 → 06`（XDR-04）；`WORK-020 → WC-REQ-011/012`；`ART-008`/`KN-REQ-007 → 10`；矩阵全量登记继承 P0 与旧→新 ID 映射。
6. **XDR-05 / XDR-06 Git Claim**：远端推送失败或回执 Unknown 时本地不得置权威 Claimed、禁建分支/Worktree、进入 `Needs Reconcile` 并 fetch 对账、按幂等键重试；仅 `RemoteMainClaimedPushed` 成功事件可置 Claimed；冻结 remote main 按 Task 分片状态文件、单写者锁、Claim Token、错误码 `TaskAlreadyClaimed`/`MainAdvancedConflict`；服务端按执行者 ID + Claim Token 排他；`cleanup-pending` 默认阻塞下一 Claim（例外须审批留审计）。受保护分支直推可行性须由架构在 `ARCH:1139` 门槛前实测并补 ADR，不得以本地 bare remote Contract-POC 代替。Worktree 按 Claim→Task 级 Feature Branch + 首个 Attempt 隔离 Worktree、后续/并行 Attempt 以 `Task/Work Item ID + Attempt ID` 建独立 Worktree。
7. **XDR-07 / XDR-20 权限与策略**：`L0:370` 四类人类角色唯一基线；SoD 要求审批人 ≠ 策略配置人 ≠ Assignment 发起人；四层优先级 `Organization Policy（安全上限）> Runtime Policy（设备约束）> User Preference（仅收紧）> 锁定 Assignment Snapshot`；04 Runtime `PermissionPart` + OS sandbox 唯一执行判定，统一回执 `denied | awaiting-approval | approved | revoked`，审批超时默认 `denied`，撤销经 Runtime Gateway 传播并审计；11 通知只读订阅领域事件 + 已读/稍后态（`dedupeKey` 幂等），禁止改来源业务状态；01 持 `WorkspaceLayout` 实例持久化。
8. **XDR-19 / XDR-21 / XDR-13 / XDR-24 对象边界**：03 只读资格匹配查询、02 方案展示与人工调整、06 建 Assignment、工具能力只在 04/06 Preflight 匹配、多候选不静默锁定；07 仅校验 Handoff 接收并发 `Handoff.Accepted`，06/05 解析后续 Assignment，禁止 Session 转移与私有 Transcript 复制；Delivery 逐收件人 4+2 态、Inbox 6 态、消息类型 12 类超集；仅 Work Item 级 Room；07 持有 DecisionGate/ApprovalRecord（五类审批场景编排，P0 单级 Gate + 超时保持阻塞，多级链 P1/I9+），09 持有 QualityGate/Result 并发布事件供 07 只读引用；Artifact 单一业务对象，10 持全局目录，10 建知识条目须填 07 的 `approvalRecordId` 作 Source Reference。
9. **XDR-01 / XDR-10 / XDR-11 / XDR-16 / XDR-22 结构与分期**：7 导航 + 双 Pane/Inspector/Dock 唯一壳，I5 以 Agent Chat 视图 + Inspector 呈现，SplitNode 树仅预留结构、多层 Split 列 I9；布局桌面本地持久化、跨设备不同步；I1 仅壳与契约，真实业务数据依赖 02/03/07、I8 联调；四组合分期 I3 入口 / I4 Role Match / I5 Assignment；I4 MVP 首批 7 类节点（含 Parallel Group 容器）；模板级策略归 05 随版本快照冻结、全局执行/权限归 11、质量门禁归 09；Role/Team Draft→Published→Archived 不可变，Plan 固化版本与资格证据，资格绑定 `role_id + qualified_role_version`，Team Member 资格为 Employee Qualification 子集，停用默认当前 Attempt 继续、不得新建后续 Assignment；产品 P0/P1 与架构 P0-A/B/C、P1、P2 分维映射，远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。

### S2｜四项全局规格与文本整改（冻结前完成）

10. **XDR-14**：返工默认最大 3 轮（**唯一需你确认具体数值的裁决项**）；超限 `Max Rounds Exceeded` 阻断自动 Cycle，须授权人类显式豁免或终止交付并计入 Acceptance Summary；仅 Organization Owner / 授权 Project Admin 可 Waive，记录理由、SHA 范围、有效期与风险承担人，`Waived` 与 `Passed` 区分展示、到期回退 `Failed`，不豁免 Business Acceptance 人类签收。
11. **XDR-15**：10 MVP 冻 E2E-20 最小集（基础目录/元数据检索、正式资产保存、来源/版本/审核者/适用范围、稳定 Entry ID/Version、六态审核发布与过期/替代、正式决策与聊天隔离），MVP 仅「已发布才可检索/引用」查询门控、不自动注入 Agent 上下文；I11 引入 `RetrieveKnowledge` 按 06 Assignment 最小权限过滤并审计，FTS 实测、向量语义检索按实测标 `NOT_TESTED/UNSUPPORTED`。11 拆 `SET-REQ-010`：MVP 交付五类高风险最小审批矩阵、Assignment 快照与撤销传播、OS credential store 密钥隔离、8 类必选审计、本地保留保护与 I8 备份/恢复演练（新增 P0 `SET-REQ-011/012/014/016`）；I12 交付多设备策略分发、组织级权限模板、审计中心与合规导出、自动化加密备份与受保护凭证库。
12. **XDR-23 四项全局规格**：分别发布统一字段字典（含 Schema 禁令）、状态枚举与转换表、角色×范围×动作权限矩阵（含 SoD/五类高风险/密钥脱敏）、性能指标口径表；数值阈值统一 `NOT_FROZEN（待 I0 设备基线实测）`，不得编造、不得标 PASS。
13. **文本整改**：11 模块章节拼接与重号修复；11 份 `XX-AT-01–10` 模板伪验收全部废弃，替换为 g0_1 各 `Review_XX` 逐 P0 可执行用例并绑定 `E2E:7` 证据字段，状态如实 `NOT_TESTED/BLOCKED`；按 `ALIGN §4` 先补页面级交互规格 → 修订原型 6 类违规逻辑 → 修 `ARCH:91,122` 等错位表述 → 修 ADR-026 提升路径与 09 六组核心实体。

### S3｜迭代取证（不得前置标 PASS）

14. I0 完成完整 40 位上游 SHA、许可证扫描、设备与性能基线、Contract-POC 边界声明；I1–I8 逐项采集 E2E-01～19（E2E-20 最小集按 MVP）真实桌面客户端 + 后端/CLI/远端 Git 证据，完成权限撤销、备份/恢复、中断恢复、旧 Attempt 迟到事件、重复 Claim 演练。

## 三、签署确认的三处特别关注项（闭环）

1. **XDR-14 默认返工轮次 = 3**：**已确认**采纳推荐值 3 轮；超限 `Max Rounds Exceeded` 阻断自动 Cycle，Waive 授权与有效期按 S2-10 执行。
2. **XDR-05 受保护分支直推**：**已确认**接受「先按 L0-D14 执行 + 架构在 I3/I7 前真实远端实测并补受控例外 ADR」的风险与例外路径；禁止用本地 bare remote Contract-POC 替代。
3. **XDR-02 临时对话**：**已确认**不做人类与员工直接临时对话；若后续需要该能力，须另立 L0 决策后再修订 L1。
