# Maestro 全局性能指标口径表 v1.0 — G0.3 已签署裁决配套规格（文本层 FROZEN / 运行层 NOT_TESTED，PASS=0）

- **交付性质：** 全局四项规格之一「性能指标口径表」；仅输出本文件，不改写 L0 / 11 份 L1 / 追踪矩阵 / E2E / 原型 / 技术架构 / 线上知识库。
- **裁决依据：** `g0_3/Decision_Record_v1.0.md`（SIGNED，2027-01-01）**XDR-23**（`:39`）、**S2-12**（`:72`）、**S0-1 / XDR-09**（`:48`）、**S3-14**（`:77`）、**XDR-02**（`:9,50-57`）、**XDR-05**（`:8,63`）、**XDR-06**（`:63`）、**XDR-08**（`:24`）、**XDR-12**（`:28,53-57`）、**XDR-14**（`:7,70`）、**XDR-15**（`:71`）、**XDR-17/18/19/20/21**（`:62-65`）、**XDR-24**（`:65`）。
- **基线依据：** `L0` `Maestro_L0_Product_Requirements_PRD_v1.0.md` §10（`:404-417`，尤其 `:417`）、§12（`:447-458`）、§13（`:470-475`）、§14（`:485-498`）；`g0_2/Release_Readiness.md` §2.0（`:26-35`，尤其 `:35`）、§4（`:101,105`）；`g0_2/Cross_Module_PRD_Review.md`（`:54,97`）；`g0_1/Decision_Requests_02.md` DR-06（`:12`）、`Decision_Requests_05.md` DR-07（`:40-43`）、`Decision_Requests_08.md` DR-08（`:14`）、DR-09（`:15`）；`g0_1/Review_01`～`Review_11` 各性能指标冻结缺口节；`E2E` `Maestro_End_to_End_Acceptance_Scenarios_v1.0.md:3,7`。

---

## 1. 冻结声明（强制口径）

1. **冻结范围：** 本文件**仅冻结指标口径**，即：指标名、指标 ID、分子、分母、单位、统计窗口（窗口类型与分组维度）、排除条件、采集点与事件来源、采集责任模块、实测证据形态。11 份 L1 §5 的性能条目须按本文第 6 节映射替换为对本表的引用，不得另立第二套口径（`g0_2/Release_Readiness.md:35,89`；`XDR-23`）。
2. **数值阈值状态：** 本文全部性能指标的数值阈值**一律为 `NOT_FROZEN（待 I0 设备基线实测）`**。依据 `L0:417`「具体指标阈值、容量目标和平台支持矩阵在 I0 现状审计及 L1 对应 NFR 中形成可测量数值，不在缺少设备基线时编造固定性能承诺」与 `XDR-23`（`Decision_Record_v1.0.md:39,72`）。表中的「单位」仅定义量纲，「统计窗口」仅定义窗口类型与分组维度，均**不构成数值承诺**；窗口长度、分位档位、容量档位、数据规模档位、采样次数与置信口径同样 `NOT_FROZEN`。
3. **禁止标 PASS：** 在 I0 设备与性能基线实测、并完成第 4.4 节阈值冻结准入前，**不得以任何理由将任何性能指标标为 PASS**，亦不得把原型模拟、Contract-POC、静态页面响应时间或 Agent 自报写成 PASS；当前能力状态统一维持 `NOT_TESTED / BLOCKED`，原型违规逻辑标 `UNSUPPORTED`，全局 `PASS = 0`（`Decision_Record_v1.0.md:11,48`；`Release_Readiness.md:17,35`；`E2E:3,7`）。
4. **计量纪律：** 每条指标必须同时具备分子、分母、统计窗口、排除条件与采集点（`L0:458`）；所有事件遵循统一 envelope（Event ID、时间戳、组织/项目/工作项上下文、Aggregate、Attempt/Session/Runtime 关联、来源与版本）并按 Event ID 幂等（`L0:394`；`Review_07:306`）。**不以 Agent 自我评价作为唯一绩效数据**（`L0:458,470`；`XDR-18`）。
5. **责任标注约定：** 「责任方」列中**首位为采集责任模块**（负责埋点、原始证据归档与口径维护），其后为协作模块；跨模块指标遵循 `XDR-17/18/19/20/21/24` 权威归属，禁止跨模块直接写内部表（`L0:344`）。

---

## 2. 与 L0 §12 八项产品成功指标口径的逐条对齐表

L0 §12 八项定义见 `L0:449-456`，口径纪律见 `L0:458`；下表逐条对齐到本文第 3 节技术性能指标 ID 与采集点/事件来源。全部对应指标数值阈值均 `NOT_FROZEN（待 I0 设备基线实测）`。

| # | L0 §12 产品成功指标（定位） | 产品口径要素 | 对应技术性能指标 ID | 采集点 / 事件来源 | 主责对齐模块 |
|---|---|---|---|---|---|
| 1 | **执行闭环完成率**（`L0:449`） | 已启动的 Work Item 按流程形成完整产物、测试和验收记录的比例；三态分离（`L0:384-391`，`XDR-18`） | `PM-02-03`、`PM-08-05`、`PM-09-01`、`PM-09-03`、`PM-09-06`、`PM-06-02` | `WorkItemExecutionPlanConfirmed` → `WorkflowRunCreated` → `AttemptRunning` → `QualityEvidenceReady` / `TestReportFinalized` / `QualityGatePassed` → `BusinessAcceptanceApproved` → `RemoteMainCompletedPushed` | 02（业务闭环主责）/ 06、08、09 |
| 2 | **Agent 启动成功率**（`L0:450`） | Assignment Preflight 通过后真实 Host 启动成功比例；按 Adapter/OS/版本分组 | `PM-06-01`、`PM-06-02`、`PM-06-03`、`PM-06-04`、`PM-06-05`、`PM-04-07` | `AssignmentPreflightPassed` → `AssignmentSnapshotLocked` → `AttemptCreated` → `AttemptLaunched` / `AttemptRunning`；PTY Host 原始帧/JSON 事件帧；04 `PermissionPart` 判定回执 | 06（执行主责）/ 04（Runtime 协作） |
| 3 | **恢复成功率**（`L0:451`） | 中断后成功 Resume 或 Reconstruct 且继续完成任务的比例；区分原生 Resume 与 Reconstructed | `PM-06-07`、`PM-06-06`、`PM-06-08`、`PM-02-06`、`PM-08-06` | `AttemptResumed` / `AttemptReconstructed` / `AttemptCancelled` + termination proof + `executionOutcome`；Event Cursor 与时间戳；`Paused Dispatch` 与 `Interrupt/Cancel` 事件（`XDR-12`） | 06 / 04、08、02 |
| 4 | **交接有效率**（`L0:452`） | Handoff 被接收并形成下游任务的比例、补充信息/拒绝原因分布；07 只发事件、06/05 解析下游（`XDR-21`） | `PM-07-06`、`PM-07-01`、`PM-07-02`、`PM-07-03`、`PM-06-03` | `Handoff.Accepted` / `Rejected` / `ChangesRequested`；06/05 下游 Assignment 解析事件；`Inbox.DeliveryRequested` / `DeliveryAcked` / `DeliveryFailed` | 07 / 06、05 |
| 5 | **质量闭环率**（`L0:453`） | 缺陷修复后在新版本上完成复测并关闭的比例；Waived 与 Passed 区分展示（`XDR-14`） | `PM-09-03`、`PM-09-04`、`PM-09-05`、`PM-09-02`、`PM-08-05` | `QualityGatePassed` / `Failed` / `Waived`、Test Run 版本锚点、`MaxRoundsExceeded` 审计、Defect Close 事件、`RemoteMainCompletedPushed` | 09 / 08、06 |
| 6 | **可追溯覆盖率**（`L0:454`） | 关键任务具备 Attempt、Artifact、Review/Test 和 Approval 证据的比例；Artifact 归属 10、质量证据登记归 09、ApprovalRecord 归 07（`XDR-24`） | `PM-06-10`、`PM-10-01`、`PM-09-03`、`PM-11-04`、`PM-08-07` | `AttemptCreated` + `Artifact.ReferenceValidated` + `QualityEvidenceReady` + `ApprovalRecord.Created` + `KnowledgeVersionPublished` + `AuditRecord` | 06 / 09、10、07、11 |
| 7 | **重复执行/冲突率**（`L0:455`） | 重复调度、重复 Claim、旧 Attempt 覆盖等一致性问题发生率；Fence/幂等（`L0:398`） | `PM-06-09`、`PM-07-04`、`PM-07-05`、`PM-08-04`、`PM-03-03`、`PM-02-06` | `attemptId/generation/fenceToken` Fence 拒绝日志、幂等审计事件、`GitClaimRejected` / `GitClaimReconcileRequired`、`TaskAlreadyClaimed` / `MainAdvancedConflict`、`Inbox.Delivery*` `dedupeKey` | 06 / 07、08、02、03 |
| 8 | **用户介入效率**（`L0:456`） | 阻塞发现、审批处理、重新分配和任务恢复耗时 | `PM-07-07`、`PM-11-07`、`PM-10-02`、`PM-09-05`、`PM-08-06`、`PM-06-08`、`PM-02-02` | `DecisionGate.Opened/Resolved` + `ApprovalRecord`、`NotificationPreference`、Role Match 候选解释、`WorkItemExecutionPlanConfirmed`、状态事件时间戳 | 07 / 11、10、09、02、06 |

