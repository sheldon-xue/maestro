# Maestro 产品总需求 PRD（L0）

**文档版本：** v1.0  
**状态：** 产品基线候选版（待产品评审冻结）  
**编制日期：** 2027-01-01  
**产品形态：** Local-first Desktop Application + Background Runtime/Daemon  
**交互基线：** Maestro Workbench v2（现有 HTML 原型）  
**下游文档：** 11 份 L1 模块详细 PRD、需求追踪矩阵、验收场景集

---

## 0. 文档目的、层级和权威性

本文件是 Maestro 产品需求体系的 **L0 总需求基线**，负责回答：Maestro 是什么、服务谁、负责什么、不负责什么、以哪些业务对象组织工作、工作如何从需求走向交付、11 个产品模块如何分工，以及各模块之间必须遵守哪些统一规则。L0 不重复写每个页面的全部字段与操作细节；这些内容由 L1 模块 PRD 负责。

文档体系采用以下层级：

| 层级 | 文档 | 主要职责 | 变更约束 |
|---|---|---|---|
| L0 | 产品总需求 PRD | 产品边界、业务模型、统一规则、信息架构、模块边界、全局流程、NFR | 变更核心概念/模块职责须更新本文件和追踪矩阵 |
| L1 | 11 份模块详细 PRD | 模块功能、页面、字段、交互、状态、异常、权限、验收 | 不得违反 L0 的领域规则；冲突时提出 L0 决策请求 |
| L2 | I0–I12 迭代需求与任务计划 | 哪些能力在哪个迭代实现、依赖、任务和交付顺序 | 不得把未完成需求误写为已交付 |
| L3 | 需求追踪与验收 | Requirement → Module → Iteration → Task → Test → Evidence | P0 需求必须端到端可追踪 |

**需求、设计、实现状态严格分离：** PRD 定义目标产品，不表示现有代码已实现。现有 Workbench HTML 是交互基线，不是产品能力上限，也不等同生产实现。原型中的静态数据、模拟 CLI 扫描、模拟 Agent 回复、模拟终端和 Toast 均不得作为真实能力验收证据。

### 0.1 输入基线与冲突处理

本版综合以下项目材料：

1. 《Maestro AI Software Organization 产品设计总纲》：产品定位、对象边界、关键业务流程、交互原则、研发治理。
2. 《Maestro AI Software Organization 两阶段产品迭代规划》：I0–I12 路线、MVP 验收、跨设备 Git 领取和 DoD。
3. 《Maestro Technical Solution Architecture v2.0》：Runtime、Adapter、Session/Attempt、Workspace/Git、事件和 Workbench 架构边界。
4. `maestro_workbench_prototype_v2.html`：7 个一级入口、全局应用壳、Workspace Tree、双 Pane、Tab、Inspector、Bottom Dock 的现有交互基线。
5. 既有 PRD v1.1：功能需求编号和验收表达可继承，但其“原型缺口”标记不作为最终产品需求目录。

决策优先级：用户已明确的产品决策 > 本 L0 的统一业务规则 > L1 模块详细设计 > 旧文档中的暂定描述 > 原型演示数据。若技术架构与产品规则冲突，应通过 ADR 处理，不得为了迁就当前实现而静默改变产品概念。

---

# 1. 产品定义与愿景

## 1.1 一句话定义

**Maestro 是一个本地优先的 AI Software Organization Operating System：以软件需求/工作项为中心，管理 AI 数字员工、可复用团队和工作流，连接本机 Agent CLI/Host，调度多 Agent 协作执行，并对执行过程、产物、质量和交付进行持续追踪与治理。**

Maestro 不只是 Agent 启动器、会话聚合器或工作流画布。它提供一套完整的软件交付组织运行模型，使用户能够像管理一支真实研发团队一样配置角色、员工、团队、流程和执行资源。

## 1.2 产品愿景

用户提出一个需求，Maestro 帮助其把需求组织成可执行工作：选择或创建 Team 与 Workflow，确定每个流程节点的执行者和本机 Agent 资源，运行中进行协作、交接、审查、测试、返工和审批，最终以可追溯证据完成交付。用户可以随时查看谁在做什么、做到了哪里、产出了什么、为什么阻塞，以及如何恢复。

## 1.3 核心价值

| 价值 | 对用户的意义 | 产品支撑 |
|---|---|---|
| 组织化 | Agent 不再是零散工具，而是有职责、有能力边界的数字员工 | Role、Employee、Team |
| 需求驱动 | 以交付目标组织工作，而非先理解 CLI 或 Session | Project、Work Item、Execution Plan |
| 流程化 | 将研发方法固化为可以复用、版本化的 Workflow | Workflow Definition、Node、Run |
| 可执行 | 使用本机已有 Agent Host/CLI，Maestro 不重复实现模型能力 | Discovery、Adapter、Assignment、Runtime |
| 可协作 | 多员工各自独立执行，并通过结构化消息交接 | Session、Collaboration Room、Inbox、Handoff |
| 可观测 | 看见进度、公开活动、日志、事件、代码和产物 | Run、Attempt、Event、Artifact |
| 可恢复 | 中断后恢复原会话或重建上下文，不丢失任务历史 | Maestro Session、Host Binding、Checkpoint |
| 可验收 | 质量通过、人工接受和 Agent 自报完成分别管理 | Review、Test、Defect、Gate、Acceptance |

