# 08 Workspace & Git — 模块详细 PRD（L1）

> **G0.3 修订声明**｜依据 `STAGE/Decision_Record_v1.0.md`（SIGNED，2027-01-01，L0 决策变更 0）、四项全局规格 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`、`Global_State_Machines_v1.0.md`、`Global_Permission_Matrix_v1.0.md`、`Global_Performance_Metrics_v1.0.md`（下称 GFD / DSM / PM / GPM）及 `TextFix/Architecture_and_L1_Text_Patch_v1.0.md`、`Integration/ID_Authority_Mapping_v1.0.md`、`Acceptance/Acceptance_Cases_Replacement_v1.0.md` 对本模块（XDR-05 / XDR-06 / XDR-17）精准修订。
>
> - 状态：文本层规格与契约口径 **FROZEN**；运行层全部目标能力 **NOT_TESTED / BLOCKED**，**PASS = 0**；原型模拟一律 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，不得计为真实能力 PASS。
> - Orca 上游仅核实 7 位短 SHA、完整 40 位 SHA 未锁定；`ARCH §17` 门槛未全绿前，真实 Adapter / PTY / CLI / 远端 Git 集成一律 `BLOCKED/NOT_TESTED`，禁止写「已集成 Orca v1.4.327」。
> - 性能仅冻结口径（分子/分母/窗口/排除条件/采集点），全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`；验收以 §6.2 可执行用例与 `E2E:7` 15 项证据字段为准。
> - ID 与 L0-D14 标注：`GIT-001..010` 改为唯一主责 `WS-GIT-001..010`（08）/ 协作 `WC-CLAIM-001..006`（02）；L0-D14 主责 08 / 协作 02，L0 决策变更 0。

**文档版本：** v1.0  
**状态：** G0.3 精准修订（文本层 FROZEN / 运行层 NOT_TESTED，PASS = 0）  
**所属产品：** Maestro AI Software Organization  
**对应 L0：** `Maestro_L0_Product_Requirements_PRD_v1.0.md`  
**交互基线：** `maestro_workbench_prototype_v2.html`（交互参考，不限定目标能力范围）  
**模块编号：** 08 / WS

---

## 1. 模块定位

管理项目、仓库、执行目录和 Git Worktree 的隔离与生命周期，保障多 Agent/多终端并行开发安全。

### 1.1 模块目标

- 将本模块负责的领域对象、操作入口和状态管理形成完整闭环。
- 与其他模块通过明确的对象引用、命令和领域事件协作，不重复维护同一事实。
- 对本模块每项 P0 功能定义输入、处理、输出、权限、异常和可验证结果。
- 对原型已体现的交互保持一致；对原型未体现的目标能力在本 PRD 中完成设计，而不是从需求中删除。

### 1.2 范围

**本模块负责（GFD §3.7 O-44～O-50，L0-D14 主责 08 / 协作 02）：** Project、Repository、Workspace、Git Worktree、Branch/Commit Reference、远端 main Claim 原子推送与对账（`WS-GIT-001–010` 唯一 Git 原子操作权威）、同步、合并、清理、工作目录权限与凭证隔离。

**明确不负责：** Work Item/Work Task 业务状态机与门禁（02 持 `WC-CLAIM-001–006`）、Agent Session/Attempt 权威状态（06）、Code Review 与质量门禁结论（09）。

### 1.3 用户与使用角色

项目管理员、开发员工、研发负责人、跨终端协作者、运行时管理员。

### 1.4 入口与页面结构

Project Workspace；Repository 管理；Worktree 列表/详情；Git Claim 状态；分支/提交视图；清理/冲突诊断。

原型映射：当前原型采用 7 个一级导航。模块可以跨多个入口呈现，但必须保持同一业务对象和同一状态事实。例如执行管理既可在 Workbench Workflow Tab/Agent Chat/Bottom Dock 中呈现，也可由 Inspector 或全局执行监控进入；不能因此另造一套执行状态。

---

## 2. 核心用户任务与主业务流程

配置 Project/Repo→领取任务前同步 main→Claim 状态推远端→创建 Feature Branch/Worktree→执行开发→验证/审查→合并 main→更新 Completed→远端同步→清理 Worktree/Branch。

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

### 2.3 Git 任务领取主流程（原误拼 `## 6.9` 归位）

```text
同步最新 main（Claim 前 fetch/确认 clean）
  → 检查 Work Task 未领取且执行者无 cleanup-pending 阻塞
  → 获取 remote main 单写者锁并写 Claim Token
  → 在 main 更新为 Claimed 并推送远程 main（仅 RemoteMainClaimedPushed 成功事件才算 Claim 成功；失败/Unknown → Needs Reconcile，禁建分支/Worktree，fetch 对账并按幂等键重试）
  → 创建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree
  → 开发与自测；后续/并行 Attempt 按 Task/Work Item ID + Attempt ID 建独立 Worktree
  → Push / 独立 Code Review（消费 09 QualityGatePassed，禁 Agent 自报）
  → 自动化、集成和真实客户端验证
  → 问题修复并对新 SHA 重新验证
  → 全部 PASS 后合并 main
  → main 上标记 Completed 并推送（仅代码合并与远端同步，不等于业务接受/Delivered）
  → 清理 Worktree / Feature Branch（失败进入 cleanup-pending，默认阻塞下一 Claim）
  → 允许领取下一任务
```

任何步骤失败必须保留明确状态（`Needs Reconcile` / `cleanup-pending`）与恢复路径，不允许把本地修改状态当作远程 Claim 成功；服务端按执行者 ID + Claim Token 排他，错误码 `TaskAlreadyClaimed` / `MainAdvancedConflict`（S1-6）。受保护分支直推可行性须由架构在 I3/I7 前使用**真实远端**实测并补受控例外 ADR，**禁止以本地 bare remote Contract-POC 代替**（XDR-05 签署关注项 2、`ARCH:1139`）。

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

以下内容继承既有 PRD v1.1 的功能需求表，并在本模块进一步细化。原始需求编号尽量保持不变，便于历史追踪；新增需求使用 `WS-REQ-NNN` 编号。

