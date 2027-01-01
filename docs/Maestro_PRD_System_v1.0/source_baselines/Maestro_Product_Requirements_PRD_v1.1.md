# Maestro 产品需求文档（PRD）

**产品名称：** Maestro  
**产品定位：** AI Software Organization Operating System  
**文档版本：** v1.1（原型对齐修订版 / 评审版）  
**文档状态：** 待产品评审确认  
**编制日期：** 2027-01-02  
**适用产品形态：** Local-first Desktop Application + Background Runtime/Daemon  
**交互基线：** `maestro_workbench_prototype_v2.html`（当前交互基线）；未在原型呈现的目标需求须标记为原型缺口，不得视为已经完成交互设计  
**关联设计基线：**《Maestro AI Software Organization 产品设计总纲》、 《Maestro Technical Solution Architecture v2.0》、 《Maestro AI Software Organization 两阶段迭代规划》、`maestro_workbench_prototype_v2.html`


### v1.1 修订记录

- 以 `maestro_workbench_prototype_v2.html` 作为当前 UI 对齐基准。
- 一级导航统一为 7 项，删除当前原型中不存在的独立 Overview、Projects、Runtime 一级入口描述。
- 明确双 Pane 而非任意嵌套多 Pane；细分当前可用操作与尚未设计能力。
- 将 Workspace Tree、Inspector、Bottom Dock 的当前范围写实，并列明未接通的节点。
- 将 Work Item 创建、Workflow 编辑、Assignment Preflight、Session 恢复、Handoff、Git/Defect 等关键交互缺口编号。
- 页面规格目录和追踪矩阵改为真实原型入口映射。

---

## 文档说明

### 文档目的

本文定义 Maestro 的产品目标、用户、业务边界、领域概念、信息架构、关键业务流程、功能需求、状态规则、非功能要求和验收标准，作为产品评审、交互设计、技术设计、任务拆分、测试设计和版本验收的共同基线。

**v1.1 修订重点：** v1.0 将目标产品蓝图中的多个规划页面误写成与当前原型一一对应，导致导航、视图、面板能力及主要流程不一致。v1.1 以实际 `maestro_workbench_prototype_v2.html` 为当前 UI 交互基准，重写页面目录和 Workbench 交互规格；保留完整业务需求，但对原型尚未呈现或仅有演示入口的功能明确标记为“原型部分覆盖/原型缺口”。这意味着产品需求仍可领先于原型，但在完成对应交互设计前，不得将这些需求交给开发 Agent 当作已有页面规格直接实现。

本文描述的是**目标产品需求**，不代表所有能力已在当前代码中实现。现有桌面端、Daemon、ACP/Agent Adapter、Workflow、Work Item、Worktree、Session、数据模型及测试资产应在 I0 现状审计中逐项核实。不得仅因本 PRD 定义了目标能力，就推断当前实现已完成。

### 需求优先级定义

| 优先级 | 定义 | 版本策略 |
|---|---|---|
| **P0 — MVP 必须** | 缺失会导致软件组织核心闭环无法运行或无法安全交付 | 第一阶段 I0–I8 必须完成，I8 统一验收 |
| **P1 — MVP 后增强** | 对效率、规模、自治、知识沉淀或分布式治理有价值，但不阻塞首个端到端 MVP | 第二阶段 I9–I12 按优先级实施 |
| **P2 — 远期候选** | 当前尚未形成稳定需求或需要外部条件成熟 | 不纳入当前承诺范围，后续单独评审 |

### 需求条目格式

每条功能需求包含唯一 ID、优先级、需求描述、核心规则和可验证验收条件。所有 P0 需求都必须进入产品需求追踪矩阵，并映射到迭代任务、自动化测试和真实桌面客户端验收证据。

### 本文范围与技术文档的分工

- 本 PRD 说明用户需要什么、系统行为是什么、什么结果算完成。
- 技术架构文档说明模块、进程、协议、存储、Runtime 和技术实现边界。
- UI/交互规格说明组件状态、尺寸、操作反馈、键盘行为和具体页面细节。
- API/IPC/Event 契约定义前后端及 Runtime 通信结构。
- 迭代任务计划将需求拆为可独立领取、实现、审查、验证和合并的任务。

---

# 1. 产品概述

## 1.1 产品定义

**Maestro 是一个本地优先的 AI Software Organization 平台。** 用户可以建立并管理 AI 数字员工、角色和团队，围绕软件项目创建需求/工作项，为工作项选择可复用团队和工作流，按实际执行节点分配本地 Agent CLI/Host，组织多个 Agent 独立执行、沟通、交接、审查、测试和返工，最终形成可追溯、可验收的软件交付成果。

Maestro 不只是 Agent 启动器、聊天聚合器、工作流画布或终端管理器。它连接以下七个业务环节：

1. **组织（Organization）**：定义数字员工、岗位职责、团队和人类参与者。
2. **工作（Work）**：管理 Project、Requirement、Work Item、任务、依赖和交付目标。
3. **流程（Workflow）**：将成熟的工作方法定义为可复用、可版本化的工作流。
4. **执行（Execution）**：将具体节点分配给员工、Agent CLI、Runtime Node 和 Workspace，创建真实执行尝试。
5. **协作（Collaboration）**：让多个 Agent 在保留各自独立会话的前提下，通过结构化消息、问题、评审和交接协作。
6. **质量与成果（Quality & Delivery）**：管理文档、代码、Diff、测试、缺陷、返工、审批和最终验收。
7. **知识与治理（Knowledge & Governance）**：沉淀组织资产、工程知识、执行证据、权限和审计。

## 1.2 产品愿景

让个人开发者和研发组织能够像管理真实的软件团队一样管理 AI 员工：有长期身份和岗位、有可复用团队和流程、有工作目标和责任分配、有真实执行现场、有协作交接、有质量标准、有交付证据；用户能随时观察、干预、批准、恢复或重新分配工作。

## 1.3 核心价值

| 价值领域 | 用户收益 | 产品支撑 |
|---|---|---|
| 组织化 | Agent 不再是一次性窗口，而是有身份、角色和记录的数字员工 | Role、Employee、Team、Team Membership |
| 需求驱动 | 从需要交付的业务目标出发，不必先理解 CLI 或 Session | Project、Work Item、Execution Plan |
| 流程复用 | 将团队做事方法沉淀成可复用模板 | Workflow Template、Version、Workflow Run |
| 多 Agent 协作 | 多名员工可独立工作、交流、评审和接力 | Session、Collaboration Room、Inbox、Handoff |
| 外部 Agent 接入 | 使用用户已经安装的成熟 Agent CLI/Host，不重复开发模型能力 | CLI Discovery、Adapter、Runtime Node |
| 可观察 | 知道谁在做什么、做到了哪里、遇到什么问题、产出了什么 | Run、Node Run、Attempt、Event、Artifact |
| 可恢复 | 应用或执行中断后能够恢复或重建上下文 | Session Binding、Checkpoint、Attempt History |
| 可验收 | 交付结果可通过代码、测试、审核和业务标准验证 | Diff、Test Run、Defect、Approval、Acceptance |

## 1.4 产品原则（强约束）

1. **Work Item First**：工作项是一次软件生产协作的业务入口；用户不应先配置 Agent、团队或会话才能提出需求。
2. **Team 与 Workflow 解耦**：Team 解决“谁来做”，Workflow 解决“怎么做”；只在具体 Work Item 的执行方案中组合。
3. **Role 与 Employee 解耦**：Role 是岗位定义，Employee 是长期员工身份。
4. **Employee 不绑定 CLI**：员工档案不保存 CLI Installation ID；CLI 只在节点执行分配时选择。
5. **定义与运行分离**：Team / Workflow 的模板与版本可复用、可维护；每个 Work Item 使用确定版本快照。
6. **Session 按需创建**：创建员工、团队、工作项、执行方案或 Prepared Assignment 均不创建 Session；真正启动节点时才创建或唤醒。
7. **Maestro Session 与 Provider Session 分离**：Maestro 逻辑员工会话 ID 长期维护，外部 Host Session ID 作为可更换绑定记录。
8. **协作空间与员工会话分离**：Collaboration Room 是共享业务协作空间；每名 Agent 保留自己的独立 Session。
9. **Runtime 是执行事实来源之一**：前端不得自行推断真实进程/会话状态；业务状态由 Core/Daemon 依据 Runtime 事件、规则和质量证据裁决。
10. **公开活动可观察、私有推理不可采集**：只显示 Host 明确公开的状态、工具、命令、文件变化和输出，不记录或展示私有推理链。
11. **本地优先、协议开放**：优先利用用户本机 Agent CLI/Host；支持 Native Structured、ACP、Terminal 等接入路径，能力按 Host×OS×版本实测确认。
12. **真实操作才算完成**：静态页面、Mock、API 调用或 IPC 单测不能替代真实桌面客户端操作验收。
13. **先建立可靠闭环，再扩展自治**：MVP 保留清晰的人类确认和审批点；高级自动调度、动态流程和跨设备治理在后续阶段推进。

## 1.5 产品边界

### Maestro 负责

- 组织、Role、Employee、Team 与人类成员管理。
- Project、Repository、Work Item、Work Task、计划、依赖和状态管理。
- Workflow 模板、版本、运行实例、节点依赖及运行控制。
- Agent CLI/Host 发现、身份识别、能力探测和 Adapter 管理。
- 员工与本次执行资源的分配、授权、派发和状态归一化。
- Session 身份、Attempt、执行事件、日志索引及恢复状态管理。
- Agent Inbox、Collaboration Room、Question/Answer、Review、Handoff、Decision Gate。
- Artifact、Diff、Test Report、Defect、Rework、Approval、Acceptance 和审计。
- Workspace Tree、Tabs、Split Panes、Inspector、Bottom Dock 和布局持久化。

### Maestro 不负责

- 自行训练或实现基础模型推理、代码生成模型或通用 Agent 大脑。
- 替代外部 Agent CLI/Host 执行模型推理。
- 操作 ChatGPT、Cursor 等产品网页 UI 或使用网页 DOM 自动化控制它们。
- 绕过 Agent Host、操作系统或用户配置的权限机制。
- 假定不同 Agent Host 的 Session ID 可以直接互通。
- 将所有终端、会话、员工、工作流和 Tab 合并为同一实体。
- 在 MVP 阶段建设云端多租户 SaaS、复杂微服务集群或成熟企业级组织治理平台。

---

# 2. 目标用户与权限角色

## 2.1 用户群体

| 用户类型 | 目标 | 主要使用能力 |
|---|---|---|
| 个人开发者 / 独立产品开发者 | 使用多个 Agent 完成从想法到交付的软件开发 | 需求创建、团队/流程选择、执行监控、人工验收 |
| AI 研发团队负责人 | 配置 PM、架构、前后端、QA 等数字员工 | Role、Employee、Team、Workflow 管理与任务分配 |
| Agent 重度用户 | 统一发现和使用本机多个 Agent CLI/客户端 | Runtime 资源、CLI 能力、Session 与 Terminal |
| 项目负责人 / 产品负责人 | 管理工作项、进度、风险和交付成果 | Work Center、Project Workspace、审批和验收 |
| QA / 代码审查者 | 检查测试、Diff、缺陷和返工 | Diff Review、Test Reports、Quality Gates |
| 组织管理员 | 管理组织结构、权限、配置和审计 | Organization、Settings、Policy、Audit |

## 2.2 人类权限角色

第一阶段可提供简单的组织级角色授权，不要求建设复杂的 RBAC 策略编辑器。

| 权限角色 | 查看 | 创建/编辑业务对象 | 分配执行资源 | 执行控制 | 审批/验收 | 组织设置 |
|---|---:|---:|---:|---:|---:|---:|
| Owner | 全部 | 全部 | 是 | 是 | 是 | 是 |
| Admin | 全部 | 全部 | 是 | 是 | 是 | 是 |
| Member | 授权范围 | 授权范围 | 按权限 | 按权限 | 按授权 | 否 |
| Reviewer | 授权范围 | 审查意见/缺陷 | 否 | 否 | 指定审查 | 否 |
| Viewer | 授权范围 | 否 | 否 | 否 | 否 | 否 |

权限至少在 Organization、Project、Work Item、执行资源和 Artifact 访问范围上生效。若单用户模式暂时没有多个 Human Member，数据模型和 UI 不应阻碍后续扩展。

## 2.3 AI 员工不是人类登录账号

AI Employee 是被分配和执行工作的业务身份，不具有绕过用户权限的权力。它通过 Assignment 获得本次任务的明确输入、文件范围、工具权限和输出约束；任何需要人类审批的操作必须经过 Gate。

---

# 3. 核心业务概念与领域规则

## 3.1 领域对象定义