> 对齐说明：`L0:458` 要求八项指标均定义分子、分母、统计窗口与排除条件；第 3 节为每一项提供可执行定义，不以 L0 产品描述直接充当技术口径，亦不在缺设备基线时填数值。

---

## 3. 逐性能指标口径表（覆盖 11 个模块 §5 全部性能要求）

**统一约定：** 所有「数值阈值」单元格均为 `NOT_FROZEN（待 I0 设备基线实测）`；「统计窗口」中的「滚动窗口」长度与分位档位均 `NOT_FROZEN`；「实测证据形态」须满足 `E2E:7` 证据字段（场景/用例 ID、代码 Commit SHA、构建版本、OS、Runtime Node、CLI/Host/Adapter 版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件 ID、Artifact/录屏与缺陷 ID）。所有指标当前状态 `NOT_TESTED / BLOCKED`，`PASS = 0`。

### 3.1 模块 01 Maestro Workbench（L1 `01:275-283`，性能条目 `01:278`；`Review_01:230`；`XDR-01/10`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-01-01 | 应用启动至布局恢复耗时 | 01 | 真实桌面客户端进程启动时刻到默认/已保存布局渲染完成且可交互的时刻差 | 冷启动次数（按设备档位与布局记录规模分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按 OS×设备档分组 | 故意故障注入、迁移失败演练单列 | 真实桌面客户端启动埋点；`loadNamedLayout` / `WorkspaceLayout` 读事件与 `layout.changed` | NOT_FROZEN（待 I0 设备基线实测） | 启动录屏 + 客户端启动日志 + 布局记录快照（`workspace-layout`，含 `schemaVersion`） | 01（采集责任）/ 11（存储策略） |
| PM-01-02 | 路由/Tab 切换与 Pane/Inspector 响应时延 | 01 | `openView` / `navigateRoute` / `selectInspectorObject` 命令发出到目标 View Instance 进入 Ready 并渲染完成 | 切换/拖拽/下钻操作次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按视图类型分组 | 冷启动、权限不足态、故意故障注入 | 客户端命令埋点 + View Instance 状态事件（`Loading/Ready/Degraded/Unauthorized/Offline`）；`Review_01:228` 契约 | NOT_FROZEN（待 I0 设备基线实测） | 客户端交互日志 + 录屏 | 01 |
| PM-01-03 | 布局持久化成功与恢复一致率 | 01 | 重启后按 `userId+organizationId+scope` 恢复结果与保存记录一致的布局记录数 | 保存并重启的布局记录数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按 scope 分组 | `MigrationFailed` 保留原始记录副本的场景单列 | `saveWorkspaceLayout` / `loadNamedLayout` / `resetLayout` 命令；`workspace-layout` 记录与 `migrationLog` | NOT_FROZEN（待 I0 设备基线实测） | 迁移前后 JSON diff + `migrationLog` + 项目隔离录屏（`Review_01:218`） | 01 |
| PM-01-04 | Dock 事件流节流/批处理积压率 | 01 | 节流/批处理后延迟呈现在 UI 的订阅事件数 | Dock 订阅到达事件总数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按事件流速率档位分组 | 故意故障注入、离线重放 | Dock 订阅日志 + 事件流游标；`Review_01:230`、L0:407 | NOT_FROZEN（待 I0 设备基线实测） | 事件流指标导出 + 积压/截断标识日志 | 01 / 06、07 |
| PM-01-05 | 搜索与列表首屏响应及虚拟化命中 | 01 | 搜索/列表请求发出到首屏渲染完成耗时 | 请求次数（按记录规模分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按记录规模档分组 | 超时降级单列、冷启动 | 搜索/列表查询 API 日志 + 客户端渲染埋点 | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 分页/虚拟滚动录屏 | 01 |
| PM-01-06 | 布局写失败重试成功率 | 01 | 重试后成功落库的 `saveWorkspaceLayout` 写次数 | 进入重试的写失败次数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 用户主动取消、权限拒绝 | `saveWorkspaceLayout` 命令日志与错误码、`WorkspaceLayout` 落库记录 | NOT_FROZEN（待 I0 设备基线实测） | 失败重试日志 + 落库前后记录对照 | 01 |

### 3.2 模块 02 Work Center（L1 `02:221-229`，性能条目 `02:224`；`Review_02:95,193-199`；`Decision_Requests_02.md:12` DR-06）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-02-01 | Work Center 列表/看板首屏与筛选排序响应 | 02 | 查询请求发出到首屏/筛选排序结果渲染完成 | 查询次数（按数据量档位分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按数据量档×OS 分组 | 冷启动、网络故障注入 | 真实桌面客户端列表查询埋点 + Daemon 查询日志（`Review_02:195`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 客户端录屏 | 02 |
| PM-02-02 | 执行方案预检与 Role Match 耗时 | 02 | 预检命令发出到候选映射结果与缺口证据返回 | 预检次数（按节点数×Team 成员数测试矩阵分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按矩阵档位分组 | 用户取消、超时与取消策略触发单列 | `WC-REQ-013` 预检命令、03 只读匹配查询日志、`RoleRequirementValidated`（`XDR-19`） | NOT_FROZEN（待 I0 设备基线实测） | 预检请求/响应日志 + 候选解释证据 | 02 / 03、06 |
| PM-02-03 | Work Item 方案确认快照与显式启动延迟 | 02 | `WorkItemExecutionPlanConfirmed` 到 Revision + Team/Workflow Snapshot + Execution Plan 落库；以及显式 Start 到 `WorkflowRunCreated` 的分离时延 | 方案确认次数 / 显式启动次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 并发编辑冲突拒绝、未启动的执行计划 | `WC-REQ-011` / `WC-REQ-012`、`WorkItemExecutionPlanConfirmed`、`WorkflowRunCreated`（`XDR-04`） | NOT_FROZEN（待 I0 设备基线实测） | 事件时间戳链 + 持久化快照 diff；确认阶段 `session/run/attempt` 为空的对照 | 02 / 06 |
| PM-02-04 | Claim 业务状态同步延迟 | 02 | 02 收到 `RemoteMainClaimedPushed` 到 Work Task 业务状态置 Claimed 落库 | 远端成功 Claim 事件数 | ms | 滚动窗口（长度 NOT_FROZEN） | 推送失败 / Unknown / `Needs Reconcile` 事件（须计入 `PM-08-04`） | 02 事件订阅日志 + `WC-CLAIM-001`（`XDR-17`） | NOT_FROZEN（待 I0 设备基线实测） | 事件 envelope + 业务状态变更审计 | 02 / 08 |
| PM-02-05 | Revision 差异与状态事件节流/批处理积压率 | 02 | 节流窗口内被缓冲或截断的状态事件数 | 到达状态事件总数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按事件速率档分组 | 故意故障注入 | 事件流缓冲/截断日志 + 截断标识（`Review_02:197`） | NOT_FROZEN（待 I0 设备基线实测） | 事件流指标导出 + 截断标识日志 | 02 |
| PM-02-06 | 幂等/并发编辑冲突与重启恢复一致性 | 02 | 重复点击、并发编辑或重启后与权威持久化状态一致的演练次数 | 上述演练总次数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 测试环境数据单列 | 幂等键与乐观锁拒绝日志、重启恢复对账日志（`Review_02:198`） | NOT_FROZEN（待 I0 设备基线实测） | 演练记录 + 重启前后状态快照 | 02 |

### 3.3 模块 03 AI Organization（L1 `03:191-199`，性能条目 `03:194`；`Review_03:55,190-197`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-03-01 | 组织/员工/团队列表首屏与分页响应 | 03 | 查询请求发出到首屏渲染完成 | 查询次数（按数据规模分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按数据规模档分组 | 冷启动、权限不足 | 真实桌面客户端 + Daemon 查询日志（`Review_03:194`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 分页录屏 | 03 |
| PM-03-02 | 资格匹配/角色覆盖与候选映射计算耗时 | 03 | 03 只读匹配查询发起到候选映射结果返回 | 查询次数（按 Role Requirement × Employee Qualification × Team Member Qualification 规模分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按资格链规模档分组 | 多候选转人工调整单列、超时单列 | 03 领域服务只读查询日志 + `ORG-REQ-011` + `RoleRequirementValidated`（`XDR-19`、`Review_03:69,195`） | NOT_FROZEN（待 I0 设备基线实测） | 匹配查询日志 + 候选解释与缺口证据 | 03 / 02、05、06 |
| PM-03-03 | 并发编辑冲突检测与提示时延 | 03 | 乐观锁冲突发生到客户端冲突提示呈现 | 乐观并发冲突次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 非冲突类写失败单列 | 乐观并发版本字段冲突日志 + 客户端提示埋点（`Review_03:196`） | NOT_FROZEN（待 I0 设备基线实测） | 冲突日志 + 客户端提示录屏 | 03 |
| PM-03-04 | 历史投影下钻响应（EMP-005） | 03 | 下钻请求发出到结果渲染完成 | 下钻次数（按关联事件量分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按事件量档分组 | 权限拒绝单列 | 06/09/10 只读查询日志 + 权限过滤审计（`Review_03:197`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 权限过滤记录 | 03 / 06、09、10 |

