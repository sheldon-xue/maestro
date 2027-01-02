# I0 实现基线报告与 G1 门禁评审

- 日期：2027-01-02
- 任务：I0-10（看板 `rgqAY4`）｜迭代 I0｜里程碑 M1｜依赖 I0-02～I0-09
- 执行平台：macOS（ROT-4）
- 分支：`feat/i0-10-baseline-report`
- 报告性质：汇总 I0 任务产出 + G1 门禁评审意见。**G1 签字（产品负责人 + 技术负责人）待签，本报告不代签**。M1 已达成（8/8 满足），具备放行条件。
- 基线口径：文本层 FROZEN（24 项 XDR 已签，L0 变更 0）/ 运行层 `NOT_TESTED` / **产品能力 `PASS = 0`**；性能数值阈值 `NOT_FROZEN`。
- **状态刷新（2027-01-02 17:15）**：PR #2～#6 已合并（`main` = `e5c6e85`，16:59）；I0-05 / I0-06 / I0-13 已闭环；I0-07 / 08 / 09 / 10 维持进行中（待签署 / 修订 / 入口签字）。本报告 §1～§5、§7、§8 已同步该时点状态。
- **状态刷新（2027-01-02 18:42，签署落地）**：用户授权「PR #7/#8 合并 + I0-07 §7 签署（产品+技术负责人）+ 05/06 补齐稿确认通过」全部落地：PR #7 `038666e`、#8 `fb642fe`、#9（签署回填）`01b14d9` 已合并，`main` = `01b14d9`；I0-07 done。§1～§5、§7、§8 已再次同步。
- **状态刷新（2027-01-02 19:45，第三轮）**：PR #10（R-06 Temporal v1.11.0 固定 + `dev-up.mjs` 预检守卫，`f36bf3a`）、#11（本报告第二轮刷新，`2819957`）、#12（I0-09 U-01 裁决 15 槽位 + U-02 边界声明签署，`4488acf`）已合并，`main` = `4488acf`；I0-09 done。知识库线上回写完成（矩阵 F-01 rev 68；05 PRD §6.2 +18 行 rev 11；06 PRD §6.2 rev 18：抬头改写 + AT-* 需求映射回填 + 状态列转冻结）；另随冻结评审签署同步 4 处「PROPOSED/尚未冻结」过时表述（05 rev 13 / 06 rev 25）。I0-08 T-01/T-05 已解除，T-02～T-04 已下发子任务（`rd0Bnw` / `rzO3Ks` / `rmRq8P`，挂执行人）。平台支持范围决策已定并落地：**仅支持 macOS / Windows**（ADR-032 已签署 Accepted 并上线知识库《ADR v2.0》rev 10，R-07 解除）。§1～§8 已同步该时点状态。
- **状态刷新（2027-01-02 20:35，第四轮 / I0 收口）**：按用户「快速收口 I0」指令产出 **75 条性能口径数值阈值评审稿**（`docs/reviews/perf-thresholds-review.md`：75/75 条阈值维持 `NOT_FROZEN` + 责任方 + I5-T02 实测计划，满足条件 3 允许口径）→ **条件 3 满足、R-03 解除**；R-04 残余（T-02～T-04 各模块 §6.2 回填，子任务 `rd0Bnw` / `rzO3Ks` / `rmRq8P` 已挂执行人）按《里程碑基线》I1 非验收性准备轨道继续收敛，不阻塞 G1 判定。**M1 退出条件 8/8 全部满足 → M1 达成，具备 G1 放行条件，G1 签字（R-09）待签**。§3～§5、§7、§8 已同步。

## 1. 事实来源与时间线