| 对象 | 产品定义 | 生命周期/关系 | 禁止混淆 |
|---|---|---|---|
| Organization | Maestro 的组织级边界 | 长期；拥有 Project、Team、Role、Employee、Policy | 不直接代表一个运行中的 Agent |
| Human Member | 使用 Maestro 的人类成员 | 加入 Organization，获得权限 | 不等同 Employee |
| Project | 一个软件产品、代码库或研发项目 | 长期；拥有 Repository、Work Item、Knowledge | 不等同某次需求 |
| Repository | Project 关联的 Git 仓库 | 可关联多个 Workspace / Worktree | 不等同 Workspace |
| Work Item | 一项需求、功能、Bug、技术改造或交付事项 | 工作主入口；关联 Project、Execution Plan、Workflow Run | 不等同某个节点任务 |
| Work Plan | 某次工作项的规划/任务分解版本 | 可多次修订 | 不应覆盖历史计划 |
| Work Task | 可独立执行和验收的具体任务 | 归属 Work Item，可有依赖 | 不等同 Agent Session |
| Role Definition | 岗位职责、能力、输入输出和验收规则 | 可复用、可版本化 | 不代表员工实例 |
| Employee Profile | 长期数字员工身份、能力资格和说明 | 长期；可加入多个 Team | 不绑定 CLI、Team、Session |
| Team Definition | 可复用的员工组合 | 可版本化；由 Team Member 组成 | 不绑定某个 Workflow 或 CLI |
| Team Member | Employee 在某 Team 内的成员关系、团队资格和优先级 | 随 Team Version | 不产生新员工身份 |
| Workflow Definition | 可复用流程定义 | 有 Workflow Version、Node Definition 和 Edge | 不保存固定 Employee / CLI |
| Workflow Node | 工作流步骤的定义 | 属于 Workflow Version；声明 Role requirement | 不包含运行状态 |
| Execution Plan | 某 Work Item 选用的 Team/Workflow 版本、节点员工映射和约束 | 随 Work Item Revision 固化快照 | 不回写原始 Team/Workflow |
| Workflow Run | 某次真实工作流运行 | 关联固定 Workflow/Team/Plan 快照 | 不等同模板 |
| Node Run | 某节点在某次 Run 中的运行实例 | 可有多次 Assignment/Attempt | 不等同模板节点 |
| Execution Assignment | 将 Node Run 分配给 Employee、CLI、Runtime、Workspace 和权限快照 | Prepared 后锁定 | 不回写 Employee Profile |
| Execution Attempt | 一次实际启动/运行/恢复尝试 | 追加历史，每次有唯一 ID | 不覆盖旧 Attempt |
| Runtime Node | 一台执行设备上的 Maestro Runtime | 注册 Agent Installations、Process、PTY、Workspace | 不拥有组织业务状态 |
| Agent Installation | 某 Runtime Node 上发现的 Agent CLI/Host 安装项 | 有路径、版本、Adapter、能力快照、健康状态 | 不等于 Employee |
| Maestro Session | Maestro 维护的逻辑员工会话身份 | 关联 Employee、Assignment/Attempt 和多个 Provider Binding | 不等同 Provider Session |
| Provider Session | 外部 Agent Host 提供的 Session ID | 属于某 Adapter/Host 实例 | 不作为 Maestro 业务主键 |
| Workspace | 某次执行可访问的工作目录资源 | 可由 Git Worktree 或普通目录实现 | 不等同 Git Worktree |
| Git Worktree | Git 仓库的独立检出目录和分支 | 关联 Repository、Branch、Base SHA、Workspace | 不等同整个 Project |
| Collaboration Room | 工作项/团队范围的共享协作空间 | 聚合消息、问题、评审、决策和交接 | 不等同共享 Agent Session |
| Agent Message | 一条带发送者、接收者、类型和关联对象的协作消息 | 每个收件人单独有 Delivery 状态 | 普通消息不能直接改业务状态 |
| Handoff | 一份结构化任务上下文和产物交接包 | 有来源、目标、接收和完成状态 | 不等同聊天复制 |
| Decision Gate | 阻塞节点/流程的决策或审批对象 | 有责任人、决策结果和审计 | 不等同普通 Question |
| Artifact | 文档、代码报告、测试报告、Diff、日志等版本化产物 | 有来源、版本、哈希和访问控制 | 不应成为无来源附件 |
| Defect | 由测试/审查发现的问题 | 可关联 Work Item、版本、Attempt、证据 | 不应简单改写原任务历史 |
| Rework Cycle | 围绕 Defect 的有界返工轮次 | 保存修复、复测和结果 | 不用无限 DAG 环表示 |
| Event | 领域事件、Runtime 活动、审计事件 | 追加写入、可追溯 | 不保存私有推理链 |
| Workspace Layout | 前端 Tab/Pane 布局持久化对象 | 归属用户/Project/Work Item | 不等同业务 Session |

## 3.2 Role、Employee、Team 规则

- 一个 Employee 可拥有一个或多个 Role Qualification。
- 一个 Employee 可加入多个 Team；一个 Team 可以包含多个 Employee。
- Team Member 保存员工在该团队中的角色资格、主备优先级、参与状态和容量约束。
- Team 成员可以调整；已运行 Work Item 使用当时的 Team Version Snapshot，不被后续修改追溯影响。
- Employee Profile 不保存 Agent CLI、Runtime Node、Provider Session 或固定 Workflow。
- 停用 Employee 后不再分配新任务；历史任务、Session 和交付证据仍然可查询。

## 3.3 Team 与 Workflow 的组合规则

系统必须支持四种组合，不得要求用户必须同时新建或同时选用：

| Team 选择 | Workflow 选择 | 结果 |
|---|---|---|
| 已有 Team | 已有 Workflow | 选择固定版本并建立执行计划 |
| 新建 Team | 已有 Workflow | 新团队独立保存/暂存，随后与工作流组合 |
| 已有 Team | 新建 Workflow | 新工作流独立保存/暂存，随后与团队组合 |
| 新建 Team | 新建 Workflow | 分别创建两份定义，再组合到本次 Work Item |

Workflow Node 只声明所需 Role/Capability。Node Executor Plan 将节点匹配到 Team Member/Employee；匹配过程要解释缺失资格、多个候选或并发冲突。

## 3.4 CLI 绑定规则

- CLI 属于 Runtime Node 的执行资源池。
- CLI Discovery 不创建员工、团队或会话。
- 发现的可执行文件不等于已经识别、连接、验证或可用于任务执行。
- 资源状态至少区分 Discovered、Identified、Connected、Capability Detected、Verified、Executable、Disabled、Unhealthy、Unknown。
- 只有 Node Run 到达 Ready 且进入 Assignment 准备时，才选择具体 CLI。
- Prepared 阶段可修改 Employee、CLI、Runtime、Workspace 和权限范围；Locked 后本次 Attempt 环境快照不可被覆盖。

## 3.5 Session 与 Attempt 规则

- 创建 Employee/Team/Work Item/Workflow Template/Execution Plan/Prepared Assignment 不创建 Session。
- 节点真正启动时才创建或唤醒 Maestro Session 和 Provider Session Binding。
- Maestro Session ID 持久化；Provider Session ID 是对特定 Adapter/Host 会话的外部映射。
- 更换 CLI 不复用原 Provider Session ID；可以保留 Maestro Session 作为逻辑历史容器，建立新的 Binding 和 Attempt。
- 每次启动、重试、恢复或重分配都追加新的 Attempt 记录，保留 `resumed_from_attempt_id` 等关系。
- 旧 Attempt 的迟到事件只能进入审计/历史，不能覆盖当前有效 Attempt 的 Node Run 状态。
- 同一 Employee 默认不能同时运行多个前台写任务；冲突时排队、改派或使用备用员工。

## 3.6 Collaboration 与 Handoff 规则

- 一个 Work Item 至少可以有一个 Collaboration Room。
- 每个 Agent 保留独立 Session；Room 通过消息、Artifact、Task、Handoff 和 Session Reference 关联。
- 消息类型包括 Message、Question、Answer、Assignment、Handoff、Progress、Blocker、Review Request、Review Result、Decision、Worker Completed 和 Human Approval。
- 每个接收方单独跟踪 Pending、Delivered、Acknowledged、Responded/Closed；投递成功不等于接收者已处理。
- Question 默认可不阻塞流程；Decision Gate 才代表必须等待决策。
- Handoff 至少包含来源员工/任务/Session、目标员工/角色/任务、目标、背景与约束、输入 Artifact、已做决策、风险/未完成项、验收条件及接收记录。
- 普通聊天文本不能直接修改 Work Item、Workflow Run、Node Run 或 Quality 状态。

---

# 4. 产品信息架构与 Maestro Workbench

## 4.1 整体信息架构（严格对应 Workbench v2 原型）

当前原型采用 **7 个一级导航 + 上下文 Workspace Tree + 多面板 Workbench**。不再把 Overview、Projects、Runtime 设计成当前原型中不存在的独立一级导航。

### 一级导航与页面入口

| 原型一级入口 | 页面路由/区域 | 当前承担的职责 | 说明 |
|---|---|---|---|
| 工作台 | `workbench` | 当前 Project / Work Item 的多面板执行空间 | 是主要日常工作页面，不是独立的组织总览 Dashboard |
| 工作中心 | `work` | Work Item 汇总、筛选、列表和新建入口 | 工作项的集中入口 |
| AI 组织 | `org` | 组织总览、AI 员工、团队、角色、Runtime Nodes、Agent CLI 安装 | Runtime/CLI 管理目前归属 AI 组织的二级视图 |
| 工作流 | `workflows` | 工作流模板目录、模板统计、导入和新建入口 | 运行中的工作流在 Workbench Pane 中查看 |
| 知识中心 | `knowledge` | 知识文档、工程规范、Agent 经验和导入入口 | 当前为知识目录与最近更新视图 |
| 质量治理 | `quality` | 测试、代码审查、质量门禁、缺陷、交付和执行异常摘要 | 具体 Diff 可在 Workbench Pane 中打开 |
| 设置 | `settings` | 工作台偏好、Session 恢复、CLI 发现、执行分配、Git Claim 和 Runtime 策略 | Runtime 设置不另设一级导航 |
| 帮助 | 全局帮助弹窗 | 快捷键与使用说明 | 不作为业务导航页面 |

**当前原型中 Project 不是单独一级路由。** Project 上下文通过左侧 Workspace Tree 的项目卡片、仓库、分支、Worktree 和 Work Item 切换。后续如产品评审决定增加 Project Directory，必须先更新原型导航，再修改本表及需求追踪矩阵。

### 页面层级关系

```text
Maestro App
├── Global App Bar
│   ├── Organization Switcher
│   ├── Breadcrumb / Current Context
│   ├── Global Search & Command Entry
│   ├── Quick Actions
│   ├── Notifications
│   ├── Runtime Status
│   └── User Menu
├── Global Navigation (7 entries)
│   ├── 工作台
│   ├── 工作中心
│   ├── AI 组织
│   ├── 工作流
│   ├── 知识中心
│   ├── 质量治理
│   └── 设置
├── Contextual Side Tree
│   ├── Workbench / Work Center / Workflow / Quality: Project Workspace Tree
│   ├── AI Organization: 组织管理与资源管理二级入口
│   ├── Knowledge: 知识空间与内容类型
│   └── Settings: 配置分类
└── Main Area
    ├── Context Header
    ├── Main Surface / Workbench Panes
    ├── Inspector (right)
    └── Bottom Dock (below main surface)
```

## 4.2 Maestro Workbench 应用框架与交互基线

当前原型的整体桌面结构为：顶部 Global App Bar；左侧 Global Navigation；左侧上下文 Tree；中间 Context Header + 主工作区 + Bottom Dock；右侧 Inspector。Inspector 与 Bottom Dock 可独立显示/隐藏。

### WB-01 Global App Bar

原型包含：组织切换入口、当前导航/Work Item 面包屑、全局搜索入口、快捷操作入口、通知入口、Runtime 在线状态/Agent CLI 数量和用户菜单。

目标行为：
- 全局搜索入口统一承载项目、工作项、员工和命令检索；快捷操作可复用同一命令入口。
- Runtime 状态必须来自真实健康状态；Agent CLI 数量必须来自当前资源清单，不得使用静态演示数作为生产值。
- 通知入口打开通知中心，通知项能够定位到所属 Work Item 或执行对象。
- 当前组织和 Work Item 上下文变化时，面包屑同步更新。

### WB-02 Global Navigation

当前固定 7 个业务入口：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置；底部另有帮助入口。一级导航切换后更新中间页面和上下文 Tree，不应停止后台 Agent 执行。

### WB-03 Context Header

- 在工作台展示当前 Project、Work Item 标识和工作流总体状态。
- 当前原型提供“布局”“底部面板”“Inspector”“新建工作项”操作。
- 在其他一级页面展示当前页面名、组织上下文和该页面的主操作，例如新建员工、新建工作流、新建知识文档或新建质量门禁。
- 不同页面的操作需按当前对象状态和权限启用/禁用。

### WB-04 Workspace Tree

工作台、工作中心、工作流和质量治理页面当前复用 Project Workspace Tree，包含：
- 项目卡片及仓库信息；
- 项目总览、仓库、主分支、Worktrees；
- Work Item 列表和新建工作项入口；
- Agent 员工、Agent Inbox、产物与文档；
- 常用 Workflow 模板快捷入口。

其他一级页面使用上下文 Tree：
- AI 组织：组织总览、AI 员工、团队、角色定义、Runtime Nodes、Agent CLI 安装；
- 知识中心：知识空间、内容类型；
- 设置：基础设置、成员与权限、Runtime 设置、Agent Adapter、审计与日志。

**交互验收要求：** Tree 中每个可见条目必须具有明确的选择、导航或展开行为。当前原型中 Work Item 行可进入 Workbench，但项目总览、仓库、分支、Worktrees、Agent 员工、Inbox、产物和 Workflow 快捷项仍有未接通的演示入口；这些属于原型缺口，不能在实现验收时视为已完成。

### WB-05 Tab Bar 与视图类型

当前原型每个 Pane 有独立 Tab Bar。初始工作区：
- 左 Pane：前端 Agent（Chat）、任务看板（Board）、团队协作（Collaboration）；默认激活前端 Agent。
- 右 Pane：工作流运行（Workflow）、Diff Review、研发终端（Terminal）；默认激活工作流运行。

“打开视图”菜单当前支持：Agent Chat、任务看板、Workflow Canvas、Terminal、Diff Review、Collaboration Room、Artifact。

Tab 的产品语义：Tab 仅引用业务对象/视图，不拥有 Agent Session、Workflow Run、PTY 或 Worktree 生命周期。切换/关闭 Tab 不应自动终止后台执行资源。

当前原型支持：激活 Tab、关闭当前 Tab（每个 Pane 至少保留一个视图）、通过 Pane 工具按钮移动当前 Tab、拖动 Tab 到另一个 Pane。

当前原型未覆盖：同一 Pane 内 Tab 排序拖动、Pin Tab、最近关闭恢复、同类型视图多实例资源选择、Tab 未保存状态保护。除非另行更新原型，这些不应描述为当前已设计交互。

### WB-06 Split Panes

当前原型是 **双 Pane 模型**，不是任意数量的多 Pane 画布：
- 默认左右并排；支持左右分栏与上下分栏两种排列；
- 支持拖动分隔线调整比例；
- 支持聚焦/最大化某一 Pane，并恢复双 Pane；
- 支持把活动 Tab 移动到另一 Pane；
- Tree、Inspector 和 Bottom Dock 可分别隐藏/展开。

当前原型未实现嵌套 Split Tree、第三个以上 Pane、关闭 Pane、新建 Pane、跨 Pane 任意拖放落点、命名布局预设。上述能力必须明确列为后续原型设计项，不得在当前交互规格中写成已存在操作。

### WB-07 Main Surface 与当前视图

主工作区通过 Tab 选择视图，当前支持以下七类：

| View Type | 当前原型表现 | 主要操作/行为 | 当前限制 |
|---|---|---|---|
| Agent Chat | 员工头像、身份、状态、消息时间线和输入框 | 切换员工、查看 Session 信息、发送补充消息 | 响应为模拟文本，不连接真实 Agent |
| Board | Work Item 看板列和卡片 | 查看/创建工作项、展示状态分组 | 拖放状态迁移与数据持久化尚未形成完整闭环 |
| Workflow Canvas / Run | 五个示例节点，含前置节点、前后端并行节点和 QA 等待节点 | 选择节点、查看运行详情、发出暂停请求、添加节点入口 | 运行画布以示例数据为主；添加节点目前仅有演示反馈，没有完整节点编辑器 |
| Terminal | 终端外观、命令输出和输入框 | 输入命令并显示演示回显 | 明确不执行本机命令；真实 PTY 连接未接入原型 |
| Diff Review | 示例代码 Diff、增删行、审查意见 | 添加评论、通过审查 | Diff 和审查为静态演示，不关联真实 Git SHA/行锚点 |
| Collaboration Room | 工作项协作消息/问题列表 | 发送消息、回复消息 | 当前消息模型和投递确认仅做简化演示 |
| Artifact | 工作项产物列表 | 浏览样例文档/产物 | 预览、版本、下载和来源校验需后续完善 |