**旧标题→新标题映射（B-08）：** 删除误拼的 `## 5.3 Project、Repository 与 Workspace` → `#### 4.1.1 Project/Repository/Workspace 继承需求`；`### 5.4.4 Git Claim 与任务防重复机制` → `#### 4.1.2 Git Claim 继承需求`；原 `## 6.9 Git 任务领取` 主流程移至 `### 2.3 Git 任务领取主流程`；删除顶级 `# 7. 核心状态与业务规则`（其状态说明并入 §4.4）。`GIT-001..010` 按 XDR-17 更名 `WS-GIT-001..010`，为 08 唯一主责（02 删除重复表，保留 `WC-CLAIM-001..006` 业务状态约束；`GIT-001..010` 仅作历史别名）。

#### 4.1.1 Project/Repository/Workspace 继承需求

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| PROJ-001 | P0 | 创建、编辑、归档和查看 Project | Project 数据持久化；归档前检查活动 Work Item |
| PROJ-002 | P0 | Project 可绑定一个或多个 Repository | 保存仓库地址、默认分支、访问方式及有效状态 |
| PROJ-003 | P0 | Project Workspace 展示概览、Work Items、Repository、迭代、产物和团队执行情况 | 数据与 Work Center、Work Item 统一 |
| PROJ-004 | P0 | Workspace 可表示 Git Worktree 或普通工作目录 | 不将 Workspace 与 Git Worktree 混为一体 |
| PROJ-005 | P0 | 展示 Workspace 状态、路径、Repository、Branch、Base SHA 和所属 Attempt | 来源和生命周期可追溯 |
| PROJ-006 | P0 | 默认每个代码执行 Attempt 使用独立 Worktree | Claim 建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree；后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 建独立 Worktree，并行 Agent 不默认共享可写目录（XDR-06） |
| PROJ-007 | P0 | Worktree 创建/删除异步执行并展示进度与错误 | 用户可继续其他操作；失败可重试 |
| PROJ-008 | P0 | 清理前检查未合并提交、脏工作区和进程占用 | 风险操作必须阻止或要求明确确认 |
| PROJ-009 | P0 | `.env`、凭证等 ignored 文件不得默认跨 Workspace 复制 | 文件共享需明确白名单和权限策略 |
| PROJ-010 | P1 | 容器化/远程 Workspace Provider | MVP 不要求 |

#### 4.1.2 Git Claim 继承需求（唯一主责 08：`WS-GIT-001–010`）

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WS-GIT-001 | P0 | 研发任务领取只能从主分支最新状态执行 | Claim 前检查当前 main 与 remote main 同步 |
| WS-GIT-002 | P0 | Claim 先将任务状态改为 Claimed 并推送远程 main | 仅 `RemoteMainClaimedPushed` 成功事件可置权威 Claimed；推送失败或回执 Unknown 一律 `Needs Reconcile`、本地不得置 Claimed、禁建 Feature Branch/Worktree，fetch 对账并按幂等键重试（XDR-05） |
| WS-GIT-003 | P0 | 多端并发领取同一任务时，只有远程 main 成功推送的一方获得 Claim | remote main 按 Task 分片状态文件 + 单写者锁 + Claim Token；服务端按执行者 ID + Claim Token 排他；失败方收 `TaskAlreadyClaimed`/`MainAdvancedConflict` 后 fetch 对账刷新（XDR-05） |
| WS-GIT-004 | P0 | Claim 成功后才创建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree | 后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 建独立 Worktree；Branch/Worktree 记录任务、执行者、Attempt 和 Base SHA（XDR-06） |
| WS-GIT-005 | P0 | 开发后必须执行自测、独立审查、自动化测试与真实客户端验证 | 消费 09 `QualityGatePassed` 与 `BusinessAcceptanceApproved` 事件（绑定当前 SHA + Build ID + 证据）；Agent 自报不算；验证报告绑定提交 SHA/构建 ID |
| WS-GIT-006 | P0 | 全部验证通过后才能合入 main | 消费 09 通过事件且最新 main 无冲突；未通过、冲突或 `Needs Reconcile` 不允许合并或标记完成 |
| WS-GIT-007 | P0 | 合并回 main 后，才在 main 更新任务为 Completed 并同步远端 | 远端 main 上 `Completed` **仅表示代码合并且状态同步**，不等于业务接受/Delivered（XDR-18）；02 据此消费事件更新业务状态；状态与 Git 历史一致 |
| WS-GIT-008 | P0 | Completed 同步后才清理 Worktree/Feature Branch | 清理失败进入 `cleanup-pending`，**默认阻塞同一执行者领取下一 Claim**（例外须审批留审计），不伪装成功（S1-6） |
| WS-GIT-009 | P0 | 一个执行者在一个任务完成、清理和证据同步前不能领取下一个任务 | `cleanup-pending` 默认阻塞下一 Claim；UI/流程限制同时领取数量，02 侧 `WC-CLAIM-002` 承载业务状态约束 |
| WS-GIT-010 | P0 | 领取、分支、提交、合并、完成标记和清理均有可查询记录 | 可按 Task ID 还原完整过程 |

### 4.2 本模块补充需求

| 需求 ID | 优先级 | 需求描述 |
|---|---|---|
| WS-REQ-001 | P0 | Project 支持一个或多个 Repository，记录默认分支、远程 URL、认证方式引用和仓库健康状态。 |
| WS-REQ-002 | P0 | Workspace 展示类型、路径、Repository、Branch、Base SHA、Attempt、创建者、生命周期状态和占用情况。 |
| WS-REQ-003 | P0 | Worktree 创建/删除为异步操作，具备进度、幂等、取消策略和失败恢复。 |
| WS-REQ-004 | P0 | Claim 前必须 fetch/同步 remote main 并确认工作树 clean；不能基于过期 main 领取。 |
| WS-REQ-005 | P0 | Claim 写入任务标识、执行者、时间、基线 SHA、Claim Token 和状态；**仅 `RemoteMainClaimedPushed` 成功事件可置权威 Claimed**，推送失败或回执 Unknown 一律 `Needs Reconcile`（不做本地权威 Claimed），禁建分支/Worktree，先 fetch 对账再按同一幂等键重试。 |
| WS-REQ-006 | P0 | Claim 建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree；后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 建独立 Worktree（命名含稳定 Task/Work Item 标识、路径含 Attempt ID，XDR-06）。 |
| WS-REQ-007 | P0 | 开发分支合并前需验证最新 main；冲突、审查未通过或测试失败时保持未完成状态。 |
| WS-REQ-008 | P0 | 合并、完成状态同步和清理分开记录；任何一步失败都提供可恢复操作，不伪装整体成功。 |
| WS-REQ-009 | P0 | 提供 Git 操作日志和多端 Claim 冲突视图，能够还原两个客户端的领取竞态。 |
| WS-REQ-010 | P1 | 支持容器化/远程 Workspace Provider、跨设备 Worktree 移交和更细粒度缓存策略（MVP 不要求）。 |