### 3.4 模块 04 Agent & Runtime Management（L1 `04:187-195`，性能条目 `04:190`；`Review_04:46,145-152`；`XDR-08/09`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-04-01 | 首次全量 CLI Discovery 扫描耗时 | 04 | Discovery 开始到本机全部探测结束（含超时项） | 全量扫描次数（按本机 CLI 安装数分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按 OS×设备档分组 | 用户主动中断单列；原型 `PROTO:304` 模拟扫描数据禁止计入 | 04 Discovery 命令与 `Discovered`/`Identified`/`Unknown` 结果事件（`L0-D01`、`XDR-08`） | NOT_FROZEN（待 I0 设备基线实测） | 扫描日志 + 真实 CLI 安装清单 + 客户端录屏（E2E-01） | 04 |
| PM-04-02 | 单 CLI 探测超时/失败隔离率 | 04 | 单资源探测超时或失败且未阻塞其他资源的次数 | 单资源探测超时/失败总次数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按 CLI×OS 分组 | 应用级崩溃单列 | 单 CLI 探测超时/异常隔离日志 + `Discovery` 状态事件（`Review_04:149`） | NOT_FROZEN（待 I0 设备基线实测） | 隔离日志 + 后续资源继续扫描的记录 | 04 |
| PM-04-03 | 增量扫描耗时与资源增长关系 | 04 | 增量扫描开始到结束 | 增量扫描次数（按资源数增长分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按资源数增长档分组 | 首次全量扫描 | 增量 Discovery 命令与结果事件（`Review_04:148`） | NOT_FROZEN（待 I0 设备基线实测） | 增量扫描日志 + 资源数变化对照 | 04 |
| PM-04-04 | 心跳/健康判定与 `Unknown` 转换时延 | 04 | 心跳异常或探测失败到健康状态转 `Unknown` 并落库 | `Unknown` 转换次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Runtime Node×OS 分组 | 离线节点恢复事件单列 | `Health` / `Snapshot` 状态事件 + 心跳日志（`Review_04:150`） | NOT_FROZEN（待 I0 设备基线实测） | 心跳日志 + 状态转换记录 | 04 |
| PM-04-05 | 能力验证执行时长与证据生成时延 | 04 | 能力验证命令发起到证据落库 | 能力验证次数（按 Adapter×OS×CLI 版本分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS×版本分组 | `UNSUPPORTED` 组合单列；Contract-POC 数据禁止计入 | `Evidence` 状态事件 + 证据记录（`RT-REQ-014`、`Review_04:151`） | NOT_FROZEN（待 I0 设备基线实测） | 能力证据记录 + 真实 CLI 版本与 SHA | 04 |
| PM-04-06 | Runtime 资源列表首屏与增量刷新耗时 | 04 | 查询到首屏/增量刷新渲染完成 | 查询次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 冷启动 | 客户端埋点 + Runtime 资源查询 API 日志（`Review_04:152`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 客户端录屏 | 04 |
| PM-04-07 | 工具能力 Preflight 匹配与权限判定耗时 | 04 | Preflight 工具能力匹配开始到 04 Runtime 统一回执落库 | Preflight 匹配次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS 分组 | 用户取消；审批等待单列 | 04 `PermissionPart` 判定日志 + 回执（denied / awaiting-approval / approved / revoked）（`XDR-19/20`） | NOT_FROZEN（待 I0 设备基线实测） | 判定日志 + 统一回执 envelope | 04 / 06 |

### 3.5 模块 05 Workflow Management（L1 `05:179-187`，性能条目 `05:182`；`Review_05:109-112` M4；`Decision_Requests_05.md:40-43` DR-07）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-05-01 | Workflow 图规模容量（节点数/边数） | 05 | 通过 DAG 校验并发布的 Workflow 版本实际节点数与边数 | 受测 Workflow 版本数 | 节点数 / 边数 | 滚动窗口（长度 NOT_FROZEN）；按图规模档分组 | 未校验草稿、原型内存模拟数据 | Workflow Definition 校验日志 + `WorkflowVersionPublished`（`Review_05:112`） | NOT_FROZEN（待 I0 设备基线实测） | 版本快照 JSON + 校验结论日志 | 05 |
| PM-05-02 | DAG 静态校验耗时 | 05 | DAG 校验命令发起到校验结论落库 | 校验次数（按图规模档分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按图规模档分组 | 输入格式错误单列 | DAG 校验服务日志 + `WorkflowVersionPublished` 前置校验事件（`DR-07`） | NOT_FROZEN（待 I0 设备基线实测） | 校验日志 + 版本 contentHash | 05 |
| PM-05-03 | Canvas 编辑保存往返耗时 | 05 | 保存命令发起到确认落库并返回客户端 | 保存次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 乐观锁冲突单列 | Editor 保存命令与持久化日志（`DR-07`） | NOT_FROZEN（待 I0 设备基线实测） | 保存请求/响应日志 + 客户端录屏 | 05 |
| PM-05-04 | 版本历史分页响应 | 05 | 分页查询发起到结果返回并渲染 | 分页查询次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按版本数档分组 | 冷启动 | 版本历史查询 API 日志（`DR-07`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 分页录屏 | 05 |
| PM-05-05 | 事件节流与批处理窗口积压率 | 05 | 单位窗口内缓冲/待批处理事件数 | 到达事件总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 故障注入 | 事件流指标 + 批处理窗口日志（`DR-07`） | NOT_FROZEN（待 I0 设备基线实测） | 事件流指标导出 | 05 / 01、06 |
| PM-05-06 | 定义侧快照交付与 Node Run Ready 调度延迟 | 06 | `WorkflowVersionPublished` 到 06 消费不可变快照并进入 `NodeRunReady` 调度 | 发布后实例化次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 未显式启动执行计划、离线节点 | `WorkflowVersionPublished` → `ExecutionPlanInstantiated` → `NodeRunReady`（`XDR-04`、`Review_05:122`） | NOT_FROZEN（待 I0 设备基线实测） | 事件时间戳链 + 快照 contentHash 对照 | 06（采集责任）/ 05（快照提供） |