### WB-08 Inspector

当前 Inspector 是右侧上下文面板，支持三类主要上下文：
1. Work Item：标题、状态、进度、优先级、截止时间、Project/Team/Workflow Run、成员和 Git Worktree；
2. Workflow Node：NodeRun、Attempt、Assignment、Employee、CLI、Runtime Node、Maestro Session 和 Provider Session 摘要，并提供分配资源/打开员工会话；
3. Employee Profile：员工身份、角色、CLI 未绑定说明、历史工作项和编辑入口。

PRD 后续要求 Defect、Approval、Artifact、Runtime Node、Agent Installation、Workspace 等对象也可在 Inspector 展示；这些当前属于扩展对象类型，必须先补原型态再进入对应 UI 实现。

### WB-09 Bottom Dock

当前 Bottom Dock 仅有四个 Tab：
- Terminal；
- 运行事件；
- Agent Inbox；
- 测试输出。

支持切换、收起/展开和最大化高度。Dock 隐藏不得终止 Agent、PTY 或 Workflow Run。日志、错误、工具调用如需单独视图，应先决定是并入“运行事件”还是增加新 Dock Tab，并同步更新原型和本节。

### WB-10 Layout 与状态持久化

当前原型演示保存的状态包括：布局方向、分栏比例、左右 Pane 的 Tab 清单及激活 Tab，使用浏览器 `localStorage` 保存。

正式产品目标：布局应按当前用户及 Project/Work Item 上下文持久化，具备 Schema Version 和迁移；布局状态与 Session/Workflow Run 状态分离。单个无效 Tab 不得导致整个布局丢失。

当前原型差距：尚未实现多命名布局、跨项目/Work Item 布局隔离、坏 Tab 占位恢复和 Schema Migration；浏览器 `localStorage` 仅为原型演示方式，不是正式持久化技术要求。

### WB-11 交互状态与快捷操作

当前可见的全局搜索/命令入口快捷键为 `⌘/Ctrl + K`；Chat 输入支持 Enter 发送、Shift+Enter 换行；帮助弹窗提供工作台面板快捷键说明。正式产品还需补齐 Windows/Linux 快捷键映射、键盘可替代拖动、焦点管理、Loading/Empty/Error/Offline/Permission Denied/Conflict 状态。

### WB-12 退出与后台执行

关闭工作台面板、Tab、Inspector 或 Dock 只改变界面布局，不代表停止执行。关闭应用窗口与退出 Daemon 必须分离；存在运行中 Attempt/PTY 时需按 Runtime 能力和用户策略处理。

## 4.3 Work Item Workspace 的视图与跨面板关系

一个 Work Item 是多个视图共享的业务上下文。当前原型通过顶部 Work Item 面包屑、左侧 Work Item 选择、Inspector、Chat/Workflow/Diff/Collaboration/Artifact 等 Pane 视图关联同一示例 Work Item。

- Board 回答任务处于什么状态；
- Workflow 回答依赖关系和节点运行到了哪里；
- Agent Chat 回答某个员工正在如何执行任务（仅公开活动，不呈现私有推理链）；
- Collaboration 回答不同员工/人类之间传递了什么消息、问题和决策；
- Terminal 呈现某个执行 Workspace 的命令交互；
- Diff Review 呈现代码变更及审查意见；
- Artifact 呈现工作项的文档和交付物。

正式产品可增加 Overview、Session 专项详情、Test Report、Defect/Rework、History 等视图，但它们不是 v2 原型当前的七种 Tab 类型。增加前必须先完成交互设计和 Tab/Pane 注册规则。

## 4.4 PRD—原型覆盖状态定义

为避免再次混淆产品目标和现有原型，本 PRD 使用以下标记：

| 标记 | 含义 | 开发约束 |
|---|---|---|
| UI-A（原型已呈现） | 原型有对应页面/控件及可操作的演示交互 | 开发仍须连接真实业务服务，并通过真实客户端验证 |
| UI-P（部分呈现） | 有页面或入口，但关键业务步骤、状态或结果不完整 | 开发前需补齐交互规格或更新原型 |
| UI-G（原型缺口） | PRD 有产品需求，但 v2 原型没有相应页面/流程/控件 | 不得直接依据文字猜测实现；先补原型/页面规格 |
| DOMAIN（领域/运行时） | 属于数据模型、状态机、权限、Runtime、可靠性等，不一定要独立 UI | 通过契约、状态图、诊断/验收界面体现，不要求为每项建立独立页面 |
| P1/P2 | MVP 后增强或远期候选 | 不进入 MVP 的默认交付承诺 |

**重要：UI-A/UI-P 仅表示原型有无交互表现，不代表生产实现完成。** 当前 HTML 原型使用演示数据；消息、CLI 扫描、终端、工作流暂停、Diff 审批等行为没有连接真实后端。

## 4.5 已确认的原型缺口（进入开发前必须补齐）

| 缺口 ID | 需求主题 | v2 原型现状 | 需要补充的交互设计 |
|---|---|---|---|
| GAP-UI-01 | 启动时 Agent CLI 扫描 | 顶部静态 Runtime 状态；AI 组织有手动扫描入口 | 启动扫描中/完成/部分失败状态；未知 CLI；跳过/重试；扫描不阻塞进入工作台 |
| GAP-UI-02 | Work Item 完整创建 | 仅标题、类型、优先级、Team、Workflow | 需求背景、目标、范围、验收标准、附件/知识、Project/Repository、Team/Workflow 组合、保存草稿和执行方案预检 |
| GAP-UI-03 | Role Match / Node Executor Plan | 创建 Work Item 时未展示节点角色映射 | 展示每个节点需要的 Role、匹配 Employee、主备人、缺口和冲突 |
| GAP-UI-04 | Workflow 设计器 | 只有示例运行画布，添加节点只显示演示反馈 | 节点工具箱、节点属性、连线/依赖、并行/条件、校验、保存草稿、版本发布 |
| GAP-UI-05 | Assignment Preflight | 只选择 Employee、CLI、Runtime、Workspace | 能力匹配、CLI 健康/认证、执行路径、权限、输入 Artifact、Preflight 结果、Prepared/Locked 状态 |
| GAP-UI-06 | Session 生命周期 | 有 Chat 和 Session 信息弹窗 | Creating/Running/Idle/Needs Input/Lost/Recovering、Resume/Reconstruct/Cancel 的真实状态及动作 |
| GAP-UI-07 | Collaboration/Handoff/Inbox | 有简化消息、回复和确认按钮 | 收件人、投递/确认/处理分态、结构化 Handoff、Artifact 引用、拒绝/请求补充 |
| GAP-UI-08 | Git Worktree | Inspector 展示一个 Worktree 和 Claim 说明 | Worktree 列表、Claim 预检、远程 main 同步结果、分支状态、合并和清理异常处理 |
| GAP-UI-09 | Diff Review | 静态 Diff 和普通评论框 | 文件树、真实 SHA、行锚定评论、Review 结果、重新审查及权限 |
| GAP-UI-10 | Quality / Defect / Rework | 质量看板为摘要卡片和活动列表 | Test Run 详情、失败用例、Defect 创建/分配、Rework Cycle、复测、最终验收 |
| GAP-UI-11 | Artifact / Knowledge | 文档目录和样例产物 | Artifact 来源、版本、预览/下载、权限、审批/知识引用和失效引用处理 |
| GAP-UI-12 | Tree 导航可用性 | Tree 大部分节点只有视觉结构，点击行为未全部连接 | 为项目总览、仓库、分支、Worktree、员工、Inbox、Artifact、Workflow 等逐项定义导航/选择动作；Knowledge/Settings Tree 同样需要接线 |
| GAP-UI-13 | Layout 扩展能力 | 双 Pane、两种方向、比例、聚焦、Tab 跨 Pane 移动 | 若保留架构中的 Split Tree 目标，需新增嵌套 Pane、关闭 Pane、Tab 排序/固定/恢复和命名布局原型；若不做则从 MVP 明确移除 |
| GAP-UI-14 | Inspector 扩展对象 | 当前 Work Item、Workflow Node、Employee | 定义 Assignment、Attempt、Session、Runtime、Artifact、Approval、Defect 等对象的展示和操作 |
| GAP-UI-15 | Bottom Dock 扩展 | 当前 Terminal、Events、Inbox、Tests | 明确 Logs/Errors/Permission Requests 是否作为新 Tab 或并入现有面板，并定义筛选和下钻 |
| GAP-UI-16 | Project Directory 与 Project 编辑 | 当前仅显示单个项目卡片、仓库和 Work Item Tree，没有项目目录/创建编辑流程 | 明确多 Project 切换、创建/编辑/归档、Repository 绑定和 Project 级概览的入口；决定继续内嵌 Tree 还是增加页面 |
| GAP-UI-17 | Board / Work Item 状态迁移 | Work Center 有表格；Workbench 有示例看板 | 补充 Board 列、拖放反馈、状态机阻断、任务依赖、筛选和排序的真实交互 |
| GAP-UI-18 | 权限、成员和审计管理 | Settings Tree 有“成员与权限”“审计与日志”静态入口，未形成页面操作；人类成员邀请/角色授权流程未展示 | 明确本地 Owner/Admin、Human Member、Policy、Permission Grant、Audit 查询的页面入口和关键操作 |
| GAP-UI-19 | Work Item Overview / Detail | 当前 Inspector 展示 Work Item 摘要；无单独 Overview Tab 和完整详情编辑视图 | 明确目标、背景、范围、验收标准、团队/工作流快照、当前 Run、风险、活动历史的完整详情布局 |
| GAP-UI-20 | Team / Role / Employee 完整管理 | AI 组织有列表/卡片/角色卡；员工编辑为演示入口，Team/Role 版本化编辑与资格配置未覆盖 | 补 Team Editor、Role Editor、Employee Profile 编辑、成员资格/主备/优先级和版本历史交互 |

以上缺口是 v2 原型与完整 PRD 的差距清单。P0 功能对应的 UI-G 项必须在相关迭代进入开发前补齐；不得以“后端接口先实现、UI 后补”的方式绕过需求评审。

---

# 5. 功能需求

## 5.1 启动流程与本机 Agent CLI Discovery

**目标：** Maestro 启动后优先扫描当前 Runtime Node 可用的 Agent CLI/Host，使用户知道可以调用哪些真实执行资源，同时不因扫描失败阻塞进入产品。

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| DISC-001 | P0 | 应用首次启动自动触发本机 Agent CLI/Host 扫描 | 可看到扫描开始、进度、完成和异常状态；扫描结果可持久化 |
| DISC-002 | P0 | 后续启动执行增量扫描和健康检查 | 新增/升级/删除的 CLI 能被识别；旧发现记录保留历史 |
| DISC-003 | P0 | 支持通用发现机制，不限于硬编码固定清单 | 可通过 PATH、常见位置、注册信息、用户添加路径及扩展 Detector 发现资源 |
| DISC-004 | P0 | 区分发现、识别、连接、能力探测、验证和可执行状态 | UI 不将“发现可执行文件”误显示为“可执行” |
| DISC-005 | P0 | 展示 CLI 名称、路径、版本、来源、Adapter、协议、能力、认证、健康和最近检查时间 | 信息来自扫描/Adapter 实际结果，不以静态品牌列表代替 |
| DISC-006 | P0 | 支持重新扫描、手动添加路径、忽略/禁用和诊断 | 每项操作有明确反馈；手动添加项能重新探测 |
| DISC-007 | P0 | 未知 CLI 保留发现记录 | 显示 Unknown/Needs Adapter；可查看路径和探测失败原因 |
| DISC-008 | P0 | 单个 CLI 扫描失败不阻塞应用启动 | 可继续进入工作台；失败按资源项展示 |
| DISC-009 | P1 | 支持远程 Runtime Node 的 Agent 资源目录 | 仅在 I12 多设备能力中启用 |

## 5.2 组织与身份管理

### 5.2.1 Organization

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ORG-001 | P0 | 创建、查看、编辑和归档 Organization | 名称、描述、默认策略等可持久化；归档有保护提示 |
| ORG-002 | P0 | 组织概览展示项目、Team、Employee、Workflow、执行摘要 | 汇总值与实际对象一致 |
| ORG-003 | P0 | 管理 Human Member 与组织权限 | 可邀请/加入/停用成员；权限变化生效 |
| ORG-004 | P1 | 部门/多层组织架构 | 支持组织单元、负责人、成员继承策略 |

### 5.2.2 Role Library

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ROLE-001 | P0 | 创建、编辑、复制、停用和查看 Role Definition | Role 可独立于 Employee 创建和维护 |
| ROLE-002 | P0 | Role 描述职责、技能、必需能力、输入要求、输出契约和验收规则 | 编辑后保存且有字段校验 |
| ROLE-003 | P0 | 一个 Employee 可关联多个 Role Qualification | 可添加/移除资格；不影响历史快照 |
| ROLE-004 | P0 | Role 支持版本或修订历史 | 已运行的 Work Item 不被新版本追溯修改 |
| ROLE-005 | P1 | Role 模板库和组织级能力模型 | 可复用、比较和治理角色能力 |

### 5.2.3 Employee Directory

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| EMP-001 | P0 | 创建、编辑、启用、停用和查看 Employee Profile | 员工信息持久化，停用员工不能被新 Assignment 选择 |
| EMP-002 | P0 | Employee Profile 保存名称、头像/标识、介绍、职责、技能、角色资格、状态和并发策略 | 字段完整且可编辑 |
| EMP-003 | P0 | Employee Profile 不绑定 Agent CLI、Runtime、Team 或 Session | 员工详情不出现永久 CLI 关联；创建员工不要求选 CLI |
| EMP-004 | P0 | 员工可加入多个 Team | 变更成员关系不复制员工身份 |
| EMP-005 | P0 | 展示员工参与的 Work Item、历史 Assignment、Attempt、Session 和产物 | 仅显示有权限访问的记录，并可下钻 |
| EMP-006 | P0 | 同一 Employee 的前台写任务并发冲突可见 | 冲突时阻止分配或提供排队/改派选项 |
| EMP-007 | P1 | 员工工作负载、表现指标和容量管理 | 指标可追溯，不以单一 Agent 自评作为评分 |