**XDR 收敛条款（XDR-05/06/17/18）：**

- **`GIT-001..010` → `WS-GIT-001..010`：** 08 唯一 Git 原子操作权威；02 删除重复表后仅以 `WC-CLAIM-001–006` 消费 `RemoteMainClaimedPushed`/`RemoteMainCompletedPushed` 事件并约束业务状态；L0-D14 主责 08 / 协作 02，L0 决策变更 0。
- **L0-D14 远端 main 权威链与对账：** 失败/Unknown 不得置本地权威 Claimed、禁建分支/Worktree、进 `Needs Reconcile`，先 fetch 对账再按幂等键 `(taskId, claimToken, commandId)` 重试；remote main 按 Task 分片状态文件 + 单写者锁 + Claim Token，服务端按执行者 ID + Claim Token 排他，错误码 `TaskAlreadyClaimed`/`MainAdvancedConflict`。
- **`cleanup-pending` 与受保护分支例外：** `cleanup-pending` 默认阻塞同一执行者下一 Claim（例外须审批留审计）；受保护分支直推可行性须架构在 I3/I7 前用真实远端实测并补受控例外 ADR，**不得以本地 bare remote Contract-POC 代替**（签署关注项 2、`ARCH:1139`）。
- **Worktree 分层粒度与三态：** Claim 建 Task 级 Feature Branch + 首个 Attempt 隔离 Worktree，后续/并行 Attempt 按 `Task/Work Item ID + Attempt ID` 独立 Worktree；main 上 `Completed` 仅代码合并与远端同步，不等于业务接受；`WS-REQ-011–022` 等 G0.3 PROPOSED ID 见矩阵冻结稿 §3，待产品评审冻结，不计入 MVP 通过率。

### 4.3 字段与数据校验

统一执行 `04_Global_Specs/Global_Field_Dictionary_v1.0.md`（GFD）§6「08 Workspace & Git」行、§3 对应对象表 **O-44～O-50**（Project、Project Repository Binding、Workspace、Git Worktree、Git Claim Record、Branch/Commit Reference、Git Operation Record） 与 §1.4 通用列口径；执行 §2.1 `SCHEMA-BAN-01～06` 字段级永久外键禁令、§2.2 原型 6 类违规逻辑禁用台账（全部 `UNSUPPORTED`）、§5.1–§5.2 服务端校验与错误码。前端校验与 UI 隐藏不构成权限或数据边界，关联对象必须以稳定 ID 引用并验证存在、未归档、权限可访问与版本匹配。不另立第二套字段口径。

**本模块特有补充：** `GIT-001..010` 更名 `WS-GIT-001..010` 并唯一主责 08；`WS-REQ-005` 二选一收敛为失败/Unknown 一律 `Needs Reconcile` 且仅 `RemoteMainClaimedPushed` 置 Claimed；记录 Claim Token、基线 40-hex SHA、错误码 `TaskAlreadyClaimed`/`MainAdvancedConflict` 与 `GitOperationRecord.result = Failed/Unknown`；Worktree 按 Claim→Task 级 Feature Branch + 首个 Attempt 隔离、后续/并行 `Task/Work Item ID + Attempt ID`；main `Completed` 仅消费 09 通过事件（XDR-18）；执行 GFD §1.4 通用列口径与 §2 Schema 禁令/§2.2 原型禁用台账。

### 4.4 状态与生命周期

统一执行 `04_Global_Specs/Global_State_Machines_v1.0.md`（DSM）§6「08 Workspace & Git」行、§3 逐对象转换表（§3.5 **SM-20 / SM-21** + §1.6）与 §0.2 服务端强制三原则（服务端校验、幂等、乐观锁），禁止前端拖拽、普通消息或直接字段更新绕过领域命令；未冻结转换按 §3.14 `NOT_FROZEN` 清单执行，不得自行补数值超时。不另立第二套状态口径。

**本模块特有补充：** §3.5 SM-20 权威链 `unclaimed → claim_syncing → Claimed（RemoteMainClaimedPushed 成功后）→ branch_worktree_ready → development_verifying → merge_gate_passed → merged_to_main → completed_remote → cleanup_pending → cleaned`，失败/Unknown 统一 `Needs Reconcile`（非权威 Claimed 别名），禁建分支/Worktree、先 fetch 对账再幂等重试；`cleanup-pending` 默认阻塞下一 Claim；SM-21 Workspace/Worktree `requested → preparing → ready → active → reviewing → merged/archived → deleting → deleted` + `failed/cleanup-pending/orphaned`；`NF-15/NF-16` 转换 `NOT_FROZEN`。**原顶级 `# 7. 核心状态与业务规则` 的文本口径：「以下状态是产品语义要求。具体枚举、字段和事件结构由领域/接口契约文档冻结」，现统一以 DSM §1.6/§3.5 为唯一权威，不另立第二套状态口径。**

### 4.5 列表与详情通用要求

列表空态、受限引用、归档保留与重启后重建统一对齐 GFD §1.4 通用列口径与 DSM §0.2 服务端强制三原则；无权限关联对象仅显示受限引用，不泄露标题、路径或敏感字段。下列 UI 展示基线不新增字段/状态口径：

- 列表默认排序、筛选、搜索、分页/虚拟滚动和批量操作（如适用）必须定义。
- 详情页应展示摘要、状态、创建/更新时间、创建者/责任人、版本、关联对象和事件历史。
- 空状态需给出下一步操作，不显示误导性的零数据统计。
- 关联对象无权限时显示受限引用，不泄露标题、路径或敏感字段。
- 删除优先使用归档/软删除；硬删除必须检查引用、保留策略和审计要求。

### 4.6 权限与审计