| 项 | 内容 |
|-|-|
| 迭代窗口 | T0 = 2027-01-02（I0-01 用户确认）；W1 = 2027-01-04～01-10；I0 时间盒 T0+W1～W2（M1/G1） |
| 主开发平台 | 双主平台平级：macOS（Intel i7-9750H，macOS 26.6.2 x86_64）+ Windows 11（Redmi Book 16 2024，build 26300 x64） |
| 仓库 | `sheldon-xue/maestro`（PUBLIC）；当前 `main` = `4488acf`（2027-01-02 19:05 合并 PR #12；此前 `2819957` = PR #11、`f36bf3a` = PR #10、`01b14d9` = PR #9） |
| 证据来源 | 看板 I0-01～I0-14 评论；仓库 PR #1～#12；`evidence/i0-mac/`（mac 侧原始日志与 `I0-mac-report.md`）；`docs/`（模板/台账/评审记录） |
| 关联 PR | **#1～#12 全部已合并**：#1 `191aac3`（I0-04）；#2 `c41938c`（I0-05）；#3 `659b5c1`（I0-07）；#4 `34ae242`（I0-08）；#5 `f211cf6`（I0-09）；#6 `e5c6e85`（I0-10）；#7 `038666e`（状态刷新）；#8 `fb642fe`（05/06 缺口补齐稿）；#9 `01b14d9`（I0-07 签署回填）；#10 `f36bf3a`（R-06 Temporal v1.11.0 固定 + 守卫）；#11 `2819957`（本报告第二轮刷新）；#12 `4488acf`（I0-09 U-01 裁决 + U-02 签署） |

## 2. I0 任务清单完成度总览

