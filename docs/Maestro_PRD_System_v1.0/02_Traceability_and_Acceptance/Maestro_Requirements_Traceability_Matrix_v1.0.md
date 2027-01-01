# Maestro 需求追踪矩阵（L3） v1.0
> 本矩阵将 L0 决策、L1 模块需求与 I0–I12 迭代阶段建立关联。详细任务 ID、测试 Case ID 和执行证据在实际开发仓库中继续填充，不得留空却声称完成。
## 1. 模块级追踪
| 模块 | L1 文件 | 一级导航/入口 | 关键业务对象 | MVP 主要迭代 | 依赖模块 |
|---|---|---|---|---|---|
| 01 Maestro Workbench | `01_Maestro_Workbench_PRD_v1.0.md` | 工作台 | WorkspaceLayout、Tab、Pane、View Instance、Focus/Selection、Dock/Inspector UI State、最近工作上下文。 | I1 | 02/06/07/08/09/10/11 |
| 02 Work Center | `02_Work_Center_PRD_v1.0.md` | 工作中心 | Work Item、Work Item Revision、Work Task、Priority、Dependency、Acceptance Criteria、Execution Plan Initiation。 | I3 | 03/05/06/08/09 |
| 03 AI Organization | `03_AI_Organization_PRD_v1.0.md` | AI 组织 | Organization、Human Member、Role Definition/Version、Employee Profile、Employee Qualification、Team Definition/Version、Team Member。 | I2 | 04/05/06 |
| 04 Agent & Runtime Management | `04_Agent_Runtime_Management_PRD_v1.0.md` | AI 组织/系统资源 | Runtime Node、Agent Installation、Discovery Record、Adapter Profile、Capability Snapshot、Health Check、Verification Evidence。 | I0/I5 | 06/11 |
| 05 Workflow Management | `05_Workflow_Management_PRD_v1.0.md` | 工作流 | Workflow Definition、Workflow Version、Workflow Node Definition、Edge/Dependency、Node Contract、Workflow Policy。 | I4 | 02/03/06 |
| 06 Agent Execution Management | `06_Agent_Execution_Management_PRD_v1.0.md` | 工作台/工作流运行/执行中心 | Execution Plan Runtime Snapshot、Workflow Run、Node Run、Execution Assignment、Execution Attempt、Maestro Session、Host Session Binding、Execution Event。 | I5/I7 | 03/04/05/07/08/09/11 |
| 07 Agent Collaboration Center | `07_Agent_Collaboration_Center_PRD_v1.0.md` | 工作台/全局 Inbox | Collaboration Room、Collaboration Message、Message Delivery、Inbox Item、Question、Handoff、Decision Gate、Approval Record。 | I6 | 02/06/09/10/11 |
| 08 Workspace & Git | `08_Workspace_and_Git_PRD_v1.0.md` | 工作台 Workspace Tree/项目上下文 | Project Repository Binding、Workspace、Git Worktree、Branch/Commit Reference、Git Claim Record、Git Operation Record。 | I3/I7 | 02/06/09/11 |
| 09 Code Review & Quality Governance | `09_Code_Review_and_Quality_Governance_PRD_v1.0.md` | 质量治理/Workbench Review | Review Context/Comment/Result、Test Plan/Run/Case/Report、Quality Gate/Result、Defect、Rework Cycle、Acceptance Record。 | I7 | 06/08/10/11 |
| 10 Knowledge Center | `10_Knowledge_Center_PRD_v1.0.md` | 知识中心 | Knowledge Space、Knowledge Entry、Knowledge Version、Source Reference、Tag/Taxonomy、Review/Expiry Metadata。 | I11（基础目录在 I7） | 07/09/11 |
| 11 System Settings | `11_System_Settings_PRD_v1.0.md` | 设置 | User/Organization Settings、Execution Policy、Permission Policy、Notification Preference、Audit Configuration、Retention Policy。 | I0–I8（权限/审计基础），I12 增强 | 全部模块 |