统一执行 `04_Global_Specs/Global_Permission_Matrix_v1.0.md`（PM）§7「08 Workspace & Git」行与 §1 角色×范围×动作矩阵（**S1–S6 全部 24 人类格 + AI 快照栏（以 `Review_08 D.3` 为底、业务角色列换 R1–R4 + SoD，`NOT_FROZEN` 按 PM §8.2）**、`NOT_FROZEN` 格按 §8.2 执行）、§0.2 `L0:370` 四类人类角色唯一基线与业务角色分栏、§2 SoD（审批人 ≠ 策略配置人 ≠ Assignment 发起人）、§3 四层策略优先级与统一四态回执（`denied | awaiting-approval | approved | revoked`，超时默认 `denied`，04 Runtime `PermissionPart` + OS sandbox 唯一执行判定）、§4 五类高风险动作默认拒绝与密钥脱敏、§6 服务端负向用例。审计记录操作者、对象、动作、变更前后摘要、结果、时间与来源；AI Employee 权限仅来自本次 Assignment 最小权限快照。不另立第二套权限口径。

**本模块特有补充：** 以 `Review_08 D.3` 为底冻结 S1–S6 全部 24 人类格 + AI 快照栏（业务角色列换 R1–R4 并加 PM §2 SoD）；`Claim`、`merge main`、`清理` 写入 PM §4 五类高风险审批与 `Needs Reconcile`/`cleanup-pending`；执行四层策略优先级与统一四态回执、超时默认 `denied`、04 Runtime 唯一执行判定；密钥仅引用 ID + OS credential store + 持久化前脱敏，`.env` 等 ignored 文件不默认跨 Workspace 复制。

### 4.7 事件与跨模块集成

命令/事件 envelope 与唯一权威归属统一执行 GFD §4 权威归属总表、DSM §4 关键时序链与 PM §5 跨模块边界条款；订阅方必须按稳定幂等键消费、失败可重放，禁止直写其他模块内部表。不另立第二套跨模块口径。

**本模块特有补充：** 08 唯一拥有 GFD §4 的 O-44～O-50（`WS-GIT-001–010`），L0-D14 主责 08 / 协作 02；02 以 `WC-CLAIM-001–006` 消费 `RemoteMainClaimedPushed`/`RemoteMainCompletedPushed` 并维护业务状态；06 提供 `attemptId` 供独立 Worktree 命名；09 发布 `QualityGatePassed`/`BusinessAcceptanceApproved` 供合并门禁消费（Agent 自报无效）；08 不写 02/06/09 业务或质量表；网关事件按 Correlation ID 与 02 业务状态变更历史对账。

### 4.8 异常与边界场景

服务端拒绝规则与负向用例统一执行 DSM §5 `NR-*`（非法状态转换/时序/伪证据）、PM §6 `NEG-*`（越权/SoD/密钥/纵深）、GPM §5 `NEG-*`（性能口径未冻结与伪证据）与 GFD §2 `SCHEMA-BAN-*`/§2.2 原型禁用台账；下表仅列本模块特有边界与定位，不另立第二套异常口径：

| 远端 main 推送失败或回执 Unknown | 本地不得置权威 Claimed、禁建分支/Worktree，进 `Needs Reconcile` + `GitOperationRecord.result=Failed/Unknown`，fetch 对账后幂等重试 | 失败方事件 + 远端 main 对账日志 + 分支/Worktree 数为零的核查记录 |
| 多端并发 Claim 冲突 | 服务端按执行者 ID + Claim Token 排他，返回 `TaskAlreadyClaimed`/`MainAdvancedConflict`，失败方刷新并重选 | 双 Clone 冲突视图与 Git push 日志 |
| `cleanup-pending` | 默认阻塞同一执行者下一 Claim（例外须审批留审计） | Claim 拒绝日志与审批记录 |
| 受保护分支直推可行性未验证 | I3/I7 前真实远端实测并补受控例外 ADR 前维持 `BLOCKED/NOT_TESTED`；本地 bare remote Contract-POC 仅策略契约验证 PASS | 真实远端实测报告与 ADR |

---

## 5. 非功能要求

1. **可用性：** 操作路径和信息层级符合 Workbench 一致性；关键动作有明确反馈。
2. **性能：** 指标口径、分子/分母、统计窗口、排除条件与采集点统一执行 `04_Global_Specs/Global_Performance_Metrics_v1.0.md`（GPM）§6「08 Workspace & Git」行与 §3 指标 **`PM-08-01～09`**；**仅冻结口径，全部数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS**（XDR-23）。分页/虚拟滚动、耗时操作异步化、实时事件节流/批处理仅为降级策略，不构成数值承诺。
3. **可靠性：** 写操作幂等，状态可恢复，重复事件不重复执行；遵循 DSM §0.2 与 §4 关键时序链。
4. **安全：** 最小权限、敏感字段脱敏、路径/命令范围校验、审批和审计；遵循 PM §2–§4 与 GFD §2.1 Schema 禁令。
5. **兼容性：** 对外部 Host/OS/版本能力以真实兼容矩阵为准；能力与证据双轴状态统一按 GFD §1.2–§1.3（15 项能力字典）与 DSM §1.1 标注，原型模拟 `UNSUPPORTED`，Contract-POC 仅策略契约验证 PASS。
6. **可观测性：** 错误带有可关联的 Request/Correlation/Resource ID；支持诊断但不泄露私有内容。
7. **可测试性：** UI、领域服务、运行时 Adapter 和真实客户端操作均有测试层级；关键 P0 以 §6.2 可执行用例与 `E2E:7` 15 项证据字段验收，当前 `NOT_TESTED/BLOCKED`，**PASS = 0**。

**本模块特有补充：** §3.8 PM-08-01～09；**删除 D.4 草案「窗口 30 天」「p50/p95」占位数值**，全部性能数值、S1–S6 未冻结权限格与 `NF-15/NF-16` 转换 `NOT_FROZEN（待 I0 设备基线实测）`；本地 bare remote Contract-POC 数据不得计入真实远端 Claim/Worktree 指标，I0 前不得标 PASS。

---

## 6. 验收标准与测试场景

### 6.1 模块准入/退出标准