| 任务 | 主题 | 看板状态 | 产出 / 证据 | 未闭环项 |
|-|-|-|-|-|
| I0-01 | 启动确认（双主平台） | 完成 | T0=2027-01-02、W1 起始、双主平台设备清单、并发上限 3、主协调 WorkBuddy 主会话（评论 `cmt_7e7cd54`） | macOS 设备清单曾留 PENDING，已由 I0-14 回填（i7-9750H / 16GB / macOS 26.6.2） |
| I0-02 | Orca 上游锁定 | 完成 | tag `v1.4.327` → 40 位 SHA `34283ef696c52425cdcc9b72a966585890ca8aef`；LICENSE MIT（© 2026 Lovecast Inc.）；MIT NOTICE 保留方案；Process Host / PTY Host / Worktree import 闭包定位（评论 `cmt_66f1fcd6`） | ADR 条目已随 ADR-032 统一写入（Orca 锁定事实 v1.4.327 / SHA / MIT / 闭包登记于知识库《ADR v2.0》rev 10） |
| I0-03 | 工具链固定与双平台构建 | 完成 | Windows 半：rustc/cargo 1.101.0、tauri-cli 2.13.1、clippy 零警告、test 23+5（orca `native/orca-terminal-host`）；macOS 半：pnpm 链路 PASS（需 `--registry=https://registry.npmjs.org`）、clippy 1.101.0 零警告、`cargo test --locked` 3 passed、tauri-cli 2.13.1；双平台 CI 绿（run 53241525188）（评论 `cmt_0897e7ce` / `cmt_c2d6f7ff`） | `pnpm install --frozen-lockfile` 默认 npmmirror 404（`@embedded-postgres/darwin-x64@19.0.0-beta.20`），改用官方 registry PASS（镜像差异，非代码问题）；**Temporal 版本未固定**（见 §3 条件 2） |
| I0-04 | 仓库骨架与 CI | 完成 | PR #1 合并（`191aac3`）；pnpm workspace + Rust workspace + `rust-toolchain.toml`（1.101.0）+ CI 双平台绿 + `scripts/dev-up.mjs`（ADR-031 无 Docker） | 无 |
| I0-05 | 领域模型与 Schema 基线 | 完成（PR #2 合并 `c41938c`，16:40） | PR #2（`0530efd → 3d42332 → 565c755`）；`docs/reviews/i0-05-domain-schema-review.md`；17 实体 + 支撑表 22 表；事件 envelope（`domain_events`）+ 稳定 ID；SCHEMA-BAN 静态测试 + 13 条 embedded-postgres 负向用例；CI run 53247844231 双平台绿 | 字段级冻结（状态枚举/必填集/长度边界）与稳定 ID 格式 NOT_FROZEN → 移交 I0-07；生产库迁移执行 NOT_TESTED |
| I0-06 | 设备与性能基线（双机 CLI 实扫） | 完成（2027-01-02 16:50 闭环） | macOS 半：设备/OS/工具链/CLI 实扫已登记（CodeBuddy CLI 2.189.0 初判结构化、CodeBuddy CN 5.0.0、Doubao 2.43.6、Doubao CLI 断链不可用、WorkBuddy 5.14.2；无 claude/codex 等）；Windows 半：设备基线（I0-01）+ CLI 实扫（16:46 评论：PATH 无 agent CLI；npm 全局 `@deepseek-ai/dsh@0.2.2-rc.5`（`--version` 无输出，待复核）、`@tencent/slidep@6.32.0`；`~/.codebuddy` + CodeBuddyExtension 痕迹）；**75 条性能评审稿已产出**（20:35，`docs/reviews/perf-thresholds-review.md`，75/75 `NOT_FROZEN` + 责任方 + 实测计划） | ESI/时钟同步/EDR `NOT_COLLECTED`（随 I5-T02 实测采集）；Windows `dsh` 版本命令待复核（I5-T02） |
| I0-07 | 冻结评审（112 ID / 79 权限格 / 28 转换） | **完成（done，18:42）** | PR #3 合并 `659b5c1`：`docs/reviews/i0-07-freeze-review.md`；§7 签署栏 **已签署**（PR #9 `01b14d9`：产品+技术负责人双角色「同意」，2027-01-02）；05/06 缺口 28 条补齐稿 PR #8 合并 `fb642fe`（`docs/reviews/i0-07-gap-cases.md`）并经 05/06 **确认通过**（`U-07` 解除）；05/06 PRD §6.2 线上回写已完成（05 rev 11 +18 行 / 06 rev 18 抬头 + 映射 + 状态列转冻结） | SM-49 延后至 I1 开工前复核（计划内）；15 延后 + 4 废弃转换与改名 10 的回写属知识库流程待办；`U-01` 已随 I0-09 裁决解除（15 槽位） |
| I0-08 | 测试台账对齐（296 ↔ 373 ↔ 423） | 进行中（PR #4 已合并；T-02～T-04 回填中） | PR #4 合并 `34ae242`（16:58）：`docs/ledgers/i0-08-test-ledger.md`（数量对账 423/373/296 与 313+60=373 均 ✓；§3.1 分模块 ✓；覆盖 243 直连 / 32 别名承接 / 38 无引用；T-01～T-05） | **F-01 已解除**（矩阵 §3.1 合计行修订 103/9，rev 68）；T-01 / T-05 已解除；**T-02～T-04 已下发子任务**（`rd0Bnw` 36 条无引用 / `rzO3Ks` 32 条别名承接 / `rmRq8P` 47 条需求列回填，均挂执行人） |
| I0-09 | 证据模板与边界声明 | **完成（done，19:05）** | PR #5 合并 `f211cf6`（16:59）：`docs/evidence/README.md` + `_template/`、`scripts/collect-evidence-env.mjs`（零依赖，本机实测）、`docs/ledgers/capability-status-ledger.md`（15/15 `Not Tested × NOT_TESTED`）、`docs/reviews/i0-09-contract-poc-boundary.md`（5 组 18 项仅策略契约 PASS）、`docs/assets/poc/README.md` 指针；PR #12 合并 `4488acf`（19:05）：**U-01 已裁决**（E2E:7 按「15 槽位」冻结，预期/实际拆两列，`docs/evidence/README.md` 字段口径更新）、**U-02 边界声明已签署**（§7 解除 + §8 签署栏）；知识库 F-01 与 05/06 §6.2 回写完成 | U-03 POC 仅 Linux x86_64（边界已声明；ADR-032 决策后仅作实现参考，不作为支持依据） |
| I0-10 | I0 基线报告与 G1 门禁评审 | 进行中（本报告第三轮刷新；PR #6 `e5c6e85` / #11 `2819957` 已合并） | 本文件 | G1 签字待签（§5 / §8） |
| I0-11 | （macOS）拉取 Orca 源码副本 | 完成 | `/Users/xuesh/www/orca`：HEAD `34283ef696c52425cdcc9b72a966585890ca8aef`，tag `v1.4.327`，blobless+稀疏只读（~11MB），闭包路径在 | 仅稀疏目录（`native/orca-terminal-host`、`src/packages/process-host`）；其余按需扩展；不主张跨平台编译 |
| I0-12 | （Windows）拉取 Orca 源码副本 | 完成 | `D:/WWW/orca`，HEAD 已核验等于锁定 SHA | 无 |
| I0-13 | 转私有仓（门禁任务） | 完成（2027-01-02 16:52 最终裁决） | 14:28 `gh repo edit … --visibility private` 转私有（匿名 404、mac 读写通过、私有期 CI run 53258413996 双平台 success）；14:52 按用户决定切回 public（匿名 200）；16:52 最终裁决：**保留 PUBLIC 终态**，任务按最终决策闭环（评论 `cmt_4c5a8fd5` / `cmt_abbb988b` / `cmt_8728c804`） | 无（`.rules/feishu-wiki-sync.md` 与 ADR 未写入转换记录——回退后不适用；Windows 本机 clone/push 验证因回退未执行） |
| I0-14 | （macOS）mac 本机执行包 | 完成 | 设备基线 / Orca 副本（I0-11）/ 工具链 mac 半（I0-03）/ CLI 采集（I0-06 mac）/ 原始日志 `evidence/i0-mac/` 与 `I0-mac-report.md` | 无（遗留注意：npmmirror 缺 beta 包、性能阈值 NOT_FROZEN、ESI/EDR NOT_COLLECTED） |
| I0-MAC | macOS 侧执行批次 | 完成 | 同上（i0-11 / i0-03 mac / i0-06 mac 汇总） | 无 |

