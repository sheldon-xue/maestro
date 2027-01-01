# Maestro 统一状态枚举与转换表 v1.0 — G0.3 已签署裁决配套规格（文本层 FROZEN / 运行层 NOT_TESTED，PASS=0）

> **产出定位：** G0.3 四项全局规格之「状态枚举与转换表」，由 Maestro 全局规格主笔按 `Decision_Record_v1.0.md`（SIGNED，2027-01-01）S0-1～4、S1-5～9、S2-10～13 执行冻结；**仅写本文件**，不改写 L0 / 11 份 L1 / 追踪矩阵 / E2E / 原型 / 架构 / 线上知识库。  
> **输入基线：** `D:/WWW/maestro/docs/Maestro_PRD_System_v1.0`（下称 `L0`、`01`～`11`、`ARCH`、`E2E`、`ALIGN`、`PROTO`）；`g0_2/Release_Readiness.md` §2.0、`g0_2/Cross_Module_PRD_Review.md`、`g0_2/L0_Decision_Requests.md`；`g0_1/Review_01..11` 与 `Decision_Requests_XX`。

---

## 0. 冻结声明与服务端强制规则

### 0.1 冻结口径

| 层级 | 状态 | 判据与边界 |
|---|---|---|
| **文本层** | **FROZEN** | 本文件中凡在 §3 转换表给出明确「当前态→目标态 + 前置条件 + 副作用 + 审计事件 + 幂等键」且可追溯到签署裁决 / L0 / L1 / ARCH 的行，文本层冻结为唯一权威词表与合法转换集合；11 份 L1 §4.4 必须以本文件替换（见 §6）。 |
| **未定义转换** | **NOT_FROZEN** | 原文未定义、裁决留待后续或需 I0 设备基线/架构 ADR 的转换，一律在目标态栏标 `NOT_FROZEN（责任模块：XX）` 并在 §3.14 汇总（共 **28** 条具体转换，NF-01～NF-28；另有 SM-49 整对象未冻结，见 §3.12）；**不得凭空发明枚举或转换**。 |
| **运行层** | **NOT_TESTED** | 全部目标能力维持 `NOT_TESTED / BLOCKED`，**PASS = 0**（`Decision_Record_v1.0.md:11`、`g0_2/Release_Readiness.md:17`、`E2E:7,73–77`）。I0 完整 40 位上游 SHA 与 `ARCH §17:1129–1143` 门槛未全绿前，真实 Adapter/PTY/CLI/远端集成一律 `BLOCKED/NOT_TESTED`。 |
| **原型 / Contract-POC** | **UNSUPPORTED / 仅策略契约验证 PASS** | `PROTO` 6 类违规模拟（`PROTO:151,207,221,239,257,262,266,267,284,287,289,292,295,304,309,347,352–354`）标 `UNSUPPORTED`（XDR-03、S0-2）；`ARCH §14.2:982–1005` 的 18 项本地 harness 与本地 bare remote 三条 PASS 仅标「Contract-POC / 策略契约验证 PASS」，**不得写成真实能力 PASS**（S0-1、`g0_2/Cross_Module_PRD_Review.md:56,148,198`）。 |

### 0.2 服务端强制三原则（文本 FROZEN / 运行 NOT_TESTED）

1. **非法转换由服务端拒绝**：Daemon/后端领域服务是执行状态事实来源（`L0:128,394`），所有状态迁移必须经领域命令执行；前端拖拽、普通聊天文本、直接字段更新、缓存写入一律无效。非法迁移返回 `INVALID_STATE_TRANSITION` 并记录审计；不接受 UI 静默修正状态（各 L1 §4.4:188/182/172 等、`COL-008:103`、`COL-REQ-008:170`）。
2. **幂等键要求**：每个写命令携带稳定 `commandId/idempotencyKey`，同一键重复提交返回同一结果，不生成第二条记录、Attempt、Session、Inbox Item 或业务任务（`EX-REQ-004:170`、`ARCH §5.3:594`、`INB-004:112`、`COL-REQ-003:165`、`Review_07 BLK-02:56`）。跨模块事件订阅以 `eventId` 去重并支持按游标重放（`L0:394`、`06 §4.7:204`）。
3. **乐观锁与 Fence**：
   - 领域聚合携带 `version`（或 `revision`），并发写冲突返回 `VERSION_CONFLICT`，不覆盖他人变更（各 L1 §4.8「对象被并发修改」）。
   - 执行侧强制 **Stale-Attempt Fence**：进度/日志/产物/完成事件必带 `nodeRunId + assignmentId + attemptId + eventId`，服务端比对 `NodeRun.currentAttemptId`；不符者只入历史/审计，不改当前状态、Session Binding 或 Artifact 指针（`L0:398`、`ARCH §5.3:588–596`、`Review_06 BLK-04:61`、`Review_09 BLK-04:73`）。
   - Git Claim 侧强制 `executorId + claimToken` 排他（S1-6、`Review_08 D.1:197`）。

### 0.3 发起者词表（唯一基线）

- **人类角色**：仅 `L0:370` 四类——`Organization Owner/Admin`、`Project Admin/Lead`、`Contributor/Reviewer`、`Read-only/Observer`（XDR-07 / S1-7）；Waive 限 `Organization Owner / 授权 Project Admin`（S2-10）。
- **AI**：`AI Employee`（执行主体，非登录账号，仅持 06 Locked Assignment 最小权限快照，`L0:374`、XDR-20）。
- **系统**：`Daemon / Runtime`、`Scheduler / Workflow Runtime`、`Scanner / Adapter Probe`、`Policy Engine`、`Timer / Expiry Job`、`Event Bus`。
- 所有 AI 发起的写动作必须绑定 `attemptId + fenceToken`；AI 不得发起 `QualityGate.Passed`、`BusinessAcceptance.Approved`、`DecisionGate.Approved`、`main Completed` 等人类/证据类转换（XDR-18、S2-10、XDR-13）。

---

## 1. 统一枚举词表

### 1.1 能力双轴状态（SM-01｜XDR-09 / S0-1）

| 轴 | 封闭枚举 | 判据 |
|---|---|---|
| **能力支持状态** | `Supported` / `Unsupported` / `Not Tested` | `ADP-003:124`、`L0:412`；本轴表达 Host×OS×版本×Adapter 组合是否具备该能力，不等同已验证。 |
| **证据状态** | `PASS` / `FAIL` / `BLOCKED` / `NOT_TESTED` / `UNSUPPORTED` | `ADP-007:128`、`g0_2/Cross_Module_PRD_Review.md:83,115`；**只有真实运行验证可产生 PASS**，自动探测、Contract-POC、原型模拟不得产出 PASS。`L0:412` 旧词 `Verified` 映射为「`Supported` × 真实运行 `PASS`」，不再作为第三套口径。 |

- 15 项能力字典由 04/11 统一发布（S0-1），其中 `ARCH §5.1:538–554` 明确 15 项字段含 `resume`、`cancel`、`terminalBackedChat`（`Review_04 B-03:43` 指出 `RT-REQ-005` 漏 `terminalBackedChat`）。
- 证据失效规则：`Host × OS × 版本 × Adapter` 任一变化即失效，须重新验证，且向 06 发 `CapabilityInvalidated`，禁止旧快照进入 Preflight（`Review_04 §4.2:130`）。
- 当前全局判定：`Supported / Not Tested × NOT_TESTED` 或 `BLOCKED`，`PASS = 0`；原型模拟 `UNSUPPORTED`；Contract-POC 单列「策略契约验证 PASS」。

### 1.2 三态分离（SM-02 / SM-03 / SM-04｜XDR-18 / L0-D12 / S0-4）

| 字段 | 归属与写入模块 | 封闭枚举 | 禁止项 |
|---|---|---|---|
| `executionOutcome` | **06** 写（`EX-REQ-018` / `Review_06 BLK-02:49`） | `Pending` / `Running` / `Succeeded` / `Failed` / `Cancelled` / `Unknown` | 不代表质量通过或业务接受 |
| `qualityResult` | **09** 写（`QG-REQ-012` / `Review_09 BLK-03:67`） | `Pending` / `Passed` / `Failed` / `Waived` | Agent 自报成功只能生成 `ExecutionReport` 证据，**禁止**写入；`Waived` 与 `Passed` 区分展示，到期自动回退 `Failed`（S2-10） |
| `businessAcceptance` | **09** 写，但**仅授权人类签收**（XDR-18、`Review_09 BLK-03:67`） | `Pending` / `Approved` / `Rejected` | 不接受 Agent 自报或自动规则；Waive 不豁免本项人类签收（S2-10） |

- **禁止单一 `completed` 字段**（`L0:127`、`ARCH §5.4:606`、S0-4）。
- **下游解锁条件（唯一）**：`executionOutcome = Succeeded AND 对应 Quality Gate = Passed/Waived AND 无阻塞 Decision Gate`（S0-4、XDR-18、`Review_06 BLK-02:49`）。
- **Work Item Delivered/Accepted 条件**：上列三态条件 + `businessAcceptance = Approved` + 证据清单齐备（`Review_09 BLK-03:67`、`L0:281`）。
- **08 main 上 `Completed`** 仅表示代码已合并且远端 main 状态已同步（`RemoteMainCompletedPushed`），**不等于**业务接受或 Delivered（XDR-18、`Cross_Module_PRD_Review.md:147`）。

### 1.3 07 Delivery / Inbox / 消息类型超集（SM-14～SM-19｜XDR-21 / S1-8）

- **`MessageDelivery` 逐收件人「4+2 态」**（`ARCH §6.2:636`、`DR-07-05:32`、`Review_07 §6.2:266`）：
  - 权威四态：`pending → delivered → acknowledged → responded/closed`（`responded` 与 `closed` 为四态链末端的处理/关闭表达，不合并回单一 `done`）；
  - 异常两态：`failed` / `needs-retry`；
  - **逐收件人独立**，多收件人消息不得整体标记完成；去重键 `(messageId, recipientType, recipientId, deliveryId)` + 稳定 `commandId/idempotencyKey`（`Review_07 BLK-02:56`）。
- **`Inbox Item` 6 态**（`COL-REQ-004:166`、`Review_07 §6.2:267`）：`待处理 / 已确认 / 处理中 / 已完成 / 失败 / 关闭`；UI 待办由未关闭 Inbox Item 聚合（`DR-07-05:32`），与 11 通知实例 `New/Read/Snoozed/Archived` 严格分离（`Review_11 §6.2:209`、XDR-20）。
- **消息类型 12 类超集**（`ARCH §6.2:628`、`DR-07-07:44`、`Review_07 MAJ-02:104–106`）：
  `message` | `question` | `answer` | `assignment` | `handoff` | `progress` | `blocker` | `review-request` | `review-result` | `decision` | `worker-completed` | `human-approval`。
  - 同义词冻结：`Discussion ↔ message`、`Approval Request ↔ human-approval`；`System Event` 为发送者来源标记而非 `type`；07 PRD `COL-REQ-002:164` 原 9 类缺 `assignment/blocker/review-result/worker-completed/human-approval`，须按超集替换。
- 其他 07 枚举：`Question` `待回复/已答复/关闭/重开`（`COL-005:100`、`COL-REQ-005:167`）；`Handoff` `Draft/Sent/Delivered/Acknowledged/Accepted/Rejected/ChangesRequested/Cancelled`（`Review_07 §6.2:269`）；`Decision Gate` `Open/Waiting Human/Approved/Rejected/Returned for Info/Escalated/Timed Out/Cancelled`（`Review_07 §6.2:270`）；`Approval Record` 与 `Message` 追加不可变（`Review_07 §6.2:271–272`）；`Room` 仅 Work Item 级，可用/归档（XDR-13、`COL-001:96`）。

### 1.4 06 运行态枚举（SM-05～SM-10｜XDR-02 / XDR-04 / XDR-12 / S0-3）

| 对象 | 冻结枚举 | 依据与冲突消解 |
|---|---|---|
| **Workflow Run** | `Pending` / `Running` / `Paused` / `Blocked` / `Succeeded` / `Failed` / `Cancelled` / `Unknown` | `Review_06 BLK-01:43`（EX-REQ-014）；仅由 06 在显式启动 Execution Plan 后创建（`L0:258`、`XDR-04`） |
| **Node Run** | `Pending` / `Waiting Dependencies` / `Ready` / `Waiting Assignment` / `Assigned` / `Running` / `Waiting Human` / `Blocked` / `Succeeded` / `Failed` / `Cancelled` / `Unknown` | `EX-REQ-001:167`；`06 §6.7:156` 的 `Interrupted/Recovering` 为展示/归并描述，精确归并规则 `NOT_FROZEN`（NF-02）；必须联动 `currentAttemptId` 与三态 |
| **Execution Assignment** | `Draft` / `Prepared` / `Preflight` / `Blocked` / `Locked` / `Released` / `Superseded` | `DR-06-06:38`、`XDR-12` 方案 A③、`Review_06 §6.2:225`；**仅资源快照生命周期**，删除 `EX-REQ-002:168` 中与 Attempt 重叠的 `Running/Failed/Cancelled`；`ASN-005:98` 同步替换 |
| **Execution Attempt** | `Pending` / `Launching` / `Running` / `Succeeded` / `Failed` / `Cancelled` / `Unknown`；失效态 `Stale`（Fence 不匹配仅入历史） | `Review_06 BLK-01:43`、§6.2:226、`ARCH §5.3:588–596`；字段 `attemptId, attemptNumber, fenceToken, previousAttemptId, terminationProof, idempotencyKey` |
| **Maestro Session** | `Creating` / `Running` / `Idle` / `Needs Input` / `Stopped` / `Lost` / `Completed` / `Failed` + `Needs Reconcile`；`reconstructing` 的入/出转换 `NOT_FROZEN`（NF-05） | `SES-005:114`、`EX-REQ-006:172`、`ARCH §5.2:573,584`；绑定 `Employee × Work Item × Workspace × 安全上下文`，可跨 Attempt/跨 Provider 复用（XDR-12） |
| **Provider Session / Host Session Binding** | `Creating` / `Active` / `Detached` / `Lost` / `Terminated` / `Replaced` | `Review_06 §6.2:228`；Binding 追加历史，Provider Session ID **不作全局员工 ID**（XDR-12、`L0-D09`） |

- **Stale-Attempt Fence**：`NodeRun.currentAttemptId` 与 `attemptId + fenceToken` 为唯一写入门禁（`ARCH §5.3:588–596`、`Review_06 BLK-04:61`）。
- **Pause Dispatch 与 Interrupt/Cancel Attempt 分离**（XDR-12 / `DR-06-03:20`）：`Pause Dispatch` 属领域层调度冻结，不依赖 Host 能力；`Interrupt / Cancel Attempt` 属 Host 能力门控，需 `terminationProof`（`ARCH §4.2:477`：`terminated | not-found | unknown`），禁止把发 kill 信号谎报为进程树退出。
- **原生 Resume 门槛**（XDR-12 / `DR-06-02:14`）：仅在同 Provider、同 CLI Fingerprint、原 Provider Session 有效且 Adapter `resume=Supported`（有真实实测 PASS）的组合验收原生 Resume；不支持时必须新建 Provider Binding + 新 Attempt，标 `Reconstructed = true`，不得冒充原生 Resume；未实测组合 `NOT_TESTED`，不支持 `UNSUPPORTED`。

### 1.5 04 健康态、ARCH §4.3:490 对账态与 CLI Discovery（SM-11～SM-13｜XDR-08 / S0-3）

- **CLI Discovery 状态机**（`L0:213`、`DISC-004:99`、`Review_04 §4.2:128`）：
  `Discovered → Identified → Connected → Capability Detected → Verified → Executable`；挂起/终止态 `Unknown` / `Needs Adapter` / `Needs Auth` / `Disabled` / `Stale/Missing`。
  - **I2 退出条件**（XDR-08 / S1-8）：仅真实扫描 + 未知安装保留 + 单条失败不阻塞主应用（`L0-D01:485`、`E2E-01:12`）+ `Discovered ≠ Executable`；Adapter 实测与启动归 I5/P0-C。
  - **服务端硬门禁**（`Review_04 B-02:39`、`RT-REQ-011`）：只有 `Executable` 且所需能力有有效 `PASS` 证据、健康非 `Offline/Unknown`、未禁用、Host×OS×版本×Adapter 匹配的 `Agent Installation` 才能进入 06 Assignment Preflight 候选（04 提供只读 `ListExecutableInstallations` / `GetCapabilitySnapshot`，06 `ASN-007` 强制校验并记 Blocker）。