## 1.4 目标用户和核心使用场景

- **个人开发者/独立开发者：** 用多个本地 Agent 完成从需求到代码交付的完整闭环。
- **小型研发团队负责人：** 建立产品、架构、前后端、QA 等可复用 AI 团队。
- **Agent 重度用户：** 已安装多个 Agent CLI/客户端，希望统一发现、分配、管理与观察。
- **研发管理者：** 关注工作进展、责任边界、审批、质量证据和审计记录。

核心场景包括：需求分析和 PRD 评审、架构设计和任务拆解、前后端并行开发、QA 测试和缺陷返工、结构化 Agent 交接、人工审批、Git 并行协作、执行恢复和知识沉淀。

---

# 2. 产品能力边界

## 2.1 Maestro 必须负责

1. 组织空间、Human Member、Role、Employee、Team 及其版本/关系管理。
2. Project、Repository、Work Item、Work Task、优先级、依赖、状态和验收条件管理。
3. Workflow 模板、版本、节点、依赖、输入输出和运行实例管理。
4. 本机 Agent CLI/Host 的发现、识别、健康检查、能力探测、适配器选择和证据管理。
5. 当工作流节点进入 Ready 时，完成 Employee + Agent Installation + Runtime Node + Workspace + Permission 的本次执行分配。
6. 管理 Workflow Run、Node Run、Assignment、Attempt、Maestro Session、Host Session Binding 的状态和关联。
7. 向 Agent Host 派发任务、接收公开状态/工具/文件等活动事件、执行取消/恢复等受支持操作。
8. 多 Agent 协作空间、消息投递、Inbox、Question、Decision、Handoff 和人类审批。
9. Workspace、Git Worktree、分支、提交、Diff、Review、Test、Defect、Rework 和最终交付证据。
10. Artifact、知识资产、通知、操作审计、权限策略和可恢复记录。
11. 统一 Workbench 交互壳，将业务视图、会话和运行信息放在同一工作上下文中。

## 2.2 Maestro 不负责

- 不自行训练、托管或实现大模型推理，不替代 Agent Host 内部的模型能力。
- 不控制 ChatGPT、Cursor 等产品的网页 DOM，不依赖网页 UI 自动化；Agent 接入应通过本机客户端、CLI、ACP 或其他公开且允许的接口。
- 不绕过 Agent Host 的认证、权限和用户确认机制。
- 不承诺所有 Host/OS/版本都支持完全相同的能力；以逐项探测和实测证据为准。
- 不把 CLI、Runtime、Session 永久绑定到 Employee Profile。
- MVP 不以云端多租户 SaaS、远程集群调度、复杂企业组织架构或无边界自治为前提。

## 2.3 产品边界层次

| 层次 | Maestro 控制范围 | 外部依赖 |
|---|---|---|
| 组织与业务层 | 完全负责业务实体、状态、授权和追踪 | 无必须依赖 |
| 编排与调度层 | 负责定义、调度、分配、状态归一化和事件 | Workflow Runtime / Scheduler 可采用成熟引擎 |
| Agent 执行层 | 负责接入、启动请求、运行监控和资源隔离 | 本机 Agent CLI/Host/ACP/PTY |
| 工程执行层 | 管理 Workspace、Git、测试、Diff 和产物引用 | 本地 Git、构建工具、测试工具 |
| 模型推理层 | 不拥有，不重复实现 | 用户已有 Agent 产品及其模型服务 |

---

# 3. 产品设计原则（强约束）

1. **Work Item First：** 顶层业务入口是需求/工作项，用户可从需求选择或创建 Team 与 Workflow，不要求用户先配置 CLI、Session 或运行时对象。
2. **Role 与 Employee 分离：** Role 是可复用岗位定义；Employee 是长期数字员工身份；Employee 可具备多个 Role Qualification。
3. **Team 与 Workflow 解耦：** Team 表示“谁来做”，Workflow 表示“怎么做”；二者在某个 Work Item 的 Execution Plan 中组合。
4. **Team 服务于 Work Item，但可复用：** Team 不是某条 Workflow 的私有成员数组；同一 Team 可服务不同 Work Item/Workflow。
5. **Workflow 节点声明 Role，不固定员工：** 运行前根据 Team Member 的资格生成候选执行人映射。
6. **CLI 是 Runtime 资源：** Employee Profile 不绑定 CLI/Runtime/Session；仅在节点 Ready 后通过 Assignment 指定本次资源。
7. **执行方案不可变快照：** Work Item 开始执行后，保存当时的 Team/Workflow 版本和节点映射；修改模板不追溯影响正在运行的 Work Item。
8. **Session 按需创建：** 新建员工、Team、Workflow、Work Item 或 Prepared Assignment 均不得创建 Host Session；真正执行时才创建/唤醒。
9. **Maestro Session 与 Provider Session 分离：** Maestro 逻辑员工会话身份持久化，Host Session ID 是具体适配器绑定。
10. **Collaboration Room 与 Employee Session 分离：** Room 是工作项级协作空间；每个 Employee 保留自己的独立会话。
11. **Execution Attempt 追加历史：** 每次实际执行/重试/恢复形成独立记录；迟到事件不能覆盖新 Attempt。
12. **Execution Outcome、Quality Result、Business Acceptance 分离：** Agent 成功、测试通过和人类接受不能合并为单一 Completed。
13. **Daemon/持久化服务为运行事实来源：** 前端状态缓存不作为执行状态权威；应用重启后应可重建界面。
14. **隐私优先：** 展示 Host 提供的公开活动、工具、命令、文件变化；不采集私有推理链。
15. **本地优先、协议开放：** 不写死品牌名单；未知但可发现的 CLI 应保留记录并进入待适配状态。
16. **可操作、可验收：** Mock、静态 UI、单元测试不能替代真实桌面客户端操作验证。