### 3.6 模块 06 Agent Execution Management（L1 `06:220-228`，性能条目 `06:223`；`Review_06:76,243-251`；`XDR-02/09/12/18`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-06-01 | Assignment Preflight 判定耗时 | 06 | Preflight 开始到判定回执落库 | Preflight 执行次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS×版本分组 | 用户主动取消 | `AssignmentPreflightPassed` / 拒绝回执 + 04 `PermissionPart` 日志（`XDR-19/20`） | NOT_FROZEN（待 I0 设备基线实测） | Preflight 请求/回执日志 | 06 / 04 |
| PM-06-02 | Agent 启动成功率（L0 §12:450） | 06 | Preflight 通过后真实 Host 启动成功次数 | Preflight 通过次数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS×版本分组 | 用户主动取消；Prototype/Contract-POC 模拟启动 | `AttemptLaunched` / `AttemptRunning`（`Review_06:247`、`L0:450`） | NOT_FROZEN（待 I0 设备基线实测） | 真实 CLI/Host 进程与事件 log、CLI 版本与 40 位 SHA | 06 / 04 |
| PM-06-03 | Assignment Locked 至 Attempt 创建延迟 | 06 | `attemptId + fenceToken` 签发并落库时刻 − Assignment Locked 时刻 | Attempt 创建次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 创建失败/取消单列 | `AssignmentSnapshotLocked` → `AttemptCreated`（`XDR-02/12`） | NOT_FROZEN（待 I0 设备基线实测） | 事件时间戳链 + Assignment/Attempt 持久化对照 | 06 |
| PM-06-04 | Preflight Passed 至 Session 创建/唤醒延迟 | 06 | Maestro Session 与 Provider Session Binding 创建/唤醒落库时刻 − Preflight Passed 时刻 | 有效 Assignment 驱动的 Session 创建次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Provider×OS 分组 | 无有效 Assignment 的 Chat 访问（应显示空态，不计入）；前端自生成 Session ID 属违规 | `AssignmentPreflightPassed` → `MaestroSessionCreated` / `ProviderSessionBinding`（`XDR-02`） | NOT_FROZEN（待 I0 设备基线实测） | Session 持久化记录 + Chat 空态负向录屏 | 06 |
| PM-06-05 | PTY 输出首字节与回显延迟 | 06 | 真实 Host/PTY 首字节输出到达 Daemon 时刻 − `LaunchAttempt` 时刻 | Attempt 启动次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS×Host 版本分组 | `UNSUPPORTED` 组合、模拟响应、Contract-POC 帧数据 | PTY Host 原始字节帧/JSON 事件帧 + `AttemptRunning`（`XDR-09`、`Review_04:164`） | NOT_FROZEN（待 I0 设备基线实测） | 原始 PTY 事件帧导出 + Host 版本日志 | 06 / 04 |
| PM-06-06 | Attempt 中断/终止证明时延 | 06 | `Interrupt/Cancel Attempt` 命令发出到 termination proof 落库 | 终止命令次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Adapter×OS 分组 | 自然结束、用户取消排队前命令 | `AttemptCancelled` + termination proof + 进程组终止回执（`XDR-12`） | NOT_FROZEN（待 I0 设备基线实测） | 终止证明日志 + 进程组状态核查 | 06 / 04 |
| PM-06-07 | 恢复成功率（L0 §12:451） | 06 | 中断后成功 Resume 或 Reconstruct 且继续完成任务的次数（原生 Resume 与 Reconstructed 分别统计） | 中断次数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按 Resume 能力实测组合×OS 分组 | 用户主动放弃、不支持组合标 `UNSUPPORTED` 单列 | `AttemptResumed` / `AttemptReconstructed` + 后续 `executionOutcome`（`Review_06:248`、`L0:451`） | NOT_FROZEN（待 I0 设备基线实测） | 恢复前后 Transcript/上下文对照 + Attempt 事件链 | 06 / 04 |
| PM-06-08 | 事件补拉延迟与 UI 状态恢复时间 | 06 | Event Cursor 落后时长 / 客户端重启到权威状态恢复完成耗时 | 补拉次数 / 客户端重启次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 故意断网演练单列 | Event Cursor 与事件时间戳 + 客户端状态恢复埋点（`Review_06:249`） | NOT_FROZEN（待 I0 设备基线实测） | Cursor 导出 + 重启恢复录屏 | 06 / 01 |
| PM-06-09 | 重复执行/旧 Attempt 覆盖率（L0 §12:455） | 06 | 重复派发次数 + Fence 拒绝的旧 Attempt 迟到事件数 | 总 Attempt 数 + 总迟到事件数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 按 Event ID 幂等去重成功的同一事件单列 | Fence/幂等审计事件 + `attemptId/generation/fenceToken`（`Review_06:250`、`L0:398`） | NOT_FROZEN（待 I0 设备基线实测） | Fence 拒绝日志 + 迟到事件历史归档 | 06 |
| PM-06-10 | 领域事件至 UI 消费延迟 | 06 | 领域事件持久化到客户端按 Event Cursor 消费呈现的时刻差 | 已消费事件数 | ms | 滚动窗口（长度 NOT_FROZEN） | 离线客户端单列 | 事件流持久化时间戳 + 客户端消费埋点（`L0:394`） | NOT_FROZEN（待 I0 设备基线实测） | 事件 envelope 时间戳链 + 客户端日志 | 06 / 01 |

### 3.7 模块 07 Agent Collaboration Center（L1 `07:214-222`，性能条目 `07:217`；`Review_07:47,286-295`；`XDR-13/21`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-07-01 | Room 时间线首屏与筛选响应 | 07 | 客户端渲染完成时长 | 查询次数（按实际消息量分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按消息量档分组 | 冷启动、故意故障注入 | 客户端渲染埋点 + Room 查询日志（`Review_07:290`） | NOT_FROZEN（待 I0 设备基线实测） | 渲染日志 + 录屏 | 07 |
| PM-07-02 | 消息投递延迟 | 07 | `ackAt - createdAt`（逐收件人统计，按 Delivery 4+2 态分组） | Delivery 确认次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 离线员工未上线时段 | `Inbox.DeliveryRequested` / `Inbox.DeliveryAcked` / `Inbox.DeliveryFailed`（`Review_07:291,303`、`XDR-21`） | NOT_FROZEN（待 I0 设备基线实测） | 逐收件人 Delivery 事件 envelope + ack 时间戳 | 07 |
| PM-07-03 | Inbox 待办计数一致性 | 07 | 全局/Work Item/服务端三方一致的未处理项核对次数 | 状态变更后核对次数 | 比例 | 每次状态变更后；滚动窗口（长度 NOT_FROZEN） | 离线未同步时段 | Inbox 6 态持久化记录 + 事件流（`Review_07:292`、`XDR-21`） | NOT_FROZEN（待 I0 设备基线实测） | 三方计数快照对照 | 07 |
| PM-07-04 | 去重与重复执行率（L0 §12:455） | 07 | 重复 Delivery 事件数 / 重复创建业务任务数（分别统计） | 总 Delivery 事件数 / 总 Handoff 数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 同 Event ID 幂等重放成功单列 | `dedupeKey` 与幂等审计日志（`Review_07:293`、`XDR-21`） | NOT_FROZEN（待 I0 设备基线实测） | 去重日志 + 下游任务对照 | 07 / 06、05 |
| PM-07-05 | Gate 阻塞有效性 | 07 | Gate 未解决期间误派发 Attempt 数 | Gate 阻塞窗口数 | 次/窗口 | 滚动窗口（长度 NOT_FROZEN） | 按 `XDR-14` 授权 Waived 并留审计的窗口单列 | `DecisionGate.Opened/Resolved` + `ApprovalRecord` + `AttemptCreated`（`Review_07:294`） | NOT_FROZEN（待 I0 设备基线实测） | Gate 与 Attempt 事件时间轴对照 | 07 / 06 |
| PM-07-06 | 交接有效率（L0 §12:452） | 07 | `Handoff.Accepted` 且形成下游任务/Assignment 的 Handoff 数（补充信息/拒绝原因分布另计） | 总 Handoff 数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 接收后人工取消单列 | `Handoff.Accepted/Rejected/ChangesRequested` + 06/05 下游 Assignment 解析事件（`Review_07:295`、`XDR-21`） | NOT_FROZEN（待 I0 设备基线实测） | Handoff 包版本 + 下游任务/Assignment 关联记录 | 07 / 06、05 |
| PM-07-07 | 审批处理耗时（用户介入效率，L0 §12:456） | 07 | `ApprovalRecord` 创建到人类决议落库的时刻差 | 审批决议数（按五类审批场景分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按审批场景分组 | 超时默认 `denied` 单列统计 | `DecisionGate.Opened/Resolved`、`ApprovalRecord`（`XDR-13/20`） | NOT_FROZEN（待 I0 设备基线实测） | 审批记录时间戳 + 通知响应日志 | 07 / 11 |

### 3.8 模块 08 Workspace & Git（L1 `08:204-212`，性能条目 `08:207`；`Review_08:101,234-245`；`Decision_Requests_08.md:14-15`；`XDR-05/06/17`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-08-01 | Worktree 创建耗时 | 08 | 创建命令发起到 Worktree 可用 | 成功创建次数（按仓库规模分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按仓库规模档分组 | 用户主动取消；Contract-POC 数据 | `WorkspaceCreating` 起止事件；命名含稳定 Task/Work Item ID、路径含 Attempt ID（`Review_08:240`、`XDR-06`） | NOT_FROZEN（待 I0 设备基线实测） | Git 操作日志 + Worktree 路径/分支对照 | 08 / 06 |
| PM-08-02 | Worktree 删除/清理耗时 | 08 | 删除命令发起到清理完成并落库 | 成功清理次数 | ms | 滚动窗口（长度 NOT_FROZEN） | `cleanup-pending` 阻塞单列 | `WorkspaceDeleting` 起止事件 + `WorkspaceCleanupPending`/`WorkspaceCleaned`（`Review_08:240`） | NOT_FROZEN（待 I0 设备基线实测） | 清理日志 + 分支/Worktree 清点 | 08 |
| PM-08-03 | Claim push 端到端耗时 | 08 | Claim 命令发起到收到真实远端推送结果 | Claim 尝试次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按真实远端平台×网络档分组 | 客户端离线单列；本地 bare remote 数据禁止计入 | `GitClaimStarted` → `RemoteMainClaimedPushed` / `GitClaimRejected`（`Review_08:241`、`XDR-05`） | NOT_FROZEN（待 I0 设备基线实测） | 远端 main 状态文件 SHA + Git push 日志 + 事件时间戳 | 08（采集责任）/ 02 |
| PM-08-04 | Claim 冲突与失败对账正确率 | 08 | 推送失败或回执 Unknown 时进入 `Needs Reconcile` 且未置权威 Claimed、未建分支/Worktree 的次数 | 推送失败或 Unknown 总次数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 本地 bare remote Contract-POC 数据 | `GitClaimReconcileRequired`、`TaskAlreadyClaimed`/`MainAdvancedConflict`、`GitClaimRejected`（`WS-REQ-016`、`XDR-05`） | NOT_FROZEN（待 I0 设备基线实测） | 失败方事件 + 远端 main 对账日志 + 分支/Worktree 数为零的核查记录 | 08 / 02 |
| PM-08-05 | Git merge 与远端 main Completed 推送耗时 | 08 | 合并命令发起到 `RemoteMainCompletedPushed` 落库 | 成功合并推送次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按真实远端平台分组 | 质量门禁未过被拒单列；Agent 自报成功禁止触发 | 消费 `QualityGatePassed`、`BusinessAcceptanceApproved` → `RemoteMainCompletedPushed`（`XDR-18`、`Decision_Requests_08.md:11`） | NOT_FROZEN（待 I0 设备基线实测） | merge commit SHA + 门禁事件 + 远端同步日志 | 08 / 09、02 |
| PM-08-06 | 异步操作取消/失败恢复时延 | 08 | 取消/失败到状态落库与 UI 刷新完成 | 取消/失败次数 | ms | 滚动窗口（长度 NOT_FROZEN） | 故障注入单列 | Command ID 状态事件（`Review_08:242`） | NOT_FROZEN（待 I0 设备基线实测） | 命令状态日志 + 客户端刷新录屏 | 08 / 01 |
| PM-08-07 | Repository/Workspace/Git Operation Record 列表查询响应 | 08 | 查询到首屏/翻页渲染完成 | 查询次数（按记录数分档） | ms | 滚动窗口（长度 NOT_FROZEN）；按记录数档分组 | 冷启动 | 查询 API 日志（`Review_08:243`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 分页/虚拟滚动录屏 | 08 |
| PM-08-08 | 事件节流/批处理窗口与积压量 | 08 | 单位窗口积压事件数 | 到达事件总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 故障注入 | Runtime/事件流指标（`Review_08:244`） | NOT_FROZEN（待 I0 设备基线实测） | 事件流指标导出 | 08 / 04 |
| PM-08-09 | 容量与操作日志保留覆盖 | 08 | 单仓库并发 Worktree 数 / 单 Project Repository 数 / 操作日志实际保留覆盖窗口 | 受测容量档位 / 应保留窗口 | 项 / 天（档位与窗口长度 NOT_FROZEN） | 运维统计周期（长度 NOT_FROZEN） | 已归档数据单列 | 配置与运维统计（联动 11 Retention Policy，`Review_08:245`） | NOT_FROZEN（待 I0 设备基线实测） | 配置快照 + 运维统计导出 | 08 / 11 |

