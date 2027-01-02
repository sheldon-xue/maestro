# I0 实现基线报告与 G1 门禁评审

- 日期：2027-01-02
- 任务：I0-10（看板 `rgqAY4`）｜迭代 I0｜里程碑 M1｜依赖 I0-02～I0-09
- 执行平台：macOS（ROT-4）
- 分支：`feat/i0-10-baseline-report`
- 报告性质：汇总 I0 任务产出 + G1 门禁评审意见。**G1 签字（产品负责人 + 技术负责人）待签，本报告不代签**。
- 基线口径：文本层 FROZEN（24 项 XDR 已签，L0 变更 0）/ 运行层 `NOT_TESTED` / **产品能力 `PASS = 0`**；性能数值阈值 `NOT_FROZEN`。

## 1. 事实来源与时间线

| 项 | 内容 |
|-|-|
| 迭代窗口 | T0 = 2027-01-02（I0-01 用户确认）；W1 = 2027-01-04～01-10；I0 时间盒 T0+W1～W2（M1/G1） |
| 主开发平台 | 双主平台平级：macOS（Intel i7-9750H，macOS 26.6.2 x86_64）+ Windows 11（Redmi Book 16 2024，build 26300 x64） |
| 仓库 | `sheldon-xue/maestro`；当前 `main` = `191aac3`（PR #1 合并，I0-04 骨架） |
| 证据来源 | 看板 I0-01～I0-14 评论；仓库 PR #1～#5；`evidence/i0-mac/`（mac 侧原始日志与 `I0-mac-report.md`）；`docs/`（模板/台账/评审记录） |
| 关联 PR | #1 已合并（I0-04）；#2 待合并（I0-05）；#3 待签署/合并（I0-07）；#4 待合并（I0-08）；#5 待合并/签署（I0-09） |

## 2. I0 任务清单完成度总览