---

# 4. 业务模型与核心对象

## 4.1 业务对象总览

| 对象 | 说明 | 生命周期 | 必须避免的混淆 |
|---|---|---|---|
| Organization | Maestro 组织/工作空间边界 | 长期 | 不负责直接执行 |
| Human Member | 使用 Maestro 的人类成员及权限 | 长期 | 不等于 AI Employee |
| Project | 软件产品/代码库/研发项目 | 长期 | 不等于 Work Item |
| Repository | 一个项目关联的 Git 仓库 | 长期 | 不等于 Workspace/Worktree |
| Role Definition | 岗位职责、技能、能力、输入输出和验收契约 | 可版本化 | 不等于 Employee |
| Employee Profile | 长期数字员工身份、技能、资格和并发策略 | 长期 | 不绑定 CLI、Team、Session |
| Team Definition / Member | 可复用团队及成员资格、优先级、主备关系 | 可版本化 | 不固定绑定 Workflow/CLI |
| Workflow Definition / Version | 可复用流程模板、节点、依赖和规则 | 可版本化 | 不包含具体员工和运行时状态 |
| Work Item | 一次需求、功能、Bug、技术改造或交付事项 | 有状态、可修订 | 不等于一次 Agent 执行 |
| Work Task | 面向交付的任务拆分/工作单元 | 任务生命周期 | 不等于 Node Run/Attempt |
| Execution Plan | 本次 Work Item 选用的 Team/Workflow 版本和员工映射快照 | 绑定 Work Item Revision | 不回写模板定义 |
| Workflow Run | 一次流程执行实例 | 运行时 | 不等于 Workflow Definition |
| Node Run | 某 Workflow Node 在某次 Run 中的执行实例 | 运行时 | 不等于 Work Task |
| Execution Assignment | 本次节点执行的员工、CLI、Runtime、Workspace、权限和上下文快照 | 节点级 | 不修改 Employee Profile |
| Execution Attempt | 一次实际启动、重试或恢复尝试 | 追加历史 | 不覆盖历史 Attempt |
| Maestro Session | Maestro 维护的员工逻辑会话身份 | 可持续维护 | 不等于 Provider Session |
| Provider Session Binding | 外部 Host 的 Session ID 与逻辑会话映射 | 随 Host 创建/恢复 | 不作为全局员工 ID |
| Runtime Node / Agent Installation | 机器/运行时和本机 Agent 安装实例 | 资源生命周期 | 不属于员工 |
| Workspace / Git Worktree | 执行目录与其 Git 检出关系 | 资源生命周期 | 两者不能合并为一个概念 |
| Collaboration Room | Work Item 范围的协作空间 | 工作项范围 | 不等于 Agent Chat Session |
| Inbox / Message / Handoff | 投递、确认、处理和结构化交接 | 追加记录 | 发送不等于确认/处理 |
| Artifact | 有类型、版本、来源和权限的成果/证据 | 持久化 | 不只是聊天附件 |
| Review / Test Run / Defect | 代码审查、测试执行和缺陷记录 | 追加历史 | 不等于 Agent 自报完成 |
| Decision Gate / Approval | 阻塞式决策/审批和证据 | 有状态、可审计 | 不等于普通消息 |
| Knowledge Entry | 经确认沉淀的规范、决策、经验和引用资产 | 可版本化/过期 | 不自动把全部聊天写成长期记忆 |
| Workspace Layout / Tab / Pane | 前端呈现状态和视图引用 | 可保存恢复 | 不拥有业务运行状态 |

## 4.2 关键关系

```mermaid
flowchart TB
 O[Organization] --> P[Project]
 P --> R[Repository]
 P --> WI[Work Item / Revision]
 ROLE[Role Definition] --> EMP[Employee Profile]
 EMP --> TM[Team Member]
 TEAM[Team Definition / Version] --> TM
 WF[Workflow Definition / Version] --> NODE[Workflow Node: Role Requirement]
 WI --> PLAN[Execution Plan Snapshot]
 TEAM --> PLAN
 WF --> PLAN
 PLAN --> WR[Workflow Run]
 WR --> NR[Node Run]
 NR --> ASG[Execution Assignment]
 ASG --> ATT[Execution Attempt]
 EMP --> ASG
 CLI[Agent Installation] --> ASG
 RT[Runtime Node] --> ASG
 ASG --> MS[Maestro Session]
 MS --> PB[Provider Session Binding]
 WI --> ROOM[Collaboration Room]
 ROOM --> MSG[Message / Inbox / Handoff / Gate]
 NR --> ART[Artifact / Review / Test / Defect]
 P --> WS[Workspace / Git Worktree]
```

