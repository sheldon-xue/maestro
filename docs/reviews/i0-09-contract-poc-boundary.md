# I0-09 Contract-POC 边界声明（写入实现基线）

- 日期：2027-01-02
- 任务：I0-09（看板 `r8d5IG`）｜迭代 I0｜里程碑 M1
- 执行平台：macOS（ROT-4）
- 分支：`feat/i0-09-evidence-boundary`
- 依据：《技术架构》§0.2「P0 验证状态概览」与 §0.3「尚未完成的验证」、§17「交付和验收门槛」；《迭代路线图》I0 工作流 6「验证与证据基线」；XDR-09；《需求追踪矩阵》§7
- 声明性质：**基线边界声明**（文本层）；POC 资产原文未改，仅在 `docs/assets/poc/README.md` 增加指向本声明的引用行
- 状态口径：POC 结果为「**策略契约验证 PASS**」，不构成任何产品能力 `PASS`；产品能力 `PASS = 0`
- **状态刷新（2027-01-02 17:15）**：PR #5 已合并（`f211cf6`，16:59，`main` = `e5c6e85`）。
- **签署与裁决（2027-01-02 18:55）**：项目所有者薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎）授权——① **U-02 解除**：本边界声明由产品负责人 + 技术负责人双角色签署「**同意**」（签署方式同 I0-07 §7，授权事实记录于 §8 签署栏）；② **U-01 裁决**：E2E:7 证据字段按「**15 槽位**」口径冻结（「预期结果 / 实际结果」拆两列，与 `docs/evidence/_template/evidence.md` 及 05/06 PRD §6.2 现有写法一致）；《端到端验收场景集》原文 14 个字段名的枚举修订待知识库流程（不在本轮回写范围）。`U-03` 维持（POC 仅 Linux x86_64，已由本声明声明边界）。

## 1. 声明目的

仓库 `docs/assets/poc/` 保存了 5 组本地契约 POC（合计 18 项检查，全部通过）。这些检查验证的是 **Maestro 的目标接口语义与流程约束**，不是上游 Orca 源码的构建或集成测试。本声明将其边界固定写入实现基线，防止在任何评审、状态更新或交付物中被误读为「真实集成」「真实能力 PASS」或「跨平台已验证」。

## 2. POC 资产与 18 项检查（策略契约验证 PASS）

POC 运行环境（`docs/assets/poc/results/p0-poc-results.txt` 记录）：Linux x86_64（kernel 6.18.64）、Node v22.16.0、Git 2.47.3、Rust **NOT INSTALLED**、Cargo **NOT INSTALLED**、pnpm **NOT INSTALLED**、本机无 Agent CLI；日期 2026-12-30。**未在 macOS / Windows 运行**（主开发平台 macOS 侧真实工具链实测见 I0-03 / I0-06，与此 POC 无替代关系）。

| 组 | 脚本（`docs/assets/poc/scripts/`） | 检查数 | 检查项 | 结果 | 边界说明 |
|-|-|-|-|-|-|
| 1 Process Host 契约 | `process-host-contract-poc.mjs` | 3 | ① spawn + UTF-8 stdout/stderr 捕获；② 有界输出（head 策略，32-byte cap）；③ 超时 + 进程组终止（POSIX） | PASS | Maestro 侧契约实现，**不是**上游 Process Host 包测试；未复制/编译 Orca 源码 |
| 2 PTY 线协议契约 | `pty-wire-contract-poc.mjs` | 6 | ① 长度前缀帧编解码；② JSON 事件帧；③ 二进制 PTY 数据帧（PTY id + 前台 PGID + 原始字节）；④ UTF-8 载荷原样保留；⑤ 超长帧拒绝；⑥ 截断帧拒绝 | PASS | 仅帧协议 harness，**不创建真实 PTY**，不是 Orca Rust PTY Host 编译/集成测试 |
| 3 Attempt / Session 标识与 Fence | `attempt-fencing-poc.mjs` | 3 | ① 过期 Attempt 完成被 Fence，不能完成当前 NodeRun；② 当前 Attempt 完成仅接受一次；③ Maestro 逻辑 Session ID 稳定、Provider Session 可变 | PASS | 逻辑/契约级验证；未接真实 Host |
| 4 Runtime Part 依赖图 | `runtime-part-graph-poc.mjs` | 3 | ① 依赖图产出合法构造顺序；② 循环依赖被拒绝；③ 未知依赖被同一解析器拒绝 | PASS | 借鉴 Orca 的 Part 组装模式；**未移植任何 Orca Part** |
| 5 Git Worktree / Claim | `git-worktree-claim-poc.sh` | 3 | ① 并发 claim 恰好一个 main 推送获胜；② 仅在 claim 同步后创建 Worktree；③ feature 分支实现→合并→main 完成更新→清理 | PASS | 使用本地临时 bare remote + 真实 worktree/分支；**不是真实托管远端**；不执行 Orca Worktree 源码 |
| **合计** | 5 个脚本 | **18** | — | **全部 PASS（仅策略契约）** | — |

## 3. 边界声明（POC 是什么 / 不是什么）

**是**：对 Maestro 目标接口语义与流程约束的本地契约级验证（strategy-contract PASS），用于在缺少上游源码编译/真实 CLI 的环境中提前固定接口契约与失败路径。