### 3.9 模块 09 Code Review & Quality Governance（L1 `09:194-202`，性能条目 `09:197`；`Review_09:106-110,183-190` BLK-10；`XDR-14/18`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-09-01 | Diff Review 加载耗时 | 09 | 打开 Diff Review 到版本锚定视图 Ready | 打开次数（按 Diff 文件数/行数档分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按 Diff 规模档分组 | ADR-026 未实现导致的 `BLOCKED` 用例单列 | 客户端渲染埋点 + Diff 加载服务日志（`Review_09:109`） | NOT_FROZEN（待 I0 设备基线实测） | 加载日志 + 锚点 SHA/构建版本 + 录屏 | 09（ADR-026 实现前 Diff Review 标 BLOCKED） |
| PM-09-02 | Test Run 日志 Artifact 上限与脱敏覆盖率 | 09 | 按上限成功截断/标记 `truncated` 且脱敏的日志输出面数 | 日志输出面总数（字节上限 NOT_FROZEN） | 比例 | 滚动窗口（长度 NOT_FROZEN）；按构建版本分组 | 测试环境单列 | Test Run 日志 Artifact 元数据 + 脱敏扫描报告（`Review_09:109`、`L0:411`） | NOT_FROZEN（待 I0 设备基线实测） | Artifact 元数据 + `truncated` 标识 + 脱敏报告 | 09 / 11 |
| PM-09-03 | 质量闭环率（L0 §12:453） | 09 | 缺陷修复后在新版本 SHA/Build 上完成复测并关闭的缺陷数 | 进入修复的缺陷总数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按项目×版本分组 | `Waived` 单列、重复缺陷合并单列 | Test Run 版本锚点、`QualityGatePassed`、Defect Close 事件（`Review_09:190`、`L0:453`） | NOT_FROZEN（待 I0 设备基线实测） | 缺陷号 + 修复 SHA + 复测报告 + 关闭审计 | 09 / 08 |
| PM-09-04 | Rework 超限阻断率与轮次分布 | 09 | 按 `XDR-14` 已签署默认最大轮次规则阻断自动 Cycle 的次数；实际轮次分布 | 触发 Rework 的次数 | 比例 / 轮 | 滚动窗口（长度 NOT_FROZEN） | 授权 Waive 单列并记录理由、SHA 范围、有效期与风险承担人 | `MaxRoundsExceeded` 审计 + Rework Cycle 事件（`Decision_Record_v1.0.md:7,70`） | NOT_FROZEN（待 I0 设备基线实测） | Rework 轮次台账 + Waive 审计 | 09 / 07、11 |
| PM-09-05 | Gate 判定响应与陈旧数据提示时延 | 09 | Gate 判定命令发起到结果落库 / 事件陈旧到客户端提示呈现 | 判定次数 / 陈旧事件数 | ms | 滚动窗口（长度 NOT_FROZEN） | 人工审批等待（计入 `PM-07-07`） | `QualityGatePassed/Failed` 与事件时间戳（`Review_09:109`） | NOT_FROZEN（待 I0 设备基线实测） | Gate 判定日志 + 陈旧提示录屏 | 09 |
| PM-09-06 | Review/Test/Defect 列表分页响应 | 09 | 列表查询到首屏渲染完成 | 查询次数（按记录规模档分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按记录规模档分组 | 冷启动 | 列表查询 API 日志 + 客户端渲染埋点（`Review_09:109`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 分页/虚拟滚动录屏 | 09 |

### 3.10 模块 10 Knowledge Center（L1 `10:156-164`，性能条目 `10:159`；`Review_10:59,192-200`；`XDR-15/24`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-10-01 | 可追溯覆盖率（知识条目维度，L0 §12:454） | 10 | 具备来源、版本、审核者、适用范围完整元数据的已发布知识条目数 | 已发布知识条目总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 草稿/候选/已过期/已替代条目单列 | `KnowledgeVersionPublished` + Source Reference（含 07 `approvalRecordId`/`Artifact.ReferenceValidated`，`XDR-24`、`Review_10:196`） | NOT_FROZEN（待 I0 设备基线实测） | 已发布条目元数据抽样 + 来源引用审计 | 10 / 07、09 |
| PM-10-02 | 知识审核处理时长（用户介入效率，L0 §12:456） | 10 | 候选提交到审核发布耗时 | 已审核候选数（按审核场景分组） | ms | 滚动窗口（长度 NOT_FROZEN） | 撤回与重复提交 | `KnowledgeReviewed` / `KnowledgeVersionPublished` + 审计事件（`Review_10:197`） | NOT_FROZEN（待 I0 设备基线实测） | 审核事件时间戳链 | 10 / 07 |
| PM-10-03 | 目录/基础元数据检索响应 | 10 | 检索请求到结果返回并渲染 | 检索次数（按索引规模档分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按索引规模档分组 | 未发布条目（MVP 仅「已发布才可检索/引用」门控）；语义检索结果单列 | 查询日志与游标（`XDR-15`、`Review_10:198`） | NOT_FROZEN（待 I0 设备基线实测） | 查询日志 + 游标导出 + 客户端录屏 | 10 |
| PM-10-04 | 检索结果与权限一致性 | 10 | 权限过滤命中/抽查通过的结果数 | 抽查样本数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 越权尝试单列并计安全事件 | 权限拒绝审计 + 接口测试 + `RetrieveKnowledge`（I11 按 06 Assignment 最小权限过滤，`Review_10:199`、`XDR-15`） | NOT_FROZEN（待 I0 设备基线实测） | 抽查对照表 + 权限拒绝审计 | 10 / 06、11 |
| PM-10-05 | 过期知识治理及时率（I11） | 10 | 到期后按策略标记过期/替代的条目数 | 到期条目总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 人工延期待审单列 | `expiryAt` 任务与 `KnowledgeExpired` / `KnowledgeSuperseded`（`Review_10:200`） | NOT_FROZEN（待 I0 设备基线实测） | 到期任务日志 + 状态变更审计 | 10 |
| PM-10-06 | 知识发布/引用门控正确率 | 10 | 仅已发布条目可被检索/引用的校验通过次数 | 检索/引用尝试总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | I11 授权上下文注入场景单列 | `KnowledgeVersionPublished` / `KnowledgeReferenced` + 查询门控日志（`XDR-15`） | NOT_FROZEN（待 I0 设备基线实测） | 门控拒绝日志 + 检索结果对照 | 10 |

### 3.11 模块 11 System Settings（L1 `11:162-170`，性能条目 `11:165`；`Review_11:123-125,227-236` MAJ-10；`XDR-15/20`）

