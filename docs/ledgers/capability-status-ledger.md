# Maestro 能力状态台账（双轴 + 15 项能力字典）

- 日期：2027-01-02
- 任务：I0-09（看板 `r8d5IG`）｜迭代 I0｜里程碑 M1
- 执行平台：macOS（ROT-4）
- 分支：`feat/i0-09-evidence-boundary`
- 依据：《字段字典》§1.2 能力双轴字典、§1.3 统一 15 项能力字典（`04` ADP-003 / `技术架构` §2.7、§5.1）；XDR-09；《需求追踪矩阵》§7、§7.1；《端到端验收场景集》`E2E:7`
- 基线结论：**15 / 15 项能力 `Not Tested` × `NOT_TESTED`（真实 Adapter / PTY / CLI / 远端集成 `BLOCKED`），`PASS = 0`**

## 1. 双轴定义（XDR-09 / S0-1，冻结口径）

| 轴 | 取值 | 判据 |
|-|-|-|
| 能力支持状态 | `Supported` / `Unsupported` / `Not Tested` | 声明目标产品是否支持该 `Adapter × OS × Host 版本` 组合；**未实测不得声明 `Supported`**（`04`、`技术架构`、XDR-09） |
| 证据状态 | `PASS` / `FAIL` / `BLOCKED` / `NOT_TESTED` / `UNSUPPORTED` | 仅真实运行验证（`verificationMethod = real-run`）且具备 `E2E:7` 15 槽位完整证据方可 `PASS`；自动探测（`auto-probe`）**不得**标 `PASS`。`FAIL` = 已有文档/原型实证违反 L0 硬约束或真实运行失败；`BLOCKED` = 上游 SHA / 门槛 / 契约未闭环；`NOT_TESTED` = 无真实客户端证据；`UNSUPPORTED` = 原型模拟/演示行为或未支持能力 |

硬边界：

1. 能力按 `Adapter × OS × Host 版本` 组合逐项取证，**不得跨组合泛化**（`XDR-09`、`R-04`、`R-11`）；
2. 原型模拟一律 `UNSUPPORTED`（原型 6 类违规逻辑禁用，见《字段字典》§2.2）；Contract-POC 仅「策略契约验证 PASS」，**不写入本台账的能力状态**；
3. 未实测能力在 UI 禁用；`Not Tested` / `Unsupported` 能力不得进入 Preflight 可执行候选；
4. 旧 SHA 的 `PASS` 不得用于新版本（`NR-11` / `NR-14`）；证据以 `docs/evidence/<E2E-XX>/<目录>/` 为准（模板见 `docs/evidence/README.md`）。

## 2. 统一 15 项能力字典台账（当前基线）

> 字典枚举与《字段字典》§1.3 / `04` ADP-003 / `技术架构` §2.7、§5.1 完全一致：`surfaceSwitch` 为枚举 `same-session | new-session-with-context | unsupported`，其余 14 项为 boolean。当前**尚无任何 `Adapter × OS × Host 版本` 组合完成实测**，下列状态为基线初始值。

| # | capabilityKey | 类型 / 边界 | 能力支持状态 | 证据状态 | 取证维度 | 说明 / 依赖 |
|-|-|-|-|-|-|-|
| 1 | `launch` | boolean | Not Tested | NOT_TESTED（真实 CLI 集成 BLOCKED） | Adapter × OS × Host 版本 | 真实 CLI 启动；依赖 I5 Adapter 与真实 Host |
| 2 | `streaming` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 流式输出 |
| 3 | `structuredChat` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 结构化聊天接入 |
| 4 | `terminal` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 终端交互（PTY） |
| 5 | `terminalBackedChat` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | `04` 与 `技术架构` 已按一致口径补齐 |
| 6 | `transcript` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 会话转录 |
| 7 | `resume` | boolean | Not Tested | NOT_TESTED（原生 Resume 无真实 CLI 实测） | Adapter × OS × Host 版本 | 原生恢复；不支持时按 `Reconstructed` 重建（`XDR-12`、`E2E-07`） |
| 8 | `cancel` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 取消 / 中断与 termination proof |
| 9 | `permissionRequests` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 权限请求回执（`denied / awaiting-approval / approved / revoked`） |
| 10 | `toolEvents` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 工具事件 |
| 11 | `fileChanges` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 文件变更事件 |
| 12 | `subagents` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 子代理 |
| 13 | `modelSelection` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 模型选择 |
| 14 | `forkSession` | boolean | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 会话分叉 |
| 15 | `surfaceSwitch` | Enum(`same-session` / `new-session-with-context` / `unsupported`) | Not Tested | NOT_TESTED | Adapter × OS × Host 版本 | 交互面切换（Structured Chat ↔ Terminal） |