## 3. M1 退出条件逐条判定（《里程碑基线》M1，全部满足方可 G1 放行）

| # | M1 退出条件 | 判定 | 已具备证据 | 缺口 / 说明 |
|-|-|-|-|-|
| 1 | **Orca 锁定**：clone `v1.4.327` 记录 40 位 SHA、tag 对应、许可证扫描、MIT NOTICE 保留方案、Process Host / PTY Host / Worktree import 闭包 | **满足** | I0-02 评论（SHA、MIT、闭包定位）；I0-11 / I0-12 双平台副本 HEAD 一致 | ADR 条目待统一写入（与条件 7 合并） |
| 2 | **工具链**：固定 Node/pnpm/Rust/Tauri/PostgreSQL/Temporal 版本并文档化；`pnpm install --frozen-lockfile` + Process Host 包测试；`cargo clippy --all-targets --locked -- -D warnings`、`cargo test --locked` 在开发目标平台实际通过并留原始日志 | **满足**（19:45 刷新：PR #10 `f36bf3a`） | Node v22.23.4 / pnpm 12.26.0（`packageManager`）/ Rust 1.101.0（`rust-toolchain.toml`）/ Tauri CLI 2.13.1 / embedded-postgres 19.0.0-beta.20 / **Temporal CLI v1.11.0（内嵌 Server v1.33.0，`dev-up.mjs` 常量 + 预检守卫：未安装/版本不匹配拒绝启动并给安装指引，两路径实测 EXIT=1）**；README「工具链版本（固定口径）」表；双平台 clippy 零警告 + test 通过；CI 绿；原始日志（`evidence/i0-mac/`、评论） | ① `pnpm install --frozen-lockfile` 默认源 FAIL（npmmirror 缺 beta 包），须 `--registry=https://registry.npmjs.org`（环境镜像差异，已记录 I0-03，非仓库缺口）；② Node/Tauri 依赖以 `engines >=22` 与 semver 范围声明（由 lockfile 固定，属常规做法） |
| 3 | **设备与性能基线**：按性能口径表 §4 采集硬件/OS/运行时/真实 CLI 基线产出实测报告；75 条数值阈值评审稿（不能测保持 `NOT_FROZEN` + 责任人 + 计划） | **满足**（20:35 刷新：评审稿产出） | macOS 设备/OS/CLI 登记（I0-06 评论、`evidence/i0-mac/`）；Windows 设备基线（I0-01）+ Windows CLI 实扫（16:46 评论）；**75 条评审稿已产出**：`docs/reviews/perf-thresholds-review.md`，75/75 条阈值裁决 `NOT_FROZEN（维持）` + 责任方 + I5-T02 实测计划（数据源：口径表 `GVU4wBXWMi6d10k3U9Hc3AlFn6c`，01=6/02=6/03=4/04=8/05=5/06=11/07=7/08=9/09=6/10=6/11=7） | 数值阈值为真实验测值前维持 `NOT_FROZEN`；ESI/时钟同步/EDR `NOT_COLLECTED`；Windows `dsh` 版本待复核——三项均随 I5-T02 实测与 I1 准备收敛，不阻塞本条件判定 |
| 4 | **仓库骨架**：目录、构建、lint、单测、CI 基线可运行；迁移框架、核心领域模型（17 实体）、事件 envelope 与稳定 ID 规则通过评审；Schema 禁令写入迁移/模型约束 | **满足**（PR #2 合并 `c41938c`，16:40） | I0-04 已合并（CI 双平台绿）；I0-05 PR #2 已合并（22 表、SCHEMA-BAN 静态 + 13 负向用例、`domain_events` envelope、`docs/reviews/i0-05-domain-schema-review.md`）；CI run 53247844231 双平台绿 | 稳定 ID 格式与字段级冻结 `NOT_FROZEN`（→ 条件 5/I0-07）；生产库迁移执行 `NOT_TESTED` |
| 5 | **冻结评审**：112 条 PROPOSED/NOT_FROZEN ID 逐条裁决；79 格权限矩阵与 28 条转换 + SM-49 完成产品/技术评审并签署（或明确标为不进入 MVP 验收）；补齐 05/06 逐 P0 用例缺口 | **满足**（19:45 刷新：线上回写完成） | PR #3 已合并 `659b5c1`；§7 **已签署**（产品+技术负责人「同意」，2027-01-02，PR #9 `01b14d9`）：112 条（冻结 103 / 延后 9）、79 格（允许 62 / 需审批 3 / 禁止 14）、28 转换（冻结 9 / 废弃 4 / 延后 15）生效为 MVP 验收基线口径；05/06 缺口 28 条补齐稿已合并（PR #8 `fb642fe`）并经 05/06 确认通过；**05/06 PRD §6.2 线上回写已完成**（05 rev 11：+WF-001–009、WF-REQ-011–018、WF-REQ-020；06 rev 18：+ASN-009/010、AT-* 需求映射 EX-REQ-013–020、状态列转冻结、抬头 49 行口径）；随签署同步 4 处过时表述（05 rev 13 / 06 rev 25）；矩阵 §3.1 合计行 103/9（rev 68，F-01 解除） | SM-49 延后至 I1 开工前复核（签署裁决内的计划项，不构成缺口） |
| 6 | **台账**：能力状态台账（双轴 + 15 项能力字典）；测试台账把 296 条可执行用例与 373 P0 / 423 唯一 ID 对齐并复核 §3.1/§7.1 与 §3.2；`E2E:7` 证据目录模板与脚本化采集就绪；Contract-POC 边界声明写入基线 | **满足**（PR #4 `34ae242` / PR #5 `f211cf6` / PR #12 `4488acf` 已合并） | 测试台账（423/373/296 对账、313+60=373、覆盖率 243/32/38）；证据模板 + `collect-evidence-env.mjs` + 能力台账（15/15 `NOT_TESTED`）+ 边界声明均已入库；**U-01 已裁决**（E2E:7 按 15 槽位冻结）、**U-02 已签署**；F-01 已修订回写（矩阵 rev 68）；T-01/T-05 已解除，T-02～T-04 已下发子任务（`rd0Bnw` / `rzO3Ks` / `rmRq8P`） | T-02～T-04 各模块回填属 I0-08 台账持续项（已挂执行人，不阻塞条件 6 的「台账就绪」判定；覆盖率数字随回填更新） |
| 7 | **建模决策**：P0-A 发现的平台/移植范围差异（PTY Host 平台支持、打包方式）形成 ADR；不得改 L0 决策 | **满足**（19:45 刷新：ADR-032 签署上线） | **ADR-032 已签署 Accepted 并上线知识库《ADR v2.0》（rev 10，2027-01-02）**：平台支持范围仅 macOS / Windows（不含 Linux）、PTY Host 双平台验收目标（Linux POC 仅作实现参考）、打包方式 dmg + msi/NSIS、Orca 锁定与闭包统一登记（v1.4.327 / `34283ef…` / MIT，I0-02 条目一并收敛）；ADR-031 已上线；L0 变更 0 | 无（未来若需 Linux 支持须新立 ADR） |
| 8 | **禁止项确认**：未锁定 SHA 前不得声称「已集成 Orca v1.4.327」；不改写 Contract-POC 为真实能力 PASS | **满足** | I0-02 SHA 已锁定；I0-09 边界声明与能力台账均为 `PASS = 0`；POC 仅「策略契约验证 PASS」；全部材料无越界表述 | — |