- 每条 P0 需求都映射至少一个可重复执行、含明确输入与断言的测试场景（§6.2）。
- 关键流程在真实桌面客户端与**真实托管远端**操作，绑定 `E2E:7` 15 项证据字段；不以截图、静态页面、Mock、原型模拟或本地 bare remote Contract-POC 代替真实能力 PASS。
- `ARCH §17`（`ARCH:1139`）门槛与 Orca 40 位 SHA 未锁定前，真实远端 Git Claim/Worktree/保护分支直推维持 `BLOCKED/NOT_TESTED`，**PASS = 0**；Contract-POC 仅「策略契约验证 PASS」。
- 故障、恢复、并发（双 Clone Claim）、清理阻塞与权限边界至少各有一条负向测试，对照 DSM §5、PM §6、GPM §5 与 GFD §2。
- 性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS。

### 6.2 可执行验收场景（G0.3 替换）

> **废弃声明：** 原 §6.2 的 10 条模板伪验收（`<模块>-AT` 01–10 族）无输入数据、无具体桌面客户端步骤、无字段/状态/事件断言、无服务端与运行时证据形态、无负向分支、无 `E2E:7` 字段绑定，**全部作废**，不得作为任何验收、冻结或放行依据（`Decision_Record_v1.0.md` S2-13、`Acceptance_Cases_Replacement_v1.0.md` §1）。以下逐条替换自 `Acceptance_Cases_Replacement_v1.0.md` §2 本模块用例（XDR-05/06/17）。
>
> **统一口径：** 每条用例须在真实桌面客户端执行并绑定 `E2E:7` 15 项证据字段（场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID），缺任一项不得标 PASS。全部条目能力状态 `Not Tested`、证据状态 `NOT_TESTED` 或 `BLOCKED`（依赖未解锁），**PASS = 0**；原型模拟 `UNSUPPORTED`，Contract-POC 仅「策略契约验证 PASS」，Orca 40 位 SHA 与 `ARCH §17` 门槛前真实集成 `BLOCKED/NOT_TESTED`。