## 4.3 Role、Employee、Team 规则

- Role 定义岗位职责和契约，不持有员工运行状态。
- Employee 是长期身份，保存名称、描述、技能、角色资格、启停状态和并发策略。
- Employee 可以加入多个 Team；Team Member 是成员关系而非新员工。
- Team Member 可配置团队内资格、排序、主备、可参与状态和容量，不可将 CLI 写入 Team Member。
- Team 保存版本快照，历史 Work Item 固定当时版本。

## 4.4 Workflow、Work Item、Execution Plan 规则

Workflow 节点使用 Role Requirement、输入/输出契约、验收规则、超时和失败策略描述步骤。Workflow Definition 不保存 Team ID、Employee ID、CLI ID。Team Definition 不固定 Workflow ID。Work Item 创建时支持四种组合：已有 Team + 已有 Workflow、已有 Team + 新 Workflow、新 Team + 已有 Workflow、新 Team + 新 Workflow。两类定义独立保存，之后才在 Execution Plan 中组合。

节点角色匹配只产生候选和解释，不得在多个候选时静默锁定某名员工。缺少角色覆盖、必要输入、运行资源或权限时，执行预检应指出具体阻塞节点。

## 4.5 CLI、Runtime 与 Assignment 规则

Maestro 打开后优先扫描本机 Agent CLI/Host；扫描用于填充 Runtime 资源池，不要求用户先配置组织。发现状态与可执行状态分离：`Discovered → Identified → Connected → Capability Detected → Verified → Executable`。能力按 Host × OS × 版本 × Adapter 单独记录，未知安装保留但标为待识别/待适配。

只有 Node Run 到 Ready 后才创建/编辑 Assignment。Assignment Prepared 阶段可调整 Employee、CLI Installation、Runtime Node、Workspace、工具权限和上下文；Preflight 通过后锁定资源快照并创建 Attempt。资源配置变化不能原地改变已经运行的 Attempt。

## 4.6 Session 与 Attempt 规则

- Maestro Session ID 是稳定逻辑身份；Provider Session ID 是具体 Host Binding。
- Session 只在执行启动时按需创建或唤醒；工作流启动不自动创建所有员工会话。
- 同一逻辑会话的 Host Resume 必须有 Adapter 能力证据；不支持 Resume 时允许用 Artifact/Checkpoint/事件摘要重建新 Host Session，并明确标注 Reconstructed。
- 更换 CLI/Host 不得直接复用不兼容的 Provider Session ID。
- 每次真实启动、重试或重建都形成 Attempt；保留前后 Attempt 链接。
- 旧 Attempt 的迟到输出只能进入历史记录，不能覆盖当前有效 Attempt 状态/产物。

## 4.7 协作、交接与质量规则

- Room 用于跨员工协作，Session 用于单员工执行。
- 消息发送、投递、接收确认、处理和关闭是不同状态。
- Handoff 必须含来源、目标、目标任务、背景、决策、风险、输入 Artifact、待办和验收条件。
- Question 是问题管理；Decision Gate 是阻塞式控制；两者不能混为一谈。
- Agent 执行成功、质量检查通过、业务最终接受是三个独立维度。
- Defect 与 Rework 应追加记录并限制循环次数/策略，不通过 Workflow DAG 无边界循环实现返工。

---

# 5. 全局业务流程

## 5.1 启动与资源准备

1. Maestro 启动桌面端和本机 Daemon/Runtime。
2. 自动扫描本机 Agent CLI/Host；增量更新发现记录并执行健康/能力检查。
3. 单个 CLI 发现/连接失败不能阻塞进入应用。
4. 用户进入七个一级导航之一；可在资源管理区查看未知、不可用、待认证或能力未验证的资源。
5. 扫描不创建 Employee、Team、Workflow、Work Item 或 Session。

## 5.2 创建需求和建立执行方案

1. 在工作中心或 Workbench 创建 Work Item，填写类型、背景、目标、范围、约束、优先级、Project、附件和验收标准。
2. 选择或创建 Team 与 Workflow（支持四种组合）。
3. 选择具体版本，形成执行计划候选；Workflow Node 的 Role Requirement 与 Team Member Qualification 匹配。
4. 用户查看覆盖率、候选员工、节点映射、依赖、输入材料、Repository/Workspace、Runtime 规则和权限预检。
5. 用户调整候选映射、补充员工/输入/权限或更换工作流。
6. 确认后保存 Work Item Revision、Team/Workflow Snapshot 和 Execution Plan；此时仍不创建员工 Session。

## 5.3 工作流运行与节点执行

1. Execution Plan 启动后创建 Workflow Run；满足依赖的 Node Run 进入 Ready。
2. Ready 节点进入 Assignment Preflight：选择 Employee、CLI、Runtime、Workspace、权限和必要输入。
3. Preflight 通过后锁定 Assignment，创建/唤醒 Maestro Session 和 Host Session，形成 Attempt。
4. Scheduler/Dispatcher 发送节点任务，收集公开状态、工具事件、文件变化、进程退出和结果。
5. 依赖允许时并行执行；汇合节点等待所有必需上游输出。
6. 阻塞、失败、超时、取消、未知状态分别表达，不能简单折叠。
7. 用户可以在权限允许且 Host 支持时补充指令、暂停、恢复、取消或重新分配。

