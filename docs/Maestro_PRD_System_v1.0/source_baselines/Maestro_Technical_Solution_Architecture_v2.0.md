# Maestro 技术方案与整体架构设计

**文档版本：** v2.0  
**日期：** 2026-12-30  
**产品定位：** AI Software Organization Operating System  
**本次变更：** 在 v1.0 架构候选基线基础上，吸收 Orca 源码审查结果、P0 本地契约 POC 和新版 Workspace 交互模型。  
**架构状态：** 业务架构和模块边界可作为开发基线；Orca 源码直接移植、Rust PTY Host 及跨平台兼容性仍需在可访问上游源码且具备工具链的开发环境中完成最终验证。

> **重要真实性说明**：本版本完成了对 Orca `v1.4.327` 公开源码文件、包清单、Rust PTY Host 文档和关键协议文件的静态审查，并运行了 Maestro 独立实现的 P0 契约验证脚本。但当前执行容器无法解析 `github.com`，`git clone` 失败；容器没有 `rustc`、`cargo`、`pnpm`，也未安装可用的 Agent CLI。因此，本文不会把独立契约 POC 描述成“已成功编译或移植 Orca 源码”。凡需要实际复制上游源码、构建 Orca crate、或调用真实 Agent CLI 的事项均明确标注为待完成。

---

## G0.3 架构修订说明（SIGNED 裁决对齐）

- **依据：** `g0_3/Decision_Record_v1.0.md`（**SIGNED / 已签署生效，2027-01-01，L0 决策变更数 0**）XDR-01/02/03/05/08/09/10/11/12/13/14/15/16/18/19/20/21/22/23、S0-2/3、S1-7/8/9、S2-10/11/13；`g0_3/TextFix/Architecture_and_L1_Text_Patch_v1.0.md` A-01～A-08；`g0_2/Release_Readiness.md:69–71,91`；四项全局规格（`g0_3/specs/`：`GFD` 统一字段字典、`DSM` 状态机、`PM` 权限矩阵、`GPM` 性能口径）。
- **修订范围：** 仅对已定位条目做条目化精准替换，保留原文其余内容与章节顺序。核心变更：① `ARCH:91,122` 取消 Team↔Workflow/Employee 单父树，Team 与 Workflow 在 Execution Plan Snapshot 按版本组合、Employee 经 Team Member 多对多加入多 Team（A-01）；② `ARCH:690–692,715,726–735,761–769` 收敛为 7 导航 + 双 Pane、多层 Split 列 I9（A-02～A-04）；③ `ARCH:84–116` 补 09 六组核心实体与权威归属（A-05）；④ ADR-026 Provisional 提升路径与 Diff Review `BLOCKED`（A-06）；⑤ `ARCH:1105–1125` 质量门禁分期与 I7/I8 对齐、双维度映射（A-07）；⑥ `ARCH:614,628,636,648,147,253,518,887,958–964,1139` 其余错位措辞同步（A-08）。
- **能力与证据口径：** 能力支持状态 `Supported / Unsupported / Not Tested` × 证据状态 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；仅真实运行验证（`verificationMethod=real-run`）且具备 `E2E:7` 全量证据方可 `PASS`。**当前全部目标能力维持 `NOT_TESTED / BLOCKED`，原型模拟标 `UNSUPPORTED`，PASS = 0**（`Decision_Record:11,48`、`GFD §1.1–1.2`）。
- **硬禁令：** Orca `v1.4.327` 仅核实 7 位短 SHA `34283ef`，I0 未记录完整 40 位 SHA 与许可证扫描、`ARCH §17:1131–1143` 门槛未全绿前，禁止写「已集成 Orca v1.4.327」；本地 bare remote Contract-POC 仅标「策略契约验证 PASS」，不得替代真实托管远端与真实桌面客户端验证；受保护分支直推须由架构在 I3/I7 前真实远端实测并补受控例外 ADR；远程 Runtime 维持**产品 P1/I12、架构 P2、不入 MVP 门禁**；全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`。

---

## 0. 执行摘要

### 0.1 本次架构结论

Maestro 保持自己的 Organization、Project、Work Item、Team、Role、Employee、Workflow、Workflow Run、Collaboration、Quality 和 Knowledge 业务模型；不 Fork 整个 Orca，也不将 Orca 的完整 Runtime 或业务数据模型作为 Maestro 的生产依赖。

Maestro 采用：

**模块化单体 Control Plane + 持久化 Workflow Engine + 独立 Runtime Node/Daemon + 通用 Process Host + 交互式 PTY Host + 多层 Agent Adapter + 结构化协作 Inbox + 多面板 Workspace UI。**

本次重要调整：

1. **Agent 接入不再只强调 ACP。** 支持 Native Structured Adapter、ACP Adapter、Terminal Adapter 三类接入路径。客户端发现动态化，能力逐项检测。
2. **Runtime 采用 Part 化架构。** 借鉴 Orca 的 Contract/Part/显式依赖组装模式；不复制 `OrcaRuntimeService` 和 Orca 的全部 Part。
3. **Process Host 与 PTY Host 分工。** Process Host 管理通用非交互子进程和命令执行；PTY Host 管理交互式终端、PTY/ConPTY 和终端子进程。不得混用两种生命周期。
4. **Rust PTY Host 是优先候选，而不是已冻结依赖。** Orca crate 的依赖清单较小，职责边界清晰；但必须先解决 Rust 构建、协议握手、Daemon 重连、跨平台和许可证审查。
5. **Workspace / Git Worktree 成为一等资源对象。** Work Item、Execution Attempt、Workspace、Git Worktree、Session、Tab、Pane 各自独立。
6. **新增 Execution Attempt。** 每次真实执行都有 Attempt ID；仅当前有效 Attempt 可以改变 NodeRun/Task 的完成状态，防止重试后的过期执行覆盖结果。
7. **新增原生 Collaboration Inbox。** Agent 通过 Question、Answer、Handoff、Review、Blocker、Decision 等结构化消息协作；共享协作时间线不等于共享一个底层 Agent Session。
8. **前端升级为 Maestro Workbench。** 保留看板、工作流画布，同时引入 Workspace Tree、Tabs、Split Panes、Chat/Terminal Surface、Diff Review 和 Team Collaboration Room。
9. **Temporal 仍然负责持久化业务工作流。** Orca Orchestration 的 Run/Task/Dispatch/Gate 作为领域建模参考，不替代 Temporal，也不与 Temporal 并行维护两套工作流状态机。
10. **Local-first、单机优先、多 Runtime Node 可扩展。** Core 统一持有业务状态；每台设备上的 Runtime Node 只管理本机进程、文件、PTY、CLI 和 Workspace。

### 0.2 P0 验证状态概览

| P0 项目 | 静态源码审查 | 本地 POC | 实际 Orca 源码构建/移植 | 结论 |
|---|---|---|---|---|
| Process Host | 已审查包清单、ProcessSpec、run-process、spawn 和输出管理关键文件 | 3 项本地契约测试通过 | 未完成，仓库无法 clone | 可进入源码移植阶段，仍需完整依赖闭包和三平台测试 |
| Rust PTY Host | 已审查 Cargo.toml、README、main.rs、wire.rs、server.rs、pty_session.rs、Unix/Windows 实现入口 | 6 项协议帧契约测试通过 | 未编译，容器无 Rust/Cargo | 架构适合复用，暂不能冻结直接集成 |
| Runtime Parts | 已审查 `runtime-part-list.ts` 和架构边界 | 依赖排序/循环检测 POC 通过 | 未移植 Orca Part | 借鉴模式，Maestro 重建 |
| Terminal Daemon | 已审查 Orca 架构文档和 PTY Host README 的所有权边界 | 未运行 Daemon | 未完成 | 不整包复制；实现 Maestro 自有 Daemon |
| Agent Launch / Session | 已查看部分共享类型和入口结构；未完成完整文件闭包 | 真实 CLI 未安装，未做 Agent 集成 | 未完成 | 需要本地补审 Provider adapter 与启动流程 |
| Git Worktree | 已审查 Worktree 文档与仓库公开路径信息；完整固定 Tag 源文件闭包待本地确认 | 本地 bare remote + 双克隆领取 + Worktree/merge/cleanup POC 通过 | 未移植 Orca Git 源码 | Maestro 保留 Git 领取规则，选择性移植纯 Git 逻辑 |

**POC 统计：** 本机共运行 5 组独立契约 POC，合计 18 项检查全部通过。它们验证的是 Maestro 的目标接口语义和流程约束，不是上游源码集成测试。详细证据见《P0 源码审查与 POC 报告》。

### 0.3 尚未完成的验证

- 在开发机上固定并克隆 Orca Tag，记录完整 40 位 Commit SHA。
- 对 `@orca/process-host` 做完整 import graph / test graph 闭包，复制后跑上游测试。
- 编译并运行 `orca-terminal-host`，至少验证 macOS、Linux、Windows ConPTY。
- 安装至少两种真实 Agent CLI，完成 CLI 发现、启动、交互、取消、会话恢复/重连测试。
- 对 Orca Worktree 源码逐个文件确认调用依赖，完成 Maestro 适配后的集成测试。
- 完成实际 Orca 代码复制后的许可证扫描、SBOM 和源文件来源映射。

---

## 1. 产品与领域模型基线

### 1.1 产品定位

Maestro 是 AI 软件组织操作系统。人类提供目标、约束、审批和验收；AI 组织通过专业角色、员工、团队、工作流和 Agent 执行资源，将目标转化为 PRD、架构设计、代码、测试、部署和长期维护成果。

Maestro 不实现模型推理或自有代码生成 Agent。它负责组织、协调、执行控制、权限、上下文、质量和交付治理。

### 1.2 不可改变的业务约束

- 应用启动时优先扫描本机可用 Agent CLI，再进入组织工作台。
- 不使用 ChatGPT、Cursor 等产品网页 UI 自动化；通过 CLI、公开 API、ACP、原生 SDK 或专用 Adapter 接入。
- Employee 不永久绑定 CLI；CLI 和设备在具体执行分配时确定。
- Role 是独立、可复用的职责和能力定义，不等同 Employee、Agent 或 Session。
- Team 是可复用的协作单元；工作流节点由 Team 成员中的具体 Employee 执行。
- Work Item 是用户工作入口；创建时可选择现有 Team/Workflow，也可新建。
- Workflow Template 与 Workflow Run 分离；每次运行保存模板版本和运行配置快照。
- Workflow Node 与 Node Run 分离；定义节点不等于一次实际执行。
- Execution Assignment 与 Execution Attempt 分离；一次分配可能有多次尝试。
- Session 按需创建或恢复，不因 Workflow 启动而预先为所有员工创建。
- Maestro Session ID 与 Provider Session ID 分离；更换 Provider 不改变 Maestro 的业务会话身份，但应建立新 Provider Session 映射。
- Runtime Node 负责本机 Agent/CLI/进程/PTY/Workspace；Core 持有业务状态权威。
- 代码研发任务默认执行主分支领取、防重复同步、独立分支/Worktree、验证、审查、合并、主分支 completed、最后清理的规则。

### 1.3 核心实体

| 实体 | 说明 | 关键关系 |
|---|---|---|
| Organization | AI 软件组织 | Team、Employee、Role、Project、Policy |
| HumanMember | 人类组织成员 | Organization、权限、审批 |
| Project | 软件项目 | Repository、WorkItem、Knowledge、Artifact |
| Team | 可复用团队定义（版本化） | 经 Team Member 多对多关联 Employee；经 Team Member Qualification 约束 Role；不持有 WorkflowTemplate 永久外键 |
| Team Member | Employee↔Team 多对多关系与资格证据 | Employee、Team Definition/Version、Role Qualification |
| Role | 专业职责和能力定义 | Employee、WorkflowNode requirement |
| Employee | 稳定 AI 工作成员档案 | 经 Team Member 多对多加入多个 Team；Employee Qualification；不永久绑定 CLI / Runtime / Provider Session / Workflow |
| WorkItem | 需求、Bug、改进、研发目标等 | Project、Execution Plan Snapshot（固化 Team/Workflow Version 与资格证据）、WorkflowRun（显式启动后由 06 创建） |
| WorkTask | 可执行任务 | WorkItem、依赖、NodeRun |
| WorkflowTemplate | 可复用流程定义 | WorkflowVersion、WorkflowNode |
| WorkflowRun | 某 WorkItem 的一次流程运行 | WorkflowVersion、NodeRun |
| WorkflowNode | 模板节点定义 | Role requirement、Dependency |
| NodeRun | 流程节点的实际运行实例 | Assignment、Attempt、Artifact |
| ExecutionAssignment | **唯一**持有不可变 CLI / Runtime / 权限快照（SCHEMA-BAN-01～04） | NodeRun、Employee、AgentInstallation、RuntimeNode、Workspace 策略 |
| ExecutionAttempt | 一次真实执行尝试，携带 attemptId + fenceToken、当前进程 / Host Binding 与 termination proof | ExecutionAssignment、RuntimeNode、Workspace / GitWorktree、MaestroSession、Result |
| RuntimeNode | 一台实际执行设备/后台运行节点 | AgentInstallation、Workspace、Process、Session |
| AgentInstallation | 某 RuntimeNode 上发现的 Agent 客户端安装实例 | Adapter、Capability Snapshot |
| AgentCapabilitySnapshot | 某客户端/版本实际验证的能力记录 | AgentInstallation、Adapter version |
| MaestroSession | 绑 Employee × Work Item × Workspace × 安全上下文，可跨 Attempt / 跨 Provider 复用 | Attempt、Provider Session、Interaction Surface |
| ProviderSession | 外部 Agent 提供方的 Session ID | MaestroSession、Provider |
| Workspace | 一个项目执行工作目录资源 | Project、Repository、Attempt、GitWorktree |
| GitWorktree | Git Worktree 实际检出资源 | Repository、Branch、Base SHA、Workspace |
| CollaborationRoom | **仅 Work Item 级**公共协作空间 | Message、Delivery、Decision、Artifact |
| AgentMessage | 结构化协作消息 | Sender、Recipient、WorkItem、Attempt、Artifact |
| MessageDelivery | 消息逐收件人投递和确认状态 | Message、Recipient、Ack |
| DecisionGate | 07 拥有的阻塞决策门与 append-only ApprovalRecord（P0 单级，多级链 I9+） | WorkflowRun、NodeRun、HumanMember/Employee |
| Artifact | 单一业务对象；09 登记质量证据锚点，10 拥有全局目录 | WorkItem、Attempt、Version |
| WorkspaceLayout | 01 持实例（桌面本地按 userId+organizationId+scope 持久化，字段白名单禁含业务字段） | User、Pane、Tab(resourceRef)、uiState |
| RuntimeEvent | 运行时事件 | RuntimeNode、Attempt、Session |
| AuditRecord | 安全与业务审计 | Actor、Operation、Target |
| Review Context / Review Comment / Review Result（09） | 锚定统一版本锚点元组 `(repoId,branch,baseSHA,headSHA,commitSHA,buildVersion,environment,workItemId,nodeRunId,assignmentId,attemptId,fenceToken,schemaVersion)` | WorkItem、ExecutionAttempt、Artifact；旧 SHA 自动 `Stale` |
| Test Plan / Test Run / Test Case / Test Report（09） | 测试证据与报告，旧 SHA 自动 `Stale` | Review Context、Build Version、Artifact |
| Quality Gate / Quality Gate Result（09） | 09 拥有并唯一写 `qualityResult`；与 07 `DecisionGate` 分离 | WorkItem、NodeRun、Review/Test Result |
| Defect（09） | 绑定复测新 SHA，禁止同 SHA 关闭 | Test Run、Review Result、Rework Cycle |
| Rework Cycle（09） | 默认最大 3 轮，超限 `Max Rounds Exceeded`；Waive 须理由、SHA 范围、有效期、风险承担人 | Quality Gate Result、ApprovalRecord（Waive 授权） |
| Acceptance Record / Acceptance Summary（09） | 09 唯一写 `businessAcceptance`，须授权人类签收；与三态分离 | WorkItem、Quality Gate Result、DecisionGate |

### 1.4 身份与运行关系

```text
Organization
  ├── Team Definition/Version ──< Team Member >── Employee Profile ──< Employee Qualification
  │                                   │
  │                                   └── Team Member Qualification ── Role Qualification
  ├── Role Library ── Role Version
  └── WorkItem ── WorkItem Revision
        └── Execution Plan Snapshot（固化 team_version_id + workflow_version_id + 资格证据；Team 与 Workflow 在此按版本组合）
              └──（显式启动）Workflow Definition/Version（仅声明 NodeDefinition.roleRequirementRef，无 teamId/employeeId/cliId）
                    └── WorkflowRun（06）── NodeRun
                          └── ExecutionAssignment（唯一不可变 CLI / Runtime / 权限快照，SCHEMA-BAN-01～04）
                                └── ExecutionAttempt（attemptId + fenceToken + termination proof）
                                      └── MaestroSession（绑 Employee × Work Item × Workspace × 安全上下文，可跨 Attempt/Provider 复用）
                                            └── ProviderSession ID（仅映射，不作全局员工 ID）