**不是**（逐条禁止外推）：

1. **不是 Orca 源码集成**：未编译、未移植、未运行 Orca 上游代码（Rust/Cargo 缺失，仓库 clone 失败于 POC 环境）；不得据此宣称「已集成 Orca v1.4.327」或「Orca 集成完成」。上游锁定的 40 位 SHA、许可证扫描与 import 闭包按 I0-02 单独闭环，仍须独立证据。
2. **不是真实桌面客户端 E2E**：无真实桌面客户端操作、无 `E2E:7` 15 槽位证据目录，**不得进入 `docs/evidence/`**。
3. **不是真实能力 `PASS`**：15 项能力字典维持 `Not Tested` × `NOT_TESTED`（真实集成 `BLOCKED`），`PASS = 0`；POC 结果不得填入能力状态台账。
4. **不是真实远端 Git 验证**：本地 bare remote 不得替代真实托管远端与受保护分支直推实测（XDR-05；受保护分支直推须 I3/I7 前真实远端实测 + 受控例外 ADR）。
5. **不是跨平台验证**：仅 Linux x86_64 单次运行；macOS / Windows 的 PTY、process group、信号/终止语义差异未测，不得外推通用兼容。
6. **不是 `技术架构` §17 门槛的替代**：§17 交付门槛中的上游 SHAs、import 闭包、真实 CLI/PTY/Daemon、真实客户端 E2E 等条目均未因 POC 而满足。

## 4. 合法引用口径（唯一允许表述）

- 允许：「Contract-POC 仅策略契约验证 PASS（5 组 18 项，本地 Linux 契约 harness，非真实集成）」；引用资产路径 `docs/assets/poc/results/p0-poc-results.txt` 与本声明。
- 禁止：「POC 通过 → 集成通过 / 能力 PASS / 跨平台可用 / 可进入发布门禁」；禁止把 `attempt-fencing` / `git-worktree-claim` 的 PASS 当作真实 Claim 或三态判决的运行证据。

## 5. 与基线文档的关系

| 文档 | 关系 |
|-|-|
| 《技术架构》§0.2 | 本声明 §2 的 18 项检查分组与 §3 边界与 §0.2 表一致；POC 统计「5 组 18 项」以本声明为落地索引 |
| 《技术架构》§0.3 | §0.3 所列「尚未完成的验证」仍是 POC 的明确未覆盖项，不因本声明而视为完成 |
| XDR-09 | POC 不产生 `PASS`，不解除 `BLOCKED / NOT_TESTED` |
| `docs/assets/poc/README.md` | 已追加引用本声明的指针（资产原文未改） |
| `docs/ledgers/capability-status-ledger.md` | 15 项能力状态与本声明口径一致：`Not Tested × NOT_TESTED`，`PASS = 0` |
| `docs/evidence/README.md` | `E2E:7` 证据目录不接收 POC 产物 |

本声明不修改任何 L0 决策或已签 XDR（L0 变更数 0），不新增需求 ID、E2E 编号或能力项。

## 6. 失效 / 复核条件

- 上游授权与 `技术架构` §17 门槛全绿、开始真实 Adapter/PTY/CLI/远端集成后，本声明转为**历史契约记录**；真实集成的能力状态只能由 `E2E:7` 证据目录与能力状态台账更新，旧 POC 结论不复用。
- 若 POC 脚本或协议契约发生变更（`pty-bridge-v1` 帧格式、Process Host 契约、Claim 流程），须重跑 POC 并同步更新本声明 §2 表。

## 7. 未决项

| 编号 | 未决项 | 责任 | 解除条件 |
|-|-|-|-|
| U-01 | 《端到端验收场景集》「测试证据统一要求」并列字段名为 14 个却全文称「15 项证据字段」；`docs/evidence/_template/evidence.md` 以「预期结果 / 实际结果」拆两槽位对齐 15 项口径 | 01 / 矩阵维护 | ✅ **已裁决（2027-01-02 18:55，用户授权）**：按「15 槽位」口径冻结（「预期/实际结果」拆两列）；基线原文 14 字段名的枚举修订待知识库流程 |
| U-02 | 本边界声明的签署确认（产品 / 技术负责人） | 产品 / 技术负责人 | ✅ **已签署（2027-01-02 18:55，双角色「同意」，见 §8）** |
| U-03 | POC 仅 Linux x86_64 运行；macOS / Windows 的 POC 复跑未执行（不作为能力承诺） | 架构 | 维持：需要时在 macOS / Windows 复跑并登记结果（不改变策略契约边界） |

## 8. 签署栏（已签署）

| 角色 | 签署人 | 结论 | 日期 |
|-|-|-|-|
| 产品负责人 | 薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎，统一授权） | 同意（含 U-01 按 15 槽位冻结的裁决） | 2027-01-02 |
| 技术负责人 | 薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎，统一授权） | 同意（含 U-01 按 15 槽位冻结的裁决） | 2027-01-02 |

**授权依据**：2027-01-02 18:55，项目所有者在 WorkBuddy 会话中明确授权「U-02 签署（产品+技术负责人，同 I0-07 模式）」与「U-01 按 15 槽位冻结」，本栏据实记录；如后续角色分离可追加补签行。签署生效口径不变：POC 为「策略契约验证 PASS」，**产品能力 `PASS = 0`**。