### 5.2.4 Team Library / Team Editor

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| TEAM-001 | P0 | 创建、编辑、复制、归档和复用 Team | Team 独立存在，不要求关联特定 Workflow |
| TEAM-002 | P0 | Team 包含多个 Employee，可添加/移除成员 | 关系正确且变更可追溯 |
| TEAM-003 | P0 | 每个 Team Member 可设置团队内 Role Qualification、优先级、主备标记和参与状态 | 选择执行者时可以按资格筛选 |
| TEAM-004 | P0 | Team 支持版本/快照 | 已创建的 Work Item 保留当时 Team 快照 |
| TEAM-005 | P0 | 展示 Team 的角色覆盖情况和缺口 | 可见哪些角色有/没有合格成员 |
| TEAM-006 | P0 | Team 不能固定绑定一个 Workflow 或 CLI | Team 编辑页不要求选择流程或客户端 |
| TEAM-007 | P1 | 多团队联合执行同一 Work Item | 多 Team 的任务范围、协作权限和责任可区分 |

## 5.3 Project、Repository 与 Workspace

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| PROJ-001 | P0 | 创建、编辑、归档和查看 Project | Project 数据持久化；归档前检查活动 Work Item |
| PROJ-002 | P0 | Project 可绑定一个或多个 Repository | 保存仓库地址、默认分支、访问方式及有效状态 |
| PROJ-003 | P0 | Project Workspace 展示概览、Work Items、Repository、迭代、产物和团队执行情况 | 数据与 Work Center、Work Item 统一 |
| PROJ-004 | P0 | Workspace 可表示 Git Worktree 或普通工作目录 | 不将 Workspace 与 Git Worktree 混为一体 |
| PROJ-005 | P0 | 展示 Workspace 状态、路径、Repository、Branch、Base SHA 和所属 Attempt | 来源和生命周期可追溯 |
| PROJ-006 | P0 | 默认每个代码执行 Attempt 使用独立 Worktree | 并行 Agent 不会默认共享同一个可写目录 |
| PROJ-007 | P0 | Worktree 创建/删除异步执行并展示进度与错误 | 用户可继续其他操作；失败可重试 |
| PROJ-008 | P0 | 清理前检查未合并提交、脏工作区和进程占用 | 风险操作必须阻止或要求明确确认 |
| PROJ-009 | P0 | `.env`、凭证等 ignored 文件不得默认跨 Workspace 复制 | 文件共享需明确白名单和权限策略 |
| PROJ-010 | P1 | 容器化/远程 Workspace Provider | MVP 不要求 |

## 5.4 Work Center 与 Work Item 管理

### 5.4.1 Work Center

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WORK-001 | P0 | 提供 Work Item 看板和列表视图 | 数据来自持久化业务对象，切换视图不复制对象 |
| WORK-002 | P0 | 支持按 Project、状态、类型、优先级、负责人、Team、Workflow、阻塞状态筛选 | 筛选条件可组合、清除和恢复 |
| WORK-003 | P0 | 支持排序、分组、搜索和分页/虚拟滚动 | 大列表中操作可用 |
| WORK-004 | P0 | 提供我的待办、待审批、待回复、阻塞项和异常执行入口 | 待办来源可追溯到对象 |
| WORK-005 | P0 | 工作项状态以合法状态机变更 | 非法状态变化被拒绝并说明原因 |

### 5.4.2 Work Item 创建与编辑

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WORK-010 | P0 | 创建 Work Item，字段包含标题、类型、背景、目标、范围、约束、优先级、Project、附件和验收标准 | 必填校验明确；可保存草稿 |
| WORK-011 | P0 | Work Item 类型至少支持 Requirement/Feature/Bug/Technical Improvement/Delivery | 类型影响模板默认值但不改变通用工作项模型 |
| WORK-012 | P0 | 可选择已有 Team 和已有 Workflow | 能选择具体版本并预览用途 |
| WORK-013 | P0 | 可新建 Team、复用 Workflow | 新建 Team 后独立保存，再进入执行方案 |
| WORK-014 | P0 | 可复用 Team、新建 Workflow | Workflow 可独立保存/暂存，不强制改 Team |
| WORK-015 | P0 | 可同时新建 Team 和 Workflow | 两者分别创建、验证、保存，再建立组合关系 |
| WORK-016 | P0 | 系统根据 Workflow Node 的 Role Requirement 与 Team Member 资格生成候选执行人映射 | 每个节点解释候选来源和资格匹配情况 |
| WORK-017 | P0 | 唯一合格候选人可建议预选；多个候选需展示排序理由并允许人工调整 | 不静默自动锁定执行人 |
| WORK-018 | P0 | 缺少角色覆盖、必需输入或权限时阻止确认执行方案 | 错误定位到具体节点/字段，并提供修复入口 |
| WORK-019 | P0 | 执行预检包括 Workflow DAG、Team 角色覆盖、输入材料、Repository/Workspace、Runtime 可用性策略和权限配置 | 预检结果分 Pass/Warning/Blocker |
| WORK-020 | P0 | 确认后创建 Work Item Revision、Team/Workflow Snapshot、Execution Plan 和 Workflow Run | 保存快照，确保未来模板变更不影响当前运行 |
| WORK-021 | P0 | 创建/编辑 Work Item 与保存 Execution Plan 不创建 Employee Session 或 Provider Session | 可通过数据库/运行事件验证没有提前创建 |
| WORK-022 | P0 | Work Item 支持版本修订与变更说明 | 修改目标/范围/验收条件会形成新 Revision 或可审计变更 |
| WORK-023 | P1 | 自动生成候选任务拆解和执行方案建议 | 人类确认后才能成为正式计划 |

### 5.4.3 Work Task、Board 与依赖

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| TASK-001 | P0 | 创建、编辑、删除/取消、查看 Work Task | 任务关联 Work Item、负责人/角色、验收标准和产物 |
| TASK-002 | P0 | 任务支持依赖、前置、后置、阻塞关系 | 不允许依赖环；阻塞原因可查看 |
| TASK-003 | P0 | Board 展示 To Do、Ready、In Progress、Blocked、In Review、Done 等阶段 | 具体状态以状态机为准；拖动不能绕过规则 |
| TASK-004 | P0 | 支持任务优先级、标签、估计信息、负责人和计划日期 | 可排序、筛选和追溯修改 |
| TASK-005 | P0 | 状态更新有历史、操作者和时间 | 状态变化不可无痕覆盖 |
| TASK-006 | P0 | 任务与 Node Run、Assignment、Attempt 关联 | 业务任务与一次 Agent 执行保持分离 |

### 5.4.4 Git Claim 与任务防重复机制

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| GIT-001 | P0 | 研发任务领取只能从主分支最新状态执行 | Claim 前检查当前 main 与 remote main 同步 |
| GIT-002 | P0 | Claim 先将任务状态改为 Claimed 并推送远程 main | 远端同步失败时不得创建 Feature Branch/Worktree |
| GIT-003 | P0 | 多端并发领取同一任务时，只有远程 main 成功推送的一方获得 Claim | 失败方遇到 non-fast-forward/冲突后刷新并重新选择任务 |
| GIT-004 | P0 | Claim 成功后才创建 Feature Branch / Worktree | Branch/Worktree 记录任务、执行者和 Base SHA |
| GIT-005 | P0 | 开发后必须执行自测、独立审查、自动化测试和真实客户端验证 | 验证报告绑定提交 SHA/构建 ID |
| GIT-006 | P0 | 全部验证通过后才能合入 main | 未通过或 BLOCKED 不允许标记完成 |
| GIT-007 | P0 | 合并回 main 后，才在 main 更新任务为 Completed 并同步远端 | 状态与 Git 历史一致 |
| GIT-008 | P0 | Completed 同步后才清理 Worktree/Feature Branch | 清理失败进入 cleanup-pending，不伪装成功 |
| GIT-009 | P0 | 一个执行者在一个任务完成、清理和证据同步前不能领取下一个任务 | UI/流程限制同时领取数量 |
| GIT-010 | P0 | 领取、分支、提交、合并、完成标记和清理均有可查询记录 | 可按 Task ID 还原完整过程 |

## 5.5 Workflow Library、Canvas 与执行

### 5.5.1 Workflow Definition / Version

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WF-001 | P0 | 创建、编辑、复制、归档和复用 Workflow Template | Workflow 独立于 Team，支持多项目复用 |
| WF-002 | P0 | Workflow 有 Draft、Published 等版本状态 | 已发布版本不可原地篡改 |
| WF-003 | P0 | Workflow Node 声明 Role Requirement、输入、输出、验收、超时和失败策略 | 不写入具体 Employee/CLI |
| WF-004 | P0 | Canvas 支持节点拖放、编辑、删除、移动、连线和布局调整 | 编辑后可保存并重新打开 |
| WF-005 | P0 | 支持节点依赖、串行、并行和汇合 | DAG 校验无环，运行顺序正确 |
| WF-006 | P0 | 首批节点类型支持 Agent Task、Parallel Group、Review、Human Approval、Condition、Handoff、Test | 每种节点具备输入输出和状态说明 |
| WF-007 | P0 | 支持 Workflow 校验 | 错误定位到未连接、缺少输入、角色未声明、循环依赖等位置 |
| WF-008 | P0 | 支持 Workflow Version 发布、复制和变更历史 | 既有 Run 继续使用原版本快照 |
| WF-009 | P0 | Workflow Template 不绑定固定 Team、Employee 或 CLI | 不允许将运行时分配写入模板定义 |
| WF-010 | P1 | 更丰富的动态子流程、表达式和扩展节点 SDK | 以安全沙箱与版本兼容为前提 |

### 5.5.2 Workflow Run / Node Run

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| WFR-001 | P0 | 从 Work Item Execution Plan 创建 Workflow Run | Run 保存模板/团队/计划的不可变快照 |
| WFR-002 | P0 | 节点依赖满足后自动进入 Ready | 不满足依赖不能提前运行 |
| WFR-003 | P0 | 并行节点可并发执行，汇合节点等待全部必需输入 | 运行状态和事件顺序可追踪 |
| WFR-004 | P0 | 支持暂停、恢复、取消、重试和失败处理 | 操作受状态机和权限控制 |
| WFR-005 | P0 | 支持人工审批节点 | 审批未通过/未完成时下游保持等待 |
| WFR-006 | P0 | 支持 Condition 分支 | 分支条件有版本、输入和结果记录 |
| WFR-007 | P0 | 支持节点输入输出 Artifact 和结构化数据 | 下游可引用上游产物版本 |
| WFR-008 | P0 | Workflow Run/Node Run 在应用刷新或重启后可重建 | 不依赖前端内存状态 |
| WFR-009 | P0 | 节点失败、超时、取消、阻塞和未知结果有明确状态 | 不将 unknown 归并为 failed 或 succeeded |
| WFR-010 | P0 | 每次节点真实执行都有 Attempt | 旧 Attempt 迟到事件不能覆盖当前有效 Attempt |
| WFR-011 | P1 | 事件触发流程、动态拆解和自动返工 | 可停用、版本化、审计和防重 |

## 5.6 Execution Assignment、Runtime 与 Agent Adapter

### 5.6.1 Assignment

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ASN-001 | P0 | Node Run Ready 后进入 Assignment 准备流程 | 不在 Workflow 创建时提前锁定 CLI |
| ASN-002 | P0 | 分配面板展示候选 Employee、Role Match、占用状态和备选员工 | 用户可理解选择理由 |
| ASN-003 | P0 | 用户选择具体 Agent Installation、Runtime Node 和交互 Surface | 只显示符合能力和权限要求的资源 |
| ASN-004 | P0 | Assignment 配置 Workspace、路径授权、输入 Artifact、工具权限和验收条件 | 形成可审查的环境/权限快照 |
| ASN-005 | P0 | 状态支持 Draft/Prepared/Preflight/Locked/Released 等阶段 | 每次转换有条件和审计 |
| ASN-006 | P0 | Prepared 阶段可调整 Employee、CLI、Runtime、Workspace 和权限 | 尚未启动时调整不产生 Session |
| ASN-007 | P0 | Start 前执行 Preflight，检查 CLI 健康、权限、路径、依赖、工作目录、Session 能力 | Blocker 阻止启动，Warning 需确认 |
| ASN-008 | P0 | Preflight 通过后锁定 Assignment，创建 Attempt 并派发 | 同一 Assignment 重复点击不会创建重复执行 |
| ASN-009 | P0 | Assignment 保存 Employee/CLI/Runtime/Workspace/Permission/Capability 快照 | 后续资源变化不追溯改变本次 Attempt |
| ASN-010 | P0 | 执行中允许有权限的用户暂停、取消、重新分配或补充指令 | 操作反馈与真实 Host 状态一致 |

### 5.6.2 Runtime Resource Management

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| RUN-001 | P0 | 展示本机 Runtime Node 身份、版本、健康和连接状态 | 状态由 Daemon 心跳/探测提供 |
| RUN-002 | P0 | Runtime Node 资源列表显示 Agent Installation 和能力快照 | 能追溯 OS、版本和 Adapter 证据 |
| RUN-003 | P0 | 展示 Process、PTY、Workspace 和活动 Session 的运行摘要 | 不暴露不必要的敏感环境信息 |
| RUN-004 | P0 | 支持 Runtime 诊断、重连和健康检查 | 错误可定位到 Runtime/Adapter/Host 层 |
| RUN-005 | P1 | 注册和管理多个远程 Runtime Node | 进入 I12 |

### 5.6.3 Agent Adapter

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ADP-001 | P0 | 支持 Native Structured Adapter、ACP Adapter、Terminal Adapter 三种接入类型 | 业务层统一使用能力契约，不按品牌写死流程 |
| ADP-002 | P0 | Adapter 支持发现/识别、版本探测、健康检查和能力快照 | 未验证能力不能标为支持 |
| ADP-003 | P0 | 能力至少包含 launch、streaming、structuredChat、terminal、terminalBackedChat、transcript、resume、cancel、permissionRequests、toolEvents、fileChanges、subagents、modelSelection、forkSession、surfaceSwitch | 每项独立标注 Supported/Unsupported/Not Tested |
| ADP-004 | P0 | Agent 公开活动、工具事件和文件变化可映射为统一事件模型 | 事件保留来源和原始关联信息 |
| ADP-005 | P0 | 不支持结构化能力的 CLI 可用 Terminal Adapter 提供受限交互 | 不得伪装具有 Transcript/Resume/Permission 等能力 |
| ADP-006 | P0 | Adapter 错误分类、取消、超时、断连和资源清理 | 不遗留可疑进程或错误状态 |
| ADP-007 | P0 | 不同 Host/OS/版本能力具有实测证据 | 兼容矩阵区分 Pass/Fail/Blocked/Not Tested/Unsupported |
| ADP-008 | P1 | 允许第三方扩展 Adapter/Detector | 插件安全模型另行评审 |