- **04 Runtime Health**（`RUN-001:111`、`RT-REQ-008:143`、`Review_04 §4.2:129`）：`Online` / `Degraded` / `Offline` / `Unknown`。
- **`ARCH §4.3:490` 本地 manifest 对账态**：`running` / `exited` / `lost` / `unknown` / `recoverable`；重新连接后必须执行对账，**不得依据残留 PID 单独认定进程存活**（PID 可能重用）；Daemon/PTY crash 不得判为 `running` 或宣称 adoption 成功（`ARCH §15.2:1079`）。

| 04 Health | ARCH §4.3:490 对账态 | 06/业务侧映射 | 依据 |
|---|---|---|---|
| `Online` | `running`（经心跳/进程树证明核实） | Maestro Session 可维持 `Running`（须 Valid Attempt Fence） | `Review_04 §4.2:129`、`ARCH:490` |
| `Degraded` | `recoverable` 或 `unknown`（按诊断结果） | Attempt `Needs Reconcile` / `Unknown`，不得显示 `Running` | `E2E-19:66`、`EX-REQ-006:172` |
| `Offline` | `exited` 或 `lost` | Session `Lost` / `Needs Reconcile`；Attempt 不虚报 Succeeded | `ARCH:490`、`E2E-19:66` |
| `Unknown` | `unknown` | `Needs Reconcile`，先 fetch/心跳对账，不跳 Success/Failed | `ARCH:490`、`06 §4.8:215` |

### 1.6 08 Git Claim 与 Workspace（SM-20 / SM-21｜XDR-05 / XDR-06 / S1-6）

- **Git Claim 权威链（远端 main 为协作权威，`L0-D14:498`、`ARCH:680`）**：
  `unclaimed → claim_syncing → Claimed（RemoteMainClaimedPushed 成功后才有权威 Claimed） → branch_worktree_ready → development_verifying → merge_gate_passed → merged_to_main → completed_remote → cleanup_pending → cleaned`；失败/Unknown 分支统一进入 **`Needs Reconcile`**（对账态，非权威 Claimed 别名）。
  - `Review_08 D.2:206` 草案中的 `claim_push_unknown/claim_push_failed`、`completed_push_unknown/completed_push_failed`、`merge_failed` 按签署裁决 S1-6 收敛为 **`Needs Reconcile` + `GitOperationRecord.result = Failed/Unknown` + 错误码 `TaskAlreadyClaimed` / `MainAdvancedConflict`**；禁止从失败/Unknown 进入 `branch_worktree_ready`，禁止本地置权威 Claimed，禁止建分支/Worktree。
  - 远端载体：remote main 按 Task 分片状态文件 + 单写者锁 + Claim Token（S1-6、`L0_Decision_Requests.md:58`）。
  - `cleanup-pending` **默认阻塞同一执行者领取下一 Claim**（例外须审批留审计，`ITER:1016`、`Cross_Module_PRD_Review.md:147`）。
  - 受保护分支直推可行性：维持 `L0-D14` 直推，架构在 I3/I7 前真实远端实测并补受控例外 ADR，**禁止本地 bare remote Contract-POC 代替**（S2 关注项 2、`ARCH:1139`）。
- **Worktree 分层粒度**（XDR-06 / S1-6）：Claim 成功后建 **Task 级 Feature Branch + 首个 Attempt 隔离 Worktree**；后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 建独立 Worktree（命名含稳定 Task ID、路径含 Attempt ID）。
- **Workspace / Git Worktree 枚举**（`ARCH §7.2:670`、`Review_08 D.2:203`）：`requested → preparing → ready → active → reviewing → merged/archived → deleting → deleted`，异常态 `failed` / `cleanup-pending` / `orphaned`；`Unknown` 回执进入 `Needs Reconcile`。

### 1.7 01/03/05/09/10/11 核心对象枚举

- **09 六组对象**（`Review_09 BLK-02:61`）：
  - Review Context：`Draft / Anchored / In Review / Superseded / Archived`（新 Head SHA 强制 `Superseded`）；
  - Review Comment：`Open / Addressed / Resolved / Reopened`；
  - Review Result：`Approved / Changes Requested / Rejected / Blocked`；
  - Test Run：`Queued / Running / Passed / Failed / Aborted / Stale`（版本变化自动 `Stale`）；
  - Test Report：`Pending / Issued / Superseded`；
  - Quality Gate Result：`Pending / Passed / Failed / Waived / Stale`；
  - Defect：`New / Triaged / Assigned / In Rework / Ready for Retest / Verified / Closed / Reopened / Deferred`；
  - Rework Cycle：`Open / Fixing / Retesting / Passed / Max Rounds Exceeded / Cancelled`；
  - Acceptance Record：`Pending / Approved / Rejected / Changes Requested`。
  - **统一版本锚点元组**（`Review_09 BLK-04:73`）：`(repoId, branch, baseSHA, headSHA, commitSHA, buildVersion, environment, workItemId, nodeRunId, assignmentId, attemptId, fenceToken, schemaVersion)`；旧 SHA 的 PASS 不得用于新版本。
  - **Rework 默认最大轮次 = 3 轮**（S2-10、签署关注项 1）；超限置 `Max Rounds Exceeded` 并阻断自动 Cycle，禁止 Workflow DAG 无边界循环（`L0:233`）。Waive 仅 Organization Owner / 授权 Project Admin，须记录理由、SHA 范围、有效期、风险承担人；`Waived` 与 `Passed` 区分展示、到期回退 `Failed`，不豁免 Business Acceptance 人类签收。
- **03 Role/Team/Employee**（XDR-16 / S1-9、`Review_03 §6.2:170–178`）：Role/Team Definition/Version 统一 `Draft → Published → Archived`，**发布版本不可变、不可追溯修改**，编辑生成新版本，`Execution Plan` 固化 `team_version_id`、`workflow_version_id` 与资格证据；资格绑定 `role_id + qualified_role_version`；`Employee Profile` `Active ↔ Disabled`（停用默认**当前 Attempt 继续、不得新建后续 Assignment**）；`Employee Qualification` `Granted → Revoked`；`Team Member` `Active / Backup / Suspended`；`Organization` `Active → Archived`（归档前检查活跃 Work Item/Run）；`Human Member` `Invited → Active → Disabled`。
- **05 Workflow Definition/Version**（`Review_05 M2:102`）：`Draft → Published → Archived`（Version 可 `Deprecated/Archived`），Published 为终态不允许回转；定义侧状态与 06 运行侧仅只读引用。
- **02 Work Item / Work Task**（`Review_02 B-04:53–56`、`v1.1:938–965`）：Work Item `draft → configured → ready_to_run → running → ready_for_acceptance → accepted → delivered`（含 `waiting_human / blocked / cancelled`）；Work Task `waiting_dependency → ready → assignment_prepared → preflight → creating_session → running → succeeded`（含 `blocked / waiting_human / interrupted / failed / cancelled / skipped / unknown`）；看板列 `To Do/Ready/In Progress/Blocked/In Review/Done/Cancelled`（`WC-REQ-006:175`、`TASK-003:127`）**仅为视图映射**，领域状态机为唯一权威。
- **10 Knowledge Entry 六态**（`KN-REQ-005:109`、`Review_10 §6.2:174`）：`草稿 / 待审核 / 已发布 / 已过期 / 已替代 / 已归档`；只有「已发布」默认可检索/引用（MVP 查询门控，不自动注入 Agent 上下文，S2-11）；`Knowledge Version`、`Source Reference`、`Review/Expiry Metadata` 见 `Review_10 §6.2:175–177`。
- **11 Settings/Policy/通知/审计/保留**（`Review_11 §6.2:207–211`）：单条设置 `Draft→Active→Deprecated→Archived`；版本 `Draft→InReview→Active→Superseded/RolledBack`；执行/权限策略 `Draft→InReview→Active→Deprecated→Archived`；偏好 `Active→Paused→Archived`；通知实例 `New→Read/Snoozed→Archived`；审计配置 `Draft→Active→Deprecated`（**AuditRecord append-only，无更新/删除转换**）；数据对象 `Active→ArchiveEligible→Archived→DeletePending→Deleted`。
- **01 WorkspaceLayout**（XDR-01 / XDR-20 / S1-9）：01 持实例持久化，按 `userId + organizationId + scope` 保存；布局禁止含业务执行状态字段（`Review_01 B-02:87–93`）；具体字段/枚举/转换表 `NOT_FROZEN`（NF-25）。

---

## 2. 状态机索引（共 49 个）

| ID | 对象 / 状态机 | 主责模块 | 核心依据 |
|---|---|---|---|
| SM-01 | 能力双轴（Support × Evidence） | 04 / 11 | XDR-09、S0-1、`Review_04 B-03` |
| SM-02 | `executionOutcome` | 06 | XDR-18、`L0:388`、`Review_06 BLK-02` |
| SM-03 | `qualityResult` | 09 | XDR-18、`L0:389`、`Review_09 BLK-03` |
| SM-04 | `businessAcceptance` | 09（人类签收） | XDR-18、`L0:390`、`S2-10` |
| SM-05 | Workflow Run | 06 | XDR-04、`Review_06 BLK-01` |
| SM-06 | Node Run | 06 | `EX-REQ-001:167`、`XDR-18` |
| SM-07 | Execution Assignment | 06 | `DR-06-06:38`、`XDR-12` |
| SM-08 | Execution Attempt | 06 | `Review_06 BLK-01/04`、`ARCH §5.3` |
| SM-09 | Maestro Session | 06 | `SES-005:114`、`XDR-12` |
| SM-10 | Provider Session / Host Session Binding | 06 / 04 | `Review_06 §6.2:228`、`ARCH §5.2` |
| SM-11 | CLI Discovery | 04 | `L0:213`、`XDR-08`、`Review_04 §4.2` |
| SM-12 | Runtime Health ↔ ARCH:490 对账态 | 04 / 06 | `RUN-001:111`、`ARCH:490`、`E2E-19` |
| SM-13 | Capability Snapshot / Verification Evidence | 04 | `Review_04 §4.2:130` |
| SM-14 | Message Delivery（4+2） | 07 | `ARCH:636`、`XDR-21`、`Review_07 §6.2` |
| SM-15 | Inbox Item（6 态） | 07 | `COL-REQ-004:166`、`DR-07-05` |
| SM-16 | Question | 07 | `COL-005:100`、`COL-REQ-005:167` |
| SM-17 | Handoff | 07 | `HOF-003:123`、`Review_07 §6.2:269` |
| SM-18 | Decision Gate | 07 | `GATE-002:133`、`XDR-13` |
| SM-19 | Collaboration Room（Message/ApprovalRecord 追加） | 07 | `COL-001:96`、`Review_07 §6.2:271` |
| SM-20 | Git Claim Record | 08 | `L0-D14:498`、`S1-6`、`Review_08 D.2` |
| SM-21 | Workspace / Git Worktree | 08 | `ARCH:670`、`XDR-06`、`Review_08 D.2` |
| SM-22 | Review Context | 09 | `Review_09 BLK-02:61`、`QG-REQ-001:143` |
| SM-23 | Review Comment | 09 | `Review_09 BLK-02:61` |
| SM-24 | Review Result | 09 | `QG-REQ-003:145`、`Review_09 BLK-02:61` |
| SM-25 | Test Run | 09 | `Review_09 BLK-02:61`、`BLK-04:73` |
| SM-26 | Test Report | 09 | `Review_09 BLK-02:61` |
| SM-27 | Quality Gate Result | 09 | `L0:389`、`S2-10`、`Review_09 BLK-06` |
| SM-28 | Defect | 09 | `Review_09 BLK-02:61`、`BLK-05:79` |
| SM-29 | Rework Cycle | 09 | `S2-10`、`Review_09 BLK-05:79` |
| SM-30 | Acceptance Record | 09 | `Review_09 BLK-02:61`、`BLK-03:67` |
| SM-31 | Work Item | 02 | `Review_02 B-04`、`v1.1:938–965` |
| SM-32 | Work Task | 02 | `Review_02 B-04`、`TASK-003:127` |
| SM-33 | Role Definition / Version | 03 | `XDR-16`、`Review_03 §6.2:174` |
| SM-34 | Team Definition / Version | 03 | `XDR-16`、`Review_03 §6.2:177` |
| SM-35 | Employee Profile | 03 | `XDR-16`、`Review_03 §6.2:175` |
| SM-36 | Employee Qualification | 03 | `Review_03 §6.2:176` |
| SM-37 | Team Member | 03 | `Review_03 §6.2:178` |
| SM-38 | Organization | 03 | `ORG-REQ-001:140`、`Review_03 §6.2:172` |
| SM-39 | Human Member | 03 | `Review_03 §6.2:173` |
| SM-40 | Workflow Definition / Version | 05 | `Review_05 M2:102`、`WF-002:97` |
| SM-41 | Knowledge Entry（六态） | 10 | `KN-REQ-005:109`、`S2-11` |
| SM-42 | Knowledge Version | 10 | `Review_10 §6.2:175` |
| SM-43 | Source Reference | 10 | `Review_10 §6.2:176` |
| SM-44 | Review/Expiry Metadata | 10 | `Review_10 §6.2:177` |
| SM-45 | Settings / Policy（含版本） | 11 | `Review_11 §6.2:207–208`、`XDR-20` |
| SM-46 | Notification Preference / Notification Instance | 11 | `Review_11 §6.2:209`、`XDR-20` |
| SM-47 | Audit Configuration（AuditRecord append-only） | 11 | `Review_11 §6.2:210`、`SET-REQ-014` |
| SM-48 | Retention Policy / Data Object | 11 | `Review_11 §6.2:211`、`S2-11` |
| SM-49 | WorkspaceLayout / Tab | 01 | `XDR-01`、`XDR-20`、`Review_01 B-07` |

---

## 3. 逐对象允许转换表

> 说明：表内每行均给出 8 列。审计事件栏内 `〔依据〕` 标注 grounded 来源；未定义转换在「目标态」列标 `NOT_FROZEN（责任模块：XX）` 并对应 §3.14 NF 编号。**所有 FROZEN 行仅表示文本层冻结，运行层仍 `NOT_TESTED`、`PASS = 0`。**

### 3.1 全局三态（SM-01～SM-04）

**SM-01 能力双轴状态**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Not Tested × NOT_TESTED` | `ProbeCapability` | `Supported × NOT_TESTED` 或 `Unsupported × UNSUPPORTED` | 系统（Scanner / Adapter Probe） | 真实可执行文件被发现并完成版本/协议识别；自动探测结果不得写 PASS | 生成 Capability Snapshot，记录探测环境与 time | `CapabilityProbed`〔`ARCH:533`、`Review_04 B-03:44`〕 | `(installationId, capabilityId, probeVersion)` |
| `Supported × NOT_TESTED` | `VerifyCapabilityByRealRun` | `Supported × PASS` / `Supported × FAIL` / `BLOCKED × NOT_TESTED` | 系统（04 Runtime）+ 人类授权 | 真实 Host×OS×版本×Adapter 运行验证用例与证据哈希齐备；I0 SHA 与 `ARCH §17` 门槛全绿方可对真实集成标 PASS | 写 Verification Evidence（环境/用例/结果/证据哈希）；发 `CapabilityVerified` 或 `CapabilityBlocked` | `CapabilityVerificationRecorded`〔S0-1、`Review_04 B-03:44`〕 | `(installationId, capabilityId, evidenceHash)` |
| `Supported × PASS` | `Host/OS/Version/AdapterChanged` | `Not Tested × NOT_TESTED`（证据失效） | 系统（Adapter Probe） | 四维任一变化 | 旧快照只读保留；向 06 发 `CapabilityInvalidated`，阻止后续 Preflight 使用旧快照 | `CapabilityInvalidated`〔`Review_04 §4.2:130`〕 | `(installationId, capabilitySnapshotVersion)` |

**SM-02 `executionOutcome`（06 写）**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Pending` | `LaunchAttempt` | `Running` | 系统（06 Dispatcher，由人类启动触发） | Assignment `Locked`；`attemptId + fenceToken` 已分配；Maestro/Provider Session 已建立；能力门控通过 | 写 Node Run `currentAttemptId`，Attempt `Running` | `AttemptRunning`〔XDR-12 S0-3、`Review_06 §5:247`〕 | `(nodeRunId, assignmentId, attemptId)` |
| `Running` | `AttemptCompleted`（仅 Fence 有效） | `Succeeded` / `Failed` / `Cancelled` / `Unknown` | AI（经 Runtime 上报）/ 系统（超时、对账） | `nodeRunId+assignmentId+attemptId+eventId` 与 `currentAttemptId` 匹配；`terminationProof` 明确；Attempt 未取消/失败/被替代 | 仅写 `executionOutcome`；**禁止**写 `qualityResult`/`businessAcceptance` | `ExecutionOutcomeRecorded`〔XDR-18、`ARCH §5.3:588–596`〕 | `(attemptId, eventId)` |