| 任务 | 主题 | 看板状态 | 产出 / 证据 | 未闭环项 |
|-|-|-|-|-|
| I0-01 | 启动确认（双主平台） | 完成 | T0=2027-01-02、W1 起始、双主平台设备清单、并发上限 3、主协调 WorkBuddy 主会话（评论 `cmt_7e7cd54`） | macOS 设备清单曾留 PENDING，已由 I0-14 回填（i7-9750H / 16GB / macOS 26.6.2） |
| I0-02 | Orca 上游锁定 | 完成 | tag `v1.4.327` → 40 位 SHA `34283ef696c52425cdcc9b72a966585890ca8aef`；LICENSE MIT（© 2026 Lovecast Inc.）；MIT NOTICE 保留方案；Process Host / PTY Host / Worktree import 闭包定位（评论 `cmt_66f1fcd6`） | ADR 条目按 I0-02 说明并入本批次统一写入（未在仓库发现独立 ADR 文件） |
| I0-03 | 工具链固定与双平台构建 | 完成 | Windows 半：rustc/cargo 1.101.0、tauri-cli 2.13.1、clippy 零警告、test 23+5（orca `native/orca-terminal-host`）；macOS 半：pnpm 链路 PASS（需 `--registry=https://registry.npmjs.org`）、clippy 1.101.0 零警告、`cargo test --locked` 3 passed、tauri-cli 2.13.1；双平台 CI 绿（run 53241525188）（评论 `cmt_0897e7ce` / `cmt_c2d6f7ff`） | `pnpm install --frozen-lockfile` 默认 npmmirror 404（`@embedded-postgres/darwin-x64@19.0.0-beta.20`），改用官方 registry PASS（镜像差异，非代码问题）；**Temporal 版本未固定**（见 §3 条件 2） |
| I0-04 | 仓库骨架与 CI | 完成 | PR #1 合并（`191aac3`）；pnpm workspace + Rust workspace + `rust-toolchain.toml`（1.101.0）+ CI 双平台绿 + `scripts/dev-up.mjs`（ADR-031 无 Docker） | 无 |
| I0-05 | 领域模型与 Schema 基线 | 进行中（待合并） | PR #2（`0530efd → 3d42332 → 565c755`）；`docs/reviews/i0-05-domain-schema-review.md`；17 实体 + 支撑表 22 表；事件 envelope（`domain_events`）+ 稳定 ID；SCHEMA-BAN 静态测试 + 13 条 embedded-postgres 负向用例；CI run 53247844231 双平台绿 | PR #2 未合并；字段级冻结（状态枚举/必填集/长度边界）与稳定 ID 格式 NOT_FROZEN → 移交 I0-07；生产库迁移执行 NOT_TESTED |
| I0-06 | 设备与性能基线（双机 CLI 实扫） | 进行中 | macOS 半：设备/OS/工具链/CLI 实扫已登记（CodeBuddy CLI 2.189.0 初判结构化、CodeBuddy CN 5.0.0、Doubao 2.43.6、Doubao CLI 断链不可用、WorkBuddy 5.14.2；无 claude/codex 等）；Windows 设备基线已登记（I0-01） | Windows 侧 CLI 实扫未补录；**75 条性能口径数值阈值评审稿未产出**（仍 `NOT_FROZEN`）；ESI/时钟同步/EDR `NOT_COLLECTED`；mac 本机 Docker daemon 未起 |
| I0-07 | 冻结评审（112 ID / 79 权限格 / 28 转换） | 进行中（待签署） | PR #3：`docs/reviews/i0-07-freeze-review.md`（112 条逐条建议裁决、79 格逐格建议、28 条转换 + SM-49 建议、05/06 缺口登记、U-01～U-08） | 产品/技术负责人**未签署**；05/06 逐 P0 用例缺口 28 条仅登记未补齐；SM-49 延后至 I1 前；15 延后 + 4 废弃转换待回写 |
| I0-08 | 测试台账对齐（296 ↔ 373 ↔ 423） | 进行中（待合并） | PR #4：`docs/ledgers/i0-08-test-ledger.md`（数量对账 423/373/296 与 313+60=373 均 ✓；§3.1 分模块 ✓；覆盖 243 直连 / 32 别名承接 / 38 无引用；T-01～T-05） | PR #4 未合并；**F-01**：§3.1 合计行「新增/改名 112（106/6）」应为 **103/9**，待主协调修订；T-02～T-05 待各模块回填 |
| I0-09 | 证据模板与边界声明 | 进行中（待合并/签署） | PR #5：`docs/evidence/README.md` + `_template/`、`scripts/collect-evidence-env.mjs`（零依赖，本机实测）、`docs/ledgers/capability-status-ledger.md`（15/15 `Not Tested × NOT_TESTED`）、`docs/reviews/i0-09-contract-poc-boundary.md`（5 组 18 项仅策略契约 PASS）、`docs/assets/poc/README.md` 指针 | PR #5 未合并；U-01 E2E:7 字段计数口径（14 个字段名 vs「15 项」）待确认；U-02 边界声明未签署；U-03 POC 仅 Linux x86_64 |
| I0-10 | I0 基线报告与 G1 门禁评审 | 本报告 | 本文件 | G1 签字待签（§5 / §8） |
| I0-11 | （macOS）拉取 Orca 源码副本 | 完成 | `/Users/xuesh/www/orca`：HEAD `34283ef696c52425cdcc9b72a966585890ca8aef`，tag `v1.4.327`，blobless+稀疏只读（~11MB），闭包路径在 | 仅稀疏目录（`native/orca-terminal-host`、`src/packages/process-host`）；其余按需扩展；不主张跨平台编译 |
| I0-12 | （Windows）拉取 Orca 源码副本 | 完成 | `D:/WWW/orca`，HEAD 已核验等于锁定 SHA | 无 |
| I0-13 | 转私有仓（门禁任务） | 进行中 | 触发条件核验完成（I0-04 CI 双平台绿 run 53241525188 + I0-03 双半轮绿）；命令与责任人已明确（须 sheldon-xue 执行） | **未执行**：`gh repo edit sheldon-xue/maestro --visibility private` 未做；转私有后双平台 clone/push/CI 验证未做；`.rules/feishu-wiki-sync.md` 与 ADR 转换时间未记录 |
| I0-14 | （macOS）mac 本机执行包 | 完成 | 设备基线 / Orca 副本（I0-11）/ 工具链 mac 半（I0-03）/ CLI 采集（I0-06 mac）/ 原始日志 `evidence/i0-mac/` 与 `I0-mac-report.md` | 无（遗留注意：npmmirror 缺 beta 包、性能阈值 NOT_FROZEN、ESI/EDR NOT_COLLECTED） |
| I0-MAC | macOS 侧执行批次 | 完成 | 同上（i0-11 / i0-03 mac / i0-06 mac 汇总） | 无 |

## 3. M1 退出条件逐条判定（《里程碑基线》M1，全部满足方可 G1 放行）