## 5.4 多 Agent 协作与交接

员工在自己的 Session 中工作，并将问题、进展、决策和产物引用写入 Work Item Collaboration Room。正式 Handoff 创建结构化交接包，目标员工确认后再按规则创建后续 Assignment/Attempt。Room 中普通消息不直接触发状态变更。

## 5.5 Review、QA、缺陷和返工

1. 开发节点产生 Commit、Diff 和 Artifact。
2. Review 节点或独立审查员针对具体 Commit/SHA 创建 Review Context。
3. QA 对指定版本/环境执行测试并生成 Test Run、Test Report。
4. 失败生成 Defect，关联证据、版本和复现步骤。
5. Defect 变成独立 Rework Task 或映射到开发节点，完成修复后创建新 Attempt、新 SHA、新 Review/Test Run。
6. 旧 PASS 不可用于新版本；返工次数受 Workflow/Quality Policy 限制。

## 5.6 最终交付与接受

交付包包括目标和范围、实现版本、Diff/Commit、PRD/设计 Artifact、测试报告、Review 结果、已知缺陷/风险、审批记录和用户确认。Execution Outcome、Quality Result 与 Business Acceptance 分别记录；只有满足质量门禁并完成规定的人类接受条件，Work Item 才能进入 Delivered/Accepted。

## 5.7 Git Claim 与跨终端协作流程

对需要代码开发的任务，Claim 只能在 main 最新状态上执行：先同步/验证 remote main，再修改任务状态为 Claimed 并推送远端 main；远端推送成功后才允许创建 Feature Branch/Worktree。多端竞争时由远端 main 的非快进/冲突结果裁决。完成后在 Feature Branch 开发与验证，通过代码审查、自动化测试及真实桌面客户端操作验收，合并到 main；随后在 main 更新 Completed 并推送，再清理 Worktree/Feature Branch。Claim、合并、完成状态同步或清理失败均需保留失败状态和恢复入口；一个执行者不得在当前任务彻底完成前领取下一任务。

---

# 6. 信息架构与模块体系

## 6.1 统一应用框架

Workbench v2 作为视觉/交互基线，采用统一 App Shell：

- **Global App Bar：** 组织切换、面包屑、全局搜索/命令入口、快捷操作、通知、Runtime 状态、用户菜单。
- **Global Navigation：** 固定七个一级业务入口。
- **Contextual Workspace Tree：** 根据一级模块显示项目、仓库、Work Item、Worktree、员工、Inbox、产物、工作流或设置分类。
- **Context Header：** 当前 Project/Work Item/Workflow 上下文、状态和快捷动作。
- **Main Surface：** 业务页面或 Workbench 视图。
- **Tab Bar + Split Panes：** 多视图并置、激活、关闭、移动、聚焦；当前原型为两个 Pane。
- **Inspector：** 当前选中业务对象的属性、关联和允许操作。
- **Bottom Dock：** Terminal、Runtime Events、Agent Inbox、Test Output 等辅助内容。

## 6.2 七个一级导航与 11 个详细模块

一级导航是面向用户的入口；11 个 L1 模块是产品能力边界，二者不是一一对应。部分模块以 Workbench 的视图或全局能力呈现。

| 一级导航 | L1 模块 | 职责与入口 |
|---|---|---|
| 工作台 | 01 Maestro Workbench | 工作项统一工作空间；Pane、Tab、Inspector、Dock 和多视图交互 |
| 工作中心 | 02 Work Center | Work Item/Task 入口、看板/列表、筛选、我的待办和执行方案发起 |
| AI 组织 | 03 AI Organization | Organization、Role、Employee、Team 的组织定义与维护 |
| AI 组织 / 系统资源状态 | 04 Agent & Runtime Management | CLI Discovery、Agent Installation、Adapter、Runtime Node、能力矩阵和诊断 |
| 工作流 | 05 Workflow Management | Workflow Library、版本、画布、节点定义、校验和模板复用 |
| 工作台 / 工作流运行 / Bottom Dock | 06 Agent Execution Management | Execution Plan 的实际运行、Assignment、Attempt、Session、事件监控和恢复 |
| 工作台 / 全局 Inbox | 07 Agent Collaboration Center | Room、Message、Inbox、Question、Decision、Handoff、Approval |
| 工作台 Workspace Tree / 项目上下文 | 08 Workspace & Git | Project、Repository、Workspace、Worktree、Branch、Claim、Commit 和 Git 生命周期 |
| 质量治理 / Workbench Review | 09 Code Review & Quality Governance | Diff Review、Review、Test、Gate、Defect、Rework、Acceptance |
| 知识中心 | 10 Knowledge Center | 知识空间、文档、规范、决策和可追溯工程知识资产 |
| 设置 | 11 System Settings | 用户偏好、启动、运行时策略、权限、安全、通知、审计和诊断设置 |

## 6.3 模块依赖方向