**SM-03 `qualityResult`（09 写）**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Pending` | `EvaluateQualityGate` | `Passed` / `Failed` | 系统（09 Quality Gate 判定） | 必需 Review Result、Test Run/Report、Artifact 证据齐备且全部绑定当前版本锚点与有效 Attempt Fence | 写 `qualityResult`；发 `QualityGatePassed` / `QualityGateFailed`（08 合并仅消费通过事件） | `QualityGateEvaluated`〔XDR-18、`Review_09 BLK-06:85`、`Review_08 D.2:213`〕 | `(workItemId, commitSHA, attemptId, policyVersion)` |
| `Failed` 或 `Passed` | `WaiveQualityGate` | `Waived`（与 `Passed` 区分展示） | 人类（Organization Owner / 授权 Project Admin） | 超限 `Max Rounds Exceeded` 或策略允许；记录理由、SHA 范围、有效期、风险承担人；SoD 校验不自审自批 | 写 `qualityResult = Waived`，写 Acceptance Summary 豁免项；**不豁免** Business Acceptance 人类签收 | `QualityGateWaived`〔S2-10、XDR-14、`Review_09 BLK-06:85`〕 | `(gateId, waiverId, shaScope)` |
| `Waived` | `WaiverExpired` | `Failed`（到期回退） | 系统（Timer / Expiry Job） | 有效期届满 | 解锁条件失效，阻断下游与合并 | `QualityWaiverExpired`〔S2-10〕 | `(gateId, waiverId, expiresAt)` |
| `Pending/Passed/Failed/Waived` | `VersionOrAttemptChanged` | `Stale` | 系统（09 版本守卫） | `commitSHA` 或有效 `attemptId` 发生变化 | 旧 PASS 失效，不得解锁下游 | `QualityResultStaled`〔`Review_09 BLK-04:73`、`L0:277`〕 | `(workItemId, newCommitSHA, newAttemptId)` |

**SM-04 `businessAcceptance`（09 写，仅授权人类）**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Pending` | `ApproveBusinessAcceptance` / `RejectBusinessAcceptance` | `Approved` / `Rejected` | **仅人类**（授权签收人；不得 AI/自动规则） | `executionOutcome = Succeeded AND qualityResult = Passed/Waived AND 无阻塞 Decision Gate AND 证据清单齐备`；审批人 ≠ 策略配置人 ≠ Assignment 发起人（SoD） | 写 `businessAcceptance`；`Approved` 方可使 Work Item 进入 `Delivered/Accepted` | `BusinessAcceptanceRecorded`〔XDR-18、S2-10、`Review_09 BLK-03:67`、`L0:281`〕 | `(workItemId, acceptanceRecordId, approverId)` |

### 3.2 06 运行态（SM-05～SM-10）

**SM-05 Workflow Run**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `StartExecutionPlan` | `Pending` | 人类（授权角色）+ 系统（06） | Work Item 已确认，存在 Revision + Team/Workflow Snapshot + Execution Plan；显式点击启动（非确认时创建） | 创建 Workflow Run，绑定 `planSnapshotId`，不批量创建 Session | `WorkflowRunCreated`〔XDR-04 S0-3、`L0:254,258`、`Review_02 B-02:41`〕 | `(executionPlanId, workItemRevision)` |
| `Pending` | `DispatchWorkflow` | `Running` | 系统（Workflow Runtime / 06） | DAG 静态校验通过（无环、无缺失 Role/失败出口）；依赖满足的 Node Run 置 `Ready` | 创建/调度 Node Run | `WorkflowRunStarted`〔`E2E-11:41`、`Review_05 B3`〕 | `(workflowRunId, version)` |
| `Running` | `PauseDispatch` | `Paused` | 人类（授权角色） | 领域层调度冻结；**不依赖 Host 能力**、不向 Host 发中断 | 停止派发后续 Node Run，不终止已运行 Attempt | `DispatchPaused`〔XDR-12 S0-3、`DR-06-03:20`〕 | `(workflowRunId, commandId)` |
| `Paused` | `ResumeDispatch` | `Running` | 人类（授权角色） | 策略与权限仍有效 | 恢复派发 | `DispatchResumed`〔XDR-12 S0-3〕 | `(workflowRunId, commandId)` |
| `Running`/`Paused` | `CancelWorkflow` | `Cancelled` | 人类（授权角色） | 对运行中 Attempt 走 `Interrupt/Cancel Attempt` 并取得 `terminationProof` | 级联取消未启动 Node Run | `WorkflowRunCancelled`〔`ARCH §4.2:477`、`EX-REQ-009:175`〕 | `(workflowRunId, commandId)` |
| `Running` | `AllNodesTerminal` | `Succeeded` / `Failed` / `Blocked` | 系统（Workflow Runtime） | 全部终态汇总，且下游解锁遵守 `Succeeded AND Quality Passed/Waived AND 无阻塞 Decision Gate` | 汇总 `executionOutcome`（不写质量/业务验收） | `WorkflowRunFinished`〔XDR-18、`L0:263`〕 | `(workflowRunId, terminalEventId)` |
| `Running`/`Paused` | `RuntimeDisconnectOrUnknown` | `Unknown` | 系统（Runtime / 对账） | 心跳/事件中断或回执 `unknown` | 标 `Needs Reconcile`；不伪装 Succeeded | `WorkflowRunUnknown`〔`EX-REQ-006:172`、`ARCH:490`〕 | `(workflowRunId, cursor)` |
| `Unknown` | `ReconcileThenResume` | `NOT_FROZEN（责任模块：06）` | — | 原文未定义 Unknown 直接恢复的守卫与副作用 | — | — | NF-01 |

**SM-06 Node Run**（12 态，`EX-REQ-001:167`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Pending` | `DependenciesSatisfied` | `Waiting Dependencies` → `Ready` | 系统（Scheduler） | DAG 上游依赖与必需输入满足 | 置 `Ready`，进入 Assignment 准备入口 | `NodeRunReady`〔`L0:258`、`06 §6.3:142`、`XDR-19`〕 | `(nodeRunId, workflowRunVersion)` |
| `Ready` | `CreateAssignment` | `Waiting Assignment` → `Assigned` | 人类（授权角色）/ 系统 | 03 只读资格查询给出候选与解释；**多候选不静默锁定**；用户/策略确认后才锁 Employee | 创建 06 Assignment `Draft/Prepared` | `AssignmentPrepared`〔XDR-19、`L0:209,215`〕 | `(nodeRunId, assignmentId)` |
| `Assigned` | `AssignmentLocked` | `Assigned`（绑定 `currentAssignmentId`） | 系统（06）+ 人类授权 | Assignment `Preflight Passed → Locked` | 写 `currentAssignmentId` | `NodeRunAssignmentLocked`〔XDR-12 S0-3〕 | `(nodeRunId, assignmentId, fenceToken)` |
| `Assigned` | `LaunchAttempt` | `Running` | 系统（Dispatcher） | 已分配 `attemptId + fenceToken` 且 Session/Binding 已建立 | 写 `currentAttemptId`，`executionOutcome = Running` | `NodeRunRunning`〔XDR-12、`Review_06 BLK-03:55`〕 | `(nodeRunId, attemptId)` |
| `Running` | `OpenDecisionGate` / `HumanGateRequired` | `Waiting Human` | 系统（07 Decision Gate 事件） | 阻塞式 Gate 未解决；Question 不得触发本转换 | 暂停节点解锁；Gate 超时保持阻塞 | `NodeRunWaitingHuman`〔XDR-13、`COL-REQ-007:169`、`Review_07 BLK-02:56`〕 | `(nodeRunId, gateId)` |
| `Waiting Human` | `DecisionGate.Approved` | `Ready` 或 `Running`（按 Gate 所在阶段） | 系统 | 无阻塞 Decision Gate，且质量/执行条件满足 | 解除阻塞 | `NodeRunUnblocked`〔XDR-13、S1-8〕 | `(nodeRunId, gateId, approvalId)` |
| `Running` | `PreflightOrResourceBlocker` | `Blocked` | 系统（04/06 Preflight） | 能力证据失效、权限撤销、资源不可用 | 记录 Blocker 与恢复入口 | `NodeRunBlocked`〔`ASN-007:100`、`EX-REQ-003:169`〕 | `(nodeRunId, blockerId)` |
| `Running` | `ValidAttemptCompletion` | `Succeeded` / `Failed` / `Cancelled` / `Unknown` | 系统（Fence 校验） | 四元组与 `currentAttemptId` 匹配；Fence 失效仅入历史 | 仅写 `executionOutcome`；下游解锁须满足 XDR-18 | `NodeRunOutcomeRecorded`〔XDR-18、`L0:398`〕 | `(nodeRunId, attemptId, eventId)` |
| `Interrupted` / `Recovering`（展示描述） | `MapInterruptToCanonicalState` | `NOT_FROZEN（责任模块：06）` | — | `06 §6.7:156` 与 `EX-REQ-001:167` 的 12 态归并规则原文未定义 | — | — | NF-02 |

**SM-07 Execution Assignment**（7 态，仅资源快照生命周期）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `PrepareAssignment` | `Draft` → `Prepared` | 人类（授权角色） | Node Run `Ready`；**仅此时允许创建/编辑 Assignment**（`L0:215`），员工/Workflow/Work Item/Prepared 阶段不得建 Session | 保存 Employee/CLI/Runtime/Workspace/Permission/Capability 快照候选；**不创建 Session/Host 进程** | `AssignmentPrepared`〔`ASN-001:94`、`ASN-006:99`、`E2E-05:24`〕 | `(nodeRunId, commandId)` |
| `Prepared` | `RunPreflight` | `Preflight` | 系统（04/06） | Employee Active/Role Match/并发、CLI `Executable` 且能力 `PASS` 有效、Runtime 健康、Workspace、输入 Artifact、权限与 Session 策略通过校验 | 形成 Preflight 报告（Blocker/Warning/Pass），不建 Session | `PreflightExecuted`〔`ASN-007:100`、`EX-REQ-003:169`、`Review_04 B-02:39`〕 | `(assignmentId, snapshotHash)` |
| `Preflight` | `PreflightBlocked` | `Blocked` | 系统 | 存在 Blocker 或证据失效 | 禁止锁定与启动，返回定位信息 | `AssignmentBlocked`〔`ASN-007:100`、`E2E-04:21`〕 | `(assignmentId, snapshotHash)` |
| `Preflight` | `LockAssignment` | `Locked` | 人类（授权角色）/ 系统（策略允许） | 无 Blocker；Warning 已由授权者确认；不可变快照 `snapshotHash` 与权限快照生成 | 锁定资源快照；**仍不得创建 Session**（须先分配 `attemptId+fenceToken`） | `AssignmentLocked`〔`ASN-008:101`、`ASN-009:102`、`XDR-20`〕 | `(assignmentId, snapshotHash)` |
| `Locked` | `AttemptTerminalAndRelease` | `Released` | 系统（Attempt 终态后） | 对应 Attempt 已终态，资源可释放 | 释放资源占用，快照只读归档 | `AssignmentReleased`〔`ASN-005:98`、`DR-06-06:38`〕 | `(assignmentId, attemptId)` |
| `Locked`/`Released` | `Reassign` | `Superseded` | 人类（授权角色） | 重新分配**创建新 Assignment** 并 Fence 旧 Attempt；不原地修改 Locked 快照 | 旧 Assignment 置 `Superseded`，旧 Attempt Fence 失效 | `AssignmentSuperseded`〔`XDR-12`、`DR-06-06:38`、`S0-3`〕 | `(nodeRunId, newAssignmentId)` |
| `Released` | `ReopenAssignment` | `NOT_FROZEN（责任模块：06）` | — | 原文未定义 Released 回退 Prepared | — | — | NF-03 |

**SM-08 Execution Attempt**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `CreateAttempt` | `Pending` | 系统（06） | Assignment `Locked`；生成唯一 `attemptId`、`attemptNumber`、`fenceToken`，链接 `previousAttemptId` | 更新 `NodeRun.currentAttemptId`；Session 创建事件携带 `attemptId` | `AttemptCreated`〔`DR-06-05:32`、`Review_06 BLK-01:43`〕 | `(assignmentId, attemptNumber)` |
| `Pending` | `CreateSessionThenLaunchAttempt` | `Launching` → `Running` | 系统（06 + 04 Runtime） | 创建/唤醒 Maestro Session 与 Provider Session Binding 均成功且携带 `attemptId`；失败则 Attempt 记 `Failed/Blocked` 且**不产生孤儿 Host Session** | 真实启动 Host 进程，派发节点任务 | `AttemptLaunched` / `AttemptRunning`〔XDR-12 S0-3、`E2E-06:27`〕 | `(attemptId, commandId)` |
| `Running` | `InterruptOrCancelAttempt` | `Cancelled` / `Failed` | 人类（授权角色）/ 系统 | Host 能力 `cancel = Supported` 有实测证据；`terminationProof ∈ {terminated, not-found, unknown}`；`unknown` 转 `Needs Reconcile` 而非谎报终止 | 释放进程树、写 `terminationProof`；不改 Assignment 快照 | `AttemptInterrupted` / `AttemptCancelled`〔XDR-12 S0-3、`ARCH §4.2:477`、`DR-06-03:20`〕 | `(attemptId, terminationProofId)` |
| `Running` | `AttemptOutcomeReported`（Fence 有效） | `Succeeded` / `Failed` / `Unknown` | AI（经 Runtime 上报）/ 系统 | 四元组匹配 `currentAttemptId`；Attempt 未取消/失败/被替代；Agent“说已完成”仅作执行报告 | 写 `executionOutcome`，进入 Artifact + Quality Gate 验证 | `AttemptOutcomeRecorded`〔`ARCH §5.3:592–596`、`XDR-18`〕 | `(attemptId, eventId)` |
| `Succeeded`/`Failed`/`Cancelled`/`Unknown` | `StaleAttemptEvent` | `Stale`（仅历史记录，不改当前态） | 系统（Fence 守卫） | 四元组不匹配 `NodeRun.currentAttemptId` | 仅写历史/审计表，不改当前状态、Binding、Artifact 指针 | `StaleAttemptEventRejected`〔`L0:224,398`、`ARCH §5.3:593`、`E2E-12:45`〕 | `(attemptId, eventId)` |
| `Unknown` | `DirectResumeToRunning` | `NOT_FROZEN（责任模块：06）` | — | 原文未定义 Unknown 直接跃迁 Running；须先对账/新 Attempt | — | — | NF-04 |

**SM-09 Maestro Session**（绑定 `Employee × Work Item × Workspace × 安全上下文`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `CreateOrWakeMaestroSession` | `Creating` → `Running` | 系统（06 Session Manager） | **仅当** Assignment `Locked` 且 `attemptId + fenceToken` 已分配并实际 `LaunchAttempt`；新建 Employee/Team/Workflow/Work Item/Plan/Prepared Assignment、Workflow Start、打开 Chat 视图均禁止创建 | 持久化稳定 `maestroSessionId`；可跨 Attempt/跨 Provider 复用 | `MaestroSessionCreated`〔XDR-02、`L0-D08:492`、`E2E-05:24`、`Review_06 BLK-03:55`〕 | `(employeeId, workItemId, workspaceId, securityContextHash)` |
| `Running` | `HostIdleOrNeedsInput` | `Idle` / `Needs Input` | 系统（Runtime 事件） | 公开活动/权限请求上报 | 更新 `lastActiveAt` | `SessionStateChanged`〔`SES-005:114`、`ARCH §5.2:573`〕 | `(maestroSessionId, eventId)` |
| `Running`/`Idle`/`Needs Input` | `UIClose` | `Stopped`（仅 detach；执行由 Runtime policy 决定） | 人类/系统（UI） | 关闭 UI Tab/窗口不等于终止会话 | 保留 `maestroSessionId` 与事件游标 | `SessionDetached`〔`ARCH §5.2:579`、`E2E-17:60`〕 | `(maestroSessionId, detachId)` |
| `Running` | `DisconnectOrReconcileRequired` | `Lost` / `Needs Reconcile` / `Completed` / `Failed` | 系统（Runtime / 对账） | Session Lost、Provider Disconnect、Runtime Offline、`ARCH:490` manifest 对账；**绝不显示 Running** | 停止当前 Binding 权威；进入恢复判定 | `SessionNeedsReconcile` / `SessionLost`〔`EX-REQ-006:172`、`ARCH:584`、`E2E-07:30`〕 | `(maestroSessionId, cursor)` |
| `Lost`/`Needs Reconcile` | `ReconstructWithNewAttempt` | `Running`（新 Attempt，`reconstructed = true`） | 系统（06）+ 人类授权 | 同 Provider 原生 `resume` 非 `Supported`（未实测 `NOT_TESTED`、不支持 `UNSUPPORTED`）或换 CLI/Host；输入 Artifact/Checkpoint/事件摘要；新建 Binding 与新 Attempt | 明确标 `Reconstructed`，**不得标原生 Resume**；历史映射保留 | `AttemptReconstructed`〔XDR-12、`SES-012:121`、`L0:221`〕 | `(maestroSessionId, newAttemptId)` |
| `Lost`/`Needs Reconcile` | `ReconstructingEntry` | `NOT_FROZEN（责任模块：06/04）` | — | `ARCH:584` 提及 `reconstructing`、`Review_06 BLK-07:227` 要求统一枚举；入/出转换与 `Lost` 判定阈值未冻结 | — | — | NF-05 |

**SM-10 Provider Session / Host Session Binding**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `CreateProviderBinding` | `Creating` → `Active` | 系统（04 Runtime + Adapter） | 已有 `attemptId + fenceToken`；CLI `Executable`、能力 `PASS`、健康非 Offline/Unknown | 追加 Binding 历史（`bindingId, providerSessionId, adapterVersion`），不作全局员工 ID | `ProviderBindingCreated`〔XDR-12、`Review_06 §6.2:216,228`〕 | `(maestroSessionId, attemptId, providerId)` |
| `Active` | `UIDetach` | `Detached` | 人类/系统 | UI 关闭，宿主进程按策略继续 | 保留 Binding | `ProviderBindingDetached`〔`ARCH §5.2:579`〕 | `(bindingId, detachId)` |
| `Active`/`Detached` | `HostDisconnectOrCrash` | `Lost` | 系统（Runtime 对账） | `ARCH:490` 对账为 `lost/unknown`，不得凭残留 PID 判存活 | 禁止复用为有效 Session | `ProviderBindingLost`〔`ARCH:490`、`EX-REQ-006:172`〕 | `(bindingId, cursor)` |
| `Lost`/`Detached` | `ReplaceProviderBinding` | `Replaced` → `Terminated` | 系统（换 CLI/Host 或重建） | 新建不同 `providerSessionId`；禁止复用不兼容 Provider Session ID；Maestro Session 逻辑身份保留 | 追加历史、终止旧 Binding | `ProviderBindingReplaced` / `Terminated`〔`L0:222`、`ARCH §5.2:583`〕 | `(maestroSessionId, newBindingId)` |
| `Lost` | `ReactivateSameProviderSession` | `NOT_FROZEN（责任模块：06/04）` | — | 原文未定义复用原 `providerSessionId` 的条件 | — | — | NF-06 |

### 3.3 04 Discovery / 健康 / 证据（SM-11～SM-13）

**SM-11 CLI Discovery**（`L0:213`、`Review_04 §4.2:128`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `ScanExecutable` | `Discovered` | 系统（Scanner） | 真实本机可执行文件扫描（I2 仅扫描+未知保留+失败不阻塞）；扫描不创建 Employee/Session | 保留路径、来源与扫描记录；未知安装保留 | `ExecutableDiscovered`〔`L0-D01:485`、`XDR-08`、`E2E-01:12`〕 | `(runtimeNodeId, normalizedPath)` |
| `Discovered` | `IdentifyVersionAndProtocol` | `Identified` / `Unknown` / `Needs Adapter` | 系统（Detector） | 版本与协议/启动方式识别 | 未知标 `Needs Adapter` 保留，不硬编码白名单丢弃 | `ExecutableIdentified`〔`L0:130,213`、`ARCH:533`〕 | `(discoveryRecordId, detectorVersion)` |
| `Identified` | `ConnectProbe` | `Connected` / `Needs Auth` / `Unknown` | 系统（Adapter Probe） | 单次失败仅隔离本资源，不阻塞主应用 | 记录失败原因与诊断 | `AdapterConnectProbed`〔`L0:243`、`Review_04 B-02:38`〕 | `(discoveryRecordId, probeRunId)` |
| `Connected` | `DetectCapabilities` | `Capability Detected` | 系统（Adapter Probe） | 15 项能力逐项探测并写 `Supported/Unsupported/Not Tested` | 生成 Capability Snapshot | `CapabilityDetected`〔`ARCH §5.1:533–557`〕 | `(installationId, snapshotVersion)` |
| `Capability Detected` | `VerifyByRealRun` | `Verified` | 系统 + 人类授权 | 真实运行验证产生 `PASS` 证据（I5/P0-C，非 Contract-POC/自动探测） | 生成 Verification Evidence | `InstallationVerified`〔S0-1、`Review_04 B-03:44`〕 | `(installationId, evidenceHash)` |
| `Verified` | `VerifyExecutableGate` | `Executable` | 系统（04 只读契约） | 所需能力有效 `PASS`、健康非 Offline/Unknown、未禁用、Host×OS×版本×Adapter 匹配 | 可被 06 Preflight 选取 | `InstallationExecutable`〔`Review_04 B-02:39`、`RT-REQ-011`〕 | `(installationId, capabilitySnapshotVersion)` |
| `Executable`/`Verified` | `DisableResource` | `Disabled` | 人类（授权角色） | 仅影响新 Assignment 可选列表，历史执行仍可追溯 | 发 `CapabilityInvalidated` | `ResourceDisabled`〔`04 §4.1:230`、`Review_04 §4.2:128`〕 | `(installationId, commandId)` |
| `Executable`/`Verified` | `StaleOrMissing` | `Stale/Missing` | 系统（增量扫描） | 路径消失或指纹变化 | 旧证据失效 | `ResourceStaleOrMissing`〔`Review_04 §4.2:128`〕 | `(runtimeNodeId, normalizedPath, scanId)` |
| `Disabled` | `ReEnableResource` | `NOT_FROZEN（责任模块：04）` | — | 原文未定义 Disabled 后恢复到何态及证据是否沿用 | — | — | NF-07 |
| `Needs Auth` | `AuthCompleted` | `NOT_FROZEN（责任模块：04）` | — | 认证回调目标态与前置校验未定义 | — | — | NF-08 |

**SM-12 Runtime Health ↔ `ARCH §4.3:490` 对账态**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Unknown` | `HeartbeatAndProcessInspection` | `Online` / `Degraded` / `Offline` | 系统（Runtime / ProcessPart） | 心跳 + 进程树/PTY start identity 核实；**不凭残留 PID 单独认定存活** | 映射对账态 `running / recoverable / exited / lost / unknown`，更新 04→06 映射 | `HealthAssessed`〔`RUN-001:111`、`ARCH:490`、`Review_04 §4.2:129`〕 | `(runtimeNodeId, inspectionSeq)` |
| `Online`/`Degraded` | `ReconnectReconcile` | `Needs Reconcile`（业务侧）/ `lost` 或 `unknown`（manifest 侧） | 系统（Runtime 重连） | Daemon/PTY crash 或 heartbeat 超时；不得判 `running`、不得宣称 adoption 成功 | 触发 06 `Needs Reconcile`/`Lost`，发事件 | `RuntimeReconcileStarted`〔`ARCH:490,1079`、`E2E-07:30,19:66`〕 | `(runtimeNodeId, reconnectId)` |
| `Degraded` | `HealthRecoveredToOnline` | `NOT_FROZEN（责任模块：04）` | — | 恢复判定阈值属性能指标（I0 设备基线后冻结，XDR-23） | — | — | NF-09 |