## 5.7 Employee Session 与 Agent Session Workspace

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| SES-001 | P0 | 创建 Agent Task 时按需创建或唤醒 Employee Session | 创建员工/工作流/计划时不创建 Session |
| SES-002 | P0 | 持久化 Maestro Session ID 和 Provider Session Binding | 关闭 UI 后可查询逻辑 Session 和外部映射 |
| SES-003 | P0 | 一个 Employee 可有多个不同 Work Item/Assignment 的独立 Session | 上下文与 Workspace 安全隔离 |
| SES-004 | P0 | Session 列表支持按 Employee、Project、Work Item、状态、Host 筛选 | 搜索和导航能定位来源 |
| SES-005 | P0 | Session 状态至少表达 Creating、Running、Idle、Needs Input、Stopped、Lost、Completed、Failed 等 | 不把 Lost 显示为 Running |
| SES-006 | P0 | 支持流式响应或终端输出 | 断线后可按事件游标补拉；不重复显示消息 |
| SES-007 | P0 | 展示公开工具调用、命令、文件变化和执行状态 | 不采集私有推理链 |
| SES-008 | P0 | 用户可向运行中的员工补充指令、暂停、恢复或取消（以 Host 能力为准） | 未支持动作禁用并说明限制 |
| SES-009 | P0 | 支持查看相关 Terminal、Diff、Artifact 和运行日志 | 所有视图关联同一 Session/Attempt |
| SES-010 | P0 | Session/Host 中断时明确显示恢复能力和状态 | 支持 Resume 则尝试 Resume；否则进入重建上下文或 Lost |
| SES-011 | P0 | 恢复/重启使用新的 Attempt 记录或明确恢复链路 | 不覆盖既有执行记录 |
| SES-012 | P0 | 真实 Host 不支持 Resume 时，允许用 Artifact/摘要/事件重建新上下文 | 明确标记 Reconstructed，不冒充原 Session Resume |
| SES-013 | P1 | Session Fork、跨 Host 迁移和更丰富 Transcript 管理 | 以 Adapter 实测能力为前提 |

## 5.8 Multi-Agent Collaboration：协作室、Inbox 与 Handoff

### 5.8.1 Collaboration Room

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| COL-001 | P0 | 每个 Work Item 可拥有独立 Collaboration Room | Room 与 Employee Session 分离 |
| COL-002 | P0 | Room 时间线聚合人类、员工和系统的消息、问题、决策、评审、进度和交接 | 消息可按类型、发送者和时间筛选 |
| COL-003 | P0 | 每个 Employee 保持自己的 Session | Room 不创建或共享一个多 Agent Provider Session |
| COL-004 | P0 | 消息支持明确发送者、接收者、类型和关联 Work Item/Task/Attempt/Artifact | 收发关系可追溯 |
| COL-005 | P0 | 支持 Question/Answer，回答可关联原问题 | 问题状态显示待回复/已答复/关闭 |
| COL-006 | P0 | 支持 Review Request/Result 和 Decision | Review/Decision 形成正式记录 |
| COL-007 | P0 | 支持人类加入讨论、补充需求、确认决策和提出阻塞 | 操作人及时间可追溯 |
| COL-008 | P0 | 普通消息不会直接修改业务状态 | 需要通过正式 Command、Gate 或状态转换 |

### 5.8.2 Agent Inbox 与消息投递

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| INB-001 | P0 | 每个 Employee 有待处理消息/任务 Inbox 视图 | Inbox 项显示来源、类型、关联对象和优先级 |
| INB-002 | P0 | 支持发送、投递、接收确认、处理和关闭等独立状态 | 发送成功不等于已读或已处理 |
| INB-003 | P0 | 离线/未运行员工重新上线后能够获取未处理 Inbox | 投递可重试且幂等 |
| INB-004 | P0 | 重复投递不得重复创建业务任务 | 使用稳定 Message/Delivery ID |
| INB-005 | P0 | 消息体支持 Artifact Reference，较大文件不直接塞入消息体 | 收件方需具备 Artifact 权限 |
| INB-006 | P0 | 默认限制跨 Workflow Run/Work Item 的消息访问 | 越界需明确授权并审计 |
| INB-007 | P0 | 用户可从全局或 Work Item 视图查看需自己处理的 Inbox 项 | 待办计数与未处理项一致 |

### 5.8.3 Handoff

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| HOF-001 | P0 | 员工可向其他 Employee/Role/Team 发起正式 Handoff | 必须选择目标和下一步任务 |
| HOF-002 | P0 | Handoff 至少包含目标、背景、已完成事项、未完成事项、决策、风险、输入 Artifact 和验收条件 | 不允许只有一句无上下文消息 |
| HOF-003 | P0 | 接收方可确认、拒绝或请求补充 | 状态和原因可追溯 |
| HOF-004 | P0 | 接收确认后才按规则创建后续 Assignment/Attempt | 不把来源 Session 转移给接收方 |
| HOF-005 | P0 | Handoff 关联来源员工/任务/Session/Attempt 和目标员工/任务/Role | 全链路可追踪 |
| HOF-006 | P0 | Handoff 的输入/输出 Artifact 需可访问且版本明确 | 失效引用要显示错误并提供修复入口 |

### 5.8.4 Decision Gate 与审批

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| GATE-001 | P0 | Question 与 Decision Gate 分离 | 非阻塞问题不会意外暂停流程 |
| GATE-002 | P0 | Decision Gate 可要求人类确认/拒绝/补充信息 | 未完成 Gate 时相关节点保持 Waiting Human |
| GATE-003 | P0 | 审批记录包含审批人、内容、依据、时间和结果 | 可审计、不可无痕删除 |
| GATE-004 | P0 | 支持代码、架构、权限、高风险命令和最终交付等审批场景 | 不同场景有明确策略 |
| GATE-005 | P1 | 可配置审批策略和审批链 | 策略版本化和权限隔离 |

## 5.9 执行监控与事件中心

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| OBS-001 | P0 | 提供 Execution Center 汇总 Workflow Run、Node Run、Employee、CLI、Attempt 和状态 | 数据来自持久化运行状态 |
| OBS-002 | P0 | 展示每个员工正在执行的任务、当前阶段、最近公开活动和阻塞原因 | 不把模型内部私有推理显示为活动 |
| OBS-003 | P0 | 展示执行时间线和状态变更 | 每条事件可打开来源对象 |
| OBS-004 | P0 | 日志/事件支持按 Project、Work Item、Workflow Run、Employee、Session、Attempt、Runtime 筛选 | 过滤结果保留来源标识 |
| OBS-005 | P0 | 展示超时、退出码、断连、取消结果、权限请求和失败诊断 | 不确定状态需标为 Unknown/Needs Reconcile |
| OBS-006 | P0 | 应用刷新后可以恢复事件列表与当前状态 | 使用持久化事件游标补拉 |
| OBS-007 | P0 | 旧 Attempt 事件不能覆盖当前 Attempt 状态 | 迟到事件仅记入历史/审计 |
| OBS-008 | P0 | 支持手动重试、恢复、重新分配和人工接管 | 每次操作产生事件和新的 Attempt/Assignment 记录 |
| OBS-009 | P1 | 运行效率、成功率、失败原因、等待时长和资源使用统计 | 指标口径明确且可导出 |

## 5.10 Artifact、Diff Review 与交付成果

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| ART-001 | P0 | 支持登记和查看 PRD、架构设计、任务计划、代码报告、测试报告、日志、截图等 Artifact | Artifact 有类型、名称、版本、来源、创建者和关联对象 |
| ART-002 | P0 | Artifact 有版本和来源追踪 | 每个版本关联 Work Item、Task、Node Run、Attempt、Employee、Session 等可用信息 |
| ART-003 | P0 | 支持 Artifact 预览、下载、版本对比和权限控制 | 无权限时不可访问文件内容 |
| ART-004 | P0 | 支持真实 Git Diff、Commit、Branch、Worktree 信息展示 | Diff 来自真实仓库状态而非静态样例 |
| ART-005 | P0 | 支持行级评论、文件级评论、Review Request/Result | 评论关联文件路径和 Diff 版本/SHA |
| ART-006 | P0 | 支持代码审查状态和修改后重新审查 | 新提交需产生新的 Review Context |
| ART-007 | P0 | Artifact 删除/归档有引用检查和审计 | 删除不能破坏历史 Work Item 证据 |
| ART-008 | P1 | 知识条目自动从高质量 Artifact/Decision 中提取候选 | 用户确认后才能进入长期知识库 |

## 5.11 Quality、Test、Defect 与 Rework

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| QLT-001 | P0 | Work Item 可定义验收标准和质量门禁 | 标准可在创建和执行过程中查看 |
| QLT-002 | P0 | QA/测试任务可记录测试环境、测试范围、版本 SHA、用例和结果 | Test Run 可复现和追溯 |
| QLT-003 | P0 | 支持 Test Report Artifact | 报告关联 Test Run、Attempt、Commit/Artifact 版本 |
| QLT-004 | P0 | 测试失败可创建 Defect | Defect 包含步骤、预期/实际、严重级别、证据和关联版本 |
| QLT-005 | P0 | Defect 可分配到开发任务或形成独立 Rework Task | 原始失败历史不得覆盖 |
| QLT-006 | P0 | 支持有界 Rework Cycle | 每轮修复/复测有独立记录、结果和轮数限制 |
| QLT-007 | P0 | 修复后 QA 能针对新 SHA/新版本重新测试 | 不沿用旧版本 PASS |
| QLT-008 | P0 | 区分 Execution Outcome、Quality Result 和 Business Acceptance | Agent 执行成功不等于质量通过或人类验收 |
| QLT-009 | P0 | 最终验收关联代码版本、Diff、Test Report、审批、Artifact 和未解决风险 | 验收证据齐备后才能交付 |
| QLT-010 | P1 | 质量趋势、缺陷归因和团队/员工质量分析 | 不以简单通过率作为唯一绩效依据 |

## 5.12 Knowledge Center

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| KNW-001 | P0 | 提供 Knowledge/Artifact 基础目录和检索入口 | 能按项目、类型、来源和时间查找文档/产物 |
| KNW-002 | P0 | 支持保存正式 Decision、技术方案、规范和 Handoff 作为可引用资产 | 每条知识有来源、创建者、版本和适用范围 |
| KNW-003 | P0 | 支持从 Work Item、Artifact 和协作消息跳转知识条目 | 权限与引用上下文一致 |
| KNW-004 | P1 | 组织/项目知识空间、全文/语义检索和来源引用 | 检索结果显示原始来源与版本 |
| KNW-005 | P1 | Employee Memory、会话摘要、过期知识和冲突治理 | 默认受控，不自动将所有聊天写成记忆 |

## 5.13 Settings、通知与审计

| ID | 优先级 | 需求 | 验收标准 |
|---|---|---|---|
| SET-001 | P0 | 通用设置包括语言、主题、启动方式、默认布局和快捷键 | 设置可持久化并可恢复默认 |
| SET-002 | P0 | Runtime 设置展示 Daemon、Adapter、日志和本地存储状态 | 支持诊断和健康检查 |
| SET-003 | P0 | 权限设置控制命令、文件路径、网络访问和高风险动作 | 权限在执行端强制校验 |
| SET-004 | P0 | 通知中心汇总 Inbox、Approval、Blocker、异常和交付事件 | 每条通知可打开相关业务对象 |
| SET-005 | P0 | 审计记录关键业务状态变化、授权、审批和资源操作 | 操作者、时间、对象、结果和来源完整 |
| SET-006 | P0 | 凭证、Token 和密钥脱敏 | 密钥不得出现在日志、Artifact、Event、Handoff 或普通 UI 文本中 |
| SET-007 | P1 | 审计查询、导出、保留策略和更细粒度权限模板 | 进入企业治理阶段 |

---

# 6. 关键业务流程与交互要求

## 6.1 应用启动与资源准备

**触发：** 用户启动 Maestro。

1. 启动 Desktop Shell 和本地 Daemon/Runtime 状态连接。
2. 优先触发本机 Agent CLI/Host 增量扫描与健康检查。
3. 展示发现/识别/连接/能力/验证/可执行状态。
4. 未发现 CLI、CLI 扫描失败或 Daemon 不健康时，允许进入工作台查看其他业务内容；与执行相关的动作按具体能力禁用并解释。
5. 用户可手动重扫、添加路径、忽略或诊断。
6. 进入上次工作台上下文；首次使用时默认进入工作台，组织结构与员工概览通过“AI 组织”入口查看。

**异常要求：** Discovery 超时不得无限阻塞应用；Daemon 连接失败时可显示离线/只读模式（若已有缓存），并禁止产生无法持久化的执行命令。

## 6.2 创建需求并建立执行方案

**入口：** 工作中心 → 新建工作项，或工作台 Context Header / Workspace Tree → 新建工作项。当前 v2 原型只有快速创建弹窗；完整需求录入与执行方案向导属于 GAP-UI-02/03。

1. 填写标题、类型、背景、目标、范围、优先级、输入材料和验收标准。
2. 选择 Project/Repository/Workspace 上下文。
3. 选择已有/新建 Team。
4. 选择已有/新建 Workflow。
5. 系统读取 Workflow Version 的 Node Role Requirements，并从 Team Version 中匹配候选 Employee。
6. 展示节点执行人建议、主备人、资格差距、并发冲突和缺失能力。
7. 用户确认执行人映射；如有缺口，允许返回编辑 Team/Workflow，不允许跳过必要条件。
8. 系统执行工作流 DAG、输入/输出、团队覆盖、仓库、权限和资源策略预检。
9. 创建 Work Item Revision、Team Snapshot、Workflow Snapshot、Execution Plan 和 Workflow Run。
10. 展示当前 Work Item 工作台；v2 原型默认左 Pane 打开 Agent Chat、右 Pane 打开 Workflow Run，并在两个 Pane 中提供 Board、Collaboration、Diff、Terminal 等 Tab。若未来增加 Overview 等默认视图，必须先更新原型和布局预设。

**禁止行为：** 第 9 步不得因建立计划而创建 Agent Session、Provider Session 或启动 CLI。

## 6.3 节点 Ready 与执行资源分配

1. 依赖满足后，Workflow Runtime 将 Node Run 置为 Ready。
2. Scheduler 根据 Node Executor Plan 查找符合资格的 Employee，并检查启用状态、租约和容量。
3. 用户从 Workflow Node Inspector 点击“分配执行资源”，打开 Assignment 弹窗，选择 Employee、Agent CLI Installation、Runtime Node 和 Workspace；交互 Surface、输入 Artifact、权限范围和 Preflight 当前未在 v2 原型中呈现，属于 GAP-UI-05。
4. 展示 Agent 能力匹配：必需能力、已验证能力、不支持/未验证能力和风险提示。
5. 用户保存 Prepared Assignment；仍可更换执行人/CLI/目录/权限。
6. 点击 Start 后执行 Preflight；Blocker 必须修复，Warning 可按策略由有权限者确认。
7. Preflight 通过后锁定 Assignment，创建 Attempt，按需创建/唤醒 Session 并派发任务。
8. 显示当前 Attempt、Session 和执行状态；重复点击 Start 不得重复派发。