- 废弃：`08_Workspace_and_Git_PRD_v1.0.md:226–258` 原 `WS-AT` 01–10 模板伪验收族（已全部作废）；替换来源：Review_08 §C.1 WS-TC-01–28（L142–171）、§C.2 WS-TC-B01–B05（L175–183）；模块负向基线：`NR-08 / NR-09 / NR-16 / PERM-NEG-12`，负向全集见 §4。
- 备注：全部要求真实桌面客户端 + 真实远端 Git；本地 bare remote Contract-POC 仅策略契约验证 PASS，受保护分支直推可行性在 ARCH:1139 门槛前 `BLOCKED`（XDR-05/S2 关注项 2）。
| 用例 ID（来源定位） | 需求 ID | 真实桌面客户端步骤 / 输入数据 | 预期结果 | 服务端与运行时证据形态（绑定 E2E:7） | 负向用例（对照 §4） | 关联 E2E 编号 | 能力状态 / 证据状态 |
|---|---|---|---|---|---|---|---|
| `WS-TC-01` (`Review_08`:144) | `PROJ-001` | 项目上下文→新建 Project「T-PRJ」填名称/组织/描述→保存→刷新并重启客户端→编辑→先移除活动 Work Item 后归档；另在存在活动 Work Item 时尝试归档 | 持久化且重启可见；详情事件历史可查；有活动 Work Item 时归档被拒并给出阻断原因（M-01） | 持久化且重启可见；详情事件历史可查；有活动 Work Item 时归档被拒并给出阻断原因（M-01）；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-02` (`Review_08`:145) | `PROJ-002` | 项目详情→Repository 绑定→添加 2 个真实 Git 远端并设默认分支 main、认证方式引用→保存→刷新/重启→断开其中一个远端后重查健康状态 | 2 条绑定持久化；`git ls-remote` 输出与远端 URL 一致；健康状态与失效原因可见；无明文密钥 | 2 条绑定持久化；`git ls-remote` 输出与远端 URL 一致；健康状态与失效原因可见；无明文密钥；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-03` (`Review_08`:146) | `PROJ-003` | 打开 Project Workspace 概览→逐一进入 Work Items/Repository/迭代/产物/团队执行情况→与 02 看板、03 团队、10 知识条目比对→刷新重启 | 各区数据经稳定 ID 引用上游模块且一致；无重复权威对象；无权限项显示受限引用 | 各区数据经稳定 ID 引用上游模块且一致；无重复权威对象；无权限项显示受限引用；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-04` (`Review_08`:147) | `PROJ-004` | 同一 Project 下创建普通目录 Workspace 与 Git Worktree 各一→列表/详情查看类型→对普通目录尝试 Worktree 清理命令 | 两类对象独立 ID、类型枚举区分；对普通目录执行 Git Worktree 清理被拒并有明确提示 | 两类对象独立 ID、类型枚举区分；对普通目录执行 Git Worktree 清理被拒并有明确提示；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-05` (`Review_08`:148) | `PROJ-005` | 触发一次真实 Attempt 创建 Workspace→详情读取类型、路径、Repository、Branch、Base SHA、Attempt、创建者、生命周期、占用→执行 `git -C <path> rev-parse HEAD` 与 06 Attempt 记录比对 | 字段与数据库/领域事件一致；Base SHA 与 Claim 选定基线 SHA 及 `HEAD` 一致；Attempt ID 与 06 一致 | 字段与数据库/领域事件一致；Base SHA 与 Claim 选定基线 SHA 及 `HEAD` 一致；Attempt ID 与 06 一致；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-06` (`Review_08`:149) | `PROJ-006` | 同一 Work Item 并发启动两个真实 Agent/节点 Attempt→查看两个 Workspace 路径与 `git worktree list --porcelain`→两侧并行写不同文件 | 2 个独立 Worktree 路径与 Attempt ID；无共享可写目录；文件互不污染（E2E-08） | 2 个独立 Worktree 路径与 Attempt ID；无共享可写目录；文件互不污染（E2E-08）；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-07` (`Review_08`:150) | `PROJ-007` | 触发 Worktree 创建→期间切换项目/新建 Tab 并继续操作→观察进度事件→完成后删除→用同一 Command ID 重复提交创建/删除 | 异步任务 ID 与进度事件可见；客户端不阻塞；幂等返回同一结果；失败注入后展示重试入口 | 异步任务 ID 与进度事件可见；客户端不阻塞；幂等返回同一结果；失败注入后展示重试入口；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-08` (`Review_08`:151) | `PROJ-008` | 分别在 Worktree 中制造未合并提交、未提交脏文件、占用进程→逐一触发清理→消除风险后再次清理 | 三次分别被拦截并给出错误码/审计事件；风险消除后 `git worktree remove` 成功且分支清理完成 | 三次分别被拦截并给出错误码/审计事件；风险消除后 `git worktree remove` 成功且分支清理完成；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-09` (`Review_08`:152) | `PROJ-009` | 在主检出放置 `.env` 与凭证类 ignored 文件→创建 Worktree→比对文件清单与哈希→配置白名单后再次创建并核对 | 默认新 Workspace 不含 `.env`/凭证；白名单仅物化指定文件；日志/事件不含密钥 | 默认新 Workspace 不含 `.env`/凭证；白名单仅物化指定文件；日志/事件不含密钥；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-10` (`Review_08`:153) | `GIT-001 → WS-GIT-001` | 客户端 A 本地 main 落后 remote main 一提交时点击领取 Task→观察拦截→fetch 同步后再领取 | 落后时 Claim 被拒并提示同步；fetch 事件记录；本地 HEAD 与 remote main SHA 一致后才进入 Claim；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 落后时 Claim 被拒并提示同步；fetch 事件记录；本地 HEAD 与 remote main SHA 一致后才进入 Claim；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-11` (`Review_08`:154) | `GIT-002 → WS-GIT-002` | 在远端注入 pre-receive 拒绝钩子模拟 Claim 推送失败→点击领取→检查远端 main、本地分支/Worktree 与业务状态 | 远端 main 无 Claimed 提交；本地无 Feature Branch/Worktree；业务状态非 Claimed；记录 `Needs Reconcile` 与可重试入口（140）；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 远端 main 无 Claimed 提交；本地无 Feature Branch/Worktree；业务状态非 Claimed；记录 `Needs Reconcile` 与可重试入口（140）；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-12` (`Review_08`:155) | `GIT-003 → WS-GIT-003` | 两个独立 Clone + 两个真实 Maestro 客户端从同一 main SHA 同时领取同一 Task→观察非快进拒绝→刷新失败方 | 仅一方 `RemoteMainClaimedPushed`；失败方 non-fast-forward 日志与冲突视图可见；失败方分支/Worktree 数 0（E2E-13）；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 仅一方 `RemoteMainClaimedPushed`；失败方 non-fast-forward 日志与冲突视图可见；失败方分支/Worktree 数 0（E2E-13）；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-13（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-13` (`Review_08`:156) | `GIT-004 → WS-GIT-004` | Claim 推送成功前检查分支/Worktree 不存在→成功后立即检查创建结果与关联字段 | Claim 成功后才有 Branch/Worktree；记录 Task ID、执行者、Base SHA、Attempt ID；命名含稳定 Task/Work Item 标识；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | Claim 成功后才有 Branch/Worktree；记录 Task ID、执行者、Base SHA、Attempt ID；命名含稳定 Task/Work Item 标识；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-14` (`Review_08`:157) | `GIT-005 → WS-GIT-005` | 在开发 Worktree 提交→真实客户端触发自测、独立审查、自动化测试、真实桌面客户端操作验证→绑定 SHA/构建 ID；故意使自动化测试失败并记录 | 四类报告均绑定 head SHA 与 Build ID；任一失败即阻断合并；Agent 自报成功不视为 PASS；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 四类报告均绑定 head SHA 与 Build ID；任一失败即阻断合并；Agent 自报成功不视为 PASS；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-15` (`Review_08`:158) | `GIT-006 → WS-GIT-006` | 审查未通过/测试 BLOCKED 时点击合并 main→观察拒绝→全部 PASS 后再次合并 | 门禁未过被拒并保留未完成态；消费 09 `QualityGatePassed` 后合并成功并生成 merge commit SHA；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 门禁未过被拒并保留未完成态；消费 09 `QualityGatePassed` 后合并成功并生成 merge commit SHA；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-16` (`Review_08`:159) | `GIT-007 → WS-GIT-007` | 合并完成后、推送 Completed 前在另一端刷新核对状态→在 main 标记 Completed 并推送→核对远端 main 状态与 Git 历史 | 远端 main 出现 Completed 状态与对应提交；事件时间戳满足 merge < completed push；业务状态由 02 按事件更新；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 远端 main 出现 Completed 状态与对应提交；事件时间戳满足 merge < completed push；业务状态由 02 按事件更新；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-17` (`Review_08`:160) | `GIT-008 → WS-GIT-008` | Completed 推送成功后清理 Worktree/分支；注入进程占用导致清理失败→检查 `cleanup-pending`→消除占用后重试 | 合并/完成同步/清理三条独立日志；失败进入 `cleanup-pending` 不伪装成功；重试后 `git worktree list`/`git branch` 无残留；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 合并/完成同步/清理三条独立日志；失败进入 `cleanup-pending` 不伪装成功；重试后 `git worktree list`/`git branch` 无残留；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-18` (`Review_08`:161) | `GIT-009 → WS-GIT-009` | 执行者 A 领取 Task1 且未合并/未清理→真实客户端尝试领取 Task2；随后按裁决验证不同执行者 B 的领取行为 | 服务端拒绝 A 领取下一 Task 并给出未完成项原因；UI 禁用入口；Claim Record 查询可证排他；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 服务端拒绝 A 领取下一 Task 并给出未完成项原因；UI 禁用入口；Claim Record 查询可证排他；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-19` (`Review_08`:162) | `GIT-010 → WS-GIT-010` | 完整执行一个 Task 生命周期→在 Git 操作记录/冲突视图按 Task ID 查询→逐项核对领取、分支、提交、合并、完成、清理 | 记录按时间完整、含 SHA/执行者/结果/时间；Correlation ID 串联；可按 Task ID 还原全过程；XDR-17/S1-5：GIT-* → WS-GIT-*，08 唯一主责 | 记录按时间完整、含 SHA/执行者/结果/时间；Correlation ID 串联；可按 Task ID 还原全过程；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-20` (`Review_08`:163) | `WS-REQ-001` | 同 WS-TC-02，追加仓库健康检查（不可达/凭证失效）→刷新重启 | 绑定字段（默认分支、远程 URL、认证方式引用、有效/健康状态）持久化；失效原因可查且不含密钥 | 绑定字段（默认分支、远程 URL、认证方式引用、有效/健康状态）持久化；失效原因可查且不含密钥；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；PERM-NEG-07：未发布/无权限知识拒绝检索引用，不泄露标题路径片段；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-21` (`Review_08`:164) | `WS-REQ-002` | 同 WS-TC-05，追加创建第二个 Attempt 占用同一 Workspace→查看占用变化 | 类型、路径、Repository、Branch、Base SHA、Attempt、创建者、生命周期状态、占用情况均可见且随事件更新 | 类型、路径、Repository、Branch、Base SHA、Attempt、创建者、生命周期状态、占用情况均可见且随事件更新；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-22` (`Review_08`:165) | `WS-REQ-003` | 同 WS-TC-07，追加创建过程中取消与失败注入→按幂等键重试 | 进度/取消/失败/重试四态可查；幂等键生效；无孤儿目录或残留分支 | 进度/取消/失败/重试四态可查；幂等键生效；无孤儿目录或残留分支；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-13 / PM-NEG-04 / XDR-23：无 E2E:7 真实证据不得 PASS，性能数值 NOT_FROZEN；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-23` (`Review_08`:166) | `WS-REQ-004` | 同 WS-TC-10，追加「main 主检出存在未提交修改」场景→尝试 Claim | clean 校验失败并定位脏工作树；远端 main 未被修改；不创建分支 | clean 校验失败并定位脏工作树；远端 main 未被修改；不创建分支；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-24` (`Review_08`:167) | `WS-REQ-005` | 同 WS-TC-11，逐项核对 Claim Record 的任务标识、执行者、时间、基线 SHA、状态与推送失败对账结果 | 五类字段齐备；失败时本地不置权威 Claimed、标记待协调或回滚、不建分支；fetch 对账后可重试 | 五类字段齐备；失败时本地不置权威 Claimed、标记待协调或回滚、不建分支；fetch 对账后可重试；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-25` (`Review_08`:168) | `WS-REQ-006` | 配置命名模板含稳定 Task/Work Item ID（并按 B-06 含 Attempt ID）→领取两个不同 Task→检查 Branch/Worktree 名 | 名称唯一且含规定 ID；同名冲突被拒；配置变更不影响已创建分支 | 名称唯一且含规定 ID；同名冲突被拒；配置变更不影响已创建分支；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-26` (`Review_08`:169) | `WS-REQ-007` | 合并前在远端 main 制造新提交→触发合并检查；分别注入审查未通过、测试失败、合并冲突→逐一核对 | 合并前验证最新 main 并给出冲突定位；三类失败均保持未完成态并提供修复入口 | 合并前验证最新 main 并给出冲突定位；三类失败均保持未完成态并提供修复入口；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-27` (`Review_08`:170) | `WS-REQ-008` | 依次注入合并失败、Completed 推送失败、清理失败→逐步恢复直至完成 | 三步骤独立记录与独立恢复操作；任一步失败不伪装整体成功；最终状态与远端一致 | 三步骤独立记录与独立恢复操作；任一步失败不伪装整体成功；最终状态与远端一致；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `WS-TC-28` (`Review_08`:171) | `WS-REQ-009` | 按 WS-TC-12 制造双端竞态→打开 Git 操作日志与多端 Claim 冲突视图→还原两个客户端过程 | 两端推送时间、SHA、错误码与胜出方可还原；失败方本地 non-fast-forward 事件也被采集；视图不泄露凭证 | 两端推送时间、SHA、错误码与胜出方可还原；失败方本地 non-fast-forward 事件也被采集；视图不泄露凭证；E2E:7 全字段按 §C 统一前提记录（真实远端 Git，禁本地 bare POC） | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `**WS-TC-B01**` (`Review_08`:177) | `Blocker 专项：B-02/B-05、`L0-D14`、`E2E-13`` | 两个独立设备/Clone + 两个真实 Maestro 客户端连接**真实远端 Git 仓库**（非本地 bare POC），从同一 main commit 同时领取同一 Task | 仅一个 `RemoteMainClaimedPushed` 成功；远端 main 仅一条 Claimed 提交；胜出方创建 Branch/Worktree；失败方遇 non-fast-forward、分支/Worktree 数为 0；Conflict View 可还原竞态 | 仅一个 `RemoteMainClaimedPushed` 成功；远端 main 仅一条 Claimed 提交；胜出方创建 Branch/Worktree；失败方遇 non-fast-forward、分支/Worktree 数为 0；Conflict View 可还原竞态；真实远端 Git + 两独立 Clone/客户端证据，非 Contract-POC | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-13（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `**WS-TC-B02**` (`Review_08`:178) | `Blocker 专项：B-05/B-07、`E2E-14`` | 在 Claim push、merge、Completed push、cleanup 四点逐一注入失败（远端 pre-receive hook / 断网 / 进程占用），每步记录状态后恢复继续 | 严格顺序 `claim_push < branch_create < merge < completed_push < cleanup`；不跳步、不把本地状态当远端成功；每步均有恢复入口与审计事件 | 严格顺序 `claim_push < branch_create < merge < completed_push < cleanup`；不跳步、不把本地状态当远端成功；每步均有恢复入口与审计事件；真实远端 Git + 两独立 Clone/客户端证据，非 Contract-POC | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-14（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `**WS-TC-B03**` (`Review_08`:179) | `Blocker 专项：B-05、`GIT-003` 消歧` | 两客户端从同一 main SHA 同时领取**不同** Task A 与 Task B | 落后方收到「main 已前进」而非「任务已被领取」；fetch/rebase 后重试成功；A、B 均 Claimed 且各得独立 Worktree，无任务被误杀 | 落后方收到「main 已前进」而非「任务已被领取」；fetch/rebase 后重试成功；A、B 均 Claimed 且各得独立 Worktree，无任务被误杀；真实远端 Git + 两独立 Clone/客户端证据，非 Contract-POC | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-08、E2E-13、E2E-14（模块族映射，Updated_Traceability_Matrix §4.2） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `**WS-TC-B04**` (`Review_08`:180) | `Blocker 专项：B-07、`L0-D12`、`E2E-16`` | Agent 自报成功但 09 测试失败→尝试合并；修复后测试 PASS 但 Business Acceptance=Pending→检查 Completed/Delivered 状态；接受后再完成 | 测试失败阻止合并；质量通过但接受未完成时 Work Item 不进入 Delivered；Execution Outcome / Quality Result / Business Acceptance 分别记录 | 测试失败阻止合并；质量通过但接受未完成时 Work Item 不进入 Delivered；Execution Outcome / Quality Result / Business Acceptance 分别记录；真实远端 Git + 两独立 Clone/客户端证据，非 Contract-POC | NR-05 / NR-09 / PERM-NEG-13：Agent 自报成功不得写 qualityResult/businessAcceptance 或触发合并；NR-01：非法状态转换返回 INVALID_STATE_TRANSITION，普通文本不改业务状态；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-16（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
| `**WS-TC-B05**` (`Review_08`:181) | `Blocker 专项：B-03、`L0:378`、`E2E-18`` | 用 Read-only/Observer 尝试绑定仓库、Claim、merge、cleanup；用 AI Employee 最小权限快照尝试越权 Git push/merge/cleanup；检查日志与诊断包 | 越权操作在执行端被拒并留审计；高风险动作按审批策略等待 Approval；Token/凭证不出现在日志、事件、冲突视图或 Artifact | 越权操作在执行端被拒并留审计；高风险动作按审批策略等待 Approval；Token/凭证不出现在日志、事件、冲突视图或 Artifact；真实远端 Git + 两独立 Clone/客户端证据，非 Contract-POC | NR-08 / NR-16 / PERM-NEG-12：推送失败/Unknown 不得置 Claimed 或建分支；禁 bare remote POC；PERM-NEG-10 / PERM-NEG-16 / NR-01：服务端纵深拒绝越权，UI 隐藏不算权限校验；NR-13：无 E2E:7 真实证据不得 PASS。[负向全集 §4，模块基线 NR-08 / NR-09 / NR-16 / PERM-NEG-12] | E2E-18（模块族：E2E-08、E2E-13、E2E-14） | 能力 Not Tested / 证据 NOT_TESTED；**PASS=0** |
## 7. 需求优先级与路线图映射