**SM-13 Capability Snapshot / Verification Evidence**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `CreateCapabilitySnapshot` | `有效` | 系统（04） | 绑定 `Host × OS × 版本 × Adapter` 与 15 项能力 | 追加不可变快照，禁止原地覆盖历史 | `CapabilitySnapshotCreated`〔`Review_04 §4.2:130`〕 | `(installationId, snapshotVersion)` |
| `有效` | `EnvironmentTupleChanged` | `失效` | 系统（04） | 四维任一变化 | 向 06 发 `CapabilityInvalidated`，阻止旧快照用于 Preflight | `CapabilityInvalidated`〔`Review_04 §4.2:130`〕 | `(installationId, snapshotVersion)` |
| `失效` | `ReVerifyByRealRun` | `有效`（新版本快照） | 系统 + 人类授权 | 真实运行验证与 PASS 证据 | 新增快照与证据，不改旧记录 | `CapabilityReverified`〔S0-1、`Review_04 §4.2:130`〕 | `(installationId, newSnapshotVersion)` |

### 3.4 07 协作与投递（SM-14～SM-19）

**SM-14 Message Delivery（逐收件人 4+2 态）**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `SendMessage` | `pending` | 人类 / AI（经领域命令白名单） | Room 为 Work Item 级；`type` 属 12 类超集；收件人权限与 Artifact 权限校验；普通文本不得含业务状态覆盖命令 | 为每收件人创建独立 Delivery；去重键 `(messageId, recipientType, recipientId, deliveryId)` | `MessageDeliveryRequested`〔`ARCH:628,636`、`COL-REQ-008:170`、`XDR-21`〕 | `(messageId, recipientType, recipientId, deliveryId)` |
| `pending` | `DeliverToRecipient` | `delivered` | 系统（Event Bus / Inbox） | 收件人可达或离线入 Inbox；Gate 阻塞时仅投递审批通知类消息 | 生成/更新对应 Inbox Item；不创建业务任务 | `MessageDelivered`〔`ARCH:636`、`Review_07 BLK-02:56`〕 | `(deliveryId, attemptNo)` |
| `delivered` | `AcknowledgeDelivery` | `acknowledged` | 收件人（人类或 AI Employee） | 收件人领取/确认；重复 Ack 幂等 | 更新 `ackAt`；Inbox Item 由 `待处理` 转 `已确认` | `Inbox.DeliveryAcked`〔`Review_07:303`、`DR-07-05`〕 | `(deliveryId, recipientId, commandId)` |
| `acknowledged` | `RespondOrClose` | `responded/closed` | 收件人（人类或 AI Employee） | 处理/答复/关闭完成；Handoff 需结构化决定 | 生成 Inbox Item `已完成/关闭`；若为 `Handoff.Accepted` 仅发事件由 06/05 解析后续（XDR-21） | `DeliveryResponded` / `Handoff.Accepted`〔`ARCH:636`、`XDR-21`〕 | `(deliveryId, commandId)` |
| `pending`/`delivered` | `DeliveryFailure` | `failed` / `needs-retry` | 系统（Inbox） | 投递异常或连接中断；**重试上限/退避/耗尽终态 `NOT_FROZEN`** | 记录 `attemptNo,lastError`，触发幂等重试 | `Inbox.DeliveryFailed`〔`Review_07 BLK-02:56,303`〕 | `(deliveryId, attemptNo)` |
| `failed` | `RetryBackoffPolicy` | `NOT_FROZEN（责任模块：07）` | — | 退避、最大次数、耗尽转人工告警的规则原文未定义 | — | — | NF-10 |
| `responded/closed` | `RedeliverClosed` | `NOT_FROZEN（责任模块：07）` | — | 原文未定义已关闭 Delivery 重投 | — | — | NF-11 |

**SM-15 Inbox Item（6 态）**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `待处理` | `ClaimInboxItem` | `已确认` | 收件人（人类 / AI Employee） | 对应 Delivery 为 `delivered` 或 `acknowledged`；离线员工重连后可领取且幂等 | 更新待办计数（全局/Work Item/服务端三方一致） | `InboxItemAcknowledged`〔`COL-REQ-004:166`、`Review_07 §6.2:267,221`〕 | `(inboxItemId, recipientId, commandId)` |
| `已确认` | `StartProcessing` | `处理中` | 收件人 | 授权范围内 | 记录处理人 | `InboxItemProcessing`〔`COL-REQ-004:166`〕 | `(inboxItemId, commandId)` |
| `处理中` | `CompleteInboxItem` | `已完成` | 收件人 | 结构化结果齐备（Handoff 需决定与原因） | 待办计数减 1；`COL-REQ-006` 原因/时间留痕 | `InboxItemCompleted`〔`COL-REQ-004:166,006:168`〕 | `(inboxItemId, commandId)` |
| `待处理`/`已确认`/`处理中` | `InboxFailure` | `失败` | 系统 | 依赖 Artifact 失效或处理异常 | 保留恢复入口，不重复创建业务任务 | `InboxItemFailed`〔`COL-REQ-004:166`、`Review_07 MAJ-08:134`〕 | `(inboxItemId, attemptNo)` |
| `已完成`/`失败` | `CloseInboxItem` | `关闭` | 收件人 / 系统（重试耗尽告警后） | 无未完成依赖 | 从待办计数移除 | `InboxItemClosed`〔`COL-REQ-004:166`〕 | `(inboxItemId, commandId)` |
| `关闭` | `ReopenInboxItem` | `NOT_FROZEN（责任模块：07）` | — | 原文未定义关闭后重开 | — | — | NF-12 |

**SM-16 Question / SM-17 Handoff / SM-18 Decision Gate / SM-19 Room**

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-16 Question | `待回复` | `AnswerQuestion` | `已答复` | 负责人（人类/AI） | 有负责人与截止时间；**不因提问自动暂停 Workflow**（`GATE-001:132`） | 生成 Answer 消息与 Inbox 项 | `QuestionAnswered`〔`COL-005:100`、`COL-REQ-005:167`〕 | `(questionId, answerId)` |
| SM-16 Question | `待回复`/`已答复` | `CloseQuestion` | `关闭` | 负责人/人类 | 可关闭；超时/升级只作用于 Gate | 记录关闭原因 | `QuestionClosed`〔`COL-REQ-005:167`、`Review_07:116`〕 | `(questionId, commandId)` |
| SM-16 Question | `关闭` | `ReopenQuestion` | `待回复`（重开） | 人类（授权角色） | `COL-REQ-005:167` 明确支持重开 | 追加重开记录，不回溯 Gate | `QuestionReopened`〔`COL-REQ-005:167`〕 | `(questionId, commandId)` |
| SM-17 Handoff | （无） | `CreateHandoff` | `Draft` → `Sent` | 来源 AI Employee / 人类 | `HOF-002:122` 必填目标、背景、已完成/未完成、决策、风险、输入 Artifact、验收条件；目标为 Role/Team 时仅生成候选解析请求，不直接建 Assignment | 创建结构化交接包版本 | `HandoffCreated` / `HandoffSent`〔`HOF-001/002`、`Review_07:198`〕 | `(sourceAttemptId, targetRef, commandId)` |
| SM-17 Handoff | `Sent` | `DeliverHandoff` | `Delivered` → `Acknowledged` | 系统 / 接收方 | 逐收件人 Delivery 与 Inbox Item 6 态映射 | 接收方 Inbox 出现待处理项 | `HandoffDelivered` / `HandoffAcked`〔`HOF-004:124`、`DR-07-05`〕 | `(handoffId, deliveryId)` |
| SM-17 Handoff | `Acknowledged` | `AcceptHandoff` | `Accepted` | 接收方（人类/AI） | 重复 Accept 幂等；记录原因与时间；**07 只发 `Handoff.Accepted` 事件，禁止 Session 转移与私有 Transcript 复制** | 06/05 依 Plan 与资格解析具体 Employee 并建后续 Assignment/Attempt/Node Run | `Handoff.Accepted`〔XDR-21、`HOF-003/004`、`DR-07-03:20`〕 | `(handoffId, commandId)` |
| SM-17 Handoff | `Acknowledged` | `RejectHandoff` / `RequestChanges` | `Rejected` / `ChangesRequested` | 接收方 | 必须记录原因与时间 | 不创建后续 Assignment | `HandoffRejected` / `HandoffChangesRequested`〔`HOF-003:123`、`COL-REQ-006:168`〕 | `(handoffId, commandId)` |
| SM-17 Handoff | `Sent`/`Acknowledged` | `CancelHandoff` | `Cancelled` | 来源方/授权人类 | 未 Accepted | 终止交接 | `HandoffCancelled`〔`Review_07 §6.2:269`〕 | `(handoffId, commandId)` |
| SM-17 Handoff | `Rejected`/`ChangesRequested` | `RestartHandoff` | `NOT_FROZEN（责任模块：07）` | — | 原文未定义重启链路 | — | — | NF-13 |
| SM-18 Decision Gate | （无） | `OpenDecisionGate` | `Open` → `Waiting Human` | 人类（审批主体）；系统按策略 | 显式 Gate 命令并绑定 `workflowRunId/nodeRunId/policyId/approver/requiredEvidence/timeout/escalation`；P0 单级 Gate，多级链 P1/I9+ | 相关 Node Run 置 `Waiting Human`；超时保持阻塞 | `DecisionGateOpened`〔XDR-13、`Review_07:116`、`COL-REQ-007:169`〕 | `(nodeRunId, policyId, commandId)` |
| SM-18 Decision Gate | `Waiting Human` | `ApproveGate` / `RejectGate` / `ReturnForInfo` | `Approved` / `Rejected` / `Returned for Info` | 指定审批人；SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）；所需证据齐备；append-only ApprovalRecord | 更新 Gate；`Approved` 才可解锁；`Approval Record` 不可无痕删除 | `DecisionGate.Resolved`〔XDR-13、`GATE-002/003`、`Review_07:237`〕 | `(gateId, approvalId, commandId)` |
| SM-18 Decision Gate | `Waiting Human` | `GateTimeout` | `Timed Out`（保持阻塞） | 超时策略触发 | 保持节点阻塞并发告警 | `DecisionGateTimedOut`〔XDR-13、`Review_07 §6.2:270`〕 | `(gateId, timeoutAt)` |
| SM-18 Decision Gate | `Timed Out` | `EscalateGate` | `NOT_FROZEN（责任模块：07）` | — | 升级链为 P1/I9+，P0 升级目标态与守卫未冻结 | — | — | NF-14 |
| SM-18 Decision Gate | `Open`/`Waiting Human` | `CancelGate` | `Cancelled` | 授权人类/上游取消 | 解除关联节点等待（若有） | `DecisionGateCancelled`〔`Review_07 §6.2:270`〕 | `(gateId, commandId)` |
| SM-19 Room | （无） | `CreateRoomForWorkItem` | `可用` | 仅 Work Item 级 Room；禁止 Team 级 Room，Room 不创建/共享 Provider Session | 与 Employee Session 分离 | `RoomCreated`〔XDR-13、`COL-001:96,003:98`、`L0-D10`〕 | `(workItemId)` |
| SM-19 Room | `可用` | `ArchiveRoom` | `归档` | Work Item 已终结；历史消息只读可追溯 | Message 与 ApprovalRecord 追加不可变（无编辑/硬删除转换） | `RoomArchived`〔`Review_07 §6.2:271–272`、`GATE-003:134`〕 | `(roomId, commandId)` |