## 6.4 多 Agent 并行执行

1. Workflow Runtime 根据 DAG 和并行组解锁多个 Node Run。
2. 各 Node Run 分配独立 Employee/Assignment/Attempt/Workspace。
3. 每名 Employee 使用独立 Session；同一项目不同执行任务默认使用隔离 Workspace/Worktree。
4. Room 聚合进度、Question、Answer、Blocker、Handoff、Review 和 Decision。
5. 上游 Artifact 作为明确输入引用传给下游员工；不得依赖隐式共享 Session 上下文。
6. Workflow Runtime 根据有效 Attempt、节点输出契约和质量 Gate 决定是否解锁后续节点。

## 6.5 正式交接

1. 来源员工从 Session/Room 创建 Handoff。
2. 选择目标 Employee/Role/Team 和后续任务。
3. 填写目标、背景、已完成、未完成、风险、决策、输入 Artifact 和验收标准。
4. 接收方 Inbox 收到待处理项。
5. 接收方确认、拒绝或请求补充。
6. 接受后，系统按照当前 Workflow/权限策略创建或解锁后续 Assignment/Node Run。
7. Handoff 状态、来源/目标 Session 和产物引用全程可追溯。

## 6.6 QA、缺陷与返工

1. QA Node 执行测试并生成 Test Run 与 Test Report。
2. 失败用例按需创建 Defect，关联测试版本、代码 SHA、输入、步骤和日志。
3. Defect 创建独立 Rework Task/Cycle，派发给相应开发员工。
4. 开发员工在新的或明确复用的 Workspace 中修复，生成新提交和 Artifact。
5. QA 针对新版本重新运行测试并生成新的 Test Run。
6. 每轮失败/修复/复测都追加历史，不覆盖原始报告。
7. 达到全部验收标准后，Work Item 进入 Ready for Acceptance，由人类或授权审批规则确认。

## 6.7 执行中断与恢复

1. Runtime/Host/Daemon 报告退出、断连、超时或不确定状态。
2. 系统持久化 Assignment、Attempt、Session Binding、最后 Event Cursor、Checkpoint 和 Artifact References。
3. UI 显示状态为 Interrupted、Lost、Unknown 或 Recovering，不伪装为 Running。
4. 若同一 Host 能力支持且原 Session 存在，则尝试 Resume。
5. 若不支持 Resume，或更换 CLI/Host，则保留 Maestro Session 逻辑身份，建立新 Provider Binding 和新 Attempt，使用摘要/Artifact/事件重建上下文。
6. 恢复后执行输出校验与依赖判断；恢复失败允许人工重试、改派或终止。
7. 旧 Attempt 迟到消息只追加审计，不能覆盖新 Attempt 状态。

## 6.8 用户最终验收与交付

1. 在 Workbench 中打开 Artifact / Diff Review Tab，并进入“质量治理”页面查看 Test、Review、Quality Gate、Defect、交付和异常摘要；完整 Defect/Rework/Acceptance 操作链属于 GAP-UI-10。
2. 所有必需质量门禁通过或有明确授权豁免。
3. 人类执行 Accept/Reject/Request Changes。
4. Accept 后 Work Item 进入 Accepted/Delivered；Reject/Request Changes 生成明确返工事项。
5. 记录最终验收人、时间、依据、代码 SHA、测试版本和 Artifact 清单。

## 6.9 Git 任务领取

```text
同步最新 main
  → 检查 Work Task 未领取
  → 在 main 更新为 Claimed
  → 推送远程 main（成功才算 Claim 成功）
  → 创建 Feature Branch / Worktree
  → 开发与自测
  → Push / 独立 Code Review
  → 自动化、集成和真实客户端验证
  → 问题修复并对新 SHA 重新验证
  → 全部 PASS 后合并 main
  → main 上标记 Completed 并推送
  → 清理 Worktree / Feature Branch
  → 允许领取下一任务
```

任何步骤失败必须保留明确状态和恢复路径，不允许把本地修改状态当作远程 Claim 成功。

---

# 7. 核心状态与业务规则

以下状态是产品语义要求。具体枚举、字段和事件结构由领域/接口契约文档冻结。

## 7.1 Work Item 状态

建议：

```text
draft → configured → ready_to_run → running
                               ↘ waiting_human / blocked
running → ready_for_acceptance → accepted → delivered
允许的未完成状态 → cancelled
```

规则：
- Draft 可编辑；Configured 表示 Team/Workflow/Execution Plan 已建立。
- Ready to Run 表示启动条件已满足，不代表 Agent 已启动。
- Running 表示 Workflow Run 正在推进。
- Waiting Human 表示存在必须由人处理的 Gate。
- Blocked 表示依赖、资源、权限或执行异常使工作无法继续。
- Ready for Acceptance 表示执行与质量证据已准备，等待业务验收。
- Accepted 与 Delivered 区分验收通过和完成交付归档。

## 7.2 Work Task / Node Run 状态

```text
waiting_dependency → ready → assignment_prepared → preflight
→ creating_session → running → succeeded
```

异常/旁路状态包括 `blocked`、`waiting_human`、`interrupted`、`failed`、`cancelled`、`skipped`、`unknown`。

## 7.3 Assignment 状态

```text
draft → prepared → preflight → locked → released
              ↘ failed
```

- `prepared` 阶段允许调整 Employee、CLI、Runtime、Workspace 和权限。
- `locked` 后本次 Attempt 环境快照不可原位修改。
- 重新分配需要创建新的 Assignment/Attempt 关系，不覆盖原记录。

## 7.4 Attempt 状态

至少区分 Queued、Starting、Running、Succeeded、Failed、Cancelled、Interrupted、Lost、Unknown、Superseded。

每个 Attempt 具有唯一 ID、递增序号、开始/结束时间、来源 Assignment、Runtime、CLI、Workspace、Maestro Session、Provider Binding、错误/退出原因、恢复来源和结果引用。

## 7.5 Session 状态

至少区分 Creating、Running、Idle、Needs Input、Stopped、Lost、Recovering、Completed、Failed、Unknown。

- Session 的业务身份和 Host 绑定分离。
- UI Detach 不等同终止执行。
- Lost 不能显示为 Running。
- Resume 与 Reconstruct Context 必须显示不同结果。

## 7.6 Collaboration Message Delivery 状态

```text
pending → delivered → acknowledged → responded/closed
```

可包含 Failed、Retrying、Expired 等辅助状态。发送、投递、确认、处理必须独立表达。

## 7.7 Quality 与 Business Acceptance 状态

| 维度 | 状态 | 含义 |
|---|---|---|
| Execution Outcome | Running / Succeeded / Failed / Cancelled | Agent 本次执行结果 |
| Quality Result | Pending / Passed / Failed / Waived | 测试/审查是否通过 |
| Business Acceptance | Pending / Approved / Rejected | 人类或业务规则是否接受成果 |

三者禁止合并为单一 Completed 字段。Agent 自报完成只能形成执行报告，不能替代 Artifact、Test/Review 和 Acceptance。

---

# 8. 页面与功能规格目录（与 Workbench v2 原型映射）

本目录按原型真实一级路由和工作区组件组织。`UI-A/UI-P/UI-G/DOMAIN` 的含义见 4.4。

| 页面/组件 ID | 对应原型入口 | 包含区域/子视图 | 当前覆盖 | 备注 |
|---|---|---|---|---|
| WB-APP | 全局应用外壳 | Global App Bar、Global Navigation、Toast、Modal Overlay | UI-A/UI-P | 基础结构存在；搜索/通知/组织菜单仍是演示交互 |
| WB-TREE | 左侧上下文 Tree | Project、Repository、Branch、Worktree、Work Item、Agent、Inbox、Artifact、Workflow | UI-P | 大部分节点可见但尚未全部接通导航 |
| WB-SURFACE | 工作台 | Context Header、双 Pane、Tab Bar、Chat、Board、Workflow、Terminal、Diff、Collaboration、Artifact | UI-A/UI-P | 有完整视觉骨架；多数数据/动作模拟 |
| WB-INSPECTOR | 右侧 Inspector | Work Item、Workflow Node、Employee | UI-P | 其他领域对象尚无对应视图 |
| WB-DOCK | Bottom Dock | Terminal、运行事件、Agent Inbox、测试输出 | UI-A/UI-P | 仅四种 Dock Tab |
| PG-01 | 工作中心 | 统计卡、工作项列表、状态/团队筛选、新建工作项 | UI-A/UI-P | 当前只有示例数据和简化创建弹窗 |
| PG-02 | AI 组织 | 组织总览、AI 员工、团队、角色、Runtime Nodes、Agent CLI 安装 | UI-A/UI-P | 部分页面有表格/卡片；创建/编辑和扫描为演示 |
| PG-03 | 工作流中心 | 模板统计、运行统计、模板卡片、导入/新建 | UI-A/UI-P | 无完整 Workflow Editor 页面；设计通过 Workbench Workflow Tab 打开 |
| PG-04 | 知识中心 | 知识空间、文档统计、最近更新、导入/新建 | UI-A/UI-P | 预览、版本、权限、检索深度待补齐 |
| PG-05 | 质量治理 | 测试/Review/Gate/Defect/交付/异常摘要和活动 | UI-A/UI-P | 仅 Dashboard 摘要，没有完整缺陷和返工操作链 |
| PG-06 | 设置 | 工作台偏好、Session 恢复、CLI 发现、执行分配、Git Claim、Runtime 选项 | UI-A/UI-P | 表单保存为本地演示反馈，没有完整持久化/诊断 |
| PG-07 | 帮助 | 快捷键、基本使用说明 | UI-P | 当前由全局帮助弹窗承载 |
| PG-08 | Project 管理 | Project Directory、Project 创建/编辑、Repository 绑定 | UI-G | 当前只有单项目示例树，见 GAP-UI-16 |
| PG-09 | Human Member / Permissions / Audit | 人类成员、授权策略、审批权限、审计检索 | UI-G | Settings Tree 有静态入口，见 GAP-UI-18 |
| PG-10 | Work Item Overview / Detail | 需求上下文、验收标准、当前 Run、风险和历史 | UI-G | 当前由 Inspector 展示摘要，完整详情见 GAP-UI-19 |
| PG-11 | Team / Role / Employee Editors | 组织资产的完整创建、编辑、版本和成员资格配置 | UI-P/UI-G | 当前以卡片/列表和简化弹窗为主，见 GAP-UI-20 |
| FLOW-01 | 新建 Work Item 弹窗 | 标题、类型、优先级、Team、Workflow | UI-P | GAP-UI-02/03 |
| FLOW-02 | Execution Assignment 弹窗 | Employee、Agent CLI、Runtime Node、Workspace | UI-P | GAP-UI-05 |
| FLOW-03 | 打开视图弹窗 | 7 种 Tab 视图类型 | UI-A | 同类型多资源实例还未定义 |
| FLOW-04 | Layout 弹窗 | 左右/上下布局、分栏比例 | UI-A | 仅双 Pane；GAP-UI-13 |
| FLOW-05 | Collaboration 消息弹窗 | 类型和正文 | UI-P | GAP-UI-07 |
| FLOW-06 | Diff 评论弹窗 | 审查意见 | UI-P | GAP-UI-09 |
| FLOW-07 | Employee 创建弹窗 | 名称、Role、Team、职责 | UI-P | 创建未绑定 CLI；持久化和编辑还需补齐 |
| FLOW-08 | Global Search / Command | 搜索入口和少量快捷命令项 | UI-P | 当前为静态命令样例，不是完整搜索 |
| DOMAIN-01 | 启动扫描 | Agent Discovery、Adapter Capability、健康状态 | DOMAIN/UI-G | UI 启动自动扫描状态需补充，见 GAP-UI-01 |
| DOMAIN-02 | 执行状态 | Assignment、Attempt、Session、Runtime、Event | DOMAIN/UI-P | 当前显示示例状态，需真实数据源 |
| DOMAIN-03 | Git 生命周期 | Claim、Worktree、Branch、Merge、Cleanup | DOMAIN/UI-G | 当前只有说明文字和示例资源 |
| DOMAIN-04 | 质量状态 | Test、Defect、Rework、Acceptance | DOMAIN/UI-G | 需要完整操作规格，见 GAP-UI-10 |

**页面边界规则：** Project Directory、独立 Overview Dashboard、独立 Runtime Console、独立 Session 页面、独立 Agent Inbox 页面、独立 Diff 页面都不是当前 v2 原型的一级页面。相关业务通过 Workbench Tree、Inspector、Pane Tab、Bottom Dock 或现有二级页面呈现。只有产品评审批准并同步更新原型后，才能新增独立导航入口。

---

# 9. 非功能需求

## 9.1 易用性与交互一致性

| ID | 优先级 | 要求 | 验收方式 |
|---|---|---|---|
| NFR-UX-001 | P0 | 采用浅色、简洁、专业的工作台风格，主色克制，状态色语义明确 | 设计审查和客户端验证 |
| NFR-UX-002 | P0 | 所有核心业务页面具备 Loading、Empty、Error、Disabled、Permission Denied、Offline 和 Conflict 状态 | 页面状态清单和 E2E |
| NFR-UX-003 | P0 | 同一业务对象不同视图的状态保持一致 | Board/Flow/Inspector/Timeline 交叉验证 |
| NFR-UX-004 | P0 | 核心操作提供即时反馈，失败时说明原因和恢复动作 | 客户端操作验证 |
| NFR-UX-005 | P0 | 用户不必先理解 CLI/Session 才能创建 Work Item | 新手路径可用性测试 |
| NFR-UX-006 | P0 | 关键状态不依赖颜色单独表达 | UI 检查、可访问性测试 |
| NFR-UX-007 | P0 | Workbench 布局可调整且持久化 | 刷新/重启/版本迁移验证 |
| NFR-UX-008 | P0 | 提供完整键盘焦点和必要快捷键 | 键盘操作验证 |

## 9.2 性能与资源

| ID | 优先级 | 要求 | 验收方式 |
|---|---|---|---|
| NFR-PERF-001 | P0 | 本地应用启动和 CLI 扫描分离；扫描异常不无限阻塞 UI | 基准测试、故障模拟 |
| NFR-PERF-002 | P0 | 大列表/事件/日志使用分页、虚拟滚动或增量加载 | 目标数据量压力测试 |
| NFR-PERF-003 | P0 | 长时间运行的 Agent/Terminal 不因 UI Pane 隐藏或切换而终止 | 真实进程测试 |
| NFR-PERF-004 | P0 | Event/Log/Output 缓冲有明确上限和截断标识 | 高输出量测试 |
| NFR-PERF-005 | P0 | 不同 Agent 并发执行有资源/员工租约限制 | 并发场景测试 |
| NFR-PERF-006 | P1 | 提供运行资源统计和可配置并发配额 | I9/I12 验收 |