```
```

重要规则：一个 Employee 可经 Team Member 多对多加入多个 Team，并在不同 WorkItem 中拥有多个独立 Assignment/Attempt/Session；Employee / Team Member / Workflow / Node / Runtime Node / WorkspaceLayout 均不得持有指向 CLI / Runtime / Provider Session / Workflow 的永久外键（SCHEMA-BAN-01～06），CLI 仅存于 06 ExecutionAssignment 不可变快照；同一个 AgentInstallation 可以承载多个受资源限制的进程/Session；不能把 Employee、安装实例、执行尝试和 Session 合并。Team 定义谁来做，Workflow 定义怎么做，二者仅在同一 WorkItem 的 Execution Plan Snapshot 中按版本组合，不设工作流预设绑定团队入口（XDR-03 A）。
---

## 2. Orca 复用审查结论与技术路线

### 2.1 审查基线

- 仓库：[stablyai/orca](https://github.com/stablyai/orca)
- Tag：`v1.4.327`
- Release 页面短 Commit：`34283ef`
- Release 日期：2026-12-29
- License：仓库根目录声明 MIT；移植时必须保留原 LICENSE 和版权声明，并检查每个依赖/子目录的许可证。
- 固定 SHA：当前公开 Release 页面只核实到 7 位短 SHA；完整 40 位 SHA 尚未在本次容器环境中获取。必须在实际 clone 后记录 `git rev-parse v1.4.327^{commit}`；**I0 须记录完整 40 位 SHA 与许可证扫描，在此之前禁止写「已集成 Orca v1.4.327」**，真实 Adapter / PTY / CLI / 远端集成一律 `BLOCKED / NOT_TESTED`（`XDR-09`、`Decision_Record:48`、`Release_Readiness:75`）。
参考：
- [v1.4.327 Release](https://github.com/stablyai/orca/releases/tag/v1.4.327)
- [v1.4.327 package.json](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/package.json)
- [v1.4.327 Process Host package.json](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/package.json)
- [v1.4.327 PTY Host README](https://github.com/stablyai/orca/blob/v1.4.327/native/orca-terminal-host/README.md)

### 2.2 Orca 源码复用矩阵

| 模块 | 源码范围 | 依赖特征 | Maestro 决策 |
|---|---|---|---|
| Process Host | `src/packages/process-host/` | Node 内置模块为主，包 manifest 无常规 production dependencies；内部模块闭包需要本地完整分析 | 选择性复制独立源码和测试，移除 Orca workspace 私有导出/内部 alias |
| Rust PTY Host | `native/orca-terminal-host/` | Cargo 声明 serde、serde_json；Unix target 增加 libc；OS PTY/ConPTY 和 wire protocol 是主要复杂度 | 独立 POC 后作为可选 PTY Host 移植；不能误认为已具备 VT/Session/Daemon 全部能力 |
| Runtime Parts | `src/main/runtime/parts/runtime-part-list.ts`、相关 Part 实现 | 大量依赖 Orca Store、Runtime RPC、Workspace/Terminal/Agent 类型和 Electron 主进程 | 只借鉴 Part / Contract / 显式构造顺序；Maestro 重建 |
| Terminal Daemon | `src/main/daemon/`、`src/main/pty/` | Host 启动、socket/named pipe、PID/身份、进程作用域、日志、平台适配、终端快照和回放 | 不整包复制；按职责实现 Maestro 自有 Daemon |
| Agent Launch / Provider | `src/main/agent-launch/`、`src/main/runtime/agent-session/` 等 | Provider SDK、账号、环境、版本差异、终端和结构化协议；完整闭包未完成 | 逐 Adapter 选择性移植，禁止整体引入 Orca Provider 业务模型 |
| Session / Chat | `src/main/runtime/agent-session/`、`src/main/runtime/session-tabs/chat/` | 与 Orca Session Record、Tab、Renderer Store、RPC、Transcript 强耦合 | 借鉴结构化 Chat/Terminal 多 Surface 和恢复语义，Maestro Session Domain 自建 |
| Git / Worktree | `src/main/git/`、`src/shared/git-worktree-porcelain-parser.ts` 等候选路径 | Git CLI、Orca Repo/Worktree ID、Workspace Store、创建流程 | 选择性移植纯 Git parser/命令封装；生命周期和主分支领取策略由 Maestro 实现 |

### 2.3 Process Host：静态依赖审查结果

审查到的固定 Tag 文件：

- `src/packages/process-host/package.json`
- `src/packages/process-host/src/process-spec.ts`
- `src/packages/process-host/src/run-process.ts`
- `src/packages/process-host/src/spawn-process.ts`
- `src/packages/process-host/src/native-process-spawn.ts`
- `src/packages/process-host/src/spawn-resolution.ts`
- `src/packages/process-host/src/native-executable-resolution.ts`
- `src/packages/process-host/src/windows-path-executable.ts`
- `src/packages/process-host/src/process-tree-termination.ts`
- `src/packages/process-host/src/process-tree-kill-gate.ts`
- `src/packages/process-host/src/posix-group-termination.ts`
- `src/packages/process-host/src/bounded-output-sink.ts`
- `src/packages/process-host/src/growing-byte-buffer.ts`

结论：

1. Package 名为 `@orca/process-host`，`private: true`，版本 `0.0.0`，通过 `workspace:*` 在 Orca 内部使用，不是公开 npm SDK。
2. Package manifest 没有声明常规 production dependencies；devDependencies 包含 `@types/node`、`tsx`、TypeScript、Vitest；Node engine 声明 `>=18`。
3. 主要实现依赖 Node 内置 `node:child_process`、`node:fs`、`node:path`、`node:os`、`node:timers/promises` 和包内模块。
4. 功能并非简单 spawn：包括 PATH/executable 解析、Windows `.cmd/.bat` shim 处理、输出 head/tail bounded capture、超时、AbortSignal、POSIX process group、Windows `taskkill /T`、子进程树退出证明、termination barrier、spawn observer 和回退处理。
5. `ProcessSpec` 中的 `terminationBarrier`、`onChildTerminated`、`onTreeTerminationVerified` 说明其退出语义刻意区分“根进程退出”和“整棵进程树已证明退出”。Maestro 不得简化成只调用 `child.kill()`。
6. `spawn-process.ts` 还引入 WSL distro allowlist / WSL not-installed latch；若 Maestro 第一阶段不支持 WSL，可将 WSL 两个小模块列为可选适配点，但不能遗漏依赖导致构建失败。

推荐移植：ProcessSpec、bounded output、GrowingByteBuffer、spawn observer、native executable resolver、spawn resolution、process tree termination、termination reporting；逐文件复制并将私有 Gate 注入接口替换为 Maestro 自己的安全策略接口。移植后独立构建，不引用 `@orca/*` 或 `#shared/*`。

**禁止做法：** 把 `runProcess` 当作长期交互 Agent Session 的统一运行器。ACP stdio 连接和 Terminal PTY 是长期双向流，需要单独 `ManagedChild` / `PtySession` 生命周期；`runProcess` 更适合一次性命令、Git、测试、构建等工作。

### 2.4 Rust PTY Host：静态审查结果

审查到的固定 Tag 文件：

- `native/orca-terminal-host/Cargo.toml`
- `native/orca-terminal-host/README.md`
- `native/orca-terminal-host/src/main.rs`
- `native/orca-terminal-host/src/wire.rs`
- `native/orca-terminal-host/src/server.rs`
- `native/orca-terminal-host/src/pty_session.rs`
- `native/orca-terminal-host/src/unix_pty.rs`
- `native/orca-terminal-host/src/windows_conpty.rs`
- `native/orca-terminal-host/src/process_inspect.rs`
- `native/orca-terminal-host/src/startup_vt_filter.rs`

Cargo 清单声明：

- `serde = 1`（derive）
- `serde_json = 1`
- Unix target：`libc = 0.2`
- Rust edition 2021
- release profile 使用 size optimization、LTO、strip；`trim-paths` 注释注明需要 Cargo 1.101+

职责边界（依据固定 Tag README）：

- Rust Host 拥有 OS PTY/ConPTY handles、子进程 IO 和进程树检查。
- TypeScript Daemon 才是 Session owner，负责 Session ID、shell launch preparation、VT state、scrollback/snapshot、attach/replay 和 daemon handover。
- PTY Host 不拥有 tabs、worktrees、Agent 或组织领域概念。
- 协议为 `pty-bridge-v1`，采用 `[u32 BE payload_len][u8 kind][payload]` 帧，最大 payload 16 MiB。
- command frame 类型包括 JSON 命令、原始写入和 fenced write；event frame 包含 JSON 回复/事件和原始数据。
- detached server mode 使用 Unix 私有 socket/Windows owner-only named pipe，并通过 token 认证；也支持 stdio bridge mode。
- Server 代码中有 512 KiB replay ring buffer 和最多 4 MiB/PTY 的 reconnect buffer 设计；主入口有 8 个并发 Spawn、64 个排队 Spawn 等限制。
- README 描述 daemon live handover 可以按因果屏障冻结输出、交接控制权并回放缓冲事件；这与“Daemon 进程 crash 后原 PTY 可被任意恢复”不是一回事。
- `main.rs` 的注释明确指出 crashed daemon PTYs 在 crash adoption 功能交付前不可达。因此 Maestro 不应宣称该 Host 已经具备完整 crash adoption。

**源码/文档不一致提示：** README 的 Unix platform 描述提到 `portable-pty`，但固定 Tag `Cargo.toml` 声明中没有 `portable-pty`，且 `unix_pty.rs` 使用 `libc` 与直接 PTY 创建实现。实际移植前必须以固定 Tag 全量源码和 Cargo.lock/编译结果澄清这一点，不能直接把 README 的依赖描述写进 Maestro SBOM。

推荐方案：独立构建为 `maestro-pty-host` sidecar；Maestro TypeScript `PtyHostClient` 负责 framing、request correlation、鉴权、超时、流式数据、重连和状态对账。协议可先兼容 `pty-bridge-v1` 以降低移植成本，但在 Maestro 自己的 `contracts/pty/` 中维护版本化 Schema。不要把 PTY Host 的 Rust 类型直接暴露到业务层。

### 2.5 Runtime Parts：借鉴机制，不复制 Orca Runtime

固定 Tag `runtime-part-list.ts` 中可见大量 Part，覆盖 Host、Orchestration、Terminal Records、Workspace Lookup、Runtime Events、PTY Host、Saved Sessions、Output、Screens、Pane Agents、Terminal Views/Input、Bots、Agent Mail、Workspace Layout、Session Tabs、Structured Chat、Agent Resume、Workers、Worker Recovery、Workspace Creation/Removal、Projects、Panes/Graph 等。

这证明 Orca Runtime 的模块粒度和依赖顺序设计值得学习，但其 Part 强烈依赖 Orca 自己的数据模型、RPC、Store、Renderer 和平台能力。

Maestro 先定义以下 Part，不按 Orca 数量照抄：

| Part | 拥有的状态/职责 | 不负责 |
|---|---|---|
| HostPart | Runtime Node 身份、能力、健康 | 组织员工 |
| AgentRegistryPart | CLI 安装和 Capability Snapshot | 员工角色 |
| ProcessPart | 通用子进程生命周期 | Agent 对话业务 |
| PtyPart | PTY Host 和终端资源 | Session 业务 ID |
| SessionPart | Maestro Session 与 Provider Session 映射 | 工作流调度 |
| WorkspacePart | 本地目录、Git Worktree 和 workspace manifest | WorkItem 状态 |
| PermissionPart | Runtime 层执行授权和策略执行 | 业务审批流程定义 |

| OutputPart | stdout/stderr/PTY 输出、回放缓存和日志索引 | Artifact 业务审批 |
| EventPart | Runtime Event 采集、序列号和补传 | WorkItem 领域事件权威 |
| RemotePart | Runtime Node 与 Core 的安全连接 | 远程 Shell 任意执行权限 |

每个 Part 都应包含 Contract、实现、测试和显式依赖声明。由 `MaestroRuntimeService` 按拓扑顺序装配；禁止循环依赖和跨 Part 直接访问私有状态。

> **权限与策略权威边界（XDR-07 / XDR-20 / S1-7）：** 11 持策略声明与通知偏好/默认配置、03 持 Human Member 授予、06 生成不可变权限快照、**04 Runtime `PermissionPart` + OS sandbox 为唯一执行判定**；统一回执 `denied | awaiting-approval | approved | revoked`，审批超时默认 `denied`，撤销经 Runtime Gateway 传播并写 append-only `AuditRecord`。四层优先级 `Organization Policy（安全上限）> Runtime Policy（设备约束）> User Preference（仅收紧）> 锁定 Assignment Snapshot`（`PM §3.2–3.3`）。


### 2.6 Terminal Daemon：Maestro 自己实现最小必要版本

Orca 的 Terminal Daemon 有较多平台、升级、进程作用域、socket/pipe、PTY Host、日志和 Electron/Bun 生命周期依赖。不能整包复制。

Maestro 实现自己的 `RuntimeDaemon`：

```text
RuntimeDaemon
├── LocalEndpoint (Unix Socket / Named Pipe)
├── Authenticator
├── RuntimeManifest
├── ProcessHostClient
├── PtyHostClient
├── SessionRegistry
├── TerminalRecordStore
├── VT / Scrollback / Snapshot Manager
├── OutputStreamBroker
├── Heartbeat / Health
├── Handover Coordinator
└── Recovery Reconciler
```

注意：Daemon handover、UI detach/reconnect、Runtime process crash、PTY Host crash、设备重启是五种不同故障场景，必须分别定义恢复能力。UI 重启时可以重新附着；Daemon graceful handover 可以交接 PTY 控制；PTY Host crash adoption 如果未通过验证则标记 Session `lost/unknown`，不能伪装 resume 成功。

### 2.7 Agent Launch / Session：三级接入策略

**不把 ACP 作为唯一接入通道。**

| 优先类型 | 接入方式 | 能力边界 |
|---|---|---|
| Native Structured Adapter | 厂商公开 SDK/API/稳定结构化协议 | 可提供结构化消息、工具、权限、Transcript 等；逐客户端验证 |
| ACP Adapter | Agent Client Protocol | 使用 ACP 的 initialize/auth/session/prompt/update/cancel 等协议能力；按版本和 Agent 能力协商 |
| Terminal Adapter | PTY + CLI | 提供输入输出和终端观察；不得假装具有原生工具调用、Transcript、Resume 或 Permission API |

能力字段必须逐项声明：`launch`、`streaming`、`structuredChat`、`terminal`、`terminalBackedChat`、`transcript`、`resume`、`cancel`、`permissionRequests`、`toolEvents`、`fileChanges`、`subagents`、`modelSelection`、`forkSession`、`surfaceSwitch`。

Agent CLI Discovery 动态扫描 PATH、常见安装位置和用户手动注册路径；发现可执行文件不等于确认它是有效 Agent。每个安装记录须经过 adapter probe / version probe / test launch。不要维护一个硬编码的有限扫描名单。

Session 关系：

```text
Employee
  └── ExecutionAssignment
       └── ExecutionAttempt
            ├── RuntimeNode
            ├── AgentInstallation
            ├── Workspace
            └── MaestroSession
                 ├── maestro_session_id
                 ├── provider_id
                 ├── provider_session_id
                 ├── interaction_surface
                 └── transcript/event reference
```

### 2.8 Git Worktree：复用低层 Git 能力，Maestro 控制规则

Orca 文档采用 Worktree-native 模式：一个任务拥有独立 checkout、分支、文件路径和 Agent Terminal；Worktree 创建在后台进行，支持 review、commit/push/PR、archive/delete；支持共享目录和 `.worktreeinclude` 等 ignored 文件补充策略。

Maestro 应借鉴：

- `git worktree list --porcelain` 解析。
- Worktree create/remove、分支冲突检查。
- 创建状态和失败重试。
- 未合并分支保护。
- shared directories / ignored files 的可配置材料化策略。
- Worktree 生命周期和 Review 状态联动。

Maestro 自己控制：

1. 在主分支原子领取任务。
2. 将 `claimed` 状态提交并推送远端 main。
3. 远程同步成功后，才创建 feature branch / Worktree。
4. 在独立 Workspace 开发和验证。
5. 通过审查和质量门禁后合并回 main。
6. 在 main 标记 `completed` 并同步。
7. 最后清理 Worktree 和 feature branch。

多个 Agent 不得无约束地共享同一个可写 Workspace。默认一个代码执行 Attempt 一个隔离 Worktree；需要共享时必须显式声明只读或有协调锁。

---

## 3. 最终总体架构

### 3.1 三大运行平面

1. **Presentation Plane：** Tauri + React 工作台；不直接启动 Agent CLI，不持有业务数据库。
2. **Control Plane：** NestJS 模块化单体、PostgreSQL、Temporal Workflow；持有业务状态权威，负责任务、组织、分配、审批、协作和审计。
3. **Execution Plane：** 每台设备独立 Runtime Node/Daemon；管理 Agent CLI、进程、PTY、Session、Workspace、Git 和本机执行权限。

### 3.2 架构图

```mermaid
flowchart TB
  HUMAN[Human Members] --> UI[Maestro Workbench<br/>Tauri + React]
  UI <-->|REST / WebSocket| API[Maestro Core API<br/>NestJS Modular Monolith]

  subgraph Domain[Maestro Core Domains]
    ORG[Organization / Team / Role / Employee]
    PROJECT[Project / Repository]
    WORK[Work Item / Task / Plan]
    COLLAB[Collaboration Room / Inbox / Gate]
    QUALITY[Quality / Approval / Audit]
    ART[Artifact / Knowledge]
  end
  API <--> Domain
  WORK --> WFD[Workflow Domain]
  WFD --> TEMPORAL[Temporal Server]
  TEMPORAL <--> WF[Maestro Workflow Worker]
  WF <--> ASSIGN[Assignment / Resource Scheduler]
  WF <--> GW[Runtime Gateway]

  GW <--> LOCAL[Local Runtime Node]
  GW <--> REMOTE[Remote Runtime Node]

  subgraph Runtime[Runtime Node]
    RUNTIME[Runtime Daemon / Part Registry]
    AGENT[Agent Adapter Registry]
    PROCESS[Process Host]
    PTY[PTY Host]
    SESSION[Session Manager]
    WORKSPACE[Workspace / Git Worktree]
    PERM[Permission Enforcement]
  end
  LOCAL --> Runtime
  REMOTE --> Runtime
  AGENT --> PROCESS
  AGENT --> PTY
  AGENT --> SESSION
  SESSION --> PROCESS
  SESSION --> PTY
  WORKSPACE --> PROCESS
  WORKSPACE --> PTY
  PERM --> PROCESS
  PERM --> PTY

  PROCESS --> CLI[Native Agent CLI / ACP / SDK]
  PTY --> CLI
  CLI --> TOOLS[MCP Tools / Shell / Tests / Git]

  API <--> PG[(Maestro PostgreSQL)]
  TEMPORAL <--> TPG[(Temporal Persistence)]
  API <--> ARTIFACT[(Artifact Storage)]
  LOCAL --> SPOOL[(Local Runtime SQLite / Event Spool)]
```

### 3.3 模块边界

| 模块 | 所有权 | 关键职责 | 禁止依赖 |
|---|---|---|---|
| Organization | Core | 组织/团队/员工/角色 | CLI/Session 内部类型 |
| Project | Core | 项目/仓库/环境绑定 | 终端进程对象 |
| Work Management | Core | WorkItem/WorkTask/计划/状态 | Provider SDK |
| Workflow | Core + Temporal | 模板版本、Run、NodeRun、等待/重试 | 直接读取本机文件 |
| Scheduler & Assignment | Core | 员工和执行资源匹配、能力约束 | 具体 Agent Prompt 实现 |
| Collaboration | Core | Inbox、Message、Delivery、Handoff、Gate | 直接共享 Provider Session |
| Quality | Core | QA、Review、质量门禁、验收 | Agent 自我报告作为唯一依据 |
| Artifact/Knowledge | Core | 文件元数据、版本、知识条目 | 大型二进制放 PostgreSQL |
| Runtime Gateway | Core integration | 统一派发和事件对接 | OS 本机进程管理 |
| Runtime Node | Execution | 本地执行资源和恢复 | 修改组织业务表 |
| Process Host | Execution | 通用子进程和终止证明 | WorkItem 领域规则 |
| PTY Host | Execution | PTY/ConPTY、字节 IO、进程观察 | Session/Employee 业务逻辑 |
| Frontend Workspace | UI | Tabs/Panes/layout/视图导航 | 将 Tab 当作 Session 权威数据 |

---

## 4. Runtime 与进程/终端技术设计

### 4.1 Process Host 与 PTY Host 的职责分离

| 场景 | 使用组件 | 说明 |
|---|---|---|
| Git fetch/status/worktree 操作 | Process Host | 一次性或有限时长命令，收集结果和退出码 |
| 单元测试/构建/lint | Process Host | 限制输出、超时、取消和进程树清理 |
| Native SDK/ACP Agent 的长连接子进程 | Managed Child Process + Process Host primitives | 双向 pipe、持续读写；不能使用一次性 runProcess 语义 |
| Terminal Agent | PTY Host | 交互式 shell/CLI、原始输出、resize、signal、进程检查 |
| Agent Chat UI | Agent Adapter + Session Manager | structured protocol 优先，不要求一定 PTY |

### 4.2 Runtime Part 结构

```text
RuntimeNode
├── RuntimeDaemon
├── RuntimePartRegistry
│   ├── HostPart
│   ├── AgentRegistryPart
│   ├── AdapterPart
│   ├── ProcessPart
│   ├── PtyPart
│   ├── SessionPart
│   ├── WorkspacePart
│   ├── PermissionPart
│   ├── OutputPart
│   ├── EventPart
│   └── RemotePart
├── ProcessHostClient
├── PtyHostClient
└── RuntimeLocalStore
```

Part Contract 示例：

```typescript
export interface RuntimePartContract {
  readonly name: string;
  readonly dependencies: readonly string[];
  initialize(context: RuntimePartContext): Promise<void>;
  dispose(): Promise<void>;
}

export interface ProcessPartContract {
  spawn(spec: ProcessSpec): Promise<ManagedProcessHandle>;
  terminate(handleId: string, reason: TerminationReason): Promise<TerminationProof>;
  inspect(handleId: string): Promise<ProcessSnapshot>;
}
```

所有 `terminate` 必须返回 `terminated | not-found | unknown` 等明确结果；不能把“发出 kill 信号”当作“进程树已经完全退出”。

### 4.3 Runtime Manifest 与本地状态

Runtime Node 应在本地保存轻量状态（SQLite 或原子文件 manifest）：

- runtime_node_id、installation_id、protocol versions。
- Managed Process ID / PID / start identity / launch timestamp。
- PtyHost ID / PTY ID / pid start identity。
- Maestro Session ID 与 Provider Session ID 映射。
- Execution Attempt ID、Workspace ID 和本地路径。
- 最近持久化事件序号及未上传事件 Spool。

本地 manifest 不是业务权威源；Core 仍是组织/工作流权威。Runtime 重新连接后必须进行对账，区分 `running`、`exited`、`lost`、`unknown`、`recoverable`，不得依据残留 PID 单独认定进程存活（PID 可能重用）。

### 4.4 Rust PTY Host 集成边界

```text
Maestro TypeScript Runtime Daemon
  ├── PTY Host Supervisor
  ├── PtyHostClient (framing, request correlation, auth, reconnect)
  ├── Session Manager (Maestro IDs / transcript)
  ├── VT / Scrollback / Screen Snapshot
  └── Output Stream Broker
          │
          ▼
maestro-pty-host (Rust sidecar)
  ├── Unix PTY / Windows ConPTY
  ├── Process Handles / Job Object
  ├── Input / Output / Resize / Signal
  └── Child / Foreground Process Inspection
```

集成约束：

- Frame 长度、kind、版本、最大帧限制必须显式校验。
- Hello token、socket/named pipe ACL、controller handover 必须安全审查。
- 数据帧是原始字节，不能在 Runtime 层提前按 UTF-8 截断。
- PTY 输出回放缓冲有界，并明确 `truncated` 标志。
- Terminal resize、pause、resume、signal、dispose 必须幂等或有明确冲突语义。
- Daemon live handover 与 crash adoption 分开设计。
- PTY Host 本身不是沙箱；命令权限和文件访问限制必须由 04 Runtime `PermissionPart` + OS sandbox 层实现，04 Runtime 为唯一执行判定（XDR-07 / XDR-20）。
---

## 5. Agent Adapter、Session 与 Execution Attempt

### 5.1 Agent Adapter 接入策略

```text
AgentAdapterRegistry
├── NativeStructuredAdapter
├── ACPAdapter
└── TerminalAdapter
```

每个 Adapter 必须实现公共契约并返回 Capability Snapshot。扫描可执行文件只产生 Candidate；只有成功识别版本、协议/启动方式并完成测试调用后才可标记 `verified`。

建议能力模型：

```typescript
interface AgentCapabilities {
  launch: boolean;
  streaming: boolean;
  structuredChat: boolean;
  terminal: boolean;
  terminalBackedChat: boolean;
  transcript: boolean;
  resume: boolean;
  cancel: boolean;
  permissionRequests: boolean;
  toolEvents: boolean;
  fileChanges: boolean;
  subagents: boolean;
  modelSelection: boolean;
  forkSession: boolean;
  surfaceSwitch: "same-session" | "new-session-with-context" | "unsupported";
}
```

具体 Adapter 只能声明真实验证通过的能力；未验证与不支持必须分开。

### 5.2 Session 身份

```typescript
interface MaestroSessionRecord {
  maestroSessionId: string;
  executionAttemptId: string;
  employeeId: string;
  runtimeNodeId: string;
  agentInstallationId: string;
  providerId: string;
  providerSessionId?: string;
  workspaceId?: string;
  interactionSurface: "structured-chat" | "terminal" | "terminal-backed-chat";
  recoveryCapability: "resume" | "reconstruct-context" | "none" | "unknown";
  status: "creating" | "running" | "idle" | "needs-input" | "stopped" | "lost" | "completed" | "failed";
}
```

恢复策略：

- UI 关闭：仅 detach，执行是否继续由 Runtime policy 决定。
- Core API 重启：Runtime 继续报告本地状态。
- Runtime Daemon graceful handover：在 PTY Host 支持的情况下交接控制权和输出流。
- Agent CLI 进程退出：先检查 Provider Resume 能力；不支持时使用任务摘要/Artifact/事件重建上下文。
- 换 CLI/Provider：创建新的 Provider Session；Maestro Session 仍可作为业务会话容器保留历史映射。
- Session 不能被恢复时必须显示 `lost` 或 `reconstructing`，不能显示 `running`。

### 5.3 Execution Attempt 与 Fence

每次执行尝试都有递增 attempt number 和唯一 attempt ID。NodeRun 保存当前有效 Attempt ID。所有进度、日志、产物和完成事件必须携带 `nodeRunId + assignmentId + attemptId + eventId`。

规则：

1. 当前 Attempt 为唯一写入权限持有者。
2. 旧 Attempt 的迟到消息只写入审计，不改变当前 NodeRun 状态。
3. Completion API 使用幂等键，重复提交不会二次变更。
4. Attempt 已取消/失败/被替代后，不允许提交新的完成结果。
5. Agent “说已完成”只产生执行报告；必须经过 Artifact 和 Quality Gate 验证。

### 5.4 Execution Outcome、Quality 和 Business Acceptance 分开

| 维度 | 状态示例 | 代表什么 |
|---|---|---|
| Execution Outcome | running / succeeded / failed / cancelled | Agent 这次执行是否结束 |
| Quality Result | pending / passed / failed / waived | 测试/审查质量是否通过 |
| Business Acceptance | pending / approved / rejected | 人类或业务规则是否接受交付 |

三者不可合并成一个 `completed` 字段。

---

## 6. Collaboration：结构化多 Agent 协作

### 6.1 协作空间与 Agent Session 分离

**仅每个 WorkItem** 可有 CollaborationRoom；禁止 Team 级 Room；不创建 Host Session、不复制私有 Transcript（XDR-13 / XDR-21、`DSM §4.2:639`）。协作室不是多 Agent 共用的底层 Chat Session；每个 Agent 的 Session 仅由有效 Assignment/Attempt 创建。
### 6.2 消息模型

```typescript
interface AgentMessage {
  messageId: string;
  organizationId: string;
  projectId?: string;
  workItemId?: string;
  workflowRunId?: string;
  collaborationRoomId: string;
  sender: { type: "human" | "employee" | "system"; id: string };
  recipients: Array<{ type: "employee" | "team" | "role" | "workflow-participants"; id: string }>;
  type: "message" | "question" | "answer" | "assignment" | "handoff" | "progress" | "blocker" | "review-request" | "review-result" | "decision" | "worker-completed" | "human-approval";
  relatedAttemptId?: string;
  relatedArtifactIds: string[];
  body: string;
  createdAt: string;
}
```

每个 recipient 有独立 `MessageDelivery` 逐收件人 **4+2 态**：权威四态 `pending → delivered → acknowledged → responded/closed`，异常两态 `failed / needs-retry`；Inbox 6 态 `待处理 / 已确认 / 处理中 / 已完成 / 失败 / 关闭`；去重键 `(messageId, recipientType, recipientId, deliveryId)` + 稳定 `commandId / dedupeKey`。投递、确认和处理必须分开，支持幂等、重试、唤醒和审计，禁止整体标记完成或前端直接改 `status`（`XDR-21`、`DSM §1.3:63–74`）。
### 6.3 Question 与 DecisionGate 分离

- `Question` 是沟通消息，可非阻塞；接收者可稍后答复。
- `DecisionGate` 是流程控制对象，只有在答案真正影响下一步执行时才阻塞节点或工作流。
- 人工审批必须作为独立 Gate，并绑定明确的 Policy 和审批人。

### 6.4 Handoff

交接不是简单发送一句话。Handoff 至少包含：原任务、交接原因、完成/未完成工作、产物引用、相关决策、未解决问题、目标员工或团队、是否需要接管 Workspace、当前 Attempt 状态。

07 仅校验接收确认并发 `Handoff.Accepted`；具体 Employee / Assignment / Attempt 由 06 / 05 依 Execution Plan 与资格解析，禁止 Session 转移与私有 Transcript 复制（XDR-21、`Cross_Module_PRD_Review:136`）。
---

## 7. Git / Workspace 技术设计

### 7.1 Workspace 层级

```text
Project
├── Repository
├── Primary Checkout
└── Workspaces
    ├── WorkItem / Attempt A -> Git Worktree A
    ├── WorkItem / Attempt B -> Git Worktree B
    └── QA Workspace
```

Workspace 可以是 Git Worktree、普通文件夹执行目录或后续容器化工作目录；Git Worktree 是 Workspace 的一种实现，不是所有 Workspace 的同义词。

### 7.2 Workspace 状态

`requested → preparing → ready → active → reviewing → merged/archived → deleting → deleted`，并支持 `failed`、`cleanup-pending`、`orphaned`。

创建/删除操作为异步任务；UI 能够继续操作其他项目，并通过事件刷新进度。清理失败必须保留记录以便重试。

### 7.3 并行安全

- 默认每个代码执行 Attempt 使用独立 Worktree。
- Workspace 路径、Branch、Base Commit SHA 必须持久化。
- 清理前检查未合并提交、脏工作区和进程占用。
- `.env` 等 ignored 文件不能盲目共享；必须由用户选择白名单复制/链接策略，密钥不得默认跨 Workspace 复制。
- 任务领取状态以远程 main 为协作权威；不能只靠本地数据库锁。

### 7.4 P0 POC

已经运行本地 bare remote 实验：两个独立 clone 从同一个 main commit 同时 claim 同一任务；首个 push 成功，第二个 non-fast-forward 被拒绝；随后首个执行者创建 Worktree、提交、合并 main、更新 completed 并清理 Worktree/分支，脚本通过。**边界声明：该 POC 仅标「策略契约验证 PASS」，原型模拟标 `UNSUPPORTED`，不代表已经移植 Orca Git 源码，也不得替代真实托管远端与真实桌面客户端验证**（`XDR-09`、`Decision_Record:48`）。
---

## 8. 前端架构：Maestro Workbench

### 8.1 交互形态

一级导航唯一集合为 **7 项**：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置（`L0-D13:497`、`01:104–106`、`PROTO:81–90`）；L1 能力范围不限于原型入口；I5 以工作台双 Pane 中的 Agent Chat 视图 + Inspector 呈现员工会话，不新建独立三栏会话工作台；业务模块入口以 Tree / 子页 / 路由呈现，不升格为一级导航（XDR-01 A、XDR-10 A）。
工作台包含：

1. Global Navigation：组织级模块入口。
2. Workspace Tree：项目、仓库、Work Item、Worktree 和活动执行入口。
3. Tab Bar：看板、流程画布、Agent Chat、Terminal、Diff、协作室、产物等视图。
4. Split Panes：唯一根 `SplitNode` 恰含两个 `PaneNode`（左右或上下，`ratio ∈ [28,72]`）；多层 Split 树列 I9/P1。
5. Main Surface：当前主工作视图。
6. Inspector：当前选中员工、任务、节点、Attempt、Session 或 Artifact 的属性。
7. Bottom Dock：Terminal、运行事件、日志、错误和测试输出。

### 8.2 视图模型

| View Type | 业务对象 | 主要操作 |
|---|---|---|
| Kanban / List | WorkItem / WorkTask | 排序、筛选、状态迁移、分配 |
| Workflow Canvas | WorkflowTemplate / WorkflowRun | 设计节点、依赖、运行观察 |
| Agent Chat | MaestroSession | 对话、补充要求、查看工具事件 |
| Terminal | Workspace + PTY Session | 终端输入、输出、resize、signal |
| Collaboration Room | CollaborationRoom | 公共时间线、Question、Handoff、Decision |
| Diff Review | Workspace / Commit / Artifact | 文件 Diff、行级评论、批量反馈 |
| Artifact View | Artifact | 预览、版本、审查和下载 |
| Runtime Console（04 Runtime Nodes / Agent CLI 安装子视图，或工作台双 Pane 的只读诊断 Tab；非一级导航、非第 8 类一级视图） | RuntimeNode / AgentInstallation | 设备、CLI、进程、Session 只读诊断；真实数据由 04 提供（视图类型与 `resourceRef` 统一收口到 `WORKSPACE_TAB_VIEW_TYPE`） |
### 8.3 Tab / Pane 布局持久化

```typescript
interface WorkspaceLayout {
  layoutId: string;
  schemaVersion: number;
  ownerId: string;
  scope: "desktop-local"; // 按 userId + organizationId + scope 桌面本地持久化，跨设备不同步
  root: SplitNode; // 仅预留扩展能力：I1/I5 唯一形态为根 SplitNode 恰含两个 PaneNode
  // 字段白名单禁含 MaestroSessionId / ProviderSessionId / AttemptId / WorkflowRunId /
  // ExecutionOutcome / QualityResult / BusinessAcceptance / Employee.cli（SCHEMA-BAN-05）
  uiState: { showInspector: boolean; dockOpen: boolean; dockTab: string };
}
interface SplitNode {
  type: "split";
  direction: "horizontal" | "vertical";
  ratio: number; // [28,72]
  children: [PaneNode, PaneNode]; // 多层 SplitNode 树与多 Pane 编排列 I9/P1
}
interface PaneNode {
  type: "pane";
  paneId: string;
  activeTabId: string;
  tabs: WorkspaceTab[];
}
interface WorkspaceTab {
  tabId: string;
  viewType: "kanban" | "workflow" | "agent-chat" | "terminal" | "collaboration" | "diff" | "artifact" | "execution-center" | "preflight" | "knowledge" | "policy";
  resourceRef: { objectType: string; objectId: string; version?: string };
  title: string;
  dirtyState: boolean;
}
```
```

布局状态与业务资源状态分开持久化。关闭 Tab 不等于关闭 Session；关闭 Pane 不等于删除 Workspace；恢复布局时逐 `resourceRef` 重校验存在性与权限、坏 Tab 降级占位、结构损坏回退默认并留副本（SCHEMA-BAN-05）。`openView(targetPane, viewType, resourceRef, reusePolicy)` 决定复用/新开，跨 Pane 移动保持 `tabId` 稳定；视图仅订阅事件、不拥有业务生命周期（XDR-01 / XDR-20）。
### 8.4 Agent Chat / Terminal Surface

同一个 MaestroSession 可以展示结构化 Chat 或 Terminal-backed Chat；是否能在同一个 Provider Session 无损切换，由 Adapter Capability 决定。若不支持，UI 应创建新 Session 并带入经整理的上下文，不得冒充原地切换。

Chat 消息区应将消息、工具调用、进度、权限请求、文件变更、测试结果、审查意见和异常作为结构化卡片展示。输入框可支持 `@Employee`、`@WorkItem`、`/review`、`/delegate`、`/summarize` 等前端快捷入口，但最终调用结构化 Core API，不以隐藏自然语言约定驱动业务状态。

### 8.5 Collaboration Room

显示各员工和人类成员的公共协作事件，不复制所有私人 Agent Transcript。消息卡片必须显示来源员工、对应 Assignment/Attempt、目标对象、交付物和处理状态。用户可以筛选团队、工作项、消息类型和阻塞状态。

### 8.6 预设布局与持久化边界

I1 仅交付双 Pane 默认布局、启动恢复、比例/方向/Tab/Inspector/Dock 基础状态，由 **01 持 `WorkspaceLayout` 实例**按 `userId + organizationId + scope` 在**桌面本地**持久化，**跨设备不同步**；11 仅提供默认配置值（`SET-REQ-002`），不写 01 布局实例；布局字段白名单禁含 `MaestroSessionId / ProviderSessionId / AttemptId / WorkflowRunId / ExecutionOutcome / QualityResult / BusinessAcceptance / Employee.cli`（`GFD SCHEMA-BAN-05`、`PM NEG-08`）。恢复时逐 `resourceRef` 重校验存在性与权限、坏 Tab 降级占位、结构损坏回退默认并留副本。

以下 5 种预设布局、命名布局共享与项目级布局偏好列 **P1/I9**，跨窗口/跨显示器列 P2，进入前须另补页面级交互规格与原型：

- 项目管理：看板 + 任务 Inspector。
- 研发指挥：Workflow Canvas + 活动列表 + 成员列表。
- Agent 工作：Chat + Terminal + Artifact。
- 代码审查：Diff + 行级评论 + Agent Chat。
- 团队协作：Collaboration Timeline + Inbox + Workflow。

---

## 9. Control Plane 模块与代码组织

### 9.1 推荐仓库结构

```text
maestro/
├── apps/
│   ├── desktop/                # Tauri + React
│   └── web/                    # 可选 Web UI
├── services/
│   ├── core-api/               # NestJS modular monolith
│   ├── workflow-worker/        # Temporal workflows / activities
│   └── runtime-node/           # Headless Runtime Daemon
├── modules/
│   ├── organization/
│   ├── project/
│   ├── work-management/
│   ├── workflow-domain/
│   ├── scheduler/
│   ├── assignment/
│   ├── collaboration/
│   ├── quality/
│   ├── policy/
│   ├── knowledge/
│   ├── artifact/
│   └── audit/
├── runtime/
│   ├── contracts/
│   ├── parts/
│   ├── agent-registry/
│   ├── adapters/
│   │   ├── native/
│   │   ├── acp/
│   │   └── terminal/
│   ├── process-host/
│   ├── pty-host-client/
│   ├── session/
│   ├── workspace/
│   ├── permission/
│   └── remote/
├── native/
│   └── maestro-pty-host/       # POC through independent sidecar
├── contracts/
│   ├── rest-openapi/
│   ├── grpc-proto/
│   ├── events/
│   └── agent-runtime/
├── third_party/
│   └── orca/                   # 仅存放实际移植的源码子集及 NOTICES
├── deployment/
│   ├── compose/
│   └── local/
└── docs/
    ├── architecture/
    ├── adr/
    ├── source-reuse/
    └── poc/
```

### 9.2 模块依赖规则

- Domain 不依赖 Runtime 实现、Electron、React 或具体 Agent SDK。
- Core 只通过 `Runtime Gateway Contract` 调用 Runtime Node。
- Runtime Node 不连接 Maestro 业务数据库，不更新 WorkItem/Workflow 表。
- Temporal Workflow 使用确定性逻辑；非确定性 I/O 放 Activity。
- Workflow Worker 通过 Assignment Service 获取执行资源；不直接扫描本机 PATH。
- UI 通过 API/WS 访问数据；不直接调用进程 Host。
- Collaboration Message 和 Workflow Event 分开建模；消息不自动等于流程状态变更。
- 每个跨模块操作具有 command ID / correlation ID / idempotency key。

---

## 10. 数据持久化与事件

### 10.1 存储方案

| 数据 | 存储 | 说明 |
|---|---|---|
| Organization / Project / Work / Collaboration / Quality | PostgreSQL | Core 业务权威 |
| Workflow Template / Run 元数据 | PostgreSQL | Maestro Workflow Domain |
| Workflow 执行历史和重放状态 | Temporal Persistence | Temporal 自己管理 |
| Runtime 本地 manifest / spool | SQLite 或原子本地文件 | 设备级执行账本，不是业务主库 |
| 大型 Artifact / 文件 | 本地文件系统/对象存储 | PostgreSQL 保存元数据和 hash |
| Git 源码 | 用户 Repository + Worktree | 不复制到 Core 数据库 |
| 知识文档 | Markdown/文本文件 + PostgreSQL 元数据索引 | 支持版本和来源追踪 |
| 搜索 | PostgreSQL FTS 起步 | 向量检索后续再加 |

### 10.2 事件可靠性

初期使用 PostgreSQL Outbox：业务事务同时写入领域状态和 Outbox Event，由 Dispatcher 幂等投递 WebSocket、Workflow Worker 或 Runtime Gateway。不要为了第一版引入 Kafka/NATS。后续当跨设备事件吞吐/重放/缓冲成为瓶颈时，再评估消息总线。

### 10.3 事件 envelope

```typescript
interface MaestroEvent<T> {
  eventId: string;
  eventType: string;
  schemaVersion: number;
  occurredAt: string;
  organizationId: string;
  projectId?: string;
  workItemId?: string;
  workflowRunId?: string;
  nodeRunId?: string;
  assignmentId?: string;
  attemptId?: string;
  runtimeNodeId?: string;
  sessionId?: string;
  correlationId: string;
  causationId?: string;
  payload: T;
}
```

事件消费需校验 schemaVersion，支持幂等和重复投递；敏感日志和密钥必须在持久化前过滤；11 通知仅只读订阅领域事件与已读/稍后态（`dedupeKey` 幂等），禁止反向改写 07/09 来源业务状态（XDR-20）。
---

## 11. API 与通信协议

### 11.1 Desktop / Web 到 Core

- REST + OpenAPI：CRUD、业务命令、审批、工作流控制、查询。
- WebSocket：Agent streaming、Workflow/NodeRun 状态、协作消息、Runtime 状态和日志摘要。
- 长时间文件上传/产物下载使用独立受控 API，不通过事件流传输大型文件。

### 11.2 Core 到 Runtime Node

采用 gRPC 双向流或等价的安全双向 RPC。Runtime Node 主动出站连接 Core/Runtime Gateway，避免默认暴露远程 Shell 端口。

命令类型：`RegisterNode`、`Heartbeat`、`DiscoverAgents`、`LaunchAttempt`、`SendAgentMessage`、`InterruptAttempt`、`ResumeSession`、`TerminateAttempt`、`CreateWorkspace`、`CollectArtifact`、`ReportRuntimeEvent`。

每条执行命令必须包含 `commandId`、`attemptId`、`deadline`、`capabilityRequirements`、`workspacePolicy`、`permissionPolicy`。

### 11.3 Runtime 到 Agent

- ACP：使用具体版本的协议和能力协商，不推断所有客户端支持同一能力。
- Native SDK/API：每个 Adapter 独立做版本兼容。
- Terminal：PTY Host 提供字节流；Terminal Adapter 只提供尽力而为交互能力。

### 11.4 Agent 到工具

MCP 是可选的工具扩展通道，不替代 ACP、Agent Session 或 Maestro Inbox。Agent 调用工具的审计事件应回到 Runtime，再进入 Core Event。

---

## 12. 分布式执行和部署

### 12.1 单机部署（默认）

- Docker Compose：PostgreSQL、Temporal Server（正式持久化配置）、Core API、Workflow Worker。
- 宿主机后台服务：Runtime Node / Runtime Daemon、Process Host、PTY Host。
- Desktop：Tauri + React。
- Runtime 默认访问用户本机 CLI、Credentials 和 Repository。

不要让 Runtime 默认放在 Docker 容器内访问宿主机所有凭据；若需要容器隔离，必须作为显式执行模式。

### 12.2 多设备部署

- 一个 Control Plane 负责业务状态权威。
- 多台设备安装 Runtime Node，每台节点独立管理本机 Agent CLI、Session、Workspace 和 Workspace 文件。
- Runtime Node 使用设备身份认证、TLS、租约、心跳、事件序号和离线 Spool。
- 设备失联不等于 Agent 已停止；先探测旧 Runtime/Attempt，再决定是否重新调度，防止重复副作用。
- 跨机器代码协作通过 Git 远程仓库和独立 Worktree，不共享网络文件系统中的 SQLite 数据库。

### 12.3 主要故障场景

| 故障 | 预期行为 |
|---|---|
| UI 退出 | Runtime/Agent 按策略继续运行；UI 重开后订阅并恢复视图 |
| Core API 重启 | Temporal/Runtime 持有的状态可对账；Outbox 未投递事件继续发送 |
| Workflow Worker 重启 | Temporal 恢复 Workflow；Activity 对外操作使用幂等键 |
| Runtime Node 断网 | 本地进程状态保留，事件写入本地 Spool；重连后上报 |
| Runtime Daemon crash | PTY/进程可能处于 Unknown/Lost；必须实际探测，不假设能恢复 |
| PTY Host crash | Agent Session 标记 lost/unknown；只有 Host 支持并通过测试才可 adoption |
| Agent CLI crash | 当前 Attempt 失败或等待恢复；是否 Resume 按 Adapter 能力决定 |
| Agent 重复回调 | eventId/attemptId 幂等去重，过期 Attempt 被 Fence |
| Worktree 清理失败 | Workspace 进入 cleanup-pending，保留审计和重试入口 |

---

## 13. 安全与权限

1. Runtime Node 以最小权限运行，不作为默认 root/Administrator 服务。
2. Workspace 隔离；每个开发 Attempt 默认独立 Git Worktree。
3. 命令执行采用 allow/deny policy 和明确的审批边界；不要依赖 Prompt 作为安全控制。
4. 文件访问有路径边界并防止 symlink/path traversal。
5. 网络和环境变量权限按任务授权；密钥从 OS credential store 注入，不写入 Transcript 或日志。
6. PTY Host 不是 sandbox；需要 OS sandbox、容器、Job Object、权限降级等外部机制。
7. Runtime RPC 使用设备身份、TLS、请求鉴权、期限和重放保护。
8. 高风险命令（删除、生产修改、Git merge/push、发布等）遵循审批策略。
9. 所有执行、工具调用、授权、消息交接和审查意见进入 Audit/Event。

10. **权限策略权威统一（A-08 / XDR-07 / XDR-20）：** 11 持策略声明、03 持 Human Member 授予、06 生成不可变权限快照、04 Runtime `PermissionPart` + OS sandbox 唯一执行判定；统一四态回执，超时默认 `denied`，撤销经 Runtime Gateway 传播并审计；密钥仅引用 ID + OS credential store 瞬间注入 + 持久化前脱敏。

---

## 14. P0 源码依赖审查与 POC 记录

### 14.1 当前执行环境

- OS：Linux x86_64，kernel 6.18.64。
- Node：v22.16.0。
- npm：10.9.2。
- Git：2.47.3。
- `rustc`：未安装。
- `cargo`：未安装。
- `pnpm`：未安装。
- `codex`、`claude`、`cursor`、`opencode`、`gemini`、`aider`：均未在 PATH 检测到。
- `git clone https://github.com/stablyai/orca.git --branch v1.4.327`：失败，容器 DNS 无法解析 `github.com`。

### 14.2 本地 POC 执行结果

| POC | 检查 | 结果 | 证据脚本 |
|---|---|---|---|
| Process Host contract | Node 子进程启动与 UTF-8 输出 | PASS | `scripts/process-host-contract-poc.mjs` |
| Process Host contract | 有界输出缓冲与截断标记 | PASS | 同上 |
| Process Host contract | timeout + POSIX process group 终止父/子进程 | PASS（本 Linux 环境） | 同上 |
| PTY Wire contract | length-prefixed frame encode/decode | PASS | `scripts/pty-wire-contract-poc.mjs` |
| PTY Wire contract | JSON event frame | PASS | 同上 |
| PTY Wire contract | PTY ID / foreground PGID / raw bytes | PASS | 同上 |
| PTY Wire contract | UTF-8 原始字节不提前解码 | PASS | 同上 |
| PTY Wire contract | 超过 16 MiB 帧拒绝 | PASS | 同上 |
| PTY Wire contract | truncated payload 拒绝 | PASS | 同上 |
| Attempt fencing | 旧 Attempt 完成事件拒绝 | PASS | `scripts/attempt-fencing-poc.mjs` |
| Attempt fencing | 当前 Attempt 完成事件接受 | PASS | 同上 |
| Session identity | Maestro Session ID 稳定、Provider Session 可更换 | PASS | 同上 |
| Runtime Part | 合法依赖图得到拓扑构造顺序 | PASS | `scripts/runtime-part-graph-poc.mjs` |
| Runtime Part | 循环依赖拒绝 | PASS | 同上 |
| Runtime Part | 未知依赖拒绝 | PASS | 同上 |
| Git Claim | 两个独立 clone 竞争领取时只有一次 main push 成功 | PASS | `scripts/git-worktree-claim-poc.sh` |
| Git Worktree | claim 同步成功后才创建 Worktree | PASS | 同上 |
| Git Worktree | feature commit、merge main、completed 同步和清理 | PASS | 同上 |

POC 结果全文在 `results/p0-poc-results.txt`。这些测试均为本地独立实现/契约 harness，不是上游 Orca 源码 test suite。

### 14.3 P0 最终状态与阻塞

| 模块 | 已完成 | 尚未完成 / 阻塞 | 下一步 |
|---|---|---|---|
| Process Host | 公开源码关键入口和 manifest 审查；独立行为 POC 通过 | 未 clone 全包；未运行 Orca Vitest；未复制移植；未测 Windows/macOS | 在开发机获取 Tag，运行原测试，复制模块并跑三平台回归 |
| Rust PTY Host | Cargo 依赖、README、wire/main/server/session 和 Unix/Windows 入口静态审查；协议 POC 通过 | 无 Rust/Cargo；未编译；没有实际 PTY；未跨平台 | 安装固定 Rust toolchain，执行 README 的 cargo clippy/test/build；三 OS 实测 |
| Runtime Parts | Part 列表和架构顺序审查；依赖图 POC 通过 | 未导入 Orca Part 实现；未做完整依赖图扫描 | 本地克隆后只提取 Contract/Composition Pattern，建立 Maestro Part 实现和静态检查 |
| Terminal Daemon | 已确认 TypeScript Daemon 拥有 Session/VT/scrollback/handover，Rust Host 只管 PTY | 未 clone/运行 Orca Daemon；真实升级 handover 未验证 | 重建 Maestro Daemon，针对正常退出、handover、crash 分开 POC |
| Agent Launch/Session | 已确认必须拆分 Employee、Attempt、MaestroSession、ProviderSession；独立状态契约 POC 通过 | 没有真实 CLI；未实测 ACP/Native/Terminal adapter；未验证 Provider Resume | 安装两种真实 CLI，完成启动、stream、interrupt、resume capability matrix |
| Git Worktree | 本地双 clone 领取和 Worktree 生命周期 POC 通过 | 未移植 Orca `worktree-add`、parser 和 cleanup 源码 | 本地 clone Tag 后逐文件做 import graph、移植纯 Git parser/操作并对比结果 |

### 14.4 P0 当前复用结论

- **Process Host：有条件移植。** 先完成本地上游源码闭包和测试，再把独立源文件复制到 `packages/process-host/`。不得将其 `runProcess` 当作所有长期 Agent Session 的统一接口。
- **Rust PTY Host：有条件采用。** 它职责边界很好，值得优先编译验证；不能仅凭 wire POC 宣称已集成。
- **Runtime Parts：借鉴架构、完全由 Maestro 重建。** 不引入 Orca Runtime Domain。
- **Terminal Daemon：重建 Maestro 最小实现。** 只借鉴 PTY Host 所有权、Detached Daemon、handover/replay 和事件序号的机制。
- **Agent Launch/Session：逐 Provider 复用。** 需要真实 Agent CLI 和固定版本，当前 POC 未覆盖真实 Provider。
- **Git Worktree：先实现 Maestro 的领域规则和接口，再挑选性移植 Orca 纯 Git 算法。** 本地 Git POC 证明防重复领取路径可行，不证明 Orca 源码已经复用。

---

## 15. ADR 更新记录

下列 ADR 为 Maestro 架构决策记录的 v2.0 汇总。状态：`Accepted` 表示产品/架构边界确认；`Conditional` 表示采纳方向但实现需 POC；`Provisional` 表示当前候选方案；`Deferred` 表示暂缓。

| ADR | 决策 | 状态 | 变更说明 |
|---|---|---|---|
| ADR-001 | Local-first、自托管优先 | Accepted | 保持 |
| ADR-002 | 模块化单体 Control Plane + 独立 Runtime Node | Accepted | 明确 Runtime 和 UI/Core 进程隔离 |
| ADR-003 | 初期不拆业务微服务 | Accepted | 保持 |
| ADR-004 | Tauri 2 + React + TypeScript | Provisional | Orca Electron 仅作为源码/交互参考，不因此改 Electron |
| ADR-005 | NestJS Core API | Provisional | 需按实际团队工具链验证 |
| ADR-006 | PostgreSQL 为 Core 业务权威库 | Accepted | Runtime 本地状态可用 SQLite/Manifest |
| ADR-007 | Temporal 管理持久化业务工作流 | Conditional | Temporal 集成和故障恢复需 P1 POC |
| ADR-008 | ACP + Native Structured + Terminal 多 Adapter | Accepted | 不把 ACP 作为唯一通道 |
| ADR-009 | MCP 作为可选工具扩展协议 | Accepted | 不替代 Agent 接入/协作 |
| ADR-010 | Agent Runtime 独立于 Core API 和 UI | Accepted | 引入 Runtime Daemon / Runtime Node |
| ADR-011 | 单机优先，支持多 Runtime Node | Accepted | Runtime Node 主动安全连接 Core |
| ADR-012 | PostgreSQL Outbox 作为初期事件投递 | Accepted | 暂不引入 Kafka/NATS |
| ADR-013 | WorkItem/WorkflowRun/NodeRun/Assignment/Attempt/Session 分离 | Accepted | 新增 Attempt Fence |
| ADR-014 | 知识和 Artifact 独立管理 | Accepted | 支持文件产物与版本元数据 |
| ADR-015 | 任务级执行权限、Workspace 隔离和高风险审批 | Accepted | PTY 不等于沙箱 |
| ADR-016 | Runtime 采用 Part + Contract + 显式依赖装配 | Accepted | 借鉴 Orca 模式，Maestro 重建；本地依赖图 POC 通过 |
| ADR-017 | Process Host 优先选择性移植 Orca 实现 | Conditional | 独立 harness 通过；上游源码实际移植和三平台测试未完成 |
| ADR-018 | Orca Rust PTY Host 作为 PTY 实现优先候选 | Conditional | Wire contract POC 通过；Rust 编译和真实 PTY 测试未完成 |
| ADR-019 | Maestro 自有 Runtime Daemon，复用 Orca 生命周期模式 | Accepted | 不整包复制 Orca Daemon；handover/crash 分开定义 |
| ADR-020 | Workspace / Git Worktree 为一等执行资源 | Accepted | Git Worktree 是 Workspace 实现之一；本地 Git POC 通过 |
| ADR-021 | 增加 ExecutionAttempt 并实施 stale-attempt fence | Accepted | 独立 POC 通过 |
| ADR-022 | Agent Inbox / Collaboration Room 原生实现 | Accepted | 消息投递、Ack、Handoff、DecisionGate 分离 |
| ADR-023 | Maestro Session 与 Provider Session 分离 | Accepted | 允许更换 Provider；真实 CLI 恢复能力仍需验证 |
| ADR-024 | Chat / Terminal 作为可切换 Interaction Surface | Conditional | 由 Adapter capability 决定同 Session 切换或新建 Session |
| ADR-025 | Workspace Tree + Tabs + Split Panes 多面板工作台 | Accepted | 布局与 Session/Workspace 业务状态分离 |
| ADR-026 | Diff Review 支持行级评论和批量 Agent 反馈 | Provisional（提升条件未满足前 Diff Review 能力=BLOCKED） | 提升路径：① Core 补齐 09 六组实体与统一版本锚点元组及四元组 Fence（A-05、QG-REQ-011）；② 实现独立行级评论/批量反馈 UI 组件并接入 09 服务端 Review/Result 命令（禁止前端自报「审查通过」，`PROTO:292` 禁用）；③ 在真实桌面客户端 + 真实仓库 SHA/Build 上取得 `E2E:7` 全量证据，证明旧 SHA 结果自动 `Stale`、自审自批 `denied`、ADR-026 场景通过；④ 由架构负责人评审签署后 `Provisional → Accepted`，此前维持 `BLOCKED/NOT_TESTED`（`XDR-09/18/22`、`Release_Readiness:91`、`L0_Decision_Requests:121`） || ADR-027 | Orca 代码采用选择性源码移植，不 Fork 整库 | Accepted | 记录源路径、Commit、License、Diff 和测试 |
| ADR-028 | Orca Orchestration 不替代 Temporal | Accepted | Run/Task/Dispatch/Gate 只借鉴领域语义 |
| ADR-029 | 每个 Runtime Node 独立拥有本地执行资源 | Accepted | Core 不直连本机 Shell/PTY |
| ADR-030 | Orca Remote Runtime 整体实现暂不直接复用 | Deferred | 先完成 Maestro 自己的安全 Runtime Node 通信 |

### 15.1 ADR-017 Process Host 细则

- 选择性复制源码子集，不作为 workspace 包依赖。
- 保留 Orca MIT LICENSE 和版权声明。
- Maestro 公开 API 不暴露 Orca 类型。
- Process Host 需支持一次性进程和 Managed Child Process 两种明确生命周期；长期 Agent 交互走 Managed Child/ACP/PTY，不用 runProcess 的一次性执行语义。
- 未证明整个进程树退出时返回 `unknown`，不能谎报终止成功。

### 15.2 ADR-018 PTY Host 细则

- 先以独立 sidecar 构建，不嵌入 Core API。
- Rust crate 编译和三平台测试通过前保持 Conditional。
- `pty-bridge-v1` 可作为初始兼容参考，但协议版本由 Maestro 自己管理。
- 真实 crash adoption 未通过验证前，不支持“PTY Host crash 后 Session 一定可恢复”的产品承诺。

### 15.3 ADR-027 源码移植纪律

每个移植文件必须有来源记录：`upstream_repository`、`tag`、完整 `commit_sha`、`upstream_path`、`maestro_path`、`license`、`modification_summary`、`tests`、`last_sync_commit`。第三方源码集中存放在 `third_party/orca/` 或在文件头标记来源；许可证扫描必须进入 CI。

---

## 16. 实施路线调整

### P0-A：源码闭包审查与工具链准备

- 在具备 GitHub 网络访问的开发设备 clone `v1.4.327`，记录完整 SHA。
- `pnpm install --frozen-lockfile` 并只运行 Process Host 包测试。
- 运行 `rg` / dependency graph，确认 Process Host 所有 local imports 和 tests。
- 安装固定 Rust toolchain，运行 Orca PTY Host README 所述 `cargo clippy --all-targets --locked -- -D warnings` 和 `cargo test --locked`。
- 检查 Cargo.lock、Rust 版本、Windows/macOS/Linux 条件编译、打包方式。
- 对 Agent Launch/Session/Worktree 具体源文件逐个检查 import graph，而不是只根据目录名判断。

### P0-B：可移植源码模块化

- Process Host 子集复制，清除 Orca workspace alias，保留 MIT notice。
- Rust PTY Host 形成独立 Maestro crate/sidecar，先保持协议兼容，再版本化。
- Worktree parser / Git operations 逐项移植，不移植 Orca Repo 数据模型。
- Runtime Part Contract 和装配器在 Maestro 新建。

### P0-C：真实执行集成测试与质量门禁前置门槛

- 完成 09 版本锚点元组 + 三态分离（`executionOutcome` 06 写 / `qualityResult` 09 写 / `businessAcceptance` 09 写，禁止单一 `completed`）+ 单级 `QualityGate` 证据判定与返工默认 3 轮 / Waive 授权的契约与负向用例；Downstream 解锁唯一条件 `Succeeded AND Quality Passed/Waived AND 无阻塞 Decision Gate`；Diff Review 依 ADR-026 提升路径，未实测前 `BLOCKED`（I7/I8 对齐，`XDR-14/18`）。
- 至少两种不同 Agent CLI（至少一种结构化接入，一种 Terminal/ACP 接入）真实运行。
- 完成 create、prompt、stream、interrupt、exit、resume（若支持）流程。
- Runtime/Daemon/UI 分别重启，状态对账不混淆。
- 两个 Worktree 并行执行，证明文件隔离。
- 运行 Git claim + remote sync + worktree + merge + completed + cleanup 全流程。
- Agent 过期 Attempt 的迟到结果不得覆盖当前 Attempt。

### P1：组织协作与高级工作台

- Team/Role/Employee 与 Assignment 分离；Employee 经 Team Member 多对多加入多 Team，Team 与 Workflow 在 Execution Plan Snapshot 组合。
- Collaboration Inbox / MessageDelivery / Handoff / DecisionGate **五类审批场景多级链（单级 Gate 与超时阻塞已在 MVP P0）**；Room 仅 Work Item 级，Delivery 4+2 态 / Inbox 6 态。
- 多面板工作台高级编排（多层 Split / 5 种预设布局 / 命名布局共享列 I9）；质量趋势 / 外部 CI 集成。
- 注：删除原「Artifact、质量门禁、审批和审计」整块后置 P1 的表述——Artifact 全局目录归 10、质量门禁归 09、最小审批与 8 类审计归 11 MVP P0（`XDR-11/15/24`）。

### P2：多设备和更高级能力

- Runtime Node registration、heartbeat、mTLS、lease、offline spool；**远程 Runtime 维持产品 P1/I12、架构 P2，不入 MVP 门禁**（`XDR-15`、`Decision_Record:66`）。
- Remote execution、workspace transfer/replication 策略（产品 P1/I12）。
- 更多 Agent Adapter、工具集成、自动化和知识沉淀；I11 `RetrieveKnowledge` 引入按 06 Assignment 最小权限过滤并审计（`XDR-15`）。

**双维度映射声明（A-07 / XDR-22）：** 产品 `P0/P1` 与架构实施阶段 `P0-A/B/C、P1、P2` 属不同维度，须在追踪矩阵 §3/§4 建映射；I0 前 `ARCH §17:1131–1143` 门槛未全绿不得进入 P1，全部性能数值阈值 `NOT_FROZEN（待 I0 设备基线实测）`。

---

## 17. 交付和验收门槛

进入 P1 开发前，必须全部满足：

- [ ] 固定 Orca 完整 Commit SHA，完成源码移植来源映射和许可证扫描。
- [ ] Process Host 从 Maestro 仓库独立构建，原始和新增测试通过。
- [ ] PTY Host 至少在开发目标平台实际编译运行；Windows/macOS/Linux 的未测平台必须明确限制，不作通用兼容承诺。
- [ ] 至少两种真实 Agent CLI 可以由 Runtime Node 发现并运行。
- [ ] Session ID、Provider Session ID、Attempt ID、Workspace ID 映射完整。
- [ ] 当前 Attempt Fence 和幂等回调通过集成测试。
- [ ] Worktree 领取、并发竞争、合并和清理通过**真实托管远端 + 真实桌面客户端**测试；**禁止以本地 bare remote Contract-POC 代替**（Contract-POC 仅标「策略契约验证 PASS」）；受保护分支直推可行性须由架构在 I3/I7 前真实远端实测并补受控例外 ADR，不得以本地 bare remote POC 替代（XDR-05 签署关注项 2、`Decision_Record:8,63`）。
- [ ] Terminal、Chat、日志和 UI 在关闭/重启后按照声明能力恢复。
- [ ] Agent Inbox 的消息投递、Ack、重试、重复消息去重和 Gate 阻塞通过测试。
- [ ] UI 的 Workspace Layout 可以保存/恢复，关闭 Tab 不会误结束 Session。
- [ ] 核心执行权限与密钥保护完成威胁建模和测试。

---

## 18. 参考资料与源码入口

### Orca 固定版本

- [Orca v1.4.327 Release](https://github.com/stablyai/orca/releases/tag/v1.4.327)
- [Orca v1.4.327 根 package.json](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/package.json)
- [Process Host package.json](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/package.json)
- [ProcessSpec](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/src/process-spec.ts)
- [run-process.ts](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/src/run-process.ts)
- [spawn-process.ts](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/src/spawn-process.ts)
- [process-tree-termination.ts](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/src/process-tree-termination.ts)
- [bounded-output-sink.ts](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/packages/process-host/src/bounded-output-sink.ts)
- [PTY Host Cargo.toml](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/native/orca-terminal-host/Cargo.toml)
- [PTY Host README](https://github.com/stablyai/orca/blob/v1.4.327/native/orca-terminal-host/README.md)
- [PTY Wire Protocol](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/native/orca-terminal-host/src/wire.rs)
- [PTY Host main.rs](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/native/orca-terminal-host/src/main.rs)
- [PTY Host server.rs](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/native/orca-terminal-host/src/server.rs)
- [PTY Host pty_session.rs](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/native/orca-terminal-host/src/pty_session.rs)
- [Runtime Part List](https://raw.githubusercontent.com/stablyai/orca/v1.4.327/src/main/runtime/parts/runtime-part-list.ts)

### Orca 文档

- [Architecture](https://github.com/stablyai/orca/blob/main/docs/ARCHITECTURE.md)
- [Worktrees](https://orca.dev/docs/model/worktrees)
- [Agents & Sessions](https://orca.dev/docs/model/agents-sessions)
- [Chat UI](https://orca.dev/docs/agents/native-chat)
- [Tabs, Panes and Split Layouts](https://orca.dev/docs/model/tabs-panes-splits)
- [Orchestration](https://orca.dev/docs/cli/orchestration)

### 本地 POC

- `maestro_orca_poc/README.md`
- `maestro_orca_poc/scripts/process-host-contract-poc.mjs`
- `maestro_orca_poc/scripts/pty-wire-contract-poc.mjs`
- `maestro_orca_poc/scripts/attempt-fencing-poc.mjs`
- `maestro_orca_poc/scripts/runtime-part-graph-poc.mjs`
- `maestro_orca_poc/scripts/git-worktree-claim-poc.sh`
- `maestro_orca_poc/results/p0-poc-results.txt`

---

## 19. 版本变更记录

### v2.0（2026-12-30）

- 在 v1.0 架构候选基线上增加 Orca `v1.4.327` 源码审查结果。
- 将 Process Host、Rust PTY Host、Runtime Parts、Terminal Daemon 的职责边界写入正式架构。
- 调整 Agent 接入为 Native Structured / ACP / Terminal 三层 Adapter。
- 新增 Execution Attempt、Workspace Layout、Agent Inbox、Message Delivery、Decision Gate 等模型。
- 增加 Workspace Tree、Tabs、Split Panes 和 Chat/Terminal 多 Surface 前端架构。
- 增加 P0 本地契约 POC 结果与未完成项说明。
- 新增/修订 ADR-016 至 ADR-030。
- 明确当前环境无法完成真正的 Orca 源码 clone、Rust 编译和真实 Agent CLI 集成；不将合同 POC 冒充源码集成 POC。