### 3.5 08 Git Claim 与 Workspace（SM-20 / SM-21）

**SM-20 Git Claim Record**（远端 main 权威；失败/Unknown 统一 `Needs Reconcile`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `unclaimed` | `ClaimTask` | `claim_syncing` | 人类 / 授权 AI Employee（经 Daemon） | 获取 remote main 单写者锁；本地 main clean 且与 remote main 同步；执行者无未完成 Claim 且非 `cleanup-pending` 阻塞态；写 Claim Token + 基线 SHA | 记录 `Git Operation Record` | `GitClaimStarted`〔S1-6、`L0:285`、`Review_08 D.2:210`〕 | `(taskId, repositoryId, executorId, commandId)` |
| `claim_syncing` | `PushClaimedToRemoteMain` | `Claimed`（权威态，即 `claimed_remote`） | 系统（Daemon） | 远端 main 推送成功并收到 `RemoteMainClaimedPushed` 成功事件；非快进时区分 `TaskAlreadyClaimed` / `MainAdvancedConflict` | **仅此时**置权威 Claimed；服务端按 `executorId + claimToken` 排他 | `RemoteMainClaimedPushed` / `GitClaimRejected`〔S1-6、`XDR-05`、`Review_08 D.2:211`〕 | `(taskId, claimToken, baseSHA)` |
| `claim_syncing` | `PushFailedOrUnknown` | `Needs Reconcile`（本地**不得**置 Claimed） | 系统（Daemon） | 远端推送失败或回执 Unknown | **禁止建分支/Worktree**；记录 `GitOperationRecord.result = Failed/Unknown`，发 `GitClaimRejected`（两端均记），触发 fetch 对账 | `GitClaimNeedsReconcile`〔S1-6、`XDR-05:58`、`Review_08 D.2:211`〕 | `(taskId, claimToken, commandId)` |
| `Needs Reconcile` | `FetchReconcileThenRetryClaim` | `claim_syncing` | 系统（Daemon）+ 人类授权 | 先 fetch 对账远端 main 真实状态，按同一幂等键重试；若已被他方领取则回 `unclaimed` 并报 `TaskAlreadyClaimed` | 保留失败对账记录 | `GitClaimReconciled`〔S1-6、`L0_Decision_Requests.md:58`〕 | `(taskId, claimToken, commandId)` |
| `Claimed` | `CreateFeatureBranchAndWorktree` | `branch_worktree_ready` | 系统（Daemon） | `RemoteMainClaimedPushed` 已成功且执行者/Token 匹配；Feature Branch 含稳定 Task ID、首个 Attempt Worktree 隔离 | 建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree；后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 独立 Worktree | `FeatureBranchCreated` / `WorkspaceCreated`〔XDR-06、`Review_08 D.2:212`〕 | `(taskId, attemptId, claimToken)` |
| `branch_worktree_ready` | `DevelopAndVerify` | `development_verifying` | AI Employee（受控 Attempt） | Worktree 隔离、权限快照有效 | 产生 Commit / Diff / Artifact，绑定 Attempt Fence | `DevelopmentEvidenceRecorded`〔`Review_08 D.2:213`〕 | `(taskId, attemptId, commitSHA)` |
| `development_verifying` | `RequestMergeToMain` | `merge_gate_passed` 或 `Needs Reconcile`（原草案 `blocked`） | 系统（Daemon）+ 人类审批 | 消费 09 `QualityGatePassed`（绑定当前 SHA + Build ID + 证据）与 `BusinessAcceptanceApproved`；**Agent 自报不算**；缺失证据或冲突进 `Needs Reconcile` | 发 `MergeGateEvaluated`；未通过禁止合并 | `MergeGateEvaluated`〔XDR-18、`Review_08 D.2:213,147`〕 | `(taskId, commitSHA, attemptId)` |
| `merge_gate_passed` | `MergeToMain` | `merged_to_main` 或 `Needs Reconcile`（原草案 `merge_failed`） | 人类 / Daemon（按审批策略） | 验证最新 main、无冲突；高风险动作审批留审计 | 合并提交 | `GitMergedToMain`〔`L0:285`、`Review_08 D.2:214`〕 | `(taskId, mergeCommitSHA)` |
| `merged_to_main` | `PushCompletedToMain` | `completed_remote` 或 `Needs Reconcile`（原草案 `completed_push_failed/unknown`） | 系统（Daemon） | Claim Token 校验、合并提交存在；远端推送成功 | 远端 main 上 `Completed` **仅表示代码合并且状态同步**，不等于业务接受/Delivered；02 据此更新业务状态 | `RemoteMainCompletedPushed`〔XDR-18、`Review_08 D.2:215`〕 | `(taskId, claimToken, mergeCommitSHA)` |
| `completed_remote` | `CleanupWorkspaceAndBranch` | `cleaned` 或 `cleanup_pending` | 系统（Daemon）+ 人类审批 | 未合并提交、脏工作区、进程占用三项检查通过；高风险清理审批 | 清理 Worktree/Feature Branch；失败保留记录与恢复入口 | `WorkspaceCleaned` / `WorkspaceCleanupPending`〔`Review_08 D.2:216`、`L0:285`〕 | `(workspaceId, commandId)` |
| `cleanup_pending` | `RetryCleanup` | `cleaned` 或 `cleanup_pending` | 人类 / Daemon | 风险消除、幂等键一致 | 默认**阻塞该执行者领取下一 Claim**（例外须审批留审计） | `WorkspaceCleanupRetried`〔S1-6、`Review_08 D.2:217`〕 | `(workspaceId, commandId)` |
| `cleaned` | `ClaimSameTaskAgain` | `NOT_FROZEN（责任模块：08）` | — | 原文未定义 cleaned→unclaimed 的再次领取路径 | — | — | NF-15 |

**SM-21 Workspace / Git Worktree**（`ARCH §7.2:670`、`Review_08 D.2:203`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `RequestWorkspace` | `requested` → `preparing` | 系统（Daemon） | 仅 Claimed 后按分层粒度创建；路径规范化且在允许根目录内（禁 symlink/path traversal） | 异步任务，记录 `base_sha(40-hex) / branch / attempt_id` | `WorkspaceRequested`〔`Review_08 D.1:194`、`ARCH:670,959`〕 | `(taskId, attemptId, commandId)` |
| `preparing` | `WorktreeReady` | `ready` → `active` | 系统（Daemon） | Git Worktree 创建成功且绑定有效 Attempt | UI 通过事件刷新进度 | `WorkspaceReady` / `WorkspaceActivated`〔`ARCH:670,672`、`Review_08 D.2:212`〕 | `(workspaceId, attemptId)` |
| `active` | `SubmitForReview` | `reviewing` | AI Employee / 人类 | 有 Commit/HEAD SHA | 绑定 Review Context 版本锚点 | `WorkspaceReviewing`〔`ARCH:670`、`Review_09 BLK-04`〕 | `(workspaceId, headSHA)` |
| `reviewing` | `MergeOrArchive` | `merged/archived` | 系统 / 人类 | 合并或归档完成 | 记录 merge commit/归档 | `WorkspaceMergedOrArchived`〔`ARCH:670`〕 | `(workspaceId, mergeCommitSHA)` |
| `merged/archived` | `DeleteWorkspace` | `deleting` → `deleted` | 系统（Daemon）+ 人类审批 | 未合并提交=false、脏工作区=false、无进程占用；`.env` 等 ignored 文件不默认跨 Workspace 复制 | 清理记录可重试 | `WorkspaceDeleting` / `WorkspaceCleaned`〔`ARCH:670,678–679`、`Review_08 D.2:216`〕 | `(workspaceId, commandId)` |
| 任意 | `OperationFailed` / `CleanupFailed` | `failed` / `cleanup-pending` | 系统 | 操作失败或清理阻塞 | 保留记录、恢复入口；`cleanup-pending` 阻塞下一 Claim | `WorkspaceFailed` / `WorkspaceCleanupPending`〔`ARCH:670,672`、`Review_08 D.2:216`〕 | `(workspaceId, commandId)` |
| `active`/`preparing` | `OwnerLostOrCrash` | `orphaned` | 系统（对账） | 执行者失联/进程异常退出 | 标记待接管，禁止直接复用 | `WorkspaceOrphaned`〔`ARCH:670`〕 | `(workspaceId, cursor)` |
| `orphaned` | `TakeOverOrphan` | `NOT_FROZEN（责任模块：08）` | — | 原文未定义 orphaned 接管为 ready 的前置与审计 | — | — | NF-16 |

### 3.6 09 质量治理（SM-22～SM-30）

> 统一版本锚点元组见 §1.7；以下各行服务端均须校验版本锚点与 `nodeRunId+assignmentId+attemptId+eventId` Fence（`Review_09 BLK-04:73`）。

**SM-22 Review Context / SM-23 Review Comment / SM-24 Review Result**

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-22 | （无） | `CreateReviewContext` | `Draft` → `Anchored` | 人类（Reviewer）/ AI（受控） | 固定仓库、Branch、Base SHA、Head SHA 与执行 Attempt；Diff Review 依赖 ADR-026，未实现前标 `BLOCKED` | 写版本锚点，只读引用 Artifact | `ReviewContextAnchored`〔`QG-REQ-001:143`、`Review_09 §5:190`〕 | `(repoId, headSHA, attemptId)` |
| SM-22 | `Anchored` | `StartReview` | `In Review` | 人类（Reviewer） | Reviewer ≠ 修复者（禁止自审自批） | 进入审查 | `ReviewStarted`〔`Review_09 BLK-08:97`〕 | `(reviewContextId, reviewerId)` |
| SM-22 | `Anchored`/`In Review` | `HeadSHAChanged` | `Superseded` | 系统（版本守卫） | 新 Head SHA 出现 | 旧 Context 只读归档，禁止复用旧 PASS | `ReviewContextSuperseded`〔`Review_09 BLK-02:61`〕 | `(reviewContextId, newHeadSHA)` |
| SM-22 | `Superseded` | `ArchiveReviewContext` | `Archived` | 系统 | 保留期策略满足 | 只读归档 | `ReviewContextArchived`〔`Review_09 BLK-02:61`〕 | `(reviewContextId)` |
| SM-23 | （无） | `AddReviewComment` | `Open` | 人类（Reviewer） | 文件/行级锚点绑定当前 Head SHA | 追加评论，不覆盖历史 | `ReviewCommentAdded`〔`Review_09 BLK-02:61`、`09 §4.1:222`〕 | `(reviewContextId, commentId)` |
| SM-23 | `Open` | `AddressComment` | `Addressed` | AI Employee / 人类（修复者） | 修复产生新 Attempt/SHA | 关联修复 Attempt | `ReviewCommentAddressed`〔`Review_09 BLK-02:61`〕 | `(commentId, attemptId)` |
| SM-23 | `Addressed` | `ResolveComment` / `ReopenComment` | `Resolved` / `Reopened` | Reviewer | 复查看新版本 | 记录结论 | `ReviewCommentResolved` / `Reopened`〔`Review_09 BLK-02:61`〕 | `(commentId, commandId)` |
| SM-24 | `In Review`（Context） | `SubmitReviewResult` | `Approved` / `Changes Requested` / `Rejected` / `Blocked` | 人类（授权 Reviewer；不得自审自批） | 证据齐备且版本锚点有效；`Blocked` 关联阻塞原因 | 作为 Quality Gate 必需证据；追加不可变结果 | `ReviewResultSubmitted`〔`QG-REQ-003:145`、`Review_09 BLK-02:61,08:97`〕 | `(reviewContextId, reviewerId, commandId)` |
| SM-24 | `Rejected` | `DirectApproveSameContext` | `NOT_FROZEN（责任模块：09）` | — | 原文未定义同一 Context 直接改判；须新建 Context/版本 | — | — | NF-17 |

**SM-25 Test Run / SM-26 Test Report / SM-27 Quality Gate Result**

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-25 | （无） | `QueueTestRun` | `Queued` → `Running` | 系统（经 06 Assignment/Attempt + Runtime 执行，09 不自行 spawn 进程） | 环境、工具版本、命令、输入版本、attemptId+fenceToken 绑定；日志脱敏 | 记录运行版本与环境 | `TestRunQueued` / `Started`〔`Review_09 MAJ-05:139`、§4.1:228〕 | `(workItemId, commitSHA, attemptId, testSuiteId)` |
| SM-25 | `Running` | `TestRunFinished` | `Passed` / `Failed` / `Aborted` | 系统（Runtime 回报） | 退出码与日志 Artifact 齐备且脱敏 | 生成 Test Report | `TestRunFinished`〔`Review_09 BLK-02:61`〕 | `(testRunId, eventId)` |
| SM-25 | `Passed`/`Failed` | `VersionOrAttemptChanged` | `Stale` | 系统（版本守卫） | `commitSHA` 或有效 `attemptId` 变化 | 旧 PASS 失效，不用于新版本 | `TestRunStaled`〔`L0:277`、`Review_09 BLK-04:73`〕 | `(testRunId, newCommitSHA)` |
| SM-26 | `Pending` | `IssueTestReport` | `Issued` | 系统（09） | 引用当前 Test Run 版本与环境 | 仅对当前 `commitSHA + attemptId` 有效 | `TestReportIssued`〔`Review_09 BLK-02:61`、`09 §4.1:231`〕 | `(testRunId, reportVersion)` |
| SM-26 | `Issued` | `NewTestVersion` | `Superseded` | 系统 | 版本变化 | 旧 PASS 失效 | `TestReportSuperseded`〔`Review_09 BLK-02:61`〕 | `(reportId, newReportId)` |
| SM-27 | `Pending` | `EvaluateQualityGate` | `Passed` / `Failed` | 系统（09） | 必需 Review/Test/Artifact/审批证据齐备且绑定当前版本锚点，缺任一即 `Failed` 并列缺失项 | 写 `qualityResult`；09→07 只读引用；发 `QualityGatePassed/Failed` | `QualityGateEvaluated`〔`QG-REQ-008:150`、`Review_09 BLK-06:85`〕 | `(workItemId, commitSHA, attemptId, policyVersion)` |
| SM-27 | `Passed`/`Failed` | `WaiveQualityGate` | `Waived` | 人类（Organization Owner / 授权 Project Admin） | 理由、SHA 范围、有效期、风险承担人齐备；SoD；不豁免 Business Acceptance | 与 `Passed` 区分展示并记 Acceptance Summary | `QualityGateWaived`〔S2-10、`XDR-14`〕 | `(gateId, waiverId, shaScope)` |
| SM-27 | `Waived` | `WaiverExpired` | `Failed` | 系统（Timer） | 有效期届满 | 下游解锁与合并阻断 | `QualityWaiverExpired`〔S2-10〕 | `(gateId, waiverId, expiresAt)` |
| SM-27 | `Pending/Passed/Failed/Waived` | `VersionOrAttemptChanged` | `Stale` | 系统 | 当前 `commitSHA + attemptId` 变化 | 不得解锁下游 | `QualityGateStaled`〔`Review_09 BLK-04:73`〕 | `(gateId, newCommitSHA, newAttemptId)` |