- **P0：** 进入第一阶段 I0–I8 的 MVP 必需能力；功能可以按迭代分阶段交付，但不可删除其闭环。
- **P1：** MVP 后增强，按 I9–I12 的依赖和价值排序。
- **P2：** 暂不纳入当前承诺；必须单独评审，不得隐式加入迭代范围。

模块实现顺序以 L0 及《两阶段产品迭代规划》为准。模块 PRD 描述完整目标能力，迭代计划决定交付阶段，不能因为某项能力排在 P1 就从模块设计中遗漏。

**双维度映射（XDR-22）：** 产品 `P0/P1` 与架构实施阶段 `P0-A/B/C、P1、P2` 属不同维度，映射以 `02_Traceability_and_Acceptance` 追踪矩阵为准；远程 Runtime 维持产品 P1/I12、架构 P2、不入 MVP 门禁。G0.3 新增/改名 PROPOSED 需求须经产品评审冻结后方可计入 MVP 通过率。

**本模块分期要点：** I3/I7 交付真实远端 `RemoteMainClaimedPushed` 权威链、Task 级 Feature Branch + Attempt 隔离 Worktree 与受保护分支实测例外 ADR；I8 取证 E2E-13/14 与 cleanup-pending 阻塞；I12 交付 P1 容器化/远程 Workspace Provider。
## 8. 与其他模块的边界和依赖