| # | M1 退出条件 | 判定 | 已具备证据 | 缺口 / 说明 |
|-|-|-|-|-|
| 1 | **Orca 锁定**：clone `v1.4.327` 记录 40 位 SHA、tag 对应、许可证扫描、MIT NOTICE 保留方案、Process Host / PTY Host / Worktree import 闭包 | **满足** | I0-02 评论（SHA、MIT、闭包定位）；I0-11 / I0-12 双平台副本 HEAD 一致 | ADR 条目待统一写入（与条件 7 合并） |
| 2 | **工具链**：固定 Node/pnpm/Rust/Tauri/PostgreSQL/Temporal 版本并文档化；`pnpm install --frozen-lockfile` + Process Host 包测试；`cargo clippy --all-targets --locked -- -D warnings`、`cargo test --locked` 在开发目标平台实际通过并留原始日志 | **部分满足** | Node v22.23.4 / pnpm 12.26.0（`packageManager`）/ Rust 1.101.0（`rust-toolchain.toml`）/ Tauri CLI 2.13.1 / embedded-postgres 19.0.0-beta.20；双平台 clippy 零警告 + test 通过；CI 绿；原始日志（`evidence/i0-mac/`、评论） | ① **Temporal 版本未固定、未文档化**：`scripts/dev-up.mjs` 直接 spawn PATH 上的 `temporal`，仓库无版本锁定/文档；② `pnpm install --frozen-lockfile` 默认源 FAIL（npmmirror 缺 beta 包），须 `--registry=https://registry.npmjs.org`（镜像差异，已记录 I0-03）；③ Node/Tauri 依赖以 `engines >=22` 与 semver 范围声明（由 lockfile 固定） |
| 3 | **设备与性能基线**：按性能口径表 §4 采集硬件/OS/运行时/真实 CLI 基线产出实测报告；75 条数值阈值评审稿（不能测保持 `NOT_FROZEN` + 责任人 + 计划） | **未满足** | macOS 设备/OS/CLI 登记（I0-06 评论、`evidence/i0-mac/`）；Windows 设备基线（I0-01） | ① Windows 侧 Agent CLI 实扫未补录（I0-06 进行中）；② **75 条性能口径数值阈值评审稿未产出**（仍 `NOT_FROZEN`，责任人与计划未成文）；③ ESI/时钟同步/EDR `NOT_COLLECTED` |
| 4 | **仓库骨架**：目录、构建、lint、单测、CI 基线可运行；迁移框架、核心领域模型（17 实体）、事件 envelope 与稳定 ID 规则通过评审；Schema 禁令写入迁移/模型约束 | **基本具备，待合并** | I0-04 已合并（CI 双平台绿）；I0-05 PR #2 双平台 CI 绿（22 表、SCHEMA-BAN 静态 + 13 负向用例、`domain_events` envelope、评审记录） | **I0-05 未合并**（待用户合并授权）；稳定 ID 格式与字段级冻结 `NOT_FROZEN`（→ 条件 5/I0-07）；生产库迁移执行 `NOT_TESTED` |
| 5 | **冻结评审**：112 条 PROPOSED/NOT_FROZEN ID 逐条裁决；79 格权限矩阵与 28 条转换 + SM-49 完成产品/技术评审并签署（或明确标为不进入 MVP 验收）；补齐 05/06 逐 P0 用例缺口 | **未满足（待签署）** | PR #3 建议裁决：112 条（冻结 103 / 延后 9 / 废弃 0）；79 格（允许 62 / 需审批 3 / 禁止 14）；28 转换（冻结 9 / 废弃 4 / 延后 15）+ SM-49 延后；05/06 缺口登记 28 条（05=18、06=10） | ① **无产品/技术签署**；② 05/06 缺口仅登记，**用例未补齐**；③ SM-49 整对象未冻结（I1 前）；④ U-01 §3.1 合计行数值、U-02 06 §6.2 抬头口径待修 |
| 6 | **台账**：能力状态台账（双轴 + 15 项能力字典）；测试台账把 296 条可执行用例与 373 P0 / 423 唯一 ID 对齐并复核 §3.1/§7.1 与 §3.2；`E2E:7` 证据目录模板与脚本化采集就绪；Contract-POC 边界声明写入基线 | **产出齐备，待合并** | PR #4（423/373/296 对账、313+60=373、覆盖率 243/32/38）；PR #5（证据模板 + `collect-evidence-env.mjs` + 能力台账 + 边界声明） | PR #4 / #5 未合并；**F-01**（§3.1 合计行 106/6 → 103/9）待修订；T-02～T-05 待回填；U-01 E2E:7 字段计数（14 vs 15）待确认；U-02 声明未签署 |
| 7 | **建模决策**：P0-A 发现的平台/移植范围差异（PTY Host 平台支持、打包方式）形成 ADR；不得改 L0 决策 | **部分满足** | ADR-031（单机安装内嵌 PostgreSQL，2027-01-02 已上线，I0-03 评论）；L0 变更 0 | P0-A **平台/移植范围差异的 ADR 未在仓库/线上下文中发现**（PTY Host 平台支持、打包方式）；I0-02 的 ADR 条目待统一写入 |
| 8 | **禁止项确认**：未锁定 SHA 前不得声称「已集成 Orca v1.4.327」；不改写 Contract-POC 为真实能力 PASS | **满足** | I0-02 SHA 已锁定；I0-09 边界声明与能力台账均为 `PASS = 0`；POC 仅「策略契约验证 PASS」；全部材料无越界表述 | — |