**SM-28 Defect / SM-29 Rework Cycle / SM-30 Acceptance Record**

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-28 | （无） | `CreateDefect` | `New` → `Triaged` → `Assigned` | 人类（QA/Reviewer）/ AI（仅提报缺陷） | 绑定失败 TestRun/Case、`commitSHA`、`attemptId` 与复现步骤 | 追加记录 | `DefectCreated` / `Triaged` / `Assigned`〔`Review_09 BLK-02:61`、`L0:275`〕 | `(workItemId, commitSHA, defectId)` |
| SM-28 | `Assigned` | `StartRework` | `In Rework` | 人类（授权角色） | 打开/关联 Rework Cycle（默认最大 3 轮） | 关联修复 Assignment/Attempt | `DefectInRework`〔`Review_09 BLK-05:79`、`S2-10`〕 | `(defectId, cycleId)` |
| SM-28 | `In Rework` | `SubmitFixForRetest` | `Ready for Retest` | AI Employee / 人类 | 产生**新** `commitSHA`（`newCommitSHA == 原 commitSHA` 时服务端拒绝） | 触发新 Review Context + 新 QA Attempt + 新 Test Run | `DefectReadyForRetest`〔`Review_09 BLK-05:79`〕 | `(defectId, newCommitSHA, attemptId)` |
| SM-28 | `Ready for Retest` | `VerifyFix` | `Verified` → `Closed` | 人类（QA/Reviewer，非修复者） | 新 SHA 上复测 PASS、新 Review Context 通过；旧 PASS 不得沿用 | 关闭 Defect 并追加证据链 | `DefectVerified` / `Closed`〔`L0:277`、`Review_09 BLK-05:79`〕 | `(defectId, retestRunId)` |
| SM-28 | `Ready for Retest` | `RetestFailed` | `Reopened` | 人类（QA） | 新 SHA 复测仍失败 | 追加下一轮 Rework（受 3 轮上限约束） | `DefectReopened`〔`Review_09 BLK-02:61`〕 | `(defectId, retestRunId)` |
| SM-28 | `Triaged` | `DeferDefect` | `Deferred` | 人类（授权角色） | 记录风险并计入 Acceptance Summary | 保留风险说明 | `DefectDeferred`〔`Review_09 BLK-02:61`〕 | `(defectId, commandId)` |
| SM-28 | `Closed` | `ReopenClosedDefect` | `NOT_FROZEN（责任模块：09）` | — | 原文未定义已关闭 Defect 重开条件 | — | — | NF-18 |
| SM-29 | （无） | `OpenReworkCycle` | `Open` | 人类（授权角色） | `cycleNo ≤ maxRounds`（**默认 3 轮**）；由 Defect 触发，禁止 DAG 自动无界循环 | 记录 maxRounds 与终止策略 | `ReworkCycleOpened`〔S2-10、`L0:233`、`Review_09 BLK-05:79`〕 | `(workItemId, defectId, cycleNo)` |
| SM-29 | `Open` | `StartFixAttempt` | `Fixing` | 系统/人类 | 06 建新 Assignment/Attempt，Fence 旧 Attempt | 修复 Attempt 关联 | `ReworkFixing`〔`Review_09 BLK-05:79`〕 | `(cycleId, attemptId)` |
| SM-29 | `Fixing` | `SubmitNewSHAAndRetest` | `Retesting` | 系统/人类 | 新 `commitSHA` + 新 Review Context + 新 QA Attempt | 绑定新版本锚点 | `ReworkRetesting`〔`Review_09 BLK-05:79`〕 | `(cycleId, newCommitSHA, retestAttemptId)` |
| SM-29 | `Retesting` | `ReworkVerified` | `Passed` | 人类（QA） | 新 SHA 上 Quality Gate `Passed/Waived` | 关闭 Cycle 与 Defect | `ReworkCyclePassed`〔`Review_09 BLK-02:61`〕 | `(cycleId, gateResultId)` |
| SM-29 | `Open`/`Fixing`/`Retesting` | `CancelRework` | `Cancelled` | 人类（授权角色） | 记录终止原因 | 阻断自动 Cycle | `ReworkCycleCancelled`〔`Review_09 BLK-02:61`〕 | `(cycleId, commandId)` |
| SM-29 | `Open`/`Fixing`/`Retesting` | `ExceedMaxRounds` | `Max Rounds Exceeded` | 系统（轮次守卫） | `cycleNo > 3` | **阻断自动 Cycle**；须授权人类显式豁免或终止交付并计入 Acceptance Summary；豁免后重启链路 `NOT_FROZEN` | `MaxRoundsExceeded`〔S2-10、签署关注项 1〕 | `(workItemId, defectId, cycleNo)` |
| SM-29 | `Max Rounds Exceeded` | `RestartAfterHumanWaiver` | `NOT_FROZEN（责任模块：09）` | — | 人类豁免后的 Cycle 重启/终止交付具体转换原文未定义 | — | — | NF-19 |
| SM-30 | `Pending` | `RecordAcceptance` | `Approved` / `Rejected` / `Changes Requested` | **仅人类**（授权签收人） | 三态条件与证据清单齐备（§1.2）；SoD；`Rejected` 后链路见 NF-20 | 写 `businessAcceptance`；`Approved` 才允许 `Delivered/Accepted` | `AcceptanceRecorded`〔`Review_09 BLK-02:61,03:67`、`XDR-18`〕 | `(workItemId, acceptanceRecordId, approverId)` |
| SM-30 | `Rejected` | `DirectApproveSameRecord` | `NOT_FROZEN（责任模块：09）` | — | 原文未定义同一记录直接改判 | — | — | NF-20 |

### 3.7 02 Work Center（SM-31 / SM-32）

**SM-31 Work Item**（看板列仅视图映射，`WC-REQ-006:175`）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `draft` | `ConfirmExecutionPlan` | `configured` | 人类（授权角色） | 标题、目标、Project/无项目策略、验收条件齐备；四组合 Team/Workflow 独立保存并固化版本与资格证据；**仅保存 Revision + Snapshot + Execution Plan，不创建 Workflow Run/Node Run/Session/CLI 进程** | 写 Work Item Revision | `WorkItemConfigured`〔XDR-04 S0-3、`L0:254`、`WC-REQ-011`、`Review_02 B-02:41`〕 | `(workItemId, revision)` |
| `configured` | `StartExecutionPlan` | `ready_to_run` → `running` | 人类（授权角色） | 显式触发 Start；预检无 Blocker（`E2E-04:21`） | 命令 06 创建 Workflow Run，消费 Run 引用 | `WorkItemRunStarted`〔`WC-REQ-012`、`L0:258`、`Review_02 B-02:41`〕 | `(workItemId, executionPlanId, commandId)` |
| `running` | `HumanGateOrBlocker` | `waiting_human` / `blocked` | 系统（07 Gate / Preflight） | 阻塞式 Gate 未解决或资源/权限阻塞 | 不写质量/业务验收 | `WorkItemBlocked`〔`XDR-13`、`L0:263`〕 | `(workItemId, gateId)` |
| `running`/`waiting_human`/`blocked` | `AllEvidenceComplete` | `ready_for_acceptance` | 系统（09 事件消费） | `executionOutcome=Succeeded AND qualityResult=Passed/Waived AND 无阻塞 Gate` | 等待授权人类签收 | `WorkItemReadyForAcceptance`〔XDR-18、`L0:281`〕 | `(workItemId, commitSHA)` |
| `ready_for_acceptance` | `ApproveBusinessAcceptance` | `accepted` → `delivered` | **仅人类** | `businessAcceptance=Approved` 且交付包（Diff/Commit、Artifact、Test、Review、审批、已知风险）齐备 | 写 Delivered；08 main `Completed` 不等价于此状态 | `WorkItemDelivered`〔XDR-18、`L0:281`、`Review_09 BLK-03:67`〕 | `(workItemId, acceptanceRecordId)` |
| 任意活动态 | `CancelWorkItem` | `cancelled` | 人类（授权角色） | 运行中 Attempt 已取得 `terminationProof` | 级联取消 | `WorkItemCancelled`〔`Review_02 B-04:54`〕 | `(workItemId, commandId)` |
| `delivered` | `ReopenDeliveredWorkItem` | `NOT_FROZEN（责任模块：02）` | — | v1.1 链无 Delivered 回退定义 | — | — | NF-21 |

**SM-32 Work Task**

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `waiting_dependency` | `DependencySatisfied` | `ready` | 系统 | 上游依赖满足 | 可进入执行准备 | `WorkTaskReady`〔`Review_02 B-04:54`〕 | `(taskId, version)` |
| `ready` | `PrepareAssignment` | `assignment_prepared` → `preflight` | 人类/系统（06） | Node Run Ready 后建 Assignment；不提前建 Session | 记录候选解释快照 | `WorkTaskPreflight`〔`XDR-19`、`Review_02 B-04:54`〕 | `(taskId, assignmentId)` |
| `preflight` | `PreflightPassedAndFenceAssigned` | `creating_session` → `running` | 系统（06） | Assignment `Locked` + `attemptId+fenceToken` + Session/Binding 创建成功 + `LaunchAttempt` | 关联 Attempt | `WorkTaskRunning`〔`XDR-12`、`Review_02 B-04:54`〕 | `(taskId, attemptId)` |
| `running` | `OutcomeRecorded` | `succeeded` / `failed` / `interrupted` / `blocked` / `waiting_human` / `unknown` / `cancelled` / `skipped` | 系统（依据 06/07/09 事件） | Fence 有效；三态分离不折叠为 Done | 仅映射业务任务态 | `WorkTaskOutcomeMapped`〔`Review_02 B-04:54`、`XDR-18`〕 | `(taskId, attemptId, eventId)` |
| `creating_session` | `RollbackToAssignment` | `NOT_FROZEN（责任模块：02/06）` | — | 原文未定义会话创建失败后 Work Task 回退目标态 | — | — | NF-22 |

> 注：NF-01～NF-28 为全局唯一编号，02 占用 NF-21/22，后续模块顺延，详见 §3.14。

### 3.8 03 AI Organization（SM-33～SM-39）

**SM-33 Role Definition/Version / SM-34 Team Definition/Version / SM-35 Employee / SM-36 Qualification / SM-37 Team Member / SM-38 Organization / SM-39 Human Member**

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-33 / SM-34 | `Draft` | `PublishRoleVersion` / `PublishTeamVersion` | `Published` | 人类（Organization Owner/Admin 或授权 Project Admin） | 职责、必需能力、输入输出契约 / 成员资格、主备、容量校验通过；发布后**只读不可变** | 生成不可变版本与 contentHash；编辑只生成新版本 | `RoleVersionPublished` / `TeamVersionPublished`〔XDR-16、`ORG-REQ-006:145`、`Review_03 §6.2:174,177`〕 | `(roleId/teamId, version)` |
| SM-33 / SM-34 | `Published` | `ArchiveRoleVersion` / `ArchiveTeamVersion` | `Archived` | 人类（授权角色） | 无正在引用的执行中 Execution Plan；已冻结 Plan 固化旧版本不受影响 | 仅归档，历史只读 | `RoleVersionArchived` / `TeamVersionArchived`〔`L0:203`、`XDR-16`〕 | `(roleId/teamId, version, commandId)` |
| SM-33 / SM-34 | `Archived` | `RestoreToDraft` | `NOT_FROZEN（责任模块：03）` | — | 原文未定义归档版本恢复或回退 | — | — | NF-23 |
| SM-35 | `Active` | `DisableEmployee` | `Disabled` | 人类（授权角色） | 停用默认**当前 Attempt 继续、不得新建后续 Assignment**（S1-9、XDR-16） | 候选映射查询排除该 Employee；历史快照保留 | `EmployeeDisabled`〔`EMP-001:115`、`E2E-02:15`、`Review_03 §6.2:175`〕 | `(employeeId, commandId)` |
| SM-35 | `Disabled` | `EnableEmployee` | `Active` | 人类（授权角色） | 资格与策略仍有效 | 重新进入候选池 | `EmployeeEnabled`〔`Review_03 §6.2:175`〕 | `(employeeId, commandId)` |
| SM-36 | `Granted` | `RevokeQualification` | `Revoked` | 人类（授权角色） | 撤销不影响历史 Execution Plan 资格证据 | 03 只读匹配查询纳入撤销结果 | `QualificationRevoked`〔`ROLE-003:107`、`Review_03 §6.2:176`〕 | `(qualificationId, qualifiedRoleVersion)` |
| SM-37 | `Active` / `Backup` / `Suspended` | `UpdateTeamMemberParticipation` | `Active` / `Backup` / `Suspended` | 人类（授权角色） | 团队内资格必为 Employee Qualification 子集；成员/资格/主备/容量变更触发 Team 新 Version；不含 CLI/Runtime/Session 字段 | 更新团队版本 | `TeamMemberUpdated`〔`TEAM-003:129`、`XDR-16`、`Review_03 §6.1:168,§6.2:178`〕 | `(teamVersionId, employeeId, commandId)` |
| SM-38 | `Active` | `ArchiveOrganization` | `Archived` | 人类（Organization Owner） | 归档前检查无活跃 Work Item/Run；最后 Owner 保护 | 组织只读 | `OrganizationArchived`〔`ORG-REQ-001:140`、`Review_03 §6.2:172`〕 | `(organizationId, commandId)` |
| SM-38 | `Archived` | `RestoreOrganization` | `NOT_FROZEN（责任模块：03）` | — | `Review_03 §6.2:172` 明确「是否支持 Archived→Active 待定」 | — | — | NF-24 |
| SM-39 | `Invited` | `AcceptInvitation` | `Active` | 人类（被邀请者） | 邀请未过期；角色授予按 `L0:370` 四类基线 | 权限生效 | `HumanMemberActivated`〔`Review_03 §6.2:173`〕 | `(invitationId, humanMemberId)` |
| SM-39 | `Active` | `DisableHumanMember` | `Disabled` | 人类（Organization Owner/Admin） | 最后 Owner 不可停用 | 撤销权限 | `HumanMemberDisabled`〔`Review_03 §6.1:163,§6.2:173`〕 | `(humanMemberId, commandId)` |

### 3.9 05 Workflow Management（SM-40）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| `Draft` | `PublishWorkflowVersion` | `Published` | 人类（授权角色） | 静态校验 0 Blocker（无未连接/不可达、无出口、环路、缺失 Role、输入输出不匹配、缺失失败策略、无效分支）；模板级策略随版本快照冻结 | 生成 `contentHash`、`publishedAt/By`；Definition/Version 只读；不影响已引用旧版本运行实例 | `WorkflowVersionPublished`〔`XDR-11`、`05 §4.1:216,219`、`Review_05 M2:102`〕 | `(definitionId, version)` |
| `Published` | `ArchiveWorkflowVersion` | `Archived` | 人类（授权角色） | 无运行中引用冲突；Published 不允许回退 Draft | 只读归档 | `WorkflowVersionArchived`〔`Review_05 M2:102`〕 | `(definitionId, version, commandId)` |
| `Archived` | `RestoreWorkflowDraft` | `NOT_FROZEN（责任模块：05）` | — | 原文未定义归档后恢复 | — | — | NF-25 |