## 4. M1 必需证据清单核对

| 必需证据（《里程碑基线》M1） | 状态 | 位置 |
|-|-|-|
| I0 审计报告（从零基线版） | 已产出（本报告） | `docs/reviews/i0-10-baseline-report.md` |
| Orca 40 位 SHA 与许可证扫描报告 | 已产出 | 看板 I0-02 评论（三件套）；I0-11 / I0-12 |
| 工具链构建与测试原始日志 | 已产出 | 看板 I0-03 评论；`evidence/i0-mac/*.log`；CI run 53241525188 / 53247844231 |
| 设备/性能基线报告 | 已产出 | `evidence/i0-mac/`；Windows 设备基线（I0-01）与 CLI 实扫（I0-06 评论 16:46）；**75 条评审稿 `docs/reviews/perf-thresholds-review.md`（20:35，75/75 `NOT_FROZEN` + 责任方 + I5-T02 实测计划）** |
| 领域模型与 Schema 评审记录 | 已产出（PR #2 已合并） | `docs/reviews/i0-05-domain-schema-review.md` |
| 冻结评审记录 | 已产出并**已签署**（PR #3 合并 + PR #9 签署回填） | `docs/reviews/i0-07-freeze-review.md`；缺口补齐稿 `docs/reviews/i0-07-gap-cases.md`（PR #8） |
| 测试台账 / 能力状态台账 / 证据模板 / 边界声明 | 已产出（PR #4 / #5 已合并） | `docs/ledgers/i0-08-test-ledger.md`、`docs/ledgers/capability-status-ledger.md`、`docs/evidence/`、`docs/reviews/i0-09-contract-poc-boundary.md` |
| ADR 更新 | 已产出 | ADR-031、**ADR-032（平台范围 macOS/Windows，Accepted 2027-01-02）** 均已上线知识库《ADR v2.0》（rev 10）；Orca 锁定事实随 ADR-032 统一登记 |
| 迭代验收报告 | 本报告 | 本文件 |