具体启动时间、列表响应时间、事件延迟和资源上限应由 I0 性能基线测试确定，并在产品评审后写入版本 SLO；在没有实测前不编造固定数值。

## 9.3 可靠性与恢复

| ID | 优先级 | 要求 | 验收方式 |
|---|---|---|---|
| NFR-REL-001 | P0 | 核心业务状态持久化，UI 刷新不能丢失 Run/Attempt/Session 状态 | 重启与断线测试 |
| NFR-REL-002 | P0 | Event Stream 支持 cursor 补拉，防止断线丢事件 | 断网/重连测试 |
| NFR-REL-003 | P0 | 关键命令支持幂等键，避免重复点击产生多个执行 | 重复请求测试 |
| NFR-REL-004 | P0 | Runtime 重连后对账真实进程和 Session 状态 | 进程退出/Daemon 重启测试 |
| NFR-REL-005 | P0 | 失败状态和 Unknown 状态不能被虚构为成功 | 故障注入测试 |
| NFR-REL-006 | P0 | 每次恢复/重试保留历史 Attempt | 历史查询测试 |
| NFR-REL-007 | P0 | Worktree 创建/删除支持失败恢复和清理重试 | Git 故障测试 |
| NFR-REL-008 | P1 | 本地数据库备份、恢复、升级迁移和恢复演练 | 版本升级验收 |

## 9.4 安全与隐私

| ID | 优先级 | 要求 | 验收方式 |
|---|---|---|---|
| NFR-SEC-001 | P0 | 本地 IPC 不对局域网开放；采用 OS ACL、短期 Token 或等效认证 | 安全测试 |
| NFR-SEC-002 | P0 | 所有命令和文件访问在执行端做权限校验，UI 隐藏不是安全边界 | 绕过 UI 的权限测试 |
| NFR-SEC-003 | P0 | Assignment 绑定工作目录、允许路径和权限快照 | 越权路径测试 |
| NFR-SEC-004 | P0 | 权限请求展示来源、目标资源、范围和风险，允许批准/拒绝并审计 | 端到端审批测试 |
| NFR-SEC-005 | P0 | API Key、Token、密钥、个人凭证不得写入日志/Event/Artifact/Handoff | 脱敏扫描 |
| NFR-SEC-006 | P0 | 私有推理链不得被采集、持久化或展示 | 数据审计 |
| NFR-SEC-007 | P0 | 防止路径穿越、符号链接逃逸和未授权外部文件访问 | 安全测试 |
| NFR-SEC-008 | P0 | CLI 启动参数、环境变量和日志需按规则脱敏 | 日志安全测试 |
| NFR-SEC-009 | P0 | 高风险删除、覆盖、外部网络和权限扩展操作需确认或 Gate | 场景测试 |
| NFR-SEC-010 | P0 | 不可信 Agent 输出按数据处理，不直接作为系统配置或权限命令执行 | Prompt/Output 注入测试 |
| NFR-SEC-011 | P1 | 更细粒度组织/项目/资源策略、审计导出和保留策略 | I12 验收 |

## 9.5 可维护性、扩展性与兼容性

- 领域实体与 UI 布局实体必须分离；Tab/Pane 不能成为 Session 或业务任务的权威数据。
- Agent 接入通过 Adapter Contract 扩展，业务逻辑不得散布 Agent 品牌判断。
- 未验证的 Agent 能力必须标记 Not Tested；Unsupported 和 Not Tested 不能混为一谈。
- Workflow Version、Team Version、Workspace Layout Schema、Artifact Version 应有明确版本策略。
- Runtime Part 之间通过公开 Contract 组合，禁止跨 Part 访问私有状态。
- UI 不直接管理进程、不直接裁决业务状态、不承担权限最终检查。
- 现有技术资产优先审计复用；PRD 不能作为推翻已工作模块的理由。

## 9.6 可观测性与支持

- 关键命令、派发、Attempt、Session、Handoff、Approval、Worktree 操作具有相关 ID。
- 错误信息应包含可诊断代码、用户可理解描述和建议处理动作。
- 日志、事件和 Artifact 具有保留/清理策略；清理不能破坏法定业务追溯关系。
- 提供本地诊断包导出能力，默认脱敏，不包含私有凭证和私有推理链。

---

# 10. MVP 范围与两阶段路线

## 10.1 第一阶段：通过 I0–I8 逐步形成 MVP

MVP 不是单个版本或单个迭代完成。第一阶段由多个可操作、可验证的迭代累积形成。

| 迭代 | 名称 | PRD 交付范围 | 迭代结束可用结果 |
|---|---|---|---|
| I0 | 现有产品盘点与架构收敛 | 当前代码/页面/数据/IPC/Adapter/Workflow/Worktree/Session 审计；迁移映射；测试基线 | 有可信基线，不推翻已有成果 |
| I1 | 统一工作空间与产品导航 | Global Shell、导航、搜索、通知、Project/Work Item Workspace、基础 Tab/Inspector/布局状态 | 可在统一工作台创建和切换工作项 |
| I2 | 组织架构与 AI 员工体系 | Organization、Role、Employee、Team、Team Member、CLI Discovery 入口 | 可维护组织、员工、团队和角色 |
| I3 | 项目、Work Item 与任务管理 | Project/Repository、Work Item、Work Task、Board/List、依赖、Git Claim/Worktree | 可真实管理需求与研发任务 |
| I4 | 工作流设计与执行 | Workflow Template/Version/Canvas/Node/Run、依赖、并行、暂停/恢复/重试 | 可设计和运行可复用流程 |
| I5 | Agent Session 工作台 | Assignment、CLI 选择、Preflight、Session、Attempt、Chat/Terminal、恢复/取消 | 可以与真实 Agent 执行交互 |
| I6 | 多 Agent 团队协作 | Collaboration Room、Inbox、Message Delivery、Question/Answer、Handoff、Decision | 多名 Agent 可围绕 Work Item 协作 |
| I7 | 执行监控、产物和质量闭环 | Execution Center、Event/Log、Artifact、Diff、Test、Defect、Rework、Approval | 可以检查成果并返工验收 |
| I8 | MVP 端到端验证与发布 | 数据一致性、故障恢复、权限、并发、安装升级、真实客户端端到端验收 | 完整跑通真实软件需求到交付 |

### MVP 必须具备的端到端能力

1. 用户提出一个真实软件需求并创建 Work Item。
2. 至少两个产品/分析 Agent 能对需求进行独立分析和补充，产出可审查 PRD。
3. 用户审核/确认 PRD。
4. 研发负责人 Agent 能输出架构方案、研发任务拆解和验收标准。
5. 用户选择/创建 Team 和 Workflow，并完成节点执行人映射。
6. 节点 Ready 后，用户选择本机 Agent CLI/Host，完成 Assignment 和 Preflight。
7. 前端、后端或等效的多个开发节点能并行执行，且使用隔离 Workspace/Worktree。
8. 每个员工拥有独立 Session；能够查看其真实公开执行活动。
9. Agent 通过 Collaboration Room 和结构化 Handoff 进行问题沟通、成果交接。
10. QA 执行真实测试并产出 Test Report，至少形成一次可追踪缺陷与修复/复测循环。
11. 用户能查看代码 Diff、Commit、报告、审批和最终交付 Artifact。
12. 应用刷新、UI 关闭/重开或支持范围内的 Runtime 重启后，执行状态和历史可追溯。

## 10.2 第二阶段：I9–I12 增强范围

| 迭代 | 能力域 | 需求范围 | MVP 后验收重点 |
|---|---|---|---|
| I9 | 高级组织与资源调度 | 多团队联合执行、员工负载/容量、能力/兼容性/成本建议、员工替换与上下文迁移 | 多团队执行、可解释建议、改派不丢历史 |
| I10 | 智能工作流与组织自动化 | 事件触发、自动任务拆解、自动评审/Handoff、条件分支、自动返工、定时规则 | 自动化可启停、版本化、幂等、可人工接管 |
| I11 | 知识、记忆与工程资产 | 组织/项目知识库、员工记忆、会话摘要、全文/语义搜索、来源引用、过期知识治理 | 来源/版本可追溯、权限隔离、知识冲突可管理 |
| I12 | 分布式执行与企业治理 | 多设备 Runtime、跨设备调度、断线恢复、资源配额、项目隔离、密钥、审批、审计导出 | 两台以上设备真实执行、可靠恢复和隔离 |

## 10.3 当前不纳入 MVP 的能力

- 云端多租户 SaaS 和复杂企业组织层级。
- 多设备跨网络的完整分布式调度。
- 高自治、无人值守的动态工作流生成和自动决策。
- 自动化规则市场、第三方 Adapter Marketplace。
- 复杂员工绩效考核和自动淘汰机制。
- 全自动长期记忆写入和跨项目无边界上下文复用。
- 完整企业级合规、法律保留和集中式密钥管理。
- 将 Maestro 自身做成 Agent 模型/推理平台。

---

# 11. 关键验收场景

以下场景是 MVP 验收和 E2E 测试的最低集合，具体测试数据由 QA 测试计划定义。

## E2E-01 启动和 Agent Discovery

**Given** 本机安装了多个不同类型的 Agent CLI/Host，且其中一个无法识别。  
**When** 用户启动 Maestro。  
**Then** 系统自动扫描，分别展示已识别、待适配、健康异常和可执行资源；未知项保留；单项失败不阻塞用户进入工作台。

## E2E-02 组织资产创建

**Given** 尚未创建 AI 员工和团队。  
**When** 用户创建 Role、Employee 和 Team，并把员工加入多个团队。  
**Then** 所有实体独立存在，员工档案不要求 CLI，Team 成员关系与角色资格正确。

## E2E-03 Work Item 四种组合

**Given** 已有 Team/Workflow 以及可创建新定义的权限。  
**When** 用户依次测试“已有 Team+已有 Workflow”“新 Team+已有 Workflow”“已有 Team+新 Workflow”“新 Team+新 Workflow”。  
**Then** 四种路径均能形成 Execution Plan Snapshot；Team 与 Workflow 原始定义保持独立。

## E2E-04 Role Match 与执行方案预检

**Given** Workflow 各节点声明不同 Role Requirement。  
**When** 用户选择某 Team。  
**Then** 系统给出匹配成员、缺失角色、备选和并发冲突；存在必需缺口时阻止确认并定位原因。

## E2E-05 不提前创建 Session

**Given** 用户创建 Work Item、选择 Team/Workflow 并保存 Prepared Assignment。  
**When** 用户尚未启动任何节点。  
**Then** 不应创建 Employee Session、Provider Session、Agent CLI 进程或 PTY Session。

## E2E-06 Assignment 与真实 Agent 启动

**Given** 某 Node Run 已 Ready，且存在经过验证的 Agent Installation。  
**When** 用户选择 Employee、CLI、Runtime、Workspace 和权限，执行 Preflight 并 Start。  
**Then** Assignment 锁定，创建唯一 Attempt，按需创建/唤醒 Session，Agent 收到正确任务输入。

## E2E-07 多 Agent 并行与隔离

**Given** 同一 Workflow 有两个可并行开发节点。  
**When** 两个节点分配不同 Employee/Attempt。  
**Then** 两个 Agent 独立 Session 和 Worktree；事件分别归属；互不覆盖文件或业务状态。

## E2E-08 Collaboration 与 Handoff

**Given** 两名 Agent 在独立 Session 中工作。  
**When** A 创建包含 Artifact、背景和验收条件的 Handoff 给 B。  
**Then** B 的 Inbox 收到待处理消息；投递、确认、处理状态独立；确认后按策略创建后续任务。

## E2E-09 Question 与 Decision Gate

**Given** Agent 提出一个普通问题和一个需要审批的权限请求。  
**When** 用户分别处理。  
**Then** 普通 Question 不会意外阻塞流程；Gate 未批准时高风险操作和下游节点保持等待。

## E2E-10 QA 缺陷返工

**Given** QA 对某提交运行测试并发现失败。  
**When** 用户/系统创建 Defect 并交由开发修复。  
**Then** Defect 关联原始 SHA 和报告；修复后产生新 SHA 和新 Test Run；旧失败历史保留。

## E2E-11 Attempt 过期事件保护

**Given** Attempt A 被取消并由 Attempt B 替代。  
**When** A 的迟到完成事件到达。  
**Then** A 事件只进入历史/审计，不能将 Node Run 改为成功或覆盖 B 的状态。

## E2E-12 Git Claim 防重复

**Given** 两台设备从同一 main 状态尝试 Claim 同一任务。  
**When** 两端都尝试将 Claimed 状态推送到远程 main。  
**Then** 只有先成功同步远程 main 的一端获得 Claim；另一端必须刷新状态，不得创建分支。

## E2E-13 Workbench 双 Pane 布局与恢复（原型 v2 当前基线）

**Given** 用户打开同一 Work Item，在左右两个 Pane 中切换 Chat/Board/Collaboration 与 Workflow/Diff/Terminal 等 Tab。  
**When** 用户切换左右/上下排列、拖动分隔线、聚焦一个 Pane、移动 Tab、收起 Inspector/Bottom Dock，并重启应用。  
**Then** 正式产品必须按用户及 Project/Work Item 上下文恢复布局；Tab/Pane 状态不能改变 Agent Session 或 Workflow Run。当前原型仅演示双 Pane 与浏览器本地布局保存；跨上下文隔离、坏 Tab 恢复和 Schema Migration 属于 GAP-UI-13 的验收范围。

## E2E-14 应用与 Runtime 中断

**Given** Agent 正在运行时 UI 关闭或 Daemon/Host 发生中断。  
**When** 用户重新打开应用。  
**Then** 系统根据真实 Runtime 结果显示 Running、Interrupted、Lost、Unknown 或 Recovering；只在能力支持且验证通过时声明 Resume 成功。

## E2E-15 最终交付验收

**Given** 任务开发、Diff 审查、QA 和返工全部完成。  
**When** 人类查看 Deliverables & Quality 并执行 Accept。  
**Then** Work Item 关联代码 SHA、Diff、Test Report、Review、审批、Artifact 和最终验收人，状态变为 Accepted/Delivered。

---

# 12. 产品成功指标

产品指标用于判断用户是否真正完成软件交付，而不是衡量页面数量或聊天消息数量。第一阶段先建立采集口径和基线；具体目标阈值在 I0 性能/试点基线之后由产品评审确定。