```mermaid
flowchart TB
 WB[01 Workbench] --> WC[02 Work Center]
 WC --> ORG[03 AI Organization]
 WC --> WF[05 Workflow Management]
 ORG --> RT[04 Agent & Runtime]
 WF --> EX[06 Agent Execution]
 RT --> EX
 EX --> COL[07 Collaboration]
 EX --> WS[08 Workspace & Git]
 EX --> QG[09 Quality Governance]
 WS --> QG
 QG --> KN[10 Knowledge Center]
 COL --> KN
 SET[11 System Settings] --> ORG
 SET --> RT
 SET --> EX
 SET --> QG
```

模块依赖是业务能力引用关系，不意味着模块之间可直接绕过领域服务修改彼此数据库。统一领域事件、API/IPC/Event Contract 负责跨模块集成。

---

# 7. 模块职责与边界

| 模块 | 负责 | 不负责 | 核心输入/输出 |
|---|---|---|---|
| 01 Workbench | 统一交互壳、视图、布局、Tab/Pane、Inspector、Dock、上下文导航 | 不拥有 Workflow/Session/Task 的权威状态 | 输入业务对象/事件；输出导航、布局和视图操作命令 |
| 02 Work Center | Work Item、Work Task、Board/List、执行方案入口 | 不实现 Agent Host 启动、Workflow Runtime 细节 | 输入需求和约束；输出 Work Item/Task/Execution Plan 请求 |
| 03 AI Organization | Organization、Role、Employee、Team、Team Member | 不绑定 CLI、Runtime、Workflow 或 Session | 输出可用角色与团队资格 |
| 04 Agent & Runtime | CLI 发现、安装实例、Adapter、Runtime Node、能力证据和健康状态 | 不决定某业务任务最终由谁执行 | 输出可分配资源与能力/健康快照 |
| 05 Workflow | Workflow Definition、Version、Node、DAG、校验和发布 | 不绑定 Employee/Team/CLI | 输出版本化流程和角色/输入输出需求 |
| 06 Agent Execution | Execution Plan 快照、Run/Node Run、Assignment、Attempt、Session、调度与恢复 | 不负责定义员工长期身份或协作 Room 内容治理 | 输入 Ready Node/Assignment；输出执行状态、事件与产物引用 |
| 07 Collaboration | Room、Message、Inbox、Question、Handoff、Decision Gate | 不拥有 Agent 私有会话上下文 | 输入协作事件；输出已投递/确认的结构化消息或审批结果 |
| 08 Workspace & Git | Project/Repository/Workspace/Worktree、Git Claim、Branch、Commit、同步/清理 | 不决定 Agent 模型行为 | 输入 Project/Attempt/Task；输出隔离工作目录及 Git 证据 |
| 09 Quality Governance | Review、Test、Defect、Gate、Rework、Acceptance | 不把 Agent 自报成功视为质量通过 | 输入 Commit/Artifact/验收标准；输出质量证据和门禁结果 |
| 10 Knowledge | 知识空间、知识条目、引用、版本、检索和过期治理 | 不自动将全部会话变成永久知识 | 输入已确认 Artifact/Decision；输出有来源知识 |
| 11 Settings | 全局偏好、权限策略、启动、通知、审计和系统诊断配置 | 不取代业务对象的领域状态机 | 输入用户/组织策略；输出已授权配置和审计事件 |

---

# 8. 用户权限与治理原则

## 8.1 人类权限角色

至少区分 Organization Owner/Admin、Project Admin/Lead、Contributor/Reviewer、Read-only/Observer。角色名称可在实现中细化，但权限必须基于 Organization/Project/Work Item 范围和操作动作做校验。

## 8.2 AI Employee 的权限

AI Employee 是执行主体，不是登录账号。其可访问范围来自当前 Assignment 的最小权限快照：Work Item、Workspace 路径、命令/工具白名单、网络能力、Artifact 权限和审批策略。不得因为 Employee 具备某个 Role 就默认获得全部项目权限。

## 8.3 高风险动作

删除/清理 Worktree、执行破坏性命令、访问凭证、网络访问、修改权限、合并主分支、最终交付等动作必须有明确策略和可审计的确认/审批。Agent Host 自身权限提示不能被 Maestro 静默绕过。

---

# 9. 全局状态和数据一致性

## 9.1 三个完成维度

| 维度 | 建议状态 | 表达含义 |
|---|---|---|
| Execution Outcome | Pending / Running / Succeeded / Failed / Cancelled / Unknown | 本次 Agent/节点实际执行结果 |
| Quality Result | Pending / Passed / Failed / Waived | 测试、Review 和质量门禁结果 |
| Business Acceptance | Pending / Approved / Rejected | 人类/业务方是否接受交付 |

## 9.2 事实来源和事件

Daemon/后端领域服务是执行状态事实来源。状态改变必须写入持久化数据和领域事件；UI 通过事件流和查询模型更新。事件应具备 Event ID、时间、组织/项目/工作项上下文、Aggregate、Attempt/Session/Runtime 关联、来源和版本信息。重复事件必须幂等处理。

## 9.3 旧 Attempt 防护

每个有效执行尝试使用 Attempt ID/Generation/Fencing Token 等机制进行隔离。旧 Attempt 的迟到事件可以入历史日志，但不得更新新 Attempt 的当前状态、当前会话绑定或已确认 Artifact 指针。

---

# 10. 非功能需求（全产品）

