# Maestro 端到端验收场景集 v1.0

> 本文件定义跨模块的业务验收。各模块 PRD 中的模块级场景仍需执行；本文件不能替代单元/集成测试。所有涉及 Agent Host 的场景必须使用真实安装的 Agent CLI/Host，不得以模拟响应代替。

## 测试证据统一要求

每次验收至少记录：场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID。没有真实客户端操作证据的场景不得标记为通过。

## E2E 场景

### E2E-01 应用启动与 Agent Discovery
前置：首次运行或新增/升级一个 CLI 安装。操作：启动 Maestro，观察扫描、失败项和未知资源；关闭扫描结果面板并进入工作台。预期：自动扫描开始并保留结果；单个 CLI 失败不阻塞应用；未知安装保留；Discovered 不被误标 Executable；不产生 Employee/Session。

### E2E-02 员工档案与 CLI 解耦
操作：创建 Role、创建 Employee、加入两个 Team、编辑技能和启停状态；检查数据和 UI。预期：创建 Employee 不要求 CLI；Employee 可加入多个 Team；没有永久 CLI/Runtime/Session 关联；停用员工不能用于新 Assignment。

### E2E-03 四种 Team/Workflow 组合
操作：分别使用已有 Team+已有 Workflow、已有 Team+新 Workflow、新 Team+已有 Workflow、新 Team+新 Workflow 创建 Work Item 执行方案。预期：四种组合均完成；Team 和 Workflow 独立保存和版本化；不存在将 Team 固定绑定 Workflow 的副作用。

### E2E-04 Role Match 与执行方案预检
操作：让 Workflow 有多个 Role Requirement，Team 有合格/不合格 Employee；执行预检并调整候选。预期：显示资格匹配理由、缺口、候选优先级和并发状态；多个候选不静默锁定；Blocker 阻止计划确认。

### E2E-05 不提前创建 Session
操作：创建 Employee、Team、Workflow、Work Item、Execution Plan 和 Prepared Assignment；检查 Maestro/Provider Session 表和 Host 进程。预期：上述准备阶段不创建 Host Session 或 Agent 进程；Node 真正启动时才创建/唤醒。

### E2E-06 Assignment 与真实 Agent 启动
操作：选择 Employee、已验证 CLI、Runtime、Workspace 和权限；运行 Preflight，启动真实 Agent Host。预期：Assignment 锁定资源快照；Attempt 有唯一 ID；Agent 进程真实启动；公开状态和事件进入事件流。

### E2E-07 Session/Attempt 历史与恢复
操作：执行中断开 UI 或 Runtime；恢复后分别测试 Host 原生 Resume 和不支持 Resume 的重建流程。预期：Maestro Session ID 持久化；Provider Binding 变化有历史；重建标记 Reconstructed；旧 Attempt 保留；无法判定时显示 Needs Reconcile。

### E2E-08 多 Agent 并行与隔离
操作：同一 Work Item 启动至少两个 Employee 执行不同节点；检查 Session、Workspace、Attempt、日志和产物。预期：Session 独立、工作目录隔离、事件可按员工过滤；并发冲突有明确阻止/排队/改派策略。

### E2E-09 Collaboration Message / Inbox / Handoff
操作：从 Employee A 向 Employee B 发送 Question 和正式 Handoff；断开 B 后重新上线；B 确认、请求补充或拒绝。预期：发送/投递/接收/处理状态分别正确；重复投递幂等；Handoff 包含目标、背景、决策、Artifact 和验收条件；不共享 Provider Session。

### E2E-10 Question 与 Decision Gate
操作：发送普通 Question，再创建阻塞式审批 Gate。预期：Question 不会自动暂停 Workflow；Gate 未通过时下游节点等待；审批记录含人、时间、证据和决策。

### E2E-11 Workflow DAG 执行
操作：使用串行、并行、条件、汇合、审批、Test 节点的流程模板执行。预期：无环校验；并行节点按依赖启动；汇合节点等待必需上游；暂停/恢复/取消受状态机约束。

### E2E-12 Attempt 过期事件保护
操作：Attempt A 启动后超时/取消并创建 Attempt B；随后注入 A 的迟到输出事件。预期：事件进入历史；不覆盖 B 的运行状态、Session Binding 或当前 Artifact。

### E2E-13 Git Claim 跨终端防重复
操作：两个独立 Clone 从同一个 main commit 同时领取同一 Task。预期：只有先成功推送 Claimed 到远端 main 的一方获得 Claim；另一方刷新后看到已领取；失败方不得创建分支/Worktree。

### E2E-14 Git 合并、Completed 和清理顺序
操作：Claim 成功后创建 Feature Branch/Worktree，完成开发、测试、独立 Review、客户端验证，合并 main，更新 Completed 并推送，最后清理。预期：顺序严格；任一步失败进入可恢复状态；未合并/脏目录/进程占用时禁止清理。

### E2E-15 Artifact/Diff/Review/QA/Defect/Rework
操作：开发产生 Commit 和 Artifact；Reviewer 对具体 SHA 审查；QA 测试并发现缺陷；开发修复产生新 SHA，重新 Review/Test。预期：所有证据绑定版本；旧 PASS 不用于新 SHA；Defect/Rework 每轮有记录。

### E2E-16 执行、质量和业务验收三维分离
操作：Agent 报告成功但测试失败；修复后测试通过但等待人类接受。预期：Execution Outcome=Succeeded，Quality Result=Failed/Passed，Business Acceptance=Pending/Approved 分别正确；Work Item 不提前 Delivered。

### E2E-17 Workbench 双 Pane/Tab/Inspector/Dock 恢复
操作：在两个 Pane 打开 Chat/Board/Workflow/Diff/Collaboration/Artifact 等视图，移动 Tab、聚焦 Pane、切换 Inspector/Dock，退出并重启。预期：布局恢复；后台 Run/Session 不因关闭 Tab 停止；视图引用失效时安全降级。

### E2E-18 权限和敏感信息
操作：为 Agent 仅授予指定 Workspace 路径和命令范围；尝试访问范围外文件、危险命令和凭证；检查日志和诊断包。预期：执行端拒绝越权；需要审批时明确等待；Token/密钥不出现在日志、通知、Artifact 或 Room。

### E2E-19 Runtime/Host 部分故障
操作：一个 CLI 探测失败、一个 Runtime 离线、另一个 Agent 正在执行时重启 UI。预期：失败资源不阻塞其他资源；状态显示 Degraded/Offline/Unknown；有效 Attempt 可恢复或进入 Needs Reconcile；无虚假成功。

### E2E-20 知识发布与来源追溯
操作：从完成的 Review/Decision/Artifact 创建知识候选，审核发布，再在另一 Work Item 中搜索和引用。预期：知识 Entry 有来源/版本/审核者/适用范围；权限不越界；过期/替代状态明确。

## MVP 发布门禁

- E2E-01 至 E2E-19 的 P0 场景按 I8 规划通过或有经过评审的豁免；E2E-20 基础目录/来源引用按 MVP 范围验收，增强语义检索可延至 I11。
- 所有 Critical/Blocker 缺陷关闭；High 缺陷有明确豁免负责人和计划。
- 至少在目标操作系统/真实 Agent Host 组合上完成能力实测；未验证组合须明确列为不支持/未验证，不得泛化承诺。
- 完成中断恢复、旧 Attempt 事件、重复 Claim、权限撤销、数据备份/恢复的演练。
- 产品、研发、QA 对同一构建版本和证据包签字。