## 5. G1 门禁评审结论（建议）

**结论：M1 退出条件 8/8 全部满足 → **M1 达成，具备 G1 放行条件**；残余收敛项 R-04（部分：T-02～T-04 各模块 §6.2 回填，属 I1 非验收性准备轨道，子任务 `rd0Bnw` / `rzO3Ks` / `rmRq8P` 跟踪）作为放行附带清单随 I1 收敛；R-09（G1 签字）待签。（20:35 第四轮刷新：R-03 解除（评审稿产出）；R-01/R-02/R-05/R-06/R-07/R-08 已解除/关闭）

| 编号 | 退回项 | 状态（20:35 第四轮刷新） | 责任 | 解除条件 |
|-|-|-|-|-|
| R-01 | I0-05 PR #2 未合并 | ✅ **已解除**（PR #2 合并 `c41938c`；I0-05 done） | 用户（合并授权）→ 执行方 | merge → main → 标记 Completed → 清理分支 |
| R-02 | I0-07 未签署；05/06 缺口 28 条用例未补 | ✅ **已解除**（18:42：§7 双角色「同意」签署，PR #9 `01b14d9`；28 条补齐稿 PR #8 合并并经 05/06 确认通过，`U-07` 解除） | 产品负责人 + 技术负责人；05 / 06 | 已满足（PRD §6.2 线上回写已完成：05 rev 11 / 06 rev 18） |
| R-03 | I0-06 未闭环：Windows CLI 实扫缺；75 条性能口径评审稿缺；ESI/时钟同步/EDR `NOT_COLLECTED` | ✅ **已解除**（20:35：75 条评审稿产出 `docs/reviews/perf-thresholds-review.md`，75/75 条 `NOT_FROZEN（维持）` + 责任方 + I5-T02 实测计划；Windows CLI 实扫已补、I0-06 done；ESI/EDR 随 I5-T02 实测采集） | 11 性能口径责任 | 已满足（真实验测与阈值冻结裁决归 I5-T02） |
| R-04 | I0-08 PR #4 未合并；§3.1 合计行 F-01 待修订；T-02～T-05 待回填 | ⚠️ **部分解除**：PR #4 已合并；**F-01 已修订回写**（矩阵 rev 68）；T-01/T-05 已解除；T-02～T-04 已下发子任务（`rd0Bnw` / `rzO3Ks` / `rmRq8P`） | 主协调 / 各模块（执行人已挂） | T-02～T-04 各模块 §6.2 回填完成后解除 |
| R-05 | I0-09 PR #5 未合并；U-01 字段计数（14 vs 15）口径；U-02 声明未签署 | ✅ **已解除**（PR #12 合并 `4488acf`：U-01 按「15 槽位」冻结裁决、U-02 边界声明签署，知识库 F-01 与 E2E:7 口径同步） | 01 / 矩阵维护；产品 / 技术负责人 | 已满足 |
| R-06 | **Temporal 版本未固定/未文档化**（`dev-up.mjs` 依赖 PATH 上的 `temporal`） | ✅ **已解除**（PR #10 合并 `f36bf3a`：`TEMPORAL_CLI_VERSION = v1.11.0` 常量 + 预检守卫（未安装/版本不匹配拒绝启动），README 工具链版本表；守卫两路径实测 EXIT=1） | 架构 / 主协调 | 已满足 |
| R-07 | P0-A 平台/移植范围差异 ADR 未落地；I0-02 ADR 条目待统一写入 | ✅ **已解除**（用户决策「仅支持 macOS / Windows」；**ADR-032 已签署 Accepted 并上线知识库《ADR v2.0》rev 10**：平台范围、PTY Host 双平台验收、打包方式、Orca 锁定与闭包统一登记） | 架构；产品/技术负责人（已签署） | 已满足 |
| R-08 | I0-13 转私有仓未执行（门禁任务） | ✅ **已关闭（不适用）**：14:28 已转私有 → 14:52 按用户决定切回 public → 16:52 最终裁决**保留 PUBLIC 终态**、I0-13 done（`cmt_8728c804`） | sheldon-xue 账号执行者 | 本项作废（用户接受 PUBLIC） |
| R-09 | G1 签字缺失 | ⚠️ **部分推进**：I0-07 冻结评审已签署（18:42）；I0-09 U-02 边界声明已签署（PR #12）；**G1 门禁整体签字仍待**（§8） | 产品负责人 + 技术负责人 | 条件 3/残余项收敛后在 §8 签署（放行 / 退回） |