### 3.10 10 Knowledge Center（SM-41～SM-44）

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-41 | `草稿` | `SubmitForReview` | `待审核` | 人类（作者） | 来源 Artifact/Work Item/Decision、适用范围、稳定 Entry ID/Version 齐备；建知识条目须填 07 `approvalRecordId` 作 Source Reference | 冻结候选内容 | `KnowledgeSubmitted`〔`KN-REQ-005:109`、`S1-8/XDR-24`、`Review_10 §6.2:174`〕 | `(entryId, versionId)` |
| SM-41 | `待审核` | `ApproveAndPublish` / `Reject` | `已发布` / `草稿` | 人类（审核者，≠ 作者） | 审核结论 `Approved`；发布后不可原地修改，改内容生成新 Version | 进入检索/引用门控（仅「已发布」）；MVP 不自动注入 Agent 上下文 | `KnowledgeVersionPublished`〔`KN-REQ-005:109`、`S2-11`、`Review_10 §6.2:174,196`〕 | `(entryId, versionId, approvalId)` |
| SM-41 | `已发布` | `ExpiryReached` | `已过期` | 系统（Timer / Expiry Job） | `expiryAt` 到期 | 保留 `(entryId, versionId)` 与徽标，默认不作为当前事实 | `KnowledgeExpired`〔`S2-11`、`Review_10 §6.2:174,200`〕 | `(entryId, versionId, expiryAt)` |
| SM-41 | `已发布`/`已过期` | `SupersedeByNewVersion` | `已替代` | 人类（审核者）/ 系统 | 新 Version 已发布且指定 `supersededByVersionId` | 旧版保留只读，引用解析到新版本；权限不足仅显「受限引用」 | `KnowledgeSuperseded`〔`Review_10 §6.2:174`、`S2-11`〕 | `(entryId, newVersionId)` |
| SM-41 | `已过期`/`已替代` | `ArchiveKnowledgeEntry` | `已归档` | 人类（授权角色） | 归档引用检查、保留策略满足 | 只读归档 | `KnowledgeArchived`〔`Review_10 §6.2:174`〕 | `(entryId, commandId)` |
| SM-41 | `已归档` 或 `已替代` | `RollbackToDraftOrPublished` | `NOT_FROZEN（责任模块：10）` | — | 原文未定义归档/替代状态回转 | — | — | NF-26 |
| SM-42 | `草稿`/`审核中` | `PublishVersion` | `已发布` | 人类（审核者） | 追加版本链、绑定来源快照 | 旧版本保留 | `KnowledgeVersionPublished`〔`Review_10 §6.2:175`〕 | `(entryId, versionId)` |
| SM-42 | `已发布` | `AbolishVersion` | `已废止` | 人类（授权角色） | 已发布新版本替代 | 不可原地改写 | `KnowledgeVersionAbolished`〔`Review_10 §6.2:175`〕 | `(entryId, versionId)` |
| SM-43 | `Active` | `SourceRestrictedOrInvalid` | `Restricted` / `Invalid` / `Archived` | 系统（权限/引用守卫） | 来源无权限、失效或归档 | 阻断依赖该来源的下游动作，仅显受限引用 | `SourceReferenceInvalidated`〔`Review_10 §6.2:176`、`S2-11`〕 | `(sourceRefId, versionId)` |
| SM-43 | `Invalid` | `RestoreSource` | `NOT_FROZEN（责任模块：10）` | — | 原文未定义失效来源恢复 | — | — | NF-27 |
| SM-44 | `Pending` | `RecordReviewDecision` | `Approved` / `Rejected` / `ChangesRequested` | 人类（审核者） | 审核者权限与 SoD | 进入有效期复核与过期提醒策略 | `KnowledgeReviewRecorded`〔`Review_10 §6.2:177`〕 | `(entryId, versionId, reviewerId)` |

### 3.11 11 System Settings（SM-45～SM-48）

| 对象 | 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|---|
| SM-45 Settings/Policy | `Draft` | `SubmitForReview` | `InReview` | 人类（策略配置人） | 冲突校验与影响范围计算；四层优先级固定 `Organization Policy（安全上限）> Runtime Policy（设备约束）> User Preference（仅收紧）> Locked Assignment Snapshot`（XDR-07） | 展示差异、影响范围、生效时间与回滚路径 | `PolicySubmitted`〔`Review_11 §6.2:207–208`、`XDR-07`〕 | `(policyId, policyVersion)` |
| SM-45 | `InReview` | `ActivatePolicy` | `Active` | 人类（审批人；SoD：审批人 ≠ 策略配置人 ≠ Assignment 发起人） | 高风险五类动作审批矩阵齐备；生效时间 `effectiveAt` | 策略版本生效；撤销经 Runtime Gateway 传播并审计 | `PolicyActivated`〔`XDR-07`、`S1-7`、`Review_11 §6.2:208`〕 | `(policyId, policyVersion, approverId)` |
| SM-45 | `Active` | `NewPolicyVersion` / `DeprecatePolicy` | `Superseded` / `Deprecated` → `Archived` | 人类（授权角色） | 回滚禁止放宽已撤销权限；不可热更运行中 Locked Assignment Snapshot | 旧版只读留痕 | `PolicySuperseded` / `Deprecated`〔`Review_11 §6.2:207–208`、`XDR-20`〕 | `(policyId, policyVersion, commandId)` |
| SM-45 | `Deprecated`/`Archived` | `ReactivatePolicy` | `NOT_FROZEN（责任模块：11）` | — | 原文未定义停用/归档策略重新激活 | — | — | NF-28 |
| SM-46 Preference/Notification | `Active` | `PausePreference` | `Paused` → `Archived` | 人类（用户） | 仅影响推送偏好；**禁止改 07 Delivery/Inbox/Approval 来源业务状态** | 只读订阅领域事件 + 已读/稍后态，`dedupeKey` 幂等 | `NotificationPreferenceChanged`〔`XDR-20`、`Review_11 §6.2:209`〕 | `(userId, preferenceId, dedupeKey)` |
| SM-46 Notification Instance | `New` | `MarkRead` / `Snooze` | `Read` / `Snoozed` → `Archived` | 人类（用户） | 与 07 `pending→delivered→acknowledged→responded/closed` 严格分离 | 仅更新通知实例阅读态 | `NotificationRead` / `Snoozed`〔`Review_11 §6.2:209`、`XDR-20`〕 | `(notificationId, dedupeKey)` |
| SM-47 Audit Configuration | `Draft` | `ActivateAuditConfig` | `Active` → `Deprecated` | 人类（授权角色） | 8 类必选审计、append-only `AuditRecord` 与事件信封齐备；日志脱敏 | **AuditRecord 本身 append-only，无更新/删除转换**；仅按 Retention Policy 归档/清理且清理自身留审计 | `AuditConfigActivated`〔`S2-11`、`Review_11 §6.2:210`〕 | `(auditConfigId, policyVersion)` |
| SM-48 Retention Policy | `Draft` | `ActivateRetentionPolicy` | `Active` → `Deprecated` | 人类（授权角色） | 保留期限、硬删除引用检查与审计要求齐备 | 按策略触发数据生命周期 | `RetentionPolicyActivated`〔`Review_11 §6.2:211`、`11 §4.5:138`〕 | `(retentionPolicyId, version)` |
| SM-48 Data Object | `Active` | `RetentionExpiry` | `ArchiveEligible` → `Archived` → `DeletePending` → `Deleted` | 系统（Retention Job）+ 人类审批 | 硬删除前检查引用与审计要求；清理动作自身留审计 | 状态推进可恢复中断 | `DataObjectRetentionAdvanced`〔`Review_11 §6.2:211`〕 | `(dataObjectId, retentionPolicyVersion)` |

### 3.12 01 Workbench（SM-49）

| 当前态 | 命令/事件 | 目标态 | 发起者 | 前置条件 | 副作用 | 审计事件 | 幂等键 |
|---|---|---|---|---|---|---|---|
| （无） | `SaveWorkspaceLayout` | `NOT_FROZEN（责任模块：01；整对象未冻结）` | 人类（用户） | XDR-01/20 仅冻结「01 持 `WorkspaceLayout` 实例，桌面本地按 `userId + organizationId + scope` 持久化、跨设备不同步；布局不含业务执行状态字段；关闭 Tab 不终止 Session」；字段白名单、状态枚举与转换表仍待页面级交互规格冻结 | 布局恢复须做资源存在性与权限校验，无效引用降级为空视图并保留其余布局（`E2E-17:60`） | `WorkspaceLayoutSaved`（待字段冻结后补齐）〔`Review_01 B-02:87–93,B-07:115`〕 | `(userId, organizationId, scope)` |

### 3.13 关键期间约束（非独立状态机）

- **权限回执**（XDR-20 / S1-7）：04 Runtime `PermissionPart` + OS sandbox 为唯一执行判定，统一回执 `denied | awaiting-approval | approved | revoked`；审批超时默认 `denied`；撤销经 Runtime Gateway 传播并审计，撤销后运行中 Attempt 按策略停止/暂停/等待重新授权（`06 §4.8:213`、`E2E-18:63`）。
- **Git Operation Record 结果**（`Review_08 D.1:198`）：`Success / Failed / Unknown`；同一 `idempotency_key` 返回同一结果，成功/失败/Unknown 均落库，敏感串脱敏。
- **08 Repository Health**（`Review_08 D.1:193`）：`Healthy / Degraded / Unreachable / AuthExpired`。
- **Preflight 结果分类**（`02:255`、`ASN-007:100`）：`Blocker / Warning / Pass`。

### 3.14 NOT_FROZEN 转换清单（共 28 条）

| 编号 | 状态机 | 当前态 → 命令/事件 → 拟目标态 | 责任模块 | 未冻结原因与依据 |
|---|---|---|---|---|
| NF-01 | SM-05 | `Unknown` → `ReconcileThenResume` → 恢复态 | 06 | `Review_06 §6.2:223` 要求补齐，原文未定义守卫 |
| NF-02 | SM-06 | `Interrupted/Recovering` → 归并 → 12 态之一 | 06 | `06:156` 与 `EX-REQ-001:167` 归并规则缺失（`Review_06 BLK-07:77`） |
| NF-03 | SM-07 | `Released` → `ReopenAssignment` → `Prepared` | 06 | `DR-06-06:38` 仅定义快照生命周期，无回退 |
| NF-04 | SM-08 | `Unknown` → `DirectResumeToRunning` → `Running` | 06 | 须先对账/新 Attempt，原文无直跃迁定义 |
| NF-05 | SM-09 | `Lost/Needs Reconcile` → `reconstructing` 入/出转换与 `Lost` 判定阈值 | 06 / 04 | `ARCH:584`、`Review_06 BLK-07:227` 要求统一枚举 |
| NF-06 | SM-10 | `Lost` → `ReactivateSameProviderSession` → `Active` | 06 / 04 | `XDR-12` 规定换 CLI/Host 新建 Binding，未定义复用原 ID |
| NF-07 | SM-11 | `Disabled` → `ReEnableResource` → 恢复态 | 04 | `04 §4.1:230` 提启用但目标态/证据沿用未定义 |
| NF-08 | SM-11 | `Needs Auth` → `AuthCompleted` → `Identified/Verified` | 04 | `Review_04 §4.2:128` 列挂起态但未定义认证回调 |
| NF-09 | SM-12 | `Degraded` → `HealthRecoveredToOnline` → `Online` | 04 | 恢复阈值属性能指标，`XDR-23` 待 I0 基线 |
| NF-10 | SM-14 | `failed` → `RetryBackoffPolicy` → `needs-retry`/`delivered` | 07 | `Review_07 BLK-02:56` 明确重试上限/退避/耗尽未定义 |
| NF-11 | SM-14 | `responded/closed` → `RedeliverClosed` → `delivered` | 07 | `DR-07-05` 未定义已关闭 Delivery 重投 |
| NF-12 | SM-15 | `关闭` → `ReopenInboxItem` → `待处理` | 07 | `COL-REQ-004:166` 六态链无关闭后重开 |
| NF-13 | SM-17 | `Rejected/ChangesRequested` → `RestartHandoff` → `Draft` | 07 | `Review_07 §6.2:269` 链无重启路径 |
| NF-14 | SM-18 | `Timed Out` → `EscalateGate` → `Escalated` | 07 | 多级审批链/策略版本化列 P1/I9+（XDR-13） |
| NF-15 | SM-20 | `cleaned` → `ClaimSameTaskAgain` → `unclaimed` | 08 | `Review_08 D.2:206` 链止于 cleaned |
| NF-16 | SM-21 | `orphaned` → `TakeOverOrphan` → `ready` | 08 | `ARCH:670` 列 orphaned 但未定义接管守卫 |
| NF-17 | SM-24 | `Rejected` → `DirectApproveSameContext` → `Approved` | 09 | 追加历史禁止覆盖，须新 Context/版本 |
| NF-18 | SM-28 | `Closed` → `ReopenClosedDefect` → `Reopened` | 09 | `Review_09 BLK-02:61` 未定义 Closed 后重开 |
| NF-19 | SM-29 | `Max Rounds Exceeded` → `RestartAfterHumanWaiver` → 新 Cycle | 09 | S2-10 规定须人类显式豁免，但豁免后状态链路未定义 |
| NF-20 | SM-30 | `Rejected` → `DirectApproveSameRecord` → `Approved` | 09 | 同一签收记录直接改判未定义 |
| NF-21 | SM-31 | `delivered` → `ReopenDeliveredWorkItem` → 活动态 | 02 | `Review_02 B-04:54` v1.1 链无回退 |
| NF-22 | SM-32 | `creating_session` → `RollbackToAssignment` → `assignment_prepared` | 02 / 06 | `Review_02 B-04:54` 未定义会话创建失败回退 |
| NF-23 | SM-33/34 | `Archived` → `RestoreToDraft` → `Draft` | 03 | `XDR-16` 规定版本不可变，未定义恢复 |
| NF-24 | SM-38 | `Archived` → `RestoreOrganization` → `Active` | 03 | `Review_03 §6.2:172` 明确「待定」 |
| NF-25 | SM-40 | `Archived` → `RestoreWorkflowDraft` → `Draft` | 05 | `Review_05 M2:102` 规定 Published 终态，未定义归档恢复 |
| NF-26 | SM-41 | `已归档`/`已替代` → `RollbackToDraftOrPublished` → 回转 | 10 | `Review_10 §6.2:174` 未定义回转 |
| NF-27 | SM-43 | `Invalid` → `RestoreSource` → `Active` | 10 | `Review_10 §6.2:176` 未定义失效来源恢复 |
| NF-28 | SM-45 | `Deprecated/Archived` → `ReactivatePolicy` → `Active` | 11 | `Review_11 §6.2:207–208` 未定义停用后重新激活 |

> 注：SM-49（01 `WorkspaceLayout`）的完整字段/状态枚举/转换表整体 `NOT_FROZEN`；因原文未定义具体状态名与转换行，按 §0.1 以「整对象未冻结」声明，不编造状态行，亦不计入 NF-01～NF-28 具体转换行计数。

---

## 4. 关键时序链（XDR-02 / XDR-04 / XDR-12）

### 4.1 从需求确认到真实执行（唯一合法顺序）

```
① 人类确认 Work Item 执行方案
   → 保存 Work Item Revision + Team/Workflow Snapshot + Execution Plan（不可变）
   → 【禁止】创建 Workflow Run / Node Run / Assignment / Maestro Session / Provider Session / CLI 进程
   〔L0:254、XDR-04 S0-3、WC-REQ-011、Review_02 B-02、E2E-05:24〕

② 人类显式启动 Execution Plan
   → 06 创建 Workflow Run（Pending）→ 调度满足依赖的 Node Run → Ready
   → 【禁止】批量创建任何 Employee Session（L0-D08:492、XDR-02）

③ Node Run Ready → Preflight 匹配（XDR-19）
   → 03 只读 MatchNodeRoleRequirement 输出候选与资格证据；多候选不静默锁定
   → 02 展示与人工调整并固化解释快照；06 创建 Assignment（Draft→Prepared）
   → 04/06 Preflight 仅在此处匹配「必需工具能力」与 Agent Installation 能力快照
      （Discovered ≠ Executable：需 Executable + 能力 PASS + 健康非 Offline/Unknown）
   → Preflight Passed → Assignment Locked（不可变资源/权限快照）
   → 【禁止】此时创建 Host Session（E2E-05:24、DR-06-05:32）

④ 分配 Fence 并创建/唤醒 Session（强制时序，XDR-12 / S0-3）
   → 分配 attemptId + fenceToken，写入 NodeRun.currentAttemptId
   → 创建/唤醒 Maestro Session（绑 Employee × Work Item × Workspace × 安全上下文）
   → 创建/唤醒 Provider Session / Host Session Binding（事件携带 attemptId）
   → Session 创建失败：Attempt 记 Failed/Blocked，不产生孤儿 Host Session

⑤ LaunchAttempt → Attempt Running → Node Run Running → executionOutcome=Running
   → 06 仅写 executionOutcome；后续 Artifact + 09 Quality Gate + 07 Decision Gate 独立判定
   → 下游解锁唯一条件：Succeeded AND Quality Passed/Waived AND 无阻塞 Decision Gate
   〔DR-06-05:32、Review_06 BLK-03:55、XDR-18、E2E-06:27〕
```

### 4.2 Chat 空态与禁止项（XDR-02 签署关注项 3）

- 员工 Chat Tab **无有效 Assignment/Attempt 时显示空态与「执行分配」入口**；前端禁止生成 `maestro_session_...` 或任何 Session ID（`PROTO:287` 标 `UNSUPPORTED`、`ITER I5:454–455` 措辞须修订、`E2E-05:24`）。
- **不做**人类与员工直接临时对话；若未来需要须另立 L0 决策（`Decision_Record_v1.0.md:9,83`）。
- `Handoff.Accepted` 后由 06/05 解析具体 Employee 并创建后续 Assignment/Attempt/Node Run，**禁止 Session 转移与私有 Transcript 复制**（XDR-21、`ARCH §6.4:648`）。

### 4.3 中断恢复分支（XDR-12）