## 4. M1 必需证据清单核对

| 必需证据（《里程碑基线》M1） | 状态 | 位置 |
|-|-|-|
| I0 审计报告（从零基线版） | 已产出（本报告） | `docs/reviews/i0-10-baseline-report.md` |
| Orca 40 位 SHA 与许可证扫描报告 | 已产出 | 看板 I0-02 评论（三件套）；I0-11 / I0-12 |
| 工具链构建与测试原始日志 | 已产出 | 看板 I0-03 评论；`evidence/i0-mac/*.log`；CI run 53241525188 / 53247844231 |
| 设备/性能基线报告 | 部分 | `evidence/i0-mac/`；Windows 设备基线（I0-01）；**性能 75 条评审稿缺** |
| 领域模型与 Schema 评审记录 | 已产出（PR #2 分支） | `docs/reviews/i0-05-domain-schema-review.md` |
| 冻结评审记录 | 已产出（待签） | `docs/reviews/i0-07-freeze-review.md`（PR #3） |
| 测试台账 / 能力状态台账 / 证据模板 / 边界声明 | 已产出（待合并） | `docs/ledgers/i0-08-test-ledger.md`、`docs/ledgers/capability-status-ledger.md`、`docs/evidence/`、`docs/reviews/i0-09-contract-poc-boundary.md`（PR #4 / #5） |
| ADR 更新 | 部分 | ADR-031 已上线；平台/移植范围 ADR 缺 |
| 迭代验收报告 | 本报告 | 本文件 |

## 5. G1 门禁评审结论（建议）

**结论：G1 尚未达到放行条件 → 退回项清单 R-01～R-09；M1 状态维持 `IN_PROGRESS`；G1 签字前不得进入 I1 验收放行（I1 可在退回项收敛期间做非验收性准备）。**

| 编号 | 退回项 | 责任 | 解除条件 |
|-|-|-|-|
| R-01 | I0-05 PR #2 未合并 | 用户（合并授权）→ 执行方 | merge → main → 标记 Completed → 清理分支 |
| R-02 | I0-07 未签署；05/06 缺口 28 条用例未补 | 产品负责人 + 技术负责人；05 / 06 | §7 签署（或退回项）；05 补 18 条、06 补 10 条逐 P0 用例 |
| R-03 | I0-06 未闭环：Windows CLI 实扫缺；75 条性能口径评审稿缺；ESI/时钟同步/EDR `NOT_COLLECTED` | Windows 侧执行方；11 性能口径责任 | 补 Windows CLI 登记；产出 75 条评审稿（实测 / `NOT_FROZEN` + 责任人 + 计划） |
| R-04 | I0-08 PR #4 未合并；§3.1 合计行 F-01 待修订；T-02～T-05 待回填 | 用户（合并授权）；主协调 / 各模块 | 按 103/9 修订 §3.1 并回写；合并 PR #4 |
| R-05 | I0-09 PR #5 未合并；U-01 字段计数（14 vs 15）口径；U-02 声明未签署 | 01 / 矩阵维护；产品 / 技术负责人；用户（合并授权） | 明确 15 槽位枚举；签署边界声明；合并 PR #5 |
| R-06 | **Temporal 版本未固定/未文档化**（`dev-up.mjs` 依赖 PATH 上的 `temporal`） | 架构 / 主协调 | 固定 Temporal 版本并写入仓库文档/脚本（与 Node/pnpm/Rust/Tauri/PostgreSQL 同口径） |
| R-07 | P0-A 平台/移植范围差异 ADR 未落地；I0-02 ADR 条目待统一写入 | 架构 | 形成 ADR（PTY Host 平台支持、打包方式、Orca 锁定与闭包）并上线 |
| R-08 | I0-13 转私有仓未执行（门禁任务） | sheldon-xue 账号执行者 | `gh repo edit sheldon-xue/maestro --visibility private` + 双平台 clone/push/CI 验证 + `.rules/feishu-wiki-sync.md` 与 ADR 记录转换时间 |
| R-09 | G1 签字缺失 | 产品负责人 + 技术负责人 | 在 §8 签署（放行 / 退回） |