**台账统计（当前）**：`Not Tested` 15 / 15；`NOT_TESTED` 15 / 15（真实集成 `BLOCKED`）；`Supported` 0；`PASS` 0；已实测 `Adapter × OS × Host 版本` 组合数 0。

## 3. 取证维度矩阵骨架（`Adapter × OS × Host 版本`）

取证记录按组合逐行登记；**当前 0 条实测记录**（不得用原型/Contract-POC/auto-probe 填充）：

| capabilityKey | Adapter（名称/版本） | OS（版本/架构） | Host（CLI 名称/版本） | 能力支持状态 | 证据状态 | 证据目录（`docs/evidence/...`） | 最后更新 |
|-|-|-|-|-|-|-|-|
| _（暂无实测记录）_ | — | — | — | Not Tested | NOT_TESTED | — | — |

登记规则：

- 每一行必须填写真实 `Adapter × OS × Host 版本` 三元组与对应 `docs/evidence/<E2E-XX>/<目录>/` 路径；无证据路径的行不得写 `Supported` / `PASS`。
- `PASS` 行必须同时满足：`verificationMethod = real-run`、`E2E:7` 15 槽位齐全、独立复核；对应 `E2E` 场景（`launch/streaming/...` 至少对应 `E2E-01 / E2E-06 / E2E-07 / E2E-19` 等，按实际用例绑定）。
- 「Contract-POC 策略契约验证 PASS」单列记录在 `docs/reviews/i0-09-contract-poc-boundary.md`，**不进本矩阵**。

## 4. 更新流程与责任

| 步骤 | 内容 | 责任 |
|-|-|-|
| 1 | 在候选 `Adapter × OS × Host 版本` 上执行真实 `E2E` 场景并落证据目录 | 04 / 06 / 验收执行人 |
| 2 | 填写本台账对应行：支持状态、证据状态、证据目录 | 04（台账维护） |
| 3 | 独立复核（非执行人；对照 `E2E:7` 完整性） | 09 / 独立审查人 |
| 4 | 能力快照写入 `Capability Snapshot`（O-21，`evidenceIds[]` 关联证据） | 04 |

- 前置条件（未满足时真实集成一律 `BLOCKED / NOT_TESTED`）：Orca 上游 40 位 SHA 与许可证审计（I0-02 看板已完成登记）、`技术架构` §17 门槛、真实 CLI 安装与真实 Host 运行。
- 禁止：以 `auto-probe` / 静态探测 / Toast / 原型模拟 / Contract-POC 任何一项替代真实运行并标 `PASS`；以单一组合的 `Supported` 外推其他 OS 或 Host 版本。

## 5. 未决项

- 本台账无独立未决项；`E2E:7` 字段计数口径差异（原文并列 14 个字段名却称 15 项，本模板拆「预期结果/实际结果」为两槽位对齐 15）见 `docs/reviews/i0-09-contract-poc-boundary.md` §7（U-01）。
- 性能数值阈值（75 条）仍为 `NOT_FROZEN`，不在本台账范围（见 I0-06 性能基线）。