| 类别 | 需求目标 | 验收方向 |
|---|---|---|
| 易用性 | 桌面工作台信息层次清晰，业务对象可从导航/搜索/上下文下钻 | 新用户可完成建立需求、选团队流程和监控执行主链路 |
| 响应性 | 列表、Tab、Pane、Inspector、Dock 常规交互应即时反馈 | 大量 Work Item/事件下使用分页/虚拟列表，避免全量阻塞 |
| 可恢复 | UI/Daemon 重启不丢失关键业务状态和运行映射 | 重启后可重建 Run、Attempt、Session 状态并处理不确定结果 |
| 可靠性 | 调度、消息投递、事件处理、资源清理幂等 | 重复点击/重复事件不会导致重复执行或错误状态 |
| 安全 | 最小权限、路径隔离、密钥脱敏、审批和审计 | 未授权文件/命令/网络操作被执行端拦截 |
| 隐私 | 不采集模型私有推理链；敏感字段脱敏 | 日志、事件、Artifact、通知不泄露 Token/密钥 |
| 兼容性 | 能识别未知 Agent CLI 并提供扩展 Adapter/Detector 路径 | 能力矩阵区分 Supported/Unsupported/Not Tested/Verified |
| 可观测 | 所有关键执行和资源状态变化可追溯 | 能按 Work Item/Employee/Attempt/Runtime 检索事件 |
| 可维护性 | 模块边界、契约和版本化清晰 | L1 模块不能直接跨边界改写彼此状态 |
| 国际化/可访问性 | 文案、键盘操作、缩放、颜色对比和无障碍标签统一 | 关键流程可键盘完成并正确标识焦点/状态 |

具体指标阈值、容量目标和平台支持矩阵在 I0 现状审计及 L1 对应 NFR 中形成可测量数值，不在缺少设备基线时编造固定性能承诺。

---

# 11. MVP 与阶段路线

采用两阶段、十三个迭代 I0–I12。编号是新路线图逻辑编号，不能直接覆盖仓库现有历史编号；实施前需建立映射。

| 阶段 | 迭代 | 目标 |
|---|---|---|
| 第一阶段：逐步形成 MVP | I0 | 现有产品盘点、实现证据核验、领域规则收敛、架构与迁移策略 |
|  | I1 | 统一 Workbench 应用框架和产品导航 |
|  | I2 | Organization、Role、Employee、Team |
|  | I3 | Project、Work Item、Work Task、Git Claim 基础 |
|  | I4 | Workflow Definition/Canvas/Run/Node Run |
|  | I5 | Agent Session、Assignment、PTY/CLI 真实任务执行 |
|  | I6 | 多 Agent Room、Inbox、Handoff 和审批 |
|  | I7 | 执行监控、Artifact、Review、QA、Defect/Rework |
|  | I8 | 完整端到端 MVP 验证、发布和恢复演练 |
| 第二阶段：能力增强 | I9 | 高级组织与资源调度、容量和多 Runtime |
|  | I10 | 智能工作流、动态拆解和自动化策略 |
|  | I11 | 知识、记忆、经验和工程资产管理 |
|  | I12 | 分布式执行、远程 Runtime 和企业级治理 |

**MVP 完整闭环：** 从本机 CLI 扫描开始，创建 AI 组织资产，创建需求，组合 Team/Workflow，生成候选执行方案，按节点进行员工/CLI/Runtime 分配，真实启动 Agent，保留 Session/Attempt，支持多 Agent 协作和交接，完成代码与测试，发现缺陷后修复复测，最终由用户验收并交付。

路线图详细迭代范围以已有《两阶段产品迭代规划》为实施依据；此处只定义产品能力落地顺序，不改变完整目标产品范围。

---

# 12. 产品成功指标

1. **执行闭环完成率：** 已启动的 Work Item 能按流程形成完整产物、测试和验收记录的比例。
2. **Agent 启动成功率：** Assignment Preflight 通过后真实 Host 启动成功的比例，按 Adapter/OS/版本分组。
3. **恢复成功率：** 中断后成功 Resume 或 Reconstruct 且继续完成任务的比例。
4. **交接有效率：** Handoff 被接收并形成下游任务的比例、补充信息/拒绝原因分布。
5. **质量闭环率：** 缺陷修复后在新版本上完成复测并关闭的比例。
6. **可追溯覆盖率：** 关键任务具备 Attempt、Artifact、Review/Test 和 Approval 证据的比例。
7. **重复执行/冲突率：** 重复调度、重复 Claim、旧 Attempt 覆盖等一致性问题发生率。
8. **用户介入效率：** 阻塞发现、审批处理、重新分配和任务恢复耗时。

所有指标必须定义分子、分母、统计窗口和排除条件；不以 Agent 自我评价作为唯一绩效数据。

---

# 13. 产品风险与控制