```
Running --(断连/重启/crash)--> Needs Reconcile / Lost / Unknown（绝不显示 Running）
   ├─ ARCH:490 manifest 对账（running/exited/lost/unknown/recoverable，不凭残留 PID 判存活）
   ├─ 同 Provider + 同 CLI Fingerprint + 原 Binding 有效 + resume=Supported（真实 PASS）
   │    → 原生 Resume（仅该实测组合验收）
   └─ 否则 → Reconstructed=true + 新 Provider Binding + 新 Attempt（输入 Artifact/Checkpoint/事件摘要）
旧 Attempt 迟到事件：四元组与 currentAttemptId 不符 → 仅入历史/审计，不改当前态/Binding/Artifact 指针
   〔L0:221–224,398、ARCH §5.2:582–584,§5.3:588–596、E2E-07:30、E2E-12:45〕
```

---

## 5. 服务端拒绝规则与负向用例清单

| 编号 | 拒绝规则（服务端） | 负向用例与断言 | 依据 |
|---|---|---|---|
| NR-01 | 任何不在 §3 允许集合中的状态转换返回 `INVALID_STATE_TRANSITION`，前端拖拽/文本/字段直改不生效 | 看板拖拽 `draft → completed`、普通消息 `{type:'DECISION',status:'done'}`（`PROTO:262`）、Inbox Ack 直接 `status='done'`（`PROTO:233,295`）均被拒 | `L0:209,394`、各 L1 §4.4、`COL-REQ-008:170`、`Review_07 BLK-04` |
| NR-02 | **Prepared Assignment 不得创建 Maestro/Provider Session 或 CLI 进程**；Workflow Start 不批量建 Session；打开 Chat 显空态 | 创建 Employee/Team/Workflow/Work Item/Plan/Prepared Assignment、启动 Workflow Run、打开 Agent Chat 后查询 Session 表与 Host 进程 = 0 | `L0-D08:492`、`XDR-02`、`E2E-05:24`、`Review_06 BLK-03` |
| NR-03 | 旧 Attempt 迟到事件 Fence 校验：四元组与 `NodeRun.currentAttemptId` 不符只入历史/审计 | Attempt A 超时/取消后创建 B，注入 A 的迟到输出；断言 B 的运行态、Session Binding、当前 Artifact 指针不变 | `L0:398`、`ARCH §5.3:593`、`E2E-12:45`、`Review_06 BLK-04` |
| NR-04 | `Waived` 不得冒充 `Passed`；仅 Owner/授权 Project Admin 可 Waive；记录理由、SHA 范围、有效期、风险承担人；到期自动回退 `Failed`；不豁免 Business Acceptance | ① Agent/Reviewer 提交 Waive 被拒；② `Waived` 与 `Passed` 分栏展示；③ 到期后下游解锁与合并被阻断；④ 人类签收仍必需 | S2-10、XDR-14、`Review_09 BLK-06` |
| NR-05 | **Agent 自报成功不得写 `qualityResult` / `businessAcceptance` / 解锁下游 / 触发合并**；06 写 `executionOutcome`、09 写后两者，禁止单一 `completed` | Agent 报成功但测试失败：断言 `Succeeded / Failed / Pending`，Work Item 不进 Delivered；修复后测试通过但未签收仍不 Delivered | XDR-18、`ARCH §5.3:596,§5.4:606`、`E2E-16:57` |
| NR-06 | Delivery 缺逐收件人 4+2 态拒绝整体完成；去重键 `(messageId, recipientType, recipientId, deliveryId)` | 多收件人消息 A 确认、B 离线：断言 A=`acknowledged`、B=`pending`；重复投递/重放事件不增加 Inbox Item 或业务任务 | XDR-21、`ARCH:636`、`Review_07 BLK-02`、`E2E-09:36` |
| NR-07 | `Discovered ≠ Executable`；非 `Executable` 或能力证据失效/健康 Offline/Unknown/已禁用资源被 Preflight 选取即报 Blocker | 用未知二进制、损坏可执行文件、4 个原型静态「已验证」CLI 进入 06 Assignment Preflight；断言拒绝并定位 Blocker | XDR-08、`RT-REQ-011`、`Review_04 B-02/B-05`、`E2E-01:12` |
| NR-08 | 推送失败/Unknown 不得置权威 `Claimed`、禁建分支/Worktree，进 `Needs Reconcile` 并 fetch 对账 | 双 clone 同时 Claim + 注入远端 non-fast-forward/Unknown；断言仅成功方 `RemoteMainClaimedPushed`，失败方无分支/Worktree 且 `cleanup-pending` 阻塞下一 Claim | S1-6、XDR-05、`E2E-13:47`、`Review_08 D.2` |
| NR-09 | main 上 `Completed` 仅代码合并/远端同步，不等于业务接受/Delivered；08 仅消费 09 `QualityGatePassed` + `BusinessAcceptanceApproved` | Agent 自报成功后尝试 `RequestMergeToMain`；断言 `MergeGateEvaluated` 拒绝且 main 无 Completed | XDR-18、`Review_08 B-07, D.2:213` |
| NR-10 | 原生 Resume 仅在实测 `resume=Supported` 组合验收；不支持/未实测组合必须 `Reconstructed=true` 且新 Attempt/Binding | 不支持 Resume 的 Host 中断后恢复；断言 `reconstructed=true`、旧 Attempt 保留、不显示原生 Resume PASS | XDR-12、`SES-012:121`、`E2E-07:30` |
| NR-11 | 旧 SHA 的 PASS 不可用于新版本；版本锚点或有效 Attempt 变化即 `Stale` | 在缺陷修复产生新 `commitSHA` 后沿用旧 Test Report PASS 关闭 Defect；断言服务端拒绝 | `L0:277`、`Review_09 BLK-04/BLK-05`、`E2E-15:54` |
| NR-12 | Rework 默认最大 3 轮，超限置 `Max Rounds Exceeded` 阻断自动 Cycle，禁止 DAG 无界循环 | 连续 4 轮缺陷返工；断言第 4 轮自动 Cycle 被拒并须人类显式决策 | S2-10、签署关注项 1、`L0:233` |
| NR-13 | 原型模拟 / Contract-POC / Agent 自评不得标 PASS；性能数值阈值 `NOT_FROZEN` | 检查所有证据包：无真实桌面客户端 + 后端/CLI/远端 Git + Commit SHA/构建/OS/Host/Adapter/事件/录屏（`E2E:7`）的条目不得标 PASS | S0-1、XDR-23、`L0:25,131,499`、`E2E:7,73–77` |
| NR-14 | 幂等键与乐观锁：重复命令返回同一结果，并发修改报 `VERSION_CONFLICT`，不生成重复执行/记录 | 连续两次同 `commandId` 提交 `Start`/`ClaimTask`/`SendMessage`/`ApproveGate`；并发编辑同一聚合 | `EX-REQ-004:170`、`Review_07 BLK-02:56`、`06 §4.8:210–211` |
| NR-15 | 通知中心只读订阅领域事件与已读/稍后态，禁止改 07 Delivery/Inbox/Approval 来源业务状态；布局实例禁止写业务执行状态 | 在 11 通知中心标记已读；断言 07 Delivery/Inbox 状态不变；打开 Chat/分配资源不写 `WorkspaceLayout` | XDR-20、`Review_11 MAJ-02`、`Review_01 B-02` |
| NR-16 | 受保护分支直推不得以本地 bare remote Contract-POC 替代；真实远端验证前保持 `BLOCKED/NOT_TESTED` | 核查 I3/I7 前架构实测与受控例外 ADR 缺失时的证据声明 | S2 关注项 2、`ARCH:1139`、`Review_08 B-08` |

---

## 6. 11 份 L1 §4.3–§4.4 逐条修订映射

> 行号为当前 PRD 文件实文件行号（`g0_2/Release_Readiness.md:33` §2.0 定位为定位依据；其中 04/05/10/11 的段落起止以实文件为准）。**所有替换仅限 §4.4 与相关 §4.2/§4.1 需求文本；本文件不直接改写 L1。**

| 模块 | 当前 §4.3 / §4.4 行号 | 需替换 / 补充的状态表（本文件章节 + SM ID） | 同步修订的原文位置与要点 |
|---|---|---|---|
| **01 Maestro Workbench** | `01_Maestro_Workbench_PRD_v1.0.md:235–243`（§4.3:235、§4.4:241–243） | 补充 §3.12 SM-49；引用 §0.2 服务端拒绝/幂等/乐观锁 | `Review_01 B-02:87–93,B-07:115`；明确 `WorkspaceLayout` 白名单、按 `userId+organizationId+scope` 持久化、无效引用降级、打开 Chat 不建 Session（`PROTO:287` 列禁用台账） |
| **02 Work Center** | `02_Work_Center_PRD_v1.0.md:181–189`（§4.3:181、§4.4:187–189） | **替换** §4.4 为 §3.7 SM-31 Work Item、SM-32 Work Task + §3.5 SM-20 业务侧约束；NF-21/22 标 `NOT_FROZEN` | 删除 `WORK-020:116` 与 `4.1(原6.2)` 第 9 步中「创建 Workflow Run」（`Review_02 B-02:37–41`），拆 `WC-REQ-011/012`；删 `5.4.4` 重复 `GIT-001..010:132–145` 改 `WC-CLAIM-001..006`（`B-03`）；`TASK-003:127`、`WC-REQ-006:175` 看板列标视图映射；三态不折叠 |
| **03 AI Organization** | `03_AI_Organization_PRD_v1.0.md:151–159`（§4.3:151、§4.4:157–159） | **替换** §4.4 为 §3.8 SM-33～SM-39；NF-23/24 标 `NOT_FROZEN` | `ROLE-004:108`、`TEAM-004:130`、`ORG-REQ-006:145` 统一 `Draft→Published→Archived` 不可变；`EMP-001:115` 补「当前 Attempt 继续、不得新建后续 Assignment」；`ROLE-003:107` 补 `qualified_role_version`；NF-24 保留待定 |
| **04 Agent & Runtime** | `04_Agent_Runtime_Management_PRD_v1.0.md:147–155`（§4.3:147、§4.4:153–155） | **替换** §4.4 为 §1.1 SM-01、§3.3 SM-11～SM-13；补 §1.5 健康↔对账映射；NF-07/08/09 标 `NOT_FROZEN` | `DISC-004:99`、`RT-REQ-007:142` 增 `RT-REQ-011/013` 硬门禁；`ADP-003:124`/`ADP-007:128` 改双轴词表，`RT-REQ-005:140` 补 `terminalBackedChat`；`RUN-001:111`、`RT-REQ-008:143` 映射 `ARCH:490`；删 4 个静态「已验证」CLI（`PROTO:221`） |
| **05 Workflow Management** | `05_Workflow_Management_PRD_v1.0.md:139–147`（§4.3:139、§4.4:145–147） | **替换** §4.4 为 §3.9 SM-40；NF-25 标 `NOT_FROZEN`；**删除** `WFR-001–011:107–121` 运行态所有权 | `WF-002:97` 封闭「Draft/Published 等」为 `Draft→Published→Archived`；补 DAG 校验守卫与模板级策略随版本快照冻结（`XDR-11`）；定义侧与 06 运行侧仅只读引用 |
| **06 Agent Execution** | `06_Agent_Execution_Management_PRD_v1.0.md:180–188`（§4.3:180、§4.4:186–188） | **替换** §4.4 为 §1.2 SM-02、§3.2 SM-05～SM-10 + §4 时序链；NF-01～NF-06 标 `NOT_FROZEN` | `EX-REQ-002:168` 改 7 态并删除 `Running/Failed/Cancelled`（`ASN-005:98` 同步）；`SES-001:110` 改「仅 Locked+attemptId+fence+LaunchAttempt」；`§2:45`/`§6.3:148` 统一时序；`§6.7:156` 归并 `NOT_FROZEN`；补 `EX-REQ-013–018` |
| **07 Agent Collaboration** | `07_Agent_Collaboration_Center_PRD_v1.0.md:174–182`（§4.3:174、§4.4:180–182） | **替换** §4.4 为 §1.3 + §3.4 SM-14～SM-19；NF-10～NF-14 标 `NOT_FROZEN` | `INB-002:110` 与 `COL-REQ-004:166` 统一为 Delivery 4+2 态 / Inbox 6 态；`COL-REQ-002:164` 9 类改 12 类超集；`HOF-004:124`/`§6.5:155` 改「仅发 `Handoff.Accepted`，06/05 解析后续」；`GATE-005:136` 多级链列 P1/I9+；`PROTO:206,233,262,295` 列负向用例 |
| **08 Workspace & Git** | `08_Workspace_and_Git_PRD_v1.0.md:164–172`（§4.3:164、§4.4:170–172） | **替换** §4.4 为 §3.5 SM-20、SM-21 + §1.6；NF-15/16 标 `NOT_FROZEN` | `WS-GIT-001..010` 唯一主责（原 `GIT-001..010:106–119`）；`WS-REQ-005:157` 二选一收敛为 `Needs Reconcile`；`GIT-004:113`/`WS-REQ-006:158`/`PROJ-006:99` 统一分层 Worktree 粒度；`GIT-005/006/007:114–116` 消费 09 通过事件 + main `Completed` 语义；`POC:57–60` 声明仅 Contract-POC |
| **09 Code Review & Quality** | `09_Code_Review_and_Quality_Governance_PRD_v1.0.md:154–162`（§4.3:154、§4.4:160–162） | **替换** §4.4 为 §1.2 SM-03/04 + §3.6 SM-22～SM-30 + §1.7 版本锚点与 3 轮/Waive 规则；NF-17～NF-20 标 `NOT_FROZEN` | `QG-REQ-003:145` 等六组对象补状态机与统一版本锚点元组；`QLT-008:114`/`QG-REQ-008:150` 补三态字段归属（`QG-REQ-012`）；`QG-REQ-007:149` 默认 3 轮与 `Max Rounds Exceeded`；`§6.8:133` Waive 授权/有效期/到期回退 `Failed`；ADR-026 未实现前 Diff Review `BLOCKED` |
| **10 Knowledge Center** | `10_Knowledge_Center_PRD_v1.0.md:116–124`（§4.3:116、§4.4:122–124） | **替换** §4.4 为 §3.10 SM-41～SM-44；NF-26/27 标 `NOT_FROZEN` | `KN-REQ-005:109` 六态补转换守卫、过期/替代触发与引用解析；`KN-REQ-006` 仅已发布可检索/引用（MVP 门控，不自动注入 Agent 上下文）；`ART-008/KN-REQ-007` 合并归 10，建条目填 07 `approvalRecordId` |
| **11 System Settings** | `11_System_Settings_PRD_v1.0.md:122–130`（§4.3:122、§4.4:128–130） | **替换** §4.4 为 §3.11 SM-45～SM-48 + §3.13 权限回执；NF-28 标 `NOT_FROZEN` | 角色对齐 `L0:370` 四类（XDR-07）；补四层策略优先级与 `denied/awaiting-approval/approved/revoked` 回执；`SET-REQ-010` 拆 MVP 与 I12 范围（S2-11）；通知仅只读订阅与已读/稍后态；`AuditRecord` append-only；不写 01 `WorkspaceLayout` 实例 |

---

## 7. 依据索引（grounded 清单）

1. `Decision_Record_v1.0.md`（SIGNED）：S0-1～4（`:48–58`）、S1-5～9（`:62–66`）、S2-10～13（`:70–73`）、签署关注项 1–3（`:79–83`）、总表 XDR-01～24（`:15–40`）。
2. `g0_2/Release_Readiness.md` §2.0:26–35、§3:81–92、§4:96–107；`g0_2/Cross_Module_PRD_Review.md` §0:10–25、§1 清单 1–12:63–188、§2:192–198；`g0_2/L0_Decision_Requests.md` XDR-02/04/05/06/07/08/09/12/13/14/16/18/20/21/23（`:22–23,42–50,52–70,72–81,83–92,93–124,125–143,145–153,165–177,187–209,217–220`）。
3. `L0` §3:114–131、§4.3–4.7:197–233、§5:239–285、§8:366–378、§9:382–398、§10:402–417、§14:479–499。
4. `ARCH v2.0` §4.2:477、§4.3:479–490、§5.1–5.4:524–606、§6.1–6.4:610–649、§7.2–7.4:668–684、§10.3:864–887、§14.1–14.4:968–1025、§15:1029–1084、§16:1087–1126、§17:1129–1143。
5. `E2E` 证据要求:7、E2E-01～20:11–69、MVP 门禁:71–77。
6. `g0_1/Review_01..11` 与各 `Decision_Requests_XX`：状态机级 Blocker/Major 已在 §2、§3、§6 对应行逐条引用；`ALIGN` §1–§4 与 `PROTO` 违规行号见 §0.1、§5、§6。

**文档结束。文本层 FROZEN（FROZEN 转换行）/ NOT_FROZEN（NF-01～NF-28 及 SM-49）；运行层 NOT_TESTED，PASS = 0。**