> 说明：R-09 为门禁签字本身；R-01/R-02/R-03/R-05/R-06/R-07/R-08 已解除或关闭；R-04 残余为各模块 §6.2 用例回填（台账就绪条件 6 已满足），按《里程碑基线》I1 非验收性准备轨道继续。所有裁决均不改变任何需求口径：`PASS = 0`，文本层 FROZEN，性能阈值维持 `NOT_FROZEN`。
> 状态刷新（20:35）：R-01、R-02、R-03、R-05、R-06、R-07、R-08 已解除/关闭；R-04 残余回填随 I1 收敛；R-09 待签 → **M1 达成，G1 具备放行条件，待 §8 签署**。

## 6. 口径与数据健康（I0 期间发现汇总）

| 编号 | 发现 | 来源 | 处置 |
|-|-|-|-|
| F-01 | 《需求追踪矩阵》§3.1 合计行「新增/改名 112（P0 106 / P1 6）」与逐模块行/逐条计数（**103 / 9**）不一致；180+90+106=376≠373 | I0-07 / I0-08 | ✅ 已修订回写（矩阵 §3.1 合计行 103/9，rev 68，T-01 解除） |
| F-02 | 《端到端验收场景集》E2E:7 并列字段名 14 个却全文称「15 项证据字段」 | I0-09 U-01 | ✅ 已裁决（PR #12：按「15 槽位」冻结，预期/实际拆两槽位；`docs/evidence/README.md` 字段口径同步） |
| F-03 | 06 PRD §6.2 抬头「41 条 P0（ASN 10 + SES 12 + OBS 8 + EX-REQ 11）+ PROPOSED 6 条」与实际 47 行 / 8 条 AT-* 用例不符，且计数含 3 条历史别名 | I0-07 U-02 / I0-08 T-05 | ✅ 已改写回写（06 rev 18：抬头「49 行 = ASN 10 + SES 12 + OBS 8 + EX-REQ 19」；AT-* 需求映射 EX-REQ-013–020；T-05 解除） |
| F-04 | 112 条 PROPOSED/改名 ID = 102 条新增 PROPOSED（P0 93 / P1 9）+ 10 条改名（P0）；与 §3.1 逐模块合计一致 | I0-07 / I0-08 | 已作为建议裁决口径（PR #3），随 §7 签署生效 |
| F-05 | 覆盖对齐（分母 313 有效 P0）：直连 243（77.6%）、仅别名承接 32、无引用 38；55 条用例需求列未指向有效 P0 | I0-08 | T-02～T-04 已下发子任务（`rd0Bnw` / `rzO3Ks` / `rmRq8P`，挂执行人）；其中 05/06 共 28 条已由 I0-07 补齐、06 的 8 条 AT-* 已随 rev 18 回填，实际待回填 36 + 32 + 47 条 |