## 2. L0 决策到模块追踪
| L0 决策 | 约束 | 受影响模块 | 必须验证的证据 |
|---|---|---|---|
| L0-D01 | 启动优先扫描本机 Agent CLI/Host；失败不阻塞 | 01/04/11 | 首次启动扫描事件、失败资源记录、仍可进入工作台的客户端录屏/日志 |
| L0-D02 | Employee 不绑定 CLI/Runtime/Team/Session | 03/04/06 | 员工创建与编辑真实流程；数据模型和 API 不包含永久 CLI 绑定 |
| L0-D03 | CLI/Runtime 只在执行分配时绑定 | 04/06 | Assignment Preflight 选择资源；执行快照与历史 |
| L0-D04 | Work Item 为顶层业务对象 | 01/02/05/06/07/08/09 | 从创建需求到最终接受的端到端关联链 |
| L0-D05 | 支持四种 Team/Workflow 组合 | 02/03/05 | 四种组合的真实创建/复用/保存/执行预检 |
| L0-D06 | Team 与 Workflow 解耦、独立版本化 | 03/05 | 独立编辑/发布，旧 Work Item 使用旧版本快照 |
| L0-D07 | Workflow Node 声明 Role，不绑定 Employee/CLI | 03/05/06 | Workflow 定义数据与运行时映射分离 |
| L0-D08 | Session 按需创建/唤醒 | 06 | 保存 Work Item/Plan/Prepared Assignment 前后无 Host Session 创建事件 |
| L0-D09 | Maestro Session 与 Provider Session 分离 | 04/06 | 逻辑 Session ID 和多个 Provider Binding 的持久化恢复测试 |
| L0-D10 | Room 与 Employee Session 分离 | 06/07 | 一个 Work Item Room 对应多个独立 Employee Session |
| L0-D11 | Assignment/Attempt/Session 独立 | 06 | 多次 Attempt 历史及 Session Binding 追踪 |
| L0-D12 | 执行、质量、业务接受三维分离 | 06/09 | Agent 成功但测试失败/待人工接受的状态验证 |
| L0-D13 | 7 个一级导航；产品能力不受原型页面限制 | 01–11 | 导航与页面规格一致；原型外功能具备独立完整交互规格 |
| L0-D14 | Git Claim 先远端 main claimed，再建分支 | 02/08 | 双 Clone 同时 Claim；只有远端成功方获胜；完整清理证据 |
| L0-D15 | 每项迭代任务真实客户端验证 | 全部 | 客户端操作录屏/截图、测试日志、构建 SHA 和验收签字 |

## 3. L1 新增需求索引
| 模块 | 新增需求 ID 范围 | P0 数 | P1 数 |
|---|---|---:|---:|
| 01 Maestro Workbench | WB-REQ-001–WB-REQ-010 | 8 | 2 |
| 02 Work Center | WC-REQ-001–WC-REQ-010 | 8 | 2 |
| 03 AI Organization | ORG-REQ-001–ORG-REQ-010 | 7 | 3 |
| 04 Agent & Runtime Management | RT-REQ-001–RT-REQ-010 | 8 | 2 |
| 05 Workflow Management | WF-REQ-001–WF-REQ-010 | 8 | 2 |
| 06 Agent Execution Management | EX-REQ-001–EX-REQ-012 | 11 | 1 |
| 07 Agent Collaboration Center | COL-REQ-001–COL-REQ-010 | 8 | 2 |
| 08 Workspace & Git | WS-REQ-001–WS-REQ-010 | 9 | 1 |
| 09 Code Review & Quality Governance | QG-REQ-001–QG-REQ-010 | 9 | 1 |
| 10 Knowledge Center | KN-REQ-001–KN-REQ-010 | 5 | 5 |
| 11 System Settings | SET-REQ-001–SET-REQ-010 | 9 | 1 |

## 4. 迭代到模块映射
| 迭代 | 目标能力 | 主要模块 | 退出证据要求 |
|---|---|---|---|
| I0 | 现状盘点、产品/架构规则收敛、迁移和验证基线 | 04/11/全部 | 代码/Schema/IPC/测试审计清单；既有 ACP 能力证据；差距与迁移决策 |
| I1 | Workbench 壳、导航、布局和恢复 | 01 | 真实桌面端导航/Pane/Tab/Inspector/Dock 操作；布局持久化和重启恢复 |
| I2 | Organization/Role/Employee/Team | 03 | CRUD、版本、资格覆盖、员工不绑定 CLI 的真实数据验证 |
| I3 | Project/Work Item/Task/Git Claim | 02/08 | 四种 Team/Workflow 组合入口、Board 状态、双端 Claim 防重复 |
| I4 | Workflow Definition/Canvas/Run/Node Run | 05/06 | 图编辑校验、版本快照、依赖/并行/汇合真实运行 |
| I5 | Assignment/Adapter/Session/Attempt | 04/06 | 真实 CLI 启动、会话按需创建、事件、取消/恢复能力实测 |
| I6 | Room/Inbox/Handoff/Gate | 07 | 消息投递状态、接收、正式交接和人类 Gate 闭环 |
| I7 | 执行监控/Artifact/Review/QA/Defect | 06/08/09/10 | 真实 Diff、Test Report、缺陷返工和质量证据链 |
| I8 | MVP E2E 验收和发布 | 全部 | 从需求到交付的真实闭环、故障恢复、权限、重复执行和回归 |
| I9 | 高级组织与资源调度 | 03/04/06/11 | 多 Runtime/容量/资源池和调度策略 |
| I10 | 智能工作流和组织自动化 | 05/06/07 | 自动拆解、事件触发和可治理自动执行 |
| I11 | Knowledge/Memory/工程资产管理 | 10/07/09 | 来源可追溯检索、知识确认、过期/冲突管理 |
| I12 | 分布式执行和企业治理 | 04/06/08/11 | 远程 Runtime、安全授权、跨设备恢复和审计 |