| 风险 | 表现 | 控制措施 |
|---|---|---|
| 把员工与 CLI 绑定 | 换工具/设备导致员工身份失效 | CLI 仅在 Assignment 绑定；员工档案保持中立 |
| 把 Team 与 Workflow 耦合 | 同一团队无法复用其他流程 | 两种定义独立版本化，在 Execution Plan 组合 |
| 提前创建 Session | 无实际任务却产生孤儿 Host Session | Prepared 阶段不创建 Session，按需启动 |
| Session Resume 能力被夸大 | 不同 Host/OS 不兼容 | 能力逐项测试，无法恢复时重建上下文并标注 |
| Agent 自报成功即交付 | 无测试/Review/验收证据 | 三个完成维度独立 |
| 前端状态成为真相 | 应用关闭后状态丢失 | Daemon/持久化服务为事实来源 |
| 旧 Attempt 覆盖新结果 | 重试时迟到事件造成错乱 | Attempt Fence/Generation 和幂等事件 |
| 并行任务共享工作目录 | 文件、Git 状态互相污染 | 每个代码 Attempt 默认隔离 Worktree |
| 未知 CLI 被忽略 | 资源发现受限于硬编码白名单 | 可扩展 Detector，保留 Unknown 记录 |
| 原型误当真实产品 | Mock 行为进入正式验收 | PRD 与 Prototype 明确标注覆盖类型和真实验收证据 |

---

# 14. L0 冻结决策清单

以下为本基线必须遵守的决策；如要调整，必须提交产品决策记录并同步更新所有相关 L1。

| 决策 ID | 决策 | 影响模块 |
|---|---|---|
| L0-D01 | Maestro 启动优先扫描本机 Agent CLI/Host；扫描失败不阻塞主应用 | 04、11、01 |
| L0-D02 | Employee Profile 不绑定 CLI、Runtime、Team 或 Session | 03、04、06 |
| L0-D03 | CLI/Runtime 只在执行分配时绑定 | 04、06 |
| L0-D04 | Work Item 是需求和执行的顶层业务对象 | 02、05、06 |
| L0-D05 | 新 Work Item 可选已有或新建 Team 与 Workflow，四种组合均支持 | 02、03、05 |
| L0-D06 | Team 定义谁来做，Workflow 定义怎么做，两者独立复用 | 03、05 |
| L0-D07 | Workflow Node 声明 Role Requirement，不直接绑定 Employee/CLI | 03、05、06 |
| L0-D08 | Session 按需创建/唤醒，不因 Workflow Start 批量创建 | 06 |
| L0-D09 | Maestro Session 与 Provider Session 分离并持久化映射 | 06、04 |
| L0-D10 | Collaboration Room 与 Employee Session 分离 | 06、07 |
| L0-D11 | Execution Assignment、Attempt、Session 是独立层级 | 06 |
| L0-D12 | Execution Outcome、Quality Result、Business Acceptance 分离 | 06、09 |
| L0-D13 | 七个一级导航与现有 Workbench 交互框架保持一致；L1 能力范围不限于原型入口 | 01–11 |
| L0-D14 | Git Claim 必须先在 main 将 claimed 状态推到远端，成功后才创建功能分支 | **主责 08**（远端 main 原子推送、Worktree 与清理，`WS-GIT-001–010`）/ **协作 02**（Work Task 业务状态约束与门禁，`WC-CLAIM-001–006`） |
| L0-D15 | 所有迭代任务均需真实客户端操作验证并形成证据 | 全模块 |

---

# 15. 术语表

| 术语 | 定义 |
|---|---|
| Agent Host / CLI | 外部 Agent 客户端/命令行宿主，负责具体模型交互和工具执行 |
| Adapter | Maestro 与某类 Host 的协议/进程适配层 |
| Agent Installation | 某 Runtime Node 上的一次 Agent 安装/配置实例 |
| Runtime Node | 能启动/管理 Agent/PTY/Workspace 的机器或运行时节点 |
| Employee | Maestro 中长期存在的 AI 数字员工身份 |
| Role | 可复用岗位职责与执行契约 |
| Team | 可复用员工集合与团队内资格映射 |
| Work Item | 产品/工程工作项，如需求、功能、Bug 或技术改造 |
| Workflow | 可复用流程定义；描述节点、依赖、输入输出和门禁 |
| Execution Plan | 某 Work Item 本次选定的团队/流程快照和节点映射 |
| Workflow Run | 某执行方案的一次流程运行 |
| Node Run | 一次 Workflow Run 中某个节点的运行实例 |
| Assignment | 节点级本次执行资源分配 |
| Attempt | 一次实际执行/重试/恢复尝试 |
| Maestro Session | Maestro 维护的逻辑员工会话身份 |
| Provider Session | 外部 Host 创建的会话 ID |
| Workspace | 供执行使用的工作目录资源 |
| Git Worktree | Git 仓库的独立工作树/检出目录 |
| Handoff | 结构化任务背景和产物交接包 |
| Decision Gate | 必须由人类/策略完成确认后才能继续的控制点 |
| Artifact | 有版本、来源和访问控制的成果/证据文件 |
| Defect | 测试或 Review 发现的需处理问题 |
| Workspace Layout | 前端 Tab/Pane 结构及视图引用的持久化布局 |

---

# 16. 关联 L1 文档与冻结要求

L0 通过评审后，11 份模块 PRD 进入同一基线版本。任何 L1 模块不得自行改变组织/员工/Team/Workflow/Assignment/Session 的概念边界。L0 与 L1 存在冲突时先登记冲突并修订 L0 或通过明确 ADR 获得例外，不允许在代码中形成第二套概念。

**文档结束。**