## 7. 风险与未决项

| 风险 / 未决 | 影响 | 当前状态 | 缓解 / 下一步 |
|-|-|-|-|
| R-03 性能基线数值未实测 | 阈值冻结裁决需实测 | ✅ 评审稿已产出（75/75 `NOT_FROZEN` + 责任方 + 计划）；真实验测归 I5-T02 | I5-T02 按评审稿计划实测并裁决冻结；ESI/EDR 同步采集 |
| 冻结评审拖延（R-02） | I1 对应实现不得开工（SM-49/79 格/28 转换） | ✅ 已解除：18:42 双角色签署生效（PR #9）；冻结 103 ID / 79 格 / 28 转换为 MVP 验收基线口径；PRD §6.2 线上回写已完成（05 rev 11 / 06 rev 18） | SM-49 于 I1 开工前复核 |
| npmmirror 缺 beta 包 | mac pnpm 安装需显式官方 registry | 已在 I0-03 记录（镜像差异） | 文档化/镜像补齐；CI 不受影响 |
| 转私有仓（R-08） | 已关闭：最终裁决保留 PUBLIC | I0-13 done（16:52） | 公开仓暴露风险由用户接受；如需转私有再立项 |
| POC 仅 Linux x86_64（U-03） | 主平台差异未实测 | 边界声明已写入（PR #5 已合并）；ADR-032 决策后支持范围仅 macOS / Windows，Linux POC 结果仅作实现参考 | 需要时在 macOS/Windows 复跑（不改变策略契约边界） |
| Windows `dsh` 版本命令待复核 | 能力矩阵输入（I5-T02）待确认 | I0-06 遗留（随卡移交） | I5-T02 阶段复核 |

## 8. 签署栏（G1 门禁签字，待签）

**M1 状态声明**（2027-01-02 20:35 第四轮刷新 / I0 收口）：M1 退出条件 **8/8 全部满足**（1 锁定、2 工具链——Temporal v1.11.0 固定（PR #10）、3 设备与性能基线——75 条评审稿产出（20:35）、4 仓库骨架、5 冻结评审——已签署且线上回写完成、6 台账、7 建模决策——ADR-032 签署上线、8 禁止项）→ **M1 达成，具备 G1 放行条件**；产品能力 `PASS = 0`、运行层 `NOT_TESTED`、性能阈值维持 `NOT_FROZEN` 口径不变。残余收敛项（放行附带清单，随 I1 收敛）：R-04 残余（T-02～T-04 各模块 §6.2 回填，子任务 `rd0Bnw` / `rzO3Ks` / `rmRq8P`）、性能真实验测与阈值冻结裁决（I5-T02）。**G1 签字（§8）待产品负责人 + 技术负责人签署后 I0 正式闭环、I1 进入验收放行。**

| 角色 | 签署人 | 结论（放行 / 退回并附清单） | 日期 |
|-|-|-|-|
| 产品负责人 |  | 待签署 |  |
| 技术负责人 |  | 待签署 |  |

---

*本报告由 I0-10 执行方（macOS）根据看板评论、仓库 PR 与 `docs/` 文档汇总；未修改任何需求基线文本、未变更 L0 决策（L0 变更数 0）、未新增需求 ID / E2E 编号；未代签任何评审或门禁签字。*