| 上游/协作模块 | 本模块使用的能力 | 本模块向对方提供 |
|---|---|---|
| L0 / 全局领域服务 | 身份、权限、对象 ID、事件契约（GFD / DSM / PM / GPM） | O-44～O-50 与 `WS-GIT-001–010` 唯一 Git 原子操作 |
| 02 Work Center（协作，L0-D14 主责 08 / 协作 02） | Work Task 上下文并消费 `RemoteMainClaimedPushed`/`RemoteMainCompletedPushed`；02 仅持 `WC-CLAIM-001–006` 业务状态约束，不拥有 Git 原子操作 | 远端 main Claim 权威链、失败 `Needs Reconcile` 对账与远端同步事件 |
| 06 Agent Execution | `attemptId` 用于后续/并行 Attempt 独立 Worktree 命名，`NodeRun` 上下文用于隔离校验 | Task 级 Feature Branch + 首个 Attempt 隔离 Worktree、工作目录权限与凭证隔离 |
| 09 Quality | 消费 `QualityGatePassed`/`BusinessAcceptanceApproved`（Agent 自报无效） | 合并门禁所需的 Commit/HEAD SHA 与真实客户端验证证据 |
| 11 Settings | 高风险动作审批策略、密钥引用 ID 与保留策略 | Git Operation Record、Claim/Completed 推送与清理事件（供审计与只读通知订阅） |

实际依赖按模块职责裁剪；表格仅列唯一权威与协作边界，不代表每个模块必须直接依赖全部模块。

---

## 9. 待评审问题与冻结要求

1. **冻结口径与未冻结项：** GFD O-44～O-50、DSM §1.6/§3.5 SM-20/SM-21、PM §7 S1–S6、GPM §3.8 PM-08-01～09 已按签署裁决收敛；`NF-15/NF-16` 转换、S1–S6 未冻结权限格与全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`，I0 前不得标 PASS；PROPOSED `WS-REQ-011–022` 待产品评审冻结。
2. **I3/I7 受保护分支实测门槛（签署关注项 2）：** 维持 L0-D14 remote main Claim 直推，受保护分支可行性须由架构在 I3/I7 前用真实托管远端实测并补受控例外 ADR；**禁止以本地 bare remote Contract-POC 代替**（`ARCH:1139`）。
3. **I0/I3/I7 实测缺口：** 真实桌面客户端 + 真实远端 Git 取证 `RemoteMainClaimedPushed` 唯一置 Claimed、失败/Unknown→`Needs Reconcile` 与零分支/Worktree 断言、双 Clone 并发冲突、fetch 对账与幂等重试、`cleanup-pending` 默认阻塞下一 Claim、分层 Worktree 粒度、main `Completed` 仅代码合并语义；PASS = 0。

**模块 PRD 结束。**