| 指标 | 定义 | 观察目的 |
|---|---|---|
| Work Item Completion Rate | 在选定周期内达到 Accepted/Delivered 的 Work Item 数 / 已启动 Work Item 数 | 衡量交付闭环完成度 |
| Time to First Agent Execution | Work Item 创建到第一个有效 Attempt 启动的时间 | 衡量执行准备效率 |
| Workflow Success Rate | 达到约定终态的 Workflow Run / 已结束 Workflow Run | 衡量流程稳定性 |
| Node Retry Rate | 有两个及以上 Attempt 的 Node Run 比例 | 观察执行不稳定和任务质量 |
| Handoff Acceptance Rate | 被接收方确认的 Handoff / 已投递 Handoff | 衡量协作可用性 |
| Human Intervention Rate | 需要人工处理的 Question/Gate/异常占比 | 观察自治边界和操作负担 |
| Defect Rework Cycle Count | 每个 Work Item 的返工轮次数 | 观察交付质量和返工成本 |
| Artifact Traceability | 具备完整来源关联的 Artifact 比例 | 衡量成果可追溯性 |
| Resume / Recovery Outcome | 按 Host 能力分类的 Resume、Reconstruct、Lost 结果分布 | 衡量恢复能力而非虚报成功 |
| Duplicate Claim Prevention | 并发 Claim 冲突中未产生重复有效 Claim 的比例 | 衡量跨端协作安全 |
| Workbench Layout Restore Success | 可恢复布局/有效布局总数 | 衡量工作环境连续性 |

不得将 Agent 自报完成数量、消息量或并行 Session 数直接作为生产效率或员工绩效的唯一指标。

---

# 13. 发布与验收门禁

## 13.1 任务级 DoD

每个功能任务完成前必须满足：

- 产品需求与边界已明确；
- UI 各状态和异常反馈齐备；
- 前端、Daemon、数据库、IPC/Event、Adapter 等必要实现一致；
- 单元、契约、集成和安全测试按适用范围通过；
- 独立 Code Review 通过；
- 独立 Client Operation Verifier 使用待测提交构建的真实桌面客户端完成操作；
- 客户端验证报告绑定 PR Head SHA/Build ID，包含步骤、预期、实际和截图/录屏/日志证据；
- 发现问题后修复并以新 SHA 重跑受影响的全量验证；
- 通过后合并 main，在 main 标记 Completed，再清理分支/Worktree；
- 需求、交互、契约、测试用例和任务计划同步更新。

## 13.2 迭代级 DoD

- 本迭代所有任务完成、审查、验证并合并主分支；
- 最新集成候选客户端完成迭代 Demo、Smoke 和 Regression；
- 关键流程不依赖静态 Mock 或手工改库；
- 运行状态、业务状态、质量结果和 Git 状态一致；
- 已知问题、未验证能力和风险明确列出；
- 安装、升级、数据迁移、运行说明和诊断文档齐备；
- 产品需求追踪矩阵更新。

## 13.3 MVP 发布门禁

I8 发布必须至少通过：

1. Work Item First 完整路径；
2. 四种 Team/Workflow 组合；
3. 至少两个 Agent 独立 Session 并行执行；
4. 至少一次正式 Handoff；
5. 至少一个审批 Gate；
6. 至少一个真实代码 Worktree 任务；
7. 至少一轮 QA 缺陷、修复和复测；
8. 真实 Git Claim/合并/Completed/清理流程；
9. UI/Daemon/Runtime 中断后的状态对账和恢复；
10. 端到端客户端验收和可追溯证据。

所有能力状态必须明确区分 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`。没有实测证据的能力不得标记 PASS。

---

# 14. 风险、限制与待确认事项

## 14.1 主要产品风险

| 风险 | 影响 | 产品应对 |
|---|---|---|
| 将旧产品全部推翻重做 | 已有资产和数据丢失，返工成本高 | I0 先审计，形成保留/调整/替换/废弃映射 |
| Workbench 变成简单多聊天窗口 | 无法管理真实工作、流程和交付 | Work Item First + Board/Flow/Room/Session/Deliverables 统一 |
| Team 与 Workflow 耦合 | 模板无法复用，需求变化成本高 | 二者独立版本化，仅在 Execution Plan 组合 |
| Employee 固定绑定 CLI | 无法按实际任务选择 Agent | CLI 只在 Assignment 中绑定 |
| Room 与 Session 混淆 | Agent 上下文冲突、无法独立恢复 | Room 只聚合结构化协作，Session 独立 |
| Host 能力被假定 | Resume、Cancel、Permission 不可靠 | Capability Snapshot + 实测矩阵 |
| Agent 自报完成被视为交付 | 错误交付或跳过质量检查 | Execution、Quality、Acceptance 三阶段分离 |
| 多 Agent 同目录写入 | 文件竞争和结果覆盖 | 每 Attempt 独立 Worktree，例外需显式授权 |
| Attempt 状态被覆盖 | 无法审计和处理迟到事件 | Attempt Fence 和追加历史 |
| 只在本地标记 Claim | 双设备重复领取 | 远程 main 作为 Claim 权威 |
| 工作台面板只做视觉布局 | 页面切换无法与真实业务关联 | Tab/Pane 资源引用、持久化和真实路由 |
| Mock 代替真实客户端验收 | 演示可用但实际执行不可用 | 独立 Client Operation Verifier |

## 14.2 I0 必须核验

以下事项在当前代码和真实客户端中逐项核验，不能由 PRD 推断为已完成：

- 当前版本、主分支 SHA、发布包、支持的 OS；
- 现有页面、路由和原型与本 PRD WB-APP/WB-TREE/WB-SURFACE/WB-INSPECTOR/WB-DOCK/PG-01—PG-07 的映射；
- 当前数据库 Schema、Migration、旧数据兼容和备份恢复；
- 当前 IPC/API、事件类型、错误码和前端调用覆盖；
- 已有 ACP Adapter 的真实协议版本、Host Profile、Session/Permission/Cancel/Resume 证据；
- CLI Discovery 对不同 CLI、桌面客户端、未知客户端的真实覆盖；
- Employee/Session/Attempt/Assignment 是否按目标模型持久化；
- Workflow Runtime 的并行、汇合、暂停、失败和恢复；
- Git Claim、Worktree、分支合并、Completed、清理是否真实落实；
- Collaboration Room、Inbox、Handoff、Artifact、Defect/Rework 的实现状态；
- Workbench 双 Pane/Tab/Layout 的真实交互、持久化、跨上下文隔离和恢复行为；
- 权限边界、日志脱敏、路径保护和凭证存储；
- 真实桌面客户端的 E2E、运行错误和性能基线。

每项结论必须标记：Implemented & Verified、Implemented but Unverified、Partial、Designed Only、Missing 或 Deprecated，并附可复核证据。

## 14.3 需要产品评审确认的决策

以下条目会影响具体交互或版本范围，本文先给出默认建议，不阻塞 PRD 作为评审稿使用：

1. **多组织模式**：默认支持一个本地用户加入/切换多个 Organization 的数据模型；MVP 是否开放多组织切换由 I0 现有产品能力决定。
2. **人类协作成员**：MVP 以本地 Owner/Admin 为主，是否支持多人远程成员不作为 MVP 关键路径。
3. **工作项模板**：需求/功能/Bug/技术改造使用统一 Work Item 模型，模板字段可选；具体模板库可后续增强。
4. **Agent 自动分配**：MVP 默认系统建议、用户确认；不默认无人值守自动分配/启动。
5. **后台执行策略**：UI 关闭后 Agent 是否继续运行，由 Runtime Policy 和用户退出选择决定；不得无提示杀进程。
6. **权限默认值**：默认最小权限；具体 Shell、网络、写文件、删除等权限模板由安全评审冻结。
7. **知识能力边界**：MVP 提供 Artifact/Decision/Knowledge 基础目录；语义检索和自动记忆属于 I11。
8. **Tab 同资源多实例策略**：默认允许打开多个只读引用；多个可写编辑实例需冲突保护或阻止。
9. **多窗口**：MVP 至少支持单主窗口内多 Pane；是否支持多个顶层窗口由现有 Tauri 能力和 I0 评估决定。
10. **时间与资源指标阈值**：通过 I0 性能基线与试点数据确定，不在没有证据时设定承诺数值。

---

# 15. 需求追踪矩阵（按真实原型入口映射）

| 产品能力 | 需求 ID 范围 | 主要迭代 | 当前原型入口 | 原型状态 |
|---|---|---|---|---|
| 应用外壳、导航、全局搜索、通知 | WB-01—03、SET-004、NFR-UX | I1 | WB-APP / 7 个一级导航 | UI-P |
| Project / Repository / Worktree 导航 | PROJ、GIT | I1、I3 | WB-TREE / 项目结构 | UI-P；树节点尚有未接通项 |
| Work Item / Task / Board | WORK、TASK | I1、I3 | 工作中心、Workbench Board、Inspector | UI-P |
| AI Organization / Role / Employee / Team | ORG、ROLE、EMP、TEAM | I2 | AI 组织：组织总览/员工/团队/角色 | UI-P |
| Agent CLI Discovery / Runtime Node | DISC、RUN、ADP | I0、I2、I5 | AI 组织：Runtime Nodes/Agent CLI；顶部 Runtime Chip；设置 | UI-P；自动启动扫描缺口 |
| Workflow Template / Run / Node | WF、WFR | I4 | 工作流中心 + Workbench Workflow Tab | UI-P；运行可视化有，完整编辑器缺失 |
| Execution Assignment | ASN | I5 | Inspector Node + 分配执行资源弹窗 | UI-P；缺少 Preflight/权限/能力匹配 |
| Employee Session / Chat / Terminal | SES | I5 | Chat Tab、Terminal Tab、Session 信息弹窗、Bottom Dock | UI-P；真实 Host 未连接 |
| Collaboration / Inbox / Handoff / Gate | COL、INB、HOF、GATE | I6 | Collaboration Tab、Bottom Dock Inbox、通知 | UI-P；完整消息投递和 Handoff 缺失 |
| Execution Observability | OBS | I5、I7 | Workflow Tab、Inspector、Bottom Dock Events/Tests | UI-P；数据源为演示 |
| Artifact / Diff Review | ART | I7 | Artifact Tab、Diff Tab、知识中心 | UI-P；真实文件和 Git SHA 未连接 |
| Quality / Test / Defect / Rework | QLT | I7 | 质量治理页、Bottom Dock Tests、Diff Review | UI-P / UI-G；Defect/Rework 流程缺失 |
| Knowledge | KNW | I7、I11 | 知识中心 | UI-P |
| 设置、安全、审计 | SET、NFR-SEC | I7、I9、I12 | 设置页 | UI-P；权限/审计详细操作缺失 |
| Workbench Layout | WB-04—12、NFR-UX | I1、I5、I7 | 双 Pane、Layout 弹窗、Inspector、Bottom Dock | UI-P；当前仅双 Pane |

## 15.1 原型交互覆盖与开发准入

- `UI-A`：可以进入原型交互验证，但仍须替换 Mock 数据并接真实服务。
- `UI-P`：对应需求可以继续产品细化，但开发任务必须引用本 PRD 的缺口 ID 和补齐后的页面规格。
- `UI-G`：不得直接进入 UI 实现任务；必须先完成交互原型或等价的交互规格评审。
- `DOMAIN`：可先行完成领域模型/接口/运行时设计，但需要明确后续在哪个已有入口体现操作和状态。

本 PRD 中 P0 需求只有在“领域/状态规则明确 + UI-A 或已关闭 UI-P/UI-G 缺口 + API/事件契约明确 + 验收场景明确”后，才允许拆为可领取的 UI 开发任务。

# 16. 术语表

| 术语 | 定义 |
|---|---|
| AI Software Organization | 由人类和 AI 数字员工组成、通过组织/任务/流程/协作完成软件交付的运行体系 |
| Agent CLI / Host | 外部 Agent 客户端、CLI 或可通过公开协议调用的 Agent Runtime |
| Adapter | Maestro 用于接入外部 Agent Host 并归一化能力和事件的适配层 |
| Runtime Node | 运行 Maestro Runtime/Daemon 并管理本地执行资源的设备实例 |
| Role | 岗位职责、技能、输入输出和验收要求的定义 |
| Employee | 长期存在的 AI 数字员工档案 |
| Team | 可复用的员工组合 |
| Team Member | Employee 在某 Team 中的成员关系及团队角色资格 |
| Project | 软件产品、代码库或研发项目的长期边界 |
| Work Item | 一项需求、功能、Bug、技术改造或交付目标，是用户工作入口 |
| Work Task | 可独立执行、分配和验收的任务 |
| Workflow | 定义如何完成一类工作的可复用流程模板 |
| Workflow Run | 某 Work Item 的一次真实流程执行实例 |
| Node Run | Workflow Run 中某个节点的一次运行实例 |
| Execution Plan | 本次 Work Item 选择的 Team/Workflow 版本和员工映射快照 |
| Assignment | 本次节点执行时对 Employee、CLI、Runtime、Workspace 和权限的绑定 |
| Attempt | 一次实际执行、重试或恢复尝试 |
| Maestro Session | Maestro 维护的员工逻辑会话身份 |
| Provider Session | 外部 Agent Host 的会话 ID |
| Workspace | 执行使用的工作目录资源 |
| Git Worktree | Git 仓库下独立的检出目录和分支 |
| Collaboration Room | Work Item/Team 范围的共享协作空间 |
| Inbox | Employee 或人类需要处理的消息/任务/审批集合 |
| Handoff | 结构化任务背景、产物和验收要求的交接包 |
| Decision Gate | 需要明确决策/审批才能继续流程的控制点 |
| Artifact | 有版本、来源和访问控制的文档、代码报告或其他交付成果 |
| Defect | 通过测试/审查发现并需要处理的问题 |
| Rework Cycle | 围绕 Defect 的有界修复和复测轮次 |
| WorkspaceLayout | 保存 Tab/Pane 结构和视图引用的前端布局对象 |
| Inspector | 显示当前选中业务对象属性和允许操作的侧边面板 |
| Bottom Dock | 显示终端、日志、事件、Inbox、测试输出等辅助视图的底部区域 |

---

# 17. 关联文档与基线

本 PRD 应与以下文档一起使用：

1. **《Maestro AI Software Organization 产品设计总纲》**：产品定位、原则、完整领域概念、关键业务链路、交互设计、路线图及研发治理基线。
2. **《Maestro Technical Solution Architecture v2.0》**：三大运行平面、Runtime、Agent Adapter、Session/Attempt、Collaboration、Git/Workspace 和 Maestro Workbench 的技术架构基线。
3. **《Maestro AI Software Organization 两阶段产品迭代规划》**：I0–I12 迭代目标、依赖关系、验收标准与交付门禁。
4. **`maestro_workbench_prototype_v2.html`**：本 PRD 对应的整体 Workbench 交互原型；原型中的演示数据不代表后端功能已实现。
5. 后续必须补齐：页面级交互规格、领域状态机与 Schema、API/IPC/Event 契约、测试计划、I0 现状盘点、迭代任务计划。

---

**PRD v1.0 结束**