| 指标 ID | 指标名 | 所属模块 | 分子 | 分母 | 单位 | 统计窗口 | 排除条件 | 采集点与事件来源 | 数值阈值 | 实测证据形态 | 责任方 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PM-11-01 | 策略发布到执行端生效延迟 | 11 | 策略版本生效时间→首个新 Assignment 快照确认时间 | 策略发布次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Runtime Node×OS 分组 | 离线节点 | `PolicyVersionPublished`、`AssignmentSnapshotLocked`（`Review_11:231`、`XDR-20`） | NOT_FROZEN（待 I0 设备基线实测） | 策略版本日志 + Assignment 快照时间戳 | 11 / 06、04 |
| PM-11-02 | 策略判定耗时与统一回执正确率 | 04 | 04 Runtime `PermissionPart` 判定耗时 | 策略判定次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按策略类别×OS 分组 | 审批等待单列 | 04 执行端判定日志 + 统一回执（denied / awaiting-approval / approved / revoked）（`XDR-20`） | NOT_FROZEN（待 I0 设备基线实测） | 判定日志 + 回执 envelope | 04（采集责任）/ 11（策略声明） |
| PM-11-03 | 权限撤销传播延迟 | 11 | 撤销时间→运行中 Attempt 停止/暂停/等待重授权确认时间 | 撤销次数 | ms | 滚动窗口（长度 NOT_FROZEN）；按 Runtime Node×OS 分组 | 已自然结束 Attempt | 权限撤销审计事件 + 执行端回执（`Review_11:232`、`XDR-20`、`E2E:76`） | NOT_FROZEN（待 I0 设备基线实测） | 撤销审计 + 执行端回执时间戳链 | 11 / 04、06 |
| PM-11-04 | 审计写入完整率/事件丢失率 | 11 | 成功落库并可按 entity 检索的必需审计事件数 | 触发的必需事件总数 | 比例 | 滚动窗口（长度 NOT_FROZEN） | 测试环境单列 | `AuditRecord` + Outbox 对账；append-only 8 类必选审计（`Review_11:233`、`SET-REQ-007`） | NOT_FROZEN（待 I0 设备基线实测） | 审计表与 Outbox 对账报告 | 11 |
| PM-11-05 | 敏感信息脱敏覆盖率/泄露数 | 11 | 脱敏扫描命中并替换的输出面数；泄露事件数另计 | 输出面总数 | 比例 | 滚动窗口（长度 NOT_FROZEN）；按构建版本分组 | 测试环境单列 | 脱敏扫描报告 + 诊断包检查（`Review_11:234`、`L0:411`） | NOT_FROZEN（待 I0 设备基线实测） | 脱敏扫描报告 + 诊断包抽检 | 11 / 全模块 |
| PM-11-06 | 诊断包生成耗时与体积截断率 | 11 | 生成耗时 / 超过体积上限并标记 `truncated` 的包数 | 生成次数 | ms / 比例 | 滚动窗口（长度 NOT_FROZEN） | 故障注入单列 | 诊断包任务日志（`Review_11:235`） | NOT_FROZEN（待 I0 设备基线实测） | 诊断包任务日志 + `truncated` 标记 | 11 |
| PM-11-07 | 通知触达与已读/稍后处理耗时（用户介入效率，L0 §12:456） | 11 | 审批通知发出→人类首次响应耗时 | 审批通知数（按类别分组） | ms | 滚动窗口（长度 NOT_FROZEN）；按通知类别分组 | 免打扰窗口、重复 `dedupeKey` 通知 | `NotificationPreference` + `ApprovalRecord`（`Review_11:236`、`XDR-20`） | NOT_FROZEN（待 I0 设备基线实测） | 通知事件 + 已读/稍后/决议时间戳 | 11 / 07 |
| PM-11-08 | 备份/恢复演练耗时与完整性 | 11 | 备份/恢复完成耗时 / 恢复后可重建的配置、策略与审计记录数 / 无密钥明文校验通过项 | 演练次数 / 基线记录总数 / 校验项总数 | ms / 比例 | 按演练窗口（长度 NOT_FROZEN） | 测试环境模拟；I12 自动化备份单列 | 备份文件 hash、恢复前后记录数与演练报告（`SET-REQ-016`、`XDR-15`、`E2E:76`） | NOT_FROZEN（待 I0 设备基线实测） | 备份文件 SHA + 恢复前后记录对照 + 演练报告 | 11 / 04、06、09、10 |

---

## 4. I0 设备与性能基线采集规范

依据 `L0:417`、`Decision_Record_v1.0.md:39,72,77`、`Release_Readiness.md:35,75`、`Decision_Requests_02.md:12`、`Decision_Requests_05.md:40-43`、`Decision_Requests_08.md:14`、`E2E:3,7`。**I0 阶段只采集基线、不冻结数值、不标 PASS。**

### 4.1 必采基线项

| 基线域 | 必采项（不预设任何数值目标） | 依据 / 关联指标 |
|---|---|---|
| 硬件 | CPU 型号/架构/核数、物理内存容量、磁盘介质与可用空间、GPU/显示适配、网络链路类型与真实远端 RTT；设备性能档位划分口径由 I0 实测确定 | `L0:417`；`Review_01:230`、`Review_05:112`；全部 PM |
| OS 与环境 | OS 版本/内核/架构、文件系统与编码、区域语言/字体、显示缩放、电源与节能策略、安全软件/EDR 干扰记录、时钟同步方式 | `L0:417`、`DR-07`；`Review_04:146`；全部 PM |
| 工具链与依赖 | 运行时与包管理器版本、构建工具、Daemon/数据库/任务引擎版本、Git 版本、PTY/ConPTY 组件版本、依赖锁文件与构建产物 SHA | `E2E:7`；`Review_04:159`；`PM-04-*`、`PM-06-05` |
| 真实 Agent CLI / Host | CLI/Host 名称、安装路径、发行版/版本、**完整 40 位上游 SHA 或可核验发行版哈希**、Adapter/协议版本、启动命令、认证方式、能力组合实测表（Supported/Unsupported/Not Tested）；禁止写「已集成 Orca v1.4.327」 | `XDR-09`（`Decision_Record_v1.0.md:48`）、`S3-14`（`:77`）、`E2E:3,7`；`PM-04-01..07`、`PM-06-02/05` |
| 真实远端 Git | 真实托管平台与仓库标识（脱敏）、受保护分支规则与直推 main 可行性、认证方式、仓库体积与历史规模、跨设备双真实客户端条件、网络故障/非快进注入条件 | `XDR-05`（`Decision_Record_v1.0.md:8,63`）、`ARCH:1139`、`Review_08:177`；`PM-08-03/04/05` |
| 数据规模档位 | 组织/员工/Team/Role、Work Item/Work Task/Revision、Workflow 节点与边、消息/Room/Inbox、Repository/Worktree/Git 操作记录、Review/Test/Defect、知识条目与索引规模的事件/记录档位 | `Review_02:195-197`、`Review_03:194`、`Review_05:112`、`Review_07:290`、`Review_08:245`、`Review_09:109`；档位数值均 `NOT_FROZEN` |
| 契约边界声明 | 完整 40 位上游 SHA 核验记录、许可证扫描报告、Contract-POC 覆盖范围与不可外推声明 | `Decision_Record_v1.0.md:48,77`、`Release_Readiness.md:75`、`Review_04` §5、`Review_08` §E |

### 4.2 采样方法

1. **真实链路强制：** 全部指标必须在「真实桌面客户端 + 真实后端/Daemon + 真实 Agent CLI/Host（涉及 Git 时含真实远端托管平台）」上采样；冷热启动分别采样；按 `Adapter × OS × CLI/Host 版本 × 设备档 × 数据规模档` 分组记录（`E2E:3,7`；`XDR-09`）。
2. **统一时钟与关联：** 使用统一时钟源与事件 envelope（Event ID、Correlation/Causation ID、Aggregate、Attempt/Session/Runtime 关联、来源与版本），按 Event ID 幂等去重；每条样本记录分子起止事件 ID 与时间戳（`L0:394`；`L0:458`）。
3. **统计口径：** 比例类按「命中数 / 分母总数」汇总，时长/容量类输出分布（分位档位、极值与样本量；分位档位与采样次数 `NOT_FROZEN`）；**失败、超时、冲突、Unknown、Waived 样本不得剔除**，按排除条件分桶单列；测试环境与故障注入数据单列，不混入常规窗口（`Review_07:290-294`、`Review_11:233`）。
4. **采样工具与留痕：** 采集脚本与埋点须随 I0 证据包归档并附脚本 SHA；采样前执行第 5 节负向用例校验，确认无原型/Contract-POC 数据进入数据集。

### 4.3 记录模板

**模板 A｜I0 设备与环境基线记录（每项设备/组合填一份，字段值未知填 `NOT_FROZEN` 或 `NOT_COLLECTED`）**