> 说明：上述退回项中 R-01～R-05 为 I0 任务闭环与文档修订，R-06～R-08 为基线完整性缺口，R-09 为门禁签字本身。所有退回项均不改变任何需求口径：`PASS = 0`，文本层 FROZEN。

## 6. 口径与数据健康（I0 期间发现汇总）

| 编号 | 发现 | 来源 | 处置 |
|-|-|-|-|
| F-01 | 《需求追踪矩阵》§3.1 合计行「新增/改名 112（P0 106 / P1 6）」与逐模块行/逐条计数（**103 / 9**）不一致；180+90+106=376≠373 | I0-07 / I0-08 | 修订为 103/9（R-04 / T-01） |
| F-02 | 《端到端验收场景集》E2E:7 并列字段名 14 个却全文称「15 项证据字段」 | I0-09 U-01 | 模板以「预期结果/实际结果」拆两槽位对齐 15；待基线文档明确（R-05） |
| F-03 | 06 PRD §6.2 抬头「41 条 P0（ASN 10 + SES 12 + OBS 8 + EX-REQ 11）+ PROPOSED 6 条」与实际 47 行 / 8 条 AT-* 用例不符，且计数含 3 条历史别名 | I0-07 U-02 / I0-08 T-05 | 06 按权威去重口径改写并回填用例需求映射（R-04） |
| F-04 | 112 条 PROPOSED/改名 ID = 102 条新增 PROPOSED（P0 93 / P1 9）+ 10 条改名（P0）；与 §3.1 逐模块合计一致 | I0-07 / I0-08 | 已作为建议裁决口径（PR #3） |
| F-05 | 覆盖对齐（分母 313 有效 P0）：直连 243（77.6%）、仅别名承接 32、无引用 38；55 条用例需求列未指向有效 P0 | I0-08 | 登记 T-02～T-04，分派各模块 |

## 7. 风险与未决项

| 风险 / 未决 | 影响 | 当前状态 | 缓解 / 下一步 |
|-|-|-|-|
| R-03 性能基线数值未实测 | 条件 3 未满足；M1 不可放行 | 75 条 `NOT_FROZEN`，责任人与计划未成文 | I0-06 产出评审稿；阈值保持 `NOT_FROZEN` 并登记责任人 |
| 冻结评审拖延（R-02） | I1 对应实现不得开工（SM-49/79 格/28 转换） | PR #3 待签署 | 产品/技术负责人签署或提出退回项 |
| npmmirror 缺 beta 包 | mac pnpm 安装需显式官方 registry | 已在 I0-03 记录（镜像差异） | 文档化/镜像补齐；CI 不受影响 |
| 转私有仓延迟（R-08） | 门禁任务未闭环；公开仓暴露风险 | I0-13 进行中 | sheldon-xue 执行切换并回传验证 |
| POC 仅 Linux x86_64（U-03） | 主平台差异未实测 | 边界声明已写入 | 需要时在 macOS/Windows 复跑（不改变策略契约边界） |
| Windows CLI 实扫缺 | 能力矩阵输入不全（I5-T02） | I0-06 待补 | Windows 侧补录 CLI 登记 |

## 8. 签署栏（G1 门禁签字，待签）

**M1 状态声明**：截至本报告日期，M1 退出条件 8 条中：**满足 2 条**（1、8）；**部分满足 / 待合并 4 条**（2、4、6、7）；**未满足 2 条**（3、5）。按《里程碑基线》规则，**M1 = `IN_PROGRESS`**，不得进入 I1 验收放行；产品能力 `PASS = 0`。

| 角色 | 签署人 | 结论（放行 / 退回并附清单） | 日期 |
|-|-|-|-|
| 产品负责人 |  | 待签署 |  |
| 技术负责人 |  | 待签署 |  |

---

*本报告由 I0-10 执行方（macOS）根据看板评论、仓库 PR 与 `docs/` 文档汇总；未修改任何需求基线文本、未变更 L0 决策（L0 变更数 0）、未新增需求 ID / E2E 编号；未代签任何评审或门禁签字。*