| 字段 | 填写说明 |
|---|---|
| `baselineId` / `collectedAt` / `collector` / `reviewer` | 唯一记录 ID、采集时间（按 `E2E:7`）、采集人与复核人 |
| `deviceProfile` | CPU/内存/磁盘/网络/设备性能档位（实测填写，不预设档位数值） |
| `osProfile` | OS 版本/内核/架构/文件系统/缩放/安全软件说明 |
| `toolchainProfile` | 运行时/构建/Daemon/Git/PTY 组件版本与锁文件 SHA |
| `cliHostProfile` | 真实 CLI/Host 名称、版本、完整 40 位上游 SHA、Adapter/协议版本、能力组合状态 |
| `remoteGitProfile` | 真实托管平台、分支保护规则、认证方式、仓库规模、双客户端条件（脱敏） |
| `evidenceRefs` | 40 位 SHA 核验记录、许可证扫描报告、Contract-POC 边界声明、E2E:7 证据包路径与 SHA |
| `status` | `COLLECTED` / `NOT_COLLECTED`；性能数值阈值列仍为 `NOT_FROZEN（待 I0 设备基线实测）` |

**模板 B｜指标采样与阈值冻结评审记录（每指标 × 每分组填一份）**

| 字段 | 填写说明 |
|---|---|
| `metricId` / `metricName` / `module` | 引用第 3 节唯一指标 ID 与口径，不得改写分子/分母/窗口/排除条件 |
| `numerator` / `denominator` / `window` / `exclusions` | 引用第 3 节定义；窗口长度与分位档位在 I0 确认时填写 |
| `deviceProfileRef` / `cliHostProfileRef` / `remoteGitProfileRef` | 关联模板 A 记录 |
| `startEventId` / `endEventId` / `correlationId` | 分子起止事件与关联链 |
| `observedDistribution` / `sampleSize` | 实测分布与样本量（采集前留空，标 `NOT_COLLECTED`） |
| `excludedBuckets` | 失败/超时/冲突/Unknown/Waived/测试环境分桶计数 |
| `proposedThreshold` / `degradationPolicy` | 拟冻结数值与失败降级策略（I0 评审前一律 `NOT_FROZEN`） |
| `evidenceRefs` / `signoff` | 日志、事件导出、录屏、脚本 SHA；产品负责人 + 采集责任模块 + 集成负责人签署 |
| `frozenStatus` | `NOT_FROZEN（待 I0 设备基线实测）` → 仅满足第 4.4 节全部准入后改 `FROZEN` |

### 4.4 阈值冻结准入条件（全部满足方可去 `NOT_FROZEN`）

1. **真实运行：** 指标样本由真实桌面客户端 + 真实后端/Daemon + 真实 CLI/Host 采集，且涉及 Git 的指标使用真实远端托管平台；原型模拟、静态页面、Contract-POC 一律不得作为样本（`XDR-09`、`XDR-05`、`E2E:3,7`）。
2. **基线完备：** 模板 A 全部必采域齐备，含完整 40 位上游 SHA、许可证扫描与 Contract-POC 边界声明（`Decision_Record_v1.0.md:48,77`；`Release_Readiness.md:75`）。
3. **口径可校验：** 分子、分母、统计窗口、排除条件、采集点与事件来源已在服务端与客户端埋点落地，且第 5 节负向用例全部通过；重复事件按 Event ID 幂等（`L0:458`、`L0:394`）。
4. **分布可复现：** 按设备/Adapter/OS/CLI 版本/数据规模分档完成采样，失败与异常桶单列留存，采样脚本与原始证据包可复核（`E2E:7`）。
5. **正式签署：** 产品负责人 + 采集责任模块 + 集成/架构负责人对每项阈值与降级策略签署，并同步回填 11 份 L1 §5 与追踪矩阵证据列。
6. **未达标处理：** 任一条件未满足时，该项数值保持 `NOT_FROZEN（待 I0 设备基线实测）`，对应能力状态保持 `NOT_TESTED / BLOCKED / UNSUPPORTED`，`PASS = 0`（`Decision_Record_v1.0.md:11`）。

---

## 5. 负向用例与禁止口径清单

| 编号 | 禁止口径 / 负向用例（预期判定） | 依据 |
|---|---|---|
| NEG-01 | **不得以 Agent 自评作绩效数据。** 负向：Attempt 输出自报成功但无 Test/Review/Business Acceptance 证据时，`executionOutcome` 不得推导 `qualityResult`/`businessAcceptance`，亦不得计入 `PM-02-03`、`PM-09-03`、`PM-10-01`；三态独立、禁止单一 `completed` | `L0:458,470`、`L0:384-391`、`XDR-18`（`:58`） |
| NEG-02 | **不得以静态页面/原型响应时间冒充真实客户端。** 负向：`PROTO:256`（文本写内存 `workItems`）、`PROTO:257`（Assignment 写回 `agents[who].cli/device`）、`PROTO:287`（打开 Chat 生成 `maestro_session_...`）、`PROTO:284`（自动回复）、`PROTO:304`（模拟 CLI 扫描）均标 `UNSUPPORTED`，对应 `PM-01-*`、`PM-04-01`、`PM-06-04` 不得采样 | `L0:475`、`Review_01:230`、`Review_02:207`、`Decision_Requests_02.md:13`、`XDR-03/09/10` |
| NEG-03 | **不得用本地 bare remote 代替真实远端 Git。** 负向：`POC:57-60`（`scripts/git-worktree-claim-poc.sh`）仅标「Git Claim 策略契约验证 PASS」，不得计入 `PM-08-03/04/05` 或 08 P0 PASS；受保护分支直推可行性须真实远端实测并补 ADR | `XDR-05`（`:8,63`）、`Decision_Requests_08.md:15` DR-09、`Review_08:253`、`ARCH:1139` |
| NEG-04 | **不得 I0 前标 PASS 或编造数值。** 负向：任何 L1 §5、验收表或仪表盘把本表任一指标写成具体秒数/容量或 PASS 即判口径违规，须回退为 `NOT_FROZEN（待 I0 设备基线实测）` 与 `NOT_TESTED` | `L0:417`、`XDR-23`（`:39,72`）、`Release_Readiness.md:18,35` |
| NEG-05 | **不得用 Contract-POC/独立 harness 冒充真实 Host/PTY/Adapter 集成。** 负向：`Review_04` §5 的 5 组 18 项 POC 仅 Maestro 侧契约验证（不创建真实 PTY、未测 ConPTY/Windows/macOS），不得作为 `PM-04-05`、`PM-06-02/05` 的实测证据 | `XDR-09`（`:48`）、`Review_04` §5、`Decision_Record_v1.0.md:11` |
| NEG-06 | **不得沿用模块审查草稿中的试探数值。** 负向：`Review_07:292-294` 的「100% 一致」「误派发 = 0」「重复业务任务 = 0」及 `Review_08:240` 的「窗口 30 天」「p50/p95」均属草案占位，须统一替换为本文 `NOT_FROZEN` 口径，不得视为已冻结阈值 | `XDR-23`、`L0:417`、`Decision_Record_v1.0.md:72` |
| NEG-07 | **不得将离线/Unknown 回执置权威 Claimed 或建分支/Worktree，亦不得从分母剔除。** 负向：远端推送失败或 Unknown 时未进入 `Needs Reconcile`、或未先 fetch 对账即重试，判 `PM-08-04` 失败样本并计入分母 | `XDR-05`、`WS-REQ-016`、`WC-CLAIM-001`、`Decision_Requests_08.md:9` |
| NEG-08 | **不得提前创建 Session 或把无 Assignment 的 Chat 计入启动成功率。** 负向：Work Item 方案确认阶段出现 Workflow Run/Node Run/Session/Provider Binding/CLI 进程，或前端自生成 Session ID，判 `PM-02-03`、`PM-06-02/04` 违规 | `XDR-02`（`:9,50-57`）、`XDR-04`、`L0-D08`、`WC-REQ-011/016` |
| NEG-09 | **不得把 main `Completed` 当作业务接受或交付，或以单一 `completed` 折叠三态。** 负向：缺 `QualityGatePassed` 或 `BusinessAcceptanceApproved` 即推送 `RemoteMainCompletedPushed`，不得计入 `PM-02-03`、`PM-09-03`、`PM-10-01` | `XDR-18`（`:58`）、`Decision_Requests_08.md:11`、`L0:384-391` |
| NEG-10 | **不得挑选样本或混用环境。** 负向：剔除慢/超时/失败/冲突样本、以测试环境或故障注入数据填充常规窗口、同一 Event ID 重复计数，均判采样无效 | `L0:458`、`E2E:7`、`Review_11:233` |
| NEG-11 | **不得静默忽略未知 CLI 或把 `Discovered` 标成 `Executable`。** 负向：扫描失败阻塞主应用或丢弃 `Unknown` 记录，判 `PM-04-01/02/05` 口径违规 | `L0-D01`、`XDR-08`（`:24`）、`E2E-01` |
| NEG-12 | **不得另立第二套指标口径或让模块分头编写数值。** 负向：11 份 L1 §5 自行给出与本文冲突的指标名、分子分母或阈值，须按第 6 节统一替换 | `XDR-23`、`Release_Readiness.md:35,89`、`Cross_Module_PRD_Review.md:54` |
| NEG-13 | **不得以只读查询冒充资格锁定或策略授权。** 负向：多候选静默锁定、CLI 写入 Employee/Team Member/Workflow/Runtime Node 永久外键、审批超时不默认 `denied`，判 `PM-03-02`、`PM-04-07`、`PM-11-01/02/03` 违规 | `XDR-03/07/19/20`（`:49,64-65`）、`Decision_Requests_02.md:13` |

---

## 6. 对 11 份 L1 §5 的逐条修订映射

**映射说明：** 11 份 L1 的 `## 5. 非功能要求` 均为同一套 7 条模板，其中第 2 条为性能条目（「列表使用分页/虚拟滚动；耗时操作异步化；实时事件有节流/批处理策略」），均无分子/分母/窗口/排除条件/采集点/数值（`g0_2/Release_Readiness.md:35`）。下表给出模块→替换为统一口径的条目与行号定位。**本文件仅登记映射，不改写 L1**；实际替换由后续基线修订环节按 `XDR-23` 执行，且 11 份 `XX-AT-01–10` 模板伪验收废弃另按 `Decision_Record_v1.0.md:73,104` 处理。

| 模块 | L1 §5 性能条目行号（全节范围） | 现有表述 | 需替换为的统一口径指标 ID | 对应 g0_1 审查定位 / 需求 ID | 修订动作 |
|---|---|---|---|---|---|
| 01 Maestro Workbench | `01_Maestro_Workbench_PRD_v1.0.md:278`（`:275-283`） | 分页/虚拟滚动、耗时异步化、事件节流批处理 | `PM-01-01` ～ `PM-01-06` | `Review_01_Maestro_Workbench.md:230`、B-07；`XDR-01/10` | 第 2 条改为「性能指标口径与采集点按 `Global_Performance_Metrics_v1.0` §3.1 执行；全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS」；`Review_01:238-239` 命令/事件名作为采集点来源 |
| 02 Work Center | `02_Work_Center_PRD_v1.0.md:224`（`:221-229`） | 同上 | `PM-02-01` ～ `PM-02-06` | `Review_02_Work_Center.md:95` M-11、`:193-199` D.4；`Decision_Requests_02.md:12` DR-06；`WC-REQ-011/012/013`、`WC-CLAIM-001..006` | 第 2 条改为引用 §3.2；补「仅冻结口径，数值待 I0 基线后由产品评审冻结」；保留分页/虚拟滚动/异步化/节流为降级策略描述，不作数值承诺 |
| 03 AI Organization | `03_AI_Organization_PRD_v1.0.md:194`（`:191-199`） | 同上 | `PM-03-01` ～ `PM-03-04` | `Review_03_AI_Organization.md:55` B-03-01、`:190-197` §6.4；`ORG-REQ-011`、`TEAM-005`、`EMP-005` | 第 2 条改为引用 §3.3；资格匹配耗时口径须与 B-03-03 映射链契约及 `XDR-19` 同步 |
| 04 Agent & Runtime Management | `04_Agent_Runtime_Management_PRD_v1.0.md:190`（`:187-195`） | 同上 | `PM-04-01` ～ `PM-04-07` | `Review_04_Agent_Runtime_Management.md:46` B-04、`:145-152` §4.4；`RT-REQ-014`；`Decision_Requests_08.md:24` XDR-08 | 第 2 条改为引用 §3.4；补「I2 仅真实扫描+未知保留+失败不阻塞；Adapter 实测归 I5/P0-C，Contract-POC 不得计入」 |
| 05 Workflow Management | `05_Workflow_Management_PRD_v1.0.md:182`（`:179-187`） | 同上 | `PM-05-01` ～ `PM-05-05`（定义侧）；`PM-05-06` 由 06 采集 | `Review_05_Workflow_Management.md:109-112` M4；`Decision_Requests_05.md:40-43` DR-07；`WFR-001–011 → 06`（XDR-04） | 第 2 条改为引用 §3.5 并声明 05 仅拥有定义侧指标、运行调度指标归 06；图规模/DAG 校验/保存往返/分页/节流窗口数值统一 `NOT_FROZEN` |
| 06 Agent Execution Management | `06_Agent_Execution_Management_PRD_v1.0.md:223`（`:220-228`） | 同上 | `PM-05-06`、`PM-06-01` ～ `PM-06-10` | `Review_06_Agent_Execution_Management.md:76` BLK-07、`:243-251` §6.4；`COL-REQ-019`；`XDR-02/09/12/18` | 第 2 条改为引用 §3.6 与 `PM-05-06`；补 Preflight/Attempt/PTY/终止/Resume/Fence/事件补拉采集点，全部阈值 `NOT_FROZEN` |
| 07 Agent Collaboration Center | `07_Agent_Collaboration_Center_PRD_v1.0.md:217`（`:214-222`） | 同上 | `PM-07-01` ～ `PM-07-07` | `Review_07_Agent_Collaboration_Center.md:47` BLK-01、`:286-295` §6.4；`COL-REQ-019`；`XDR-13/21` | 第 2 条改为引用 §3.7；**删除 `Review_07:292-294` 草案中的试探数值**，一律替换为 `NOT_FROZEN`；Delivery 4+2 态/Inbox 6 态作为采集维度 |
| 08 Workspace & Git | `08_Workspace_and_Git_PRD_v1.0.md:207`（`:204-212`） | 同上 | `PM-08-01` ～ `PM-08-09` | `Review_08_Workspace_and_Git.md:101` M-08、`:234-245` D.4；`WS-REQ-022`、`WS-GIT-001..010`、`WS-REQ-016`；`Decision_Requests_08.md:14-15` DR-08/09 | 第 2 条改为引用 §3.8；**删除 D.4 草案中「窗口 30 天」「p50/p95」等占位数值**；明确本地 bare remote POC 不计入 |
| 09 Code Review & Quality Governance | `09_Code_Review_and_Quality_Governance_PRD_v1.0.md:197`（`:194-202`） | 同上 | `PM-09-01` ～ `PM-09-06` | `Review_09_Code_Review_and_Quality_Governance.md:106-110` BLK-10、`:190` §5；`XDR-14/18/24` | 第 2 条改为引用 §3.9；补「I0 基线待填 + 可测指标定义」与 §5.1 能力状态表；ADR-026 实现前 Diff Review 标 `BLOCKED` |
| 10 Knowledge Center | `10_Knowledge_Center_PRD_v1.0.md:159`（`:156-164`） | 同上 | `PM-10-01` ～ `PM-10-06` | `Review_10_Knowledge_Center.md:59` BLK-01、`:192-200` §6.4；`KN-REQ-007`（合 `ART-008`）；`XDR-15/24` | 第 2 条改为引用 §3.10；检索响应不预设 ms 阈值；语义检索按实测标 `NOT_TESTED/UNSUPPORTED`，MVP 仅「已发布才可检索/引用」门控 |
| 11 System Settings | `11_System_Settings_PRD_v1.0.md:165`（`:162-170`） | 同上 | `PM-11-01` ～ `PM-11-08`（含 `PM-11-02` 由 04 采集） | `Review_11_System_Settings.md:123-125` MAJ-10、`:227-236` §6.4；`SET-REQ-007/011/016`；`XDR-15/20` | 第 2 条改为引用 §3.11；补策略生效/撤销传播/审计完整率/脱敏/诊断包/通知/备份恢复口径，全部阈值 `NOT_FROZEN`；不得把 Contract-POC 标 PASS |

---

## 7. 统计与冻结状态汇总

| 项目 | 结果 |
|---|---|
| 口径指标总数 | `PM-01-01..06`（6）+ `PM-02-01..06`（6）+ `PM-03-01..04`（4）+ `PM-04-01..07`（7）+ `PM-05-01..06`（6）+ `PM-06-01..10`（10）+ `PM-07-01..07`（7）+ `PM-08-01..09`（9）+ `PM-09-01..06`（6）+ `PM-10-01..06`（6）+ `PM-11-01..08`（8）= **75 条**（其中 `PM-05-06`、`PM-06-10`、`PM-11-02` 的采集责任归属运行侧模块） |
| 对齐 L0 §12 产品成功指标 | **8 / 8 项**（`L0:449-456`），见第 2 节 |
| 覆盖 11 份 L1 §5 性能条目 | **11 / 11 份**，见第 6 节 |
| 数值阈值已冻结 | **0 项**；全部 75 条为 `NOT_FROZEN（待 I0 设备基线实测）` |
| 性能指标标 PASS | **0 项**（依据 `Decision_Record_v1.0.md:11`、XDR-23；`Release_Readiness.md:17`） |
| 冻结范围 | 仅口径（指标名/分子/分母/单位/窗口/排除条件/采集点与事件来源/采集责任模块/证据形态） |
| 数值补齐责任与时点 | I0 设备与性能基线实测 + 产品负责人/模块负责人/集成负责人评审签署后回填 11 份 L1 §5（第 4.4 节） |
