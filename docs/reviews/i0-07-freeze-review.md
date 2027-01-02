# I0-07 冻结评审记录（112 个 PROPOSED/改名 ID · 79 格权限 · 28 条状态转换 + SM-49 · 05/06 用例缺口）

- 日期：2027-01-02
- 任务：I0-07（看板 `rUTKqq`）｜迭代 I0｜里程碑 M1｜依赖 I0-05
- 执行平台：macOS（ROT-4：评审类单平台可执行）
- 分支：`feat/i0-07-freeze-review`
- 记录性质：**建议裁决 → 已签署**（§7 签署栏于 2027-01-02 18:35 由项目所有者授权签署）。
- 能力口径：文本层提案冻结 / **运行层 NOT_TESTED、`PASS = 0`**；未被签署前 `NOT_FROZEN` 项维持原状态。
- **状态刷新（2027-01-02 17:15）**：PR #3 已合并（`659b5c1`，16:58，`main` = `e5c6e85`）。
- **签署与缺口补齐（2027-01-02 18:35）**：PR #7（状态刷新）、PR #8（缺口补齐稿）已合并，`main` = `fb642fe`；05/06 缺口 28 条补齐稿已入库（`docs/reviews/i0-07-gap-cases.md`）并经 05/06 **确认通过**（§5 / `U-07` 解除）；§7 签署栏已由项目所有者薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎）以产品负责人 + 技术负责人双角色授权签署「**同意**」。签署后：112 条裁决（冻结 103 = 新增 93 + 改名 10 / 延后 9）、79 格（允许 62 / 需审批 3 / 禁止 14）、28 条转换（冻结 9 / 废弃 4 / 延后 15）生效为 MVP 验收基线口径；被冻结项状态仍为 `NOT_TESTED`，`PASS = 0`；SM-49 维持延后（I1 开工前复核）；E2E:7 字段计数（i0-09 侧 U-01，区别于本记录 §6 U-01 §3.1 合计行）已于 18:55 裁决按 15 槽位冻结。

## 1. 范围与依据

| 子任务 | 输入锚点 | 本记录章节 |
|-|-|-|
| ① 112 条 PROPOSED/NOT_FROZEN ID 逐条裁决 | 《需求追踪矩阵》§3.1/§3.2/§3.3、§5.2、§8；XDR-17；L0 | §2 |
| ② 79 格权限矩阵逐格裁决与评审 | 《权限矩阵》§0.3、§1、§2 SoD、§3、§8.2；XDR-07/14/20/24 | §3 |
| ③ 28 条状态转换 + SM-49 评审 | 《状态机》§0.1/§0.2、§3.12 SM-49、§3.14 NF-01～NF-28；XDR-02/04/05/12/13/14/16/18 | §4 |
| ④ 补齐 05/06 逐 P0 用例缺口 | 《05 Workflow PRD》§6.2 及备注；《06 Agent Execution PRD》§6.2 及备注；矩阵 §3.2 | §5 |

裁决取值沿用任务定义：**冻结 / 改名 / 废弃 / 延后**。冻结表示按基线文本纳入 MVP 验收基线（计入 373 P0 → 373 口径不变；状态仍为 `NOT_TESTED`，`PASS = 0`）；延后表示不计入 MVP 通过率并登记责任；废弃表示永久禁止；改名表示确认权威主键切换。

## 2. 112 条 PROPOSED / 改名 ID 逐条裁决（建议）

### 2.1 裁决口径

1. **新增 P0 `PROPOSED / NOT_FROZEN`（93 条）→ 冻结**：均已有权威模块、迭代归属（I0–I8 内）与 `E2E-01～E2E-20` 映射；验收仍按 `E2E:7` 真实证据，`PASS = 0`。
2. **新增 P1 `PROPOSED / NOT_FROZEN`（9 条）→ 延后**：P1 不进入 I0–I8 MVP（XDR-15 边界），文本保留、占位登记，不纳入 MVP 通过率。
3. **改名（XDR-17，10 条，均为 P0）→ 确认改名（冻结）**：改名依据 XDR-17 已签；权威主键以本表与 §3.2 登记为准，旧 ID 仅作历史别名。

合计 **112** 条：建议冻结 **103** 条（含改名确认 10 条）、建议延后 **9** 条、建议废弃 **0** 条。

### 2.2 分模块汇总（与 §3.1「新增/改名」列对齐）

| 模块 | 建议冻结（新增 P0） | 确认改名（P0） | 建议延后（新增 P1） | 小计 | §3.1 登记 |
|-|-|-|-|-|-|
| 01 | 8 | 0 | 3 | 11 | 11 |
| 02 | 12 | 0 | 0 | 12 | 12 |
| 03 | 9 | 0 | 0 | 9 | 9 |
| 04 | 8 | 0 | 2 | 10 | 10 |
| 05 | 9 | 0 | 1 | 10 | 10 |
| 06 | 8 | 0 | 0 | 8 | 8 |
| 07 | 11 | 0 | 0 | 11 | 11 |
| 08 | 12 | 10 | 0 | 22 | 22 |
| 09 | 8 | 0 | 0 | 8 | 8 |
| 10 | 2 | 0 | 3 | 5 | 5 |
| 11 | 6 | 0 | 0 | 6 | 6 |
| **合计** | **93** | **10** | **9** | **112** | **112** |

> 口径提示（移交 I0-08 复核）：§3.1 合计行写「新增/改名 112（P0 106 / P1 6）」，但逐模块行与本表逐条计数给出 **P0 = 103（93 新增 + 10 改名）/ P1 = 9**，且 180 + 90 + 103 = 373、180 + 90 + 106 = 376 ≠ 373。分模块行与本记录逐条计数一致，判定为 **§3.1 合计行括号数值有误**；是否修订由 I0-08 对齐台账闭环（未决项 U-01）。

### 2.3 逐条裁决表（112 条）

| # | 需求 ID | 模块 | 优先级 | 现状 | 建议裁决 | 依据 / 边界 |
|-|-|-|-|-|-|-|
| 1 | `WB-REQ-011` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 2 | `WB-REQ-012` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 3 | `WB-REQ-013` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 4 | `WB-REQ-014` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 5 | `WB-REQ-015` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 6 | `WB-REQ-016` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 7 | `WB-REQ-017` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-05、E2E-07 |
| 8 | `WB-REQ-018` | 01 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 9 | `WB-REQ-019` | 01 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 10 | `WB-REQ-020` | 01 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 11 | `WB-REQ-021` | 01 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I1（壳）/I7（扩展）/I8（联调）；E2E-17、E2E-05 |
| 12 | `WC-CLAIM-001` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 13 | `WC-CLAIM-002` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 14 | `WC-CLAIM-003` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 15 | `WC-CLAIM-004` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 16 | `WC-CLAIM-005` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 17 | `WC-CLAIM-006` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-13、E2E-14 |
| 18 | `WC-REQ-011` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 |
| 19 | `WC-REQ-012` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 |
| 20 | `WC-REQ-013` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 |
| 21 | `WC-REQ-014` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 |
| 22 | `WC-REQ-015` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-02、E2E-03、E2E-04、E2E-05、E2E-13、E2E-14、E2E-16 |
| 23 | `WC-REQ-016` | 02 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I4/I5/I8；E2E-05、E2E-07 |
| 24 | `EMP-008` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 25 | `ORG-003a` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 26 | `ORG-003b` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 27 | `ORG-005` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 28 | `ORG-REQ-011` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 29 | `ORG-REQ-012` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 30 | `ORG-REQ-013` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 31 | `ORG-REQ-014` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 32 | `TEAM-008` | 03 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I2；E2E-02、E2E-03、E2E-04 |
| 33 | `RT-REQ-011` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-06 |
| 34 | `RT-REQ-012` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 35 | `RT-REQ-013` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-06 |
| 36 | `RT-REQ-014` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 37 | `RT-REQ-015` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 38 | `RT-REQ-016` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 39 | `RT-REQ-017` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 40 | `RT-REQ-018` | 04 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 41 | `RT-REQ-019` | 04 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 42 | `RT-REQ-020` | 04 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I0/I2/I5；E2E-01、E2E-05、E2E-06、E2E-07、E2E-19 |
| 43 | `WF-REQ-011` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 44 | `WF-REQ-012` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 45 | `WF-REQ-013` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 46 | `WF-REQ-014` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 47 | `WF-REQ-015` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 48 | `WF-REQ-016` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 49 | `WF-REQ-017` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 50 | `WF-REQ-018` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 51 | `WF-REQ-019` | 05 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I9/I10（P1）；E2E-03、E2E-04、E2E-11 |
| 52 | `WF-REQ-020` | 05 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4；E2E-03、E2E-04、E2E-11 |
| 53 | `EX-REQ-013` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 54 | `EX-REQ-014` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 55 | `EX-REQ-015` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-12 |
| 56 | `EX-REQ-016` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 57 | `EX-REQ-017` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 58 | `EX-REQ-018` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 59 | `EX-REQ-019` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06 |
| 60 | `EX-REQ-020` | 06 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I4/I5/I7/I8；E2E-06、E2E-07、E2E-08、E2E-11、E2E-12、E2E-16 |
| 61 | `COL-REQ-011` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 62 | `COL-REQ-012` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 63 | `COL-REQ-013` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 64 | `COL-REQ-014` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 65 | `COL-REQ-015` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 66 | `COL-REQ-016` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 67 | `COL-REQ-017` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 68 | `COL-REQ-018` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 69 | `COL-REQ-019` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 70 | `COL-REQ-020` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 71 | `COL-REQ-021` | 07 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I6；E2E-09、E2E-10 |
| 72 | `WS-GIT-001` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 73 | `WS-GIT-002` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 74 | `WS-GIT-003` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 75 | `WS-GIT-004` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 76 | `WS-GIT-005` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 77 | `WS-GIT-006` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 78 | `WS-GIT-007` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 79 | `WS-GIT-008` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 80 | `WS-GIT-009` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 81 | `WS-GIT-010` | 08 | P0 | 改名（XDR-17） | **确认改名（冻结）** | XDR-17 改名生效；权威主键按 §3.2 登记，旧 ID 仅作历史别名；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 82 | `WS-REQ-011` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 83 | `WS-REQ-012` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 84 | `WS-REQ-013` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 85 | `WS-REQ-014` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 86 | `WS-REQ-015` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 87 | `WS-REQ-016` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 88 | `WS-REQ-017` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 89 | `WS-REQ-018` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 90 | `WS-REQ-019` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 91 | `WS-REQ-020` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 92 | `WS-REQ-021` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-13、E2E-14 |
| 93 | `WS-REQ-022` | 08 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I3/I7/I8（I12）；E2E-08、E2E-13、E2E-14 |
| 94 | `QG-REQ-011` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 95 | `QG-REQ-012` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 96 | `QG-REQ-013` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 97 | `QG-REQ-014` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 98 | `QG-REQ-015` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 99 | `QG-REQ-016` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 100 | `QG-REQ-017` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 101 | `QG-REQ-018` | 09 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7；E2E-15、E2E-16 |
| 102 | `KN-REQ-011` | 10 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I11；E2E-20 |
| 103 | `KN-REQ-012` | 10 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I11；E2E-20 |
| 104 | `KN-REQ-013` | 10 | P1 | 新增 PROPOSED / NOT_FROZEN | **延后** | P1；不入 I0–I8 MVP，文本保留，MVP 后按 I9–I12 重排；迭代 I11；E2E-20 |
| 105 | `KN-REQ-014` | 10 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7（MVP）/I11；E2E-20 |
| 106 | `KN-REQ-015` | 10 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I7（MVP）/I11；E2E-20 |
| 107 | `SET-REQ-011` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0–I8（MVP 基础）/I12；E2E-18 + MVP 门禁 E2E:76 |
| 108 | `SET-REQ-012` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0–I8（MVP 基础）/I12；E2E-18 + MVP 门禁 E2E:76 |
| 109 | `SET-REQ-013` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0–I8（MVP 基础）/I12；E2E-18 |
| 110 | `SET-REQ-014` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0–I8（MVP 基础）/I12；E2E-18 |
| 111 | `SET-REQ-015` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I0–I8（MVP 基础）/I12；E2E-18 |
| 112 | `SET-REQ-016` | 11 | P0 | 新增 PROPOSED / NOT_FROZEN | **冻结** | 按基线文本冻结；能力仍 NOT_TESTED（PASS=0）；迭代 I8（MVP 门禁）；E2E-18 + MVP 门禁 E2E:76 |

## 3. 79 格权限矩阵逐格裁决（建议）

### 3.1 建议规则（供签署）

沿用《权限矩阵》§0.3「默认拒绝」与 §2 SoD 硬边界，读数/管理/执行/审批四类动作分别提案：

- **读取类**（O1、O7、T6、K1、K6）：授权范围内 R1–R3 允许；R4 一律只读（受限引用）；合规审计不得对 R4 开放；诊断包/日志导出对 R3 设「需审批」、对 R2 限项目范围并留审计。
- **管理/配置类**（O2–O6、P3、P5、P6、T1、T2、K2–K5）：R1 允许（受 §2 SoD 约束）；R2 限项目范围授权；R3/R4 默认禁止。
- **执行/运行类**（W1–W6、T3）：R1、R2 允许（R2 限本项目）；R3 仅在授权范围内可创建/编辑 Work Item 与知识候选，其余执行编排动作禁止。
- **审批/签收类**（W7、W8）：R1–R3 允许，但强制 SoD——审批人/签收人不得为发起人或交付人；R4 禁止。
- **通知偏好**（P6）：R1 组织级、R2 项目级；任何角色对「仅自身偏好」允许。

### 3.2 汇总

| 建议取值 | 格数 |
|-|-|
| 允许（含范围/自身偏好限定） | 62 |
| 需审批 | 3 |
| 禁止 | 14 |
| **合计** | **79** |

### 3.3 逐格裁决表（79 格）

| # | 格 | 范围 | 动作 | 责任模块 | 现取值 | 建议值 | 依据 |
|-|-|-|-|-|-|-|-|
| 1 | `O1×R1` | Organization 范围 | 查看 Organization/Role/Employee/Team 目录与组织概览（03 `ORG-002`、`EMP-005`） | 03 | `NOT_FROZEN(03)` | **允许（授权范围内）** | 读取类默认允许；§0.3 范围前提；§0.2 R4 只读基线 |
| 2 | `O1×R2` | Organization 范围 | 查看 Organization/Role/Employee/Team 目录与组织概览（03 `ORG-002`、`EMP-005`） | 03 | `NOT_FROZEN(03)` | **允许（授权范围内）** | 读取类默认允许；§0.3 范围前提；§0.2 R4 只读基线 |
| 3 | `O1×R3` | Organization 范围 | 查看 Organization/Role/Employee/Team 目录与组织概览（03 `ORG-002`、`EMP-005`） | 03 | `NOT_FROZEN(03)` | **允许（授权范围内）** | 读取类默认允许；§0.3 范围前提；§0.2 R4 只读基线 |
| 4 | `O1×R4` | Organization 范围 | 查看 Organization/Role/Employee/Team 目录与组织概览（03 `ORG-002`、`EMP-005`） | 03 | `NOT_FROZEN(03)` | **允许（只读，受限引用）** | 读取类默认允许；§0.3 范围前提；§0.2 R4 只读基线 |
| 5 | `O2×R1` | Organization 范围 | 创建/编辑 Organization 默认策略与 Role/Employee/Team 定义草稿（03 `ORG-001/ROLE-001/EMP-001/TEAM-001`；11 `SET-REQ-001`） | 03/11 | `NOT_FROZEN(03/11)` | **允许（受 §2 SoD 约束）** | 组织级定义与配置归 R1；R2/R3 默认拒绝；XDR-20 策略归 11、资格归 03 |
| 6 | `O2×R2` | Organization 范围 | 创建/编辑 Organization 默认策略与 Role/Employee/Team 定义草稿（03 `ORG-001/ROLE-001/EMP-001/TEAM-001`；11 `SET-REQ-001`） | 03/11 | `NOT_FROZEN(03/11)` | **禁止** | 组织级定义与配置归 R1；R2/R3 默认拒绝；XDR-20 策略归 11、资格归 03 |
| 7 | `O2×R3` | Organization 范围 | 创建/编辑 Organization 默认策略与 Role/Employee/Team 定义草稿（03 `ORG-001/ROLE-001/EMP-001/TEAM-001`；11 `SET-REQ-001`） | 03 | `NOT_FROZEN(03)` | **禁止** | 组织级定义与配置归 R1；R2/R3 默认拒绝；XDR-20 策略归 11、资格归 03 |
| 8 | `O3×R1` | Organization 范围 | Role/Team 发布与归档（Draft→Published→Archived 不可变）（03 `ORG-REQ-006`；`XDR-16`） | 03 | `NOT_FROZEN(03)` | **允许（受 §2 SoD 约束）** | 发布/归档为组织级不可逆动作，仅 R1；XDR-16 版本不可变 |
| 9 | `O3×R2` | Organization 范围 | Role/Team 发布与归档（Draft→Published→Archived 不可变）（03 `ORG-REQ-006`；`XDR-16`） | 03 | `NOT_FROZEN(03)` | **禁止** | 发布/归档为组织级不可逆动作，仅 R1；XDR-16 版本不可变 |
| 10 | `O4×R1` | Organization 范围 | Human Member 邀请/停用/人类权限授予与变更（03 `ORG-003`；`XDR-20`） | 03 | `NOT_FROZEN(03)` | **允许（受 §2 SoD 约束；不得越权授予）** | XDR-20 03 持 Human Member 授予；S1-7 SoD；R2 仅项目范围 |
| 11 | `O4×R2` | Organization 范围 | Human Member 邀请/停用/人类权限授予与变更（03 `ORG-003`；`XDR-20`） | 03 | `NOT_FROZEN(03)（仅项目范围）` | **允许（仅项目范围；不得授予高于自身角色）** | XDR-20 03 持 Human Member 授予；S1-7 SoD；R2 仅项目范围 |
| 12 | `O5×R1` | Organization 范围 | 组织级 Permission/Execution Policy 配置、发布与回滚（11 `SET-003`、`SET-REQ-004:114/005`；`XDR-20`） | 11 | `NOT_FROZEN(11)（受 §2 SoD 约束）` | **允许（受 §2 SoD 约束）** | XDR-07 SoD（策略配置人 ≠ 审批人 ≠ 发起人）；组织级策略归 R1 |
| 13 | `O5×R2` | Organization 范围 | 组织级 Permission/Execution Policy 配置、发布与回滚（11 `SET-003`、`SET-REQ-004:114/005`；`XDR-20`） | 11 | `NOT_FROZEN(11)（项目范围）` | **禁止** | XDR-07 SoD（策略配置人 ≠ 审批人 ≠ 发起人）；组织级策略归 R1 |
| 14 | `O6×R1` | Organization 范围 | 审计配置、保留策略配置与备份/恢复演练（11 `SET-005`、`SET-REQ-010:120/014/016`；`XDR-15`） | 11 | `NOT_FROZEN(11)` | **允许（受 §2 SoD 约束）** | XDR-15 审计/保留/备份属组织治理动作，仅 R1；E2E:76 演练证据 |
| 15 | `O6×R2` | Organization 范围 | 审计配置、保留策略配置与备份/恢复演练（11 `SET-005`、`SET-REQ-010:120/014/016`；`XDR-15`） | 11 | `NOT_FROZEN(11)` | **禁止** | XDR-15 审计/保留/备份属组织治理动作，仅 R1；E2E:76 演练证据 |
| 16 | `O7×R1` | Organization 范围 | 合规审计与日志/诊断包查看导出（11 `SET-007`、`SET-REQ-007:117/009`） | 11 | `NOT_FROZEN(11)` | **允许** | 读取与导出分离：合规审计仅 R1；R2 限项目并留痕；R3 诊断包需审批 |
| 17 | `O7×R2` | Organization 范围 | 合规审计与日志/诊断包查看导出（11 `SET-007`、`SET-REQ-007:117/009`） | 11 | `NOT_FROZEN(11)` | **允许（仅项目范围，留审计）** | 读取与导出分离：合规审计仅 R1；R2 限项目并留痕；R3 诊断包需审批 |
| 18 | `O7×R3` | Organization 范围 | 合规审计与日志/诊断包查看导出（11 `SET-007`、`SET-REQ-007:117/009`） | 11 | `NOT_FROZEN(11)（诊断包待冻结；合规审计禁止）` | **需审批（仅诊断包；合规审计禁止）** | 读取与导出分离：合规审计仅 R1；R2 限项目并留痕；R3 诊断包需审批 |
| 19 | `P3×R1` | Project 范围 | 项目级 Human Member 授予与项目角色分配（03 `ORG-003`；`XDR-20`） | 03 | `NOT_FROZEN(03)` | **允许（受 §2 SoD）** | XDR-20 03 持授予；R2 仅本项目且不得扩权 |
| 20 | `P3×R2` | Project 范围 | 项目级 Human Member 授予与项目角色分配（03 `ORG-003`；`XDR-20`） | 03 | `NOT_FROZEN(03)` | **允许（本项目；不得授予高于自身角色）** | XDR-20 03 持授予；R2 仅本项目且不得扩权 |
| 21 | `P5×R1` | Project 范围 | Workflow Template 创建/编辑/发布/归档（模板策略随版本快照冻结）（05 `WF-001`、`WF-002`、`WF-008`；`XDR-11`） | 05 | `NOT_FROZEN(05)` | **允许（受 §2 SoD）** | XDR-11 模板策略归 05；R1/R2 可建改发布，R3 默认拒绝 |
| 22 | `P5×R2` | Project 范围 | Workflow Template 创建/编辑/发布/归档（模板策略随版本快照冻结）（05 `WF-001`、`WF-002`、`WF-008`；`XDR-11`） | 05 | `NOT_FROZEN(05)` | **允许（授权项目范围，受 §2 SoD）** | XDR-11 模板策略归 05；R1/R2 可建改发布，R3 默认拒绝 |
| 23 | `P5×R3` | Project 范围 | Workflow Template 创建/编辑/发布/归档（模板策略随版本快照冻结）（05 `WF-001`、`WF-002`、`WF-008`；`XDR-11`） | 05 | `NOT_FROZEN(05)` | **禁止** | XDR-11 模板策略归 05；R1/R2 可建改发布，R3 默认拒绝 |
| 24 | `P6×R1` | Project 范围 | 通知设置（Notification Preference 分类开关/免打扰/汇总/审批升级）（11 `SET-004`、`SET-REQ-006:116/013`；`XDR-20`） | 11 | `NOT_FROZEN(11)` | **允许（组织级）** | XDR-20 通知偏好归自身；组织级 R1、项目级 R2 |
| 25 | `P6×R2` | Project 范围 | 通知设置（Notification Preference 分类开关/免打扰/汇总/审批升级）（11 `SET-004`、`SET-REQ-006:116/013`；`XDR-20`） | 11 | `NOT_FROZEN(11)` | **允许（仅项目范围）** | XDR-20 通知偏好归自身；组织级 R1、项目级 R2 |
| 26 | `P6×R3` | Project 范围 | 通知设置（Notification Preference 分类开关/免打扰/汇总/审批升级）（11 `SET-004`、`SET-REQ-006:116/013`；`XDR-20`） | 11 | `NOT_FROZEN(11)（仅自身偏好）` | **允许（仅自身偏好）** | XDR-20 通知偏好归自身；组织级 R1、项目级 R2 |
| 27 | `P6×R4` | Project 范围 | 通知设置（Notification Preference 分类开关/免打扰/汇总/审批升级）（11 `SET-004`、`SET-REQ-006:116/013`；`XDR-20`） | 11 | `NOT_FROZEN(11)（仅自身偏好）` | **允许（仅自身偏好）** | XDR-20 通知偏好归自身；组织级 R1、项目级 R2 |
| 28 | `W1×R1` | Work Item 范围 | 创建 Work Item 草稿与编辑/版本修订（02 `WORK-010`、`WORK-022`） | 02 | `NOT_FROZEN(02)` | **允许** | 读取/编辑草稿属授权范围内基本协作；R4 只读基线禁止 |
| 29 | `W1×R2` | Work Item 范围 | 创建 Work Item 草稿与编辑/版本修订（02 `WORK-010`、`WORK-022`） | 02 | `NOT_FROZEN(02)` | **允许（本项目）** | 读取/编辑草稿属授权范围内基本协作；R4 只读基线禁止 |
| 30 | `W1×R3` | Work Item 范围 | 创建 Work Item 草稿与编辑/版本修订（02 `WORK-010`、`WORK-022`） | 02 | `NOT_FROZEN(02)` | **允许（授权范围内）** | 读取/编辑草稿属授权范围内基本协作；R4 只读基线禁止 |
| 31 | `W2×R1` | Work Item 范围 | 确认 Work Item 执行方案（Revision + Team/Workflow Snapshot + Execution Plan；不建 Run/Session）（02 `WORK-018/019/020/021`；`S0-3`） | 02 | `NOT_FROZEN(02)` | **允许（受 §2 SoD）** | S0-3 时序链；确认执行方案为管理动作，R3 默认拒绝 |
| 32 | `W2×R2` | Work Item 范围 | 确认 Work Item 执行方案（Revision + Team/Workflow Snapshot + Execution Plan；不建 Run/Session）（02 `WORK-018/019/020/021`；`S0-3`） | 02 | `NOT_FROZEN(02)` | **允许（本项目，受 §2 SoD）** | S0-3 时序链；确认执行方案为管理动作，R3 默认拒绝 |
| 33 | `W2×R3` | Work Item 范围 | 确认 Work Item 执行方案（Revision + Team/Workflow Snapshot + Execution Plan；不建 Run/Session）（02 `WORK-018/019/020/021`；`S0-3`） | 02 | `NOT_FROZEN(02)` | **禁止** | S0-3 时序链；确认执行方案为管理动作，R3 默认拒绝 |
| 34 | `W3×R1` | Work Item 范围 | Work Item / Work Task 状态更新与 Board 迁移（Claim 业务状态、main Completed 同步）（02 `WORK-005`、`TASK-003`；08 `WS-GIT-007`；`XDR-05/18`） | 02 | `NOT_FROZEN(02)` | **允许** | XDR-05 Claimed 仅由远端 main 推送权威同步；XDR-18 三态禁止人工改；R3 不授看板迁移 |
| 35 | `W3×R2` | Work Item 范围 | Work Item / Work Task 状态更新与 Board 迁移（Claim 业务状态、main Completed 同步）（02 `WORK-005`、`TASK-003`；08 `WS-GIT-007`；`XDR-05/18`） | 02 | `NOT_FROZEN(02)` | **允许（本项目）** | XDR-05 Claimed 仅由远端 main 推送权威同步；XDR-18 三态禁止人工改；R3 不授看板迁移 |
| 36 | `W3×R3` | Work Item 范围 | Work Item / Work Task 状态更新与 Board 迁移（Claim 业务状态、main Completed 同步）（02 `WORK-005`、`TASK-003`；08 `WS-GIT-007`；`XDR-05/18`） | 02 | `NOT_FROZEN(02)` | **禁止** | XDR-05 Claimed 仅由远端 main 推送权威同步；XDR-18 三态禁止人工改；R3 不授看板迁移 |
| 37 | `W4×R1` | Work Item 范围 | 显式启动 Execution Plan 创建 Workflow Run（06 `WFR-001` 移交；`S0-3`） | 06 | `NOT_FROZEN(06)` | **允许** | XDR-04 Run 归 06；启动 Run 属编排管理动作 |
| 38 | `W4×R2` | Work Item 范围 | 显式启动 Execution Plan 创建 Workflow Run（06 `WFR-001` 移交；`S0-3`） | 06 | `NOT_FROZEN(06)` | **允许（本项目）** | XDR-04 Run 归 06；启动 Run 属编排管理动作 |
| 39 | `W4×R3` | Work Item 范围 | 显式启动 Execution Plan 创建 Workflow Run（06 `WFR-001` 移交；`S0-3`） | 06 | `NOT_FROZEN(06)` | **禁止** | XDR-04 Run 归 06；启动 Run 属编排管理动作 |
| 40 | `W5×R1` | Work Item 范围 | Assignment 发起与锁定（Preflight Passed → Assignment Locked → `attemptId+fenceToken`；06 生成不可变权限快照）（06 `ASN-001–009`；`XDR-12/19/20`） | 06/11 | `NOT_FROZEN(06/11)（受 §2 SoD 约束）` | **允许（受 §2 SoD）** | XDR-07/20、S1-7 SoD；XDR-19 06 在 Node Run Ready 后建 Assignment |
| 41 | `W5×R2` | Work Item 范围 | Assignment 发起与锁定（Preflight Passed → Assignment Locked → `attemptId+fenceToken`；06 生成不可变权限快照）（06 `ASN-001–009`；`XDR-12/19/20`） | 06/11 | `NOT_FROZEN(06/11)（受 §2 SoD 约束）` | **允许（本项目，受 §2 SoD）** | XDR-07/20、S1-7 SoD；XDR-19 06 在 Node Run Ready 后建 Assignment |
| 42 | `W5×R3` | Work Item 范围 | Assignment 发起与锁定（Preflight Passed → Assignment Locked → `attemptId+fenceToken`；06 生成不可变权限快照）（06 `ASN-001–009`；`XDR-12/19/20`） | 06/11 | `NOT_FROZEN(06/11)（受 §2 SoD 约束）` | **禁止** | XDR-07/20、S1-7 SoD；XDR-19 06 在 Node Run Ready 后建 Assignment |
| 43 | `W6×R1` | Work Item 范围 | Assignment 重新分配（建新 Assignment + Fence 旧 Attempt；停用员工不得新建后续 Assignment）（06 `ASN-010`；`S0-3`、`XDR-16`） | 06 | `NOT_FROZEN(06)` | **允许** | XDR-16 停用员工约束；重新分配为管理动作 |
| 44 | `W6×R2` | Work Item 范围 | Assignment 重新分配（建新 Assignment + Fence 旧 Attempt；停用员工不得新建后续 Assignment）（06 `ASN-010`；`S0-3`、`XDR-16`） | 06 | `NOT_FROZEN(06)` | **允许（本项目）** | XDR-16 停用员工约束；重新分配为管理动作 |
| 45 | `W6×R3` | Work Item 范围 | Assignment 重新分配（建新 Assignment + Fence 旧 Attempt；停用员工不得新建后续 Assignment）（06 `ASN-010`；`S0-3`、`XDR-16`） | 06 | `NOT_FROZEN(06)` | **禁止** | XDR-16 停用员工约束；重新分配为管理动作 |
| 46 | `W7×R1` | Work Item 范围 | Decision Gate 审批（代码/架构/权限/高风险命令/最终交付五类场景，P0 单级 Gate，超时保持阻塞）（07 `GATE-001–004`；`XDR-13`） | 07 | `NOT_FROZEN(07)（须满足 §2 SoD）` | **允许（须满足 §2 SoD）** | XDR-13 07 持 DecisionGate/ApprovalRecord；S1-7 SoD 禁止自审自批；P0 单级 Gate |
| 47 | `W7×R2` | Work Item 范围 | Decision Gate 审批（代码/架构/权限/高风险命令/最终交付五类场景，P0 单级 Gate，超时保持阻塞）（07 `GATE-001–004`；`XDR-13`） | 07 | `NOT_FROZEN(07)（须满足 §2 SoD）` | **允许（须满足 §2 SoD）** | XDR-13 07 持 DecisionGate/ApprovalRecord；S1-7 SoD 禁止自审自批；P0 单级 Gate |
| 48 | `W7×R3` | Work Item 范围 | Decision Gate 审批（代码/架构/权限/高风险命令/最终交付五类场景，P0 单级 Gate，超时保持阻塞）（07 `GATE-001–004`；`XDR-13`） | 07 | `NOT_FROZEN(07)（须满足 §2 SoD，禁止自审自批）` | **允许（须满足 §2 SoD；禁止自审自批）** | XDR-13 07 持 DecisionGate/ApprovalRecord；S1-7 SoD 禁止自审自批；P0 单级 Gate |
| 49 | `W8×R1` | Work Item 范围 | Business Acceptance 人类签收（Accept/Reject/Request Changes；Waive 不豁免）（09 `QLT-009`、§6.8:130–136；`XDR-14/18`） | 09 | `NOT_FROZEN(09)（必须由授权人类签收）` | **允许（须为授权签收人，不得签收自身交付）** | S0-4 必须授权人类签收；XDR-14 Waive 不豁免；不得签收自身交付 |
| 50 | `W8×R2` | Work Item 范围 | Business Acceptance 人类签收（Accept/Reject/Request Changes；Waive 不豁免）（09 `QLT-009`、§6.8:130–136；`XDR-14/18`） | 09 | `NOT_FROZEN(09)（必须由授权人类签收）` | **允许（须为授权签收人，不得签收自身交付）** | S0-4 必须授权人类签收；XDR-14 Waive 不豁免；不得签收自身交付 |
| 51 | `W8×R3` | Work Item 范围 | Business Acceptance 人类签收（Accept/Reject/Request Changes；Waive 不豁免）（09 `QLT-009`、§6.8:130–136；`XDR-14/18`） | 09 | `NOT_FROZEN(09)（不得签收自身交付）` | **允许（须为授权验收人，不得签收自身交付）** | S0-4 必须授权人类签收；XDR-14 Waive 不豁免；不得签收自身交付 |
| 52 | `T1×R1` | Runtime 范围 | 本机 CLI Discovery、扫描/禁用/启用与 Runtime 健康检查（04 `DISC-001–008`、`RUN-001–004`、`RT-REQ-007`） | 04 | `NOT_FROZEN(04)` | **允许** | 04 §4.6 无角色矩阵，按默认拒绝；本机资源管理归 R1、R2 限授权范围 |
| 53 | `T1×R2` | Runtime 范围 | 本机 CLI Discovery、扫描/禁用/启用与 Runtime 健康检查（04 `DISC-001–008`、`RUN-001–004`、`RT-REQ-007`） | 04 | `NOT_FROZEN(04)` | **允许（本机授权范围）** | 04 §4.6 无角色矩阵，按默认拒绝；本机资源管理归 R1、R2 限授权范围 |
| 54 | `T1×R3` | Runtime 范围 | 本机 CLI Discovery、扫描/禁用/启用与 Runtime 健康检查（04 `DISC-001–008`、`RUN-001–004`、`RT-REQ-007`） | 04 | `NOT_FROZEN(04)` | **禁止** | 04 §4.6 无角色矩阵，按默认拒绝；本机资源管理归 R1、R2 限授权范围 |
| 55 | `T2×R1` | Runtime 范围 | Runtime Policy（设备约束）配置与策略下发至 Runtime Gateway（11 `SET-REQ-001`；`XDR-20`） | 11 | `NOT_FROZEN(11)` | **允许（受 §2 SoD）** | XDR-20 04 唯一执行判定；设备策略属组织级配置（R1） |
| 56 | `T2×R2` | Runtime 范围 | Runtime Policy（设备约束）配置与策略下发至 Runtime Gateway（11 `SET-REQ-001`；`XDR-20`） | 11 | `NOT_FROZEN(11)` | **禁止** | XDR-20 04 唯一执行判定；设备策略属组织级配置（R1） |
| 57 | `T3×R1` | Runtime 范围 | Attempt 中断与恢复（Interrupt/Cancel、Pause Dispatch、Reconstructed/Resume，需 termination proof）（06 `SES-008–012`；`XDR-12`） | 06 | `NOT_FROZEN(06)` | **允许** | XDR-12、S0-3；中断/恢复为执行编排动作（R1/R2） |
| 58 | `T3×R2` | Runtime 范围 | Attempt 中断与恢复（Interrupt/Cancel、Pause Dispatch、Reconstructed/Resume，需 termination proof）（06 `SES-008–012`；`XDR-12`） | 06 | `NOT_FROZEN(06)` | **允许（本项目）** | XDR-12、S0-3；中断/恢复为执行编排动作（R1/R2） |
| 59 | `T3×R3` | Runtime 范围 | Attempt 中断与恢复（Interrupt/Cancel、Pause Dispatch、Reconstructed/Resume，需 termination proof）（06 `SES-008–012`；`XDR-12`） | 06 | `NOT_FROZEN(06)` | **禁止** | XDR-12、S0-3；中断/恢复为执行编排动作（R1/R2） |
| 60 | `T6×R1` | Runtime 范围 | 诊断包/日志查看导出（脱敏、排除私有推理与未授权文件内容）（11 `SET-REQ-009:119/014`） | 11 | `NOT_FROZEN(11)` | **允许** | SET-REQ-009 脱敏导出；R1 直用，R2 限项目留痕，R3 需审批 |
| 61 | `T6×R2` | Runtime 范围 | 诊断包/日志查看导出（脱敏、排除私有推理与未授权文件内容）（11 `SET-REQ-009:119/014`） | 11 | `NOT_FROZEN(11)` | **允许（仅项目范围，脱敏留痕）** | SET-REQ-009 脱敏导出；R1 直用，R2 限项目留痕，R3 需审批 |
| 62 | `T6×R3` | Runtime 范围 | 诊断包/日志查看导出（脱敏、排除私有推理与未授权文件内容）（11 `SET-REQ-009:119/014`） | 11 | `NOT_FROZEN(11)` | **需审批（仅诊断包）** | SET-REQ-009 脱敏导出；R1 直用，R2 限项目留痕，R3 需审批 |
| 63 | `K1×R1` | Knowledge 范围 | 查看知识目录/详情/基础检索（仅已发布、权限范围内）（10 `KN-REQ-001:105/003:107/005`；`XDR-15`） | 10 | `NOT_FROZEN(10)` | **允许（授权范围内）** | XDR-15；仅已发布、权限范围内；R4 只读受限引用 |
| 64 | `K1×R2` | Knowledge 范围 | 查看知识目录/详情/基础检索（仅已发布、权限范围内）（10 `KN-REQ-001:105/003:107/005`；`XDR-15`） | 10 | `NOT_FROZEN(10)` | **允许（授权范围内）** | XDR-15；仅已发布、权限范围内；R4 只读受限引用 |
| 65 | `K1×R3` | Knowledge 范围 | 查看知识目录/详情/基础检索（仅已发布、权限范围内）（10 `KN-REQ-001:105/003:107/005`；`XDR-15`） | 10 | `NOT_FROZEN(10)` | **允许（授权范围内）** | XDR-15；仅已发布、权限范围内；R4 只读受限引用 |
| 66 | `K1×R4` | Knowledge 范围 | 查看知识目录/详情/基础检索（仅已发布、权限范围内）（10 `KN-REQ-001:105/003:107/005`；`XDR-15`） | 10 | `NOT_FROZEN(10)（受限引用）` | **允许（只读，受限引用）** | XDR-15；仅已发布、权限范围内；R4 只读受限引用 |
| 67 | `K2×R1` | Knowledge 范围 | 创建知识候选 / 编辑草稿 / 打标签（正式决策与普通聊天隔离）（10 `KN-REQ-002:106/005`） | 10 | `NOT_FROZEN(10)` | **允许** | XDR-24 正式决策归 10；候选/草稿为授权协作动作 |
| 68 | `K2×R2` | Knowledge 范围 | 创建知识候选 / 编辑草稿 / 打标签（正式决策与普通聊天隔离）（10 `KN-REQ-002:106/005`） | 10 | `NOT_FROZEN(10)` | **允许（本项目）** | XDR-24 正式决策归 10；候选/草稿为授权协作动作 |
| 69 | `K2×R3` | Knowledge 范围 | 创建知识候选 / 编辑草稿 / 打标签（正式决策与普通聊天隔离）（10 `KN-REQ-002:106/005`） | 10 | `NOT_FROZEN(10)` | **允许（授权范围内）** | XDR-24 正式决策归 10；候选/草稿为授权协作动作 |
| 70 | `K3×R1` | Knowledge 范围 | 审核 / 发布 Knowledge Version（六态审核发布，填 07 `approvalRecordId` 作 Source Reference）（10 `KN-REQ-005`；`XDR-24`） | 10 | `NOT_FROZEN(10)` | **允许（受 §2 SoD）** | XDR-24；S1-8 审核发布须非作者（SoD）；R3 仅指定审核人 |
| 71 | `K3×R2` | Knowledge 范围 | 审核 / 发布 Knowledge Version（六态审核发布，填 07 `approvalRecordId` 作 Source Reference）（10 `KN-REQ-005`；`XDR-24`） | 10 | `NOT_FROZEN(10)` | **允许（受 §2 SoD）** | XDR-24；S1-8 审核发布须非作者（SoD）；R3 仅指定审核人 |
| 72 | `K3×R3` | Knowledge 范围 | 审核 / 发布 Knowledge Version（六态审核发布，填 07 `approvalRecordId` 作 Source Reference）（10 `KN-REQ-005`；`XDR-24`） | 10 | `NOT_FROZEN(10)（Reviewer 边界待定）` | **允许（须为 10 指定审核人且非作者）** | XDR-24；S1-8 审核发布须非作者（SoD）；R3 仅指定审核人 |
| 73 | `K4×R1` | Knowledge 范围 | 标记过期/替代/归档与硬删除（10 `KN-REQ-005`） | 10 | `NOT_FROZEN(10)` | **允许** | 10 持知识生命周期；硬删除受保留策略与审计约束 |
| 74 | `K4×R2` | Knowledge 范围 | 标记过期/替代/归档与硬删除（10 `KN-REQ-005`） | 10 | `NOT_FROZEN(10)` | **允许（本项目；硬删除受保留策略约束）** | 10 持知识生命周期；硬删除受保留策略与审计约束 |
| 75 | `K5×R1` | Knowledge 范围 | 跨项目引用 / 共享知识与 `RetrieveKnowledge` 门控（I11）（10 `KN-REQ-004`；`XDR-15`） | 10 | `NOT_FROZEN(10)` | **允许（受策略门控）** | XDR-15；跨项目共享为高风险动作，R2 需授权审批 |
| 76 | `K5×R2` | Knowledge 范围 | 跨项目引用 / 共享知识与 `RetrieveKnowledge` 门控（I11）（10 `KN-REQ-004`；`XDR-15`） | 10 | `NOT_FROZEN(10)（需授权）` | **需审批（跨项目共享需授权）** | XDR-15；跨项目共享为高风险动作，R2 需授权审批 |
| 77 | `K6×R1` | Knowledge 范围 | 质量证据 Artifact 与 Knowledge Entry 引用权限（10 持全局目录、09 持质量证据登记）（`XDR-24`；09 `ART-003`；10 `KN-REQ-003`） | 10/09 | `NOT_FROZEN(10/09)` | **允许** | XDR-24 Artifact 权限来自 Assignment 快照；受限引用 |
| 78 | `K6×R2` | Knowledge 范围 | 质量证据 Artifact 与 Knowledge Entry 引用权限（10 持全局目录、09 持质量证据登记）（`XDR-24`；09 `ART-003`；10 `KN-REQ-003`） | 10/09 | `NOT_FROZEN(10/09)` | **允许（授权范围内）** | XDR-24 Artifact 权限来自 Assignment 快照；受限引用 |
| 79 | `K6×R3` | Knowledge 范围 | 质量证据 Artifact 与 Knowledge Entry 引用权限（10 持全局目录、09 持质量证据登记）（`XDR-24`；09 `ART-003`；10 `KN-REQ-003`） | 09 | `NOT_FROZEN(09)` | **允许（授权范围内，遵循 Assignment 快照）** | XDR-24 Artifact 权限来自 Assignment 快照；受限引用 |

> 说明：以上为逐格建议裁决，未签署前 79 格维持 `NOT_FROZEN`，对应实现不得开工（任务「约束」）。签署后由 03/04/05/06/07/09/10/11 各责任模块同步回写《权限矩阵》§1 与 §8.2。

## 4. 28 条状态转换（NF-01～NF-28）+ SM-49 裁决（建议）

### 4.1 汇总

| 建议裁决 | 条数 | 说明 |
|-|-|-|
| 冻结（含 2 条附条件阈值/参数） | 9 | 补齐守卫后冻结合法转换；阈值/参数未定者保持 NOT_FROZEN 引用性能/策略口径 |
| 废弃 | 4 | 与 XDR-12/18 或追加历史不可覆盖冲突，永久禁止 |
| 延后 | 15 | 非 MVP 路径，保持禁止/NOT_FROZEN，不进 MVP 通过率 |
| **合计** | **28** | — |

### 4.2 逐条裁决表

| 编号 | 状态机 | 转换 | 责任 | 建议裁决 | 守卫 / 说明 |
|-|-|-|-|-|-|
| NF-01 | SM-05 | `Unknown` → `ReconcileThenResume` → 恢复态 | 06 | **冻结** | 补齐守卫：必须先完成对账；对账确认 Attempt 有效且 Host 存活 → `Running`，否则 → `Needs Reconcile`；禁止未对账直接恢复运行 |
| NF-02 | SM-06 | `Interrupted/Recovering` → 归并 → 12 态之一 | 06 | **冻结** | 定义归并规则：重建/恢复成功 → `Running`（新 Attempt 链接旧 Attempt）；无法判定 → `Needs Reconcile`；终止/超时 → `Failed`/`Cancelled` |
| NF-03 | SM-07 | `Released` → `ReopenAssignment` → `Prepared` | 06 | **延后** | 已释放 Assignment 为终态；重新执行须新建 Assignment（不重开旧记录）；MVP 保持禁止 |
| NF-04 | SM-08 | `Unknown` → `DirectResumeToRunning` → `Running` | 06 | **废弃** | 与「先对账再恢复」原则冲突（NF-01）；**永久禁止直跃** |
| NF-05 | SM-09 | `Lost/Needs Reconcile` → `reconstructing` 入/出转换与 `Lost` 判定阈值 | 06/04 | **冻结（转换定义；阈值待性能口径）** | 冻结 `reconstructing` 进出转换；`Lost` 判定阈值属性能指标，保持 `NOT_FROZEN` 待 XDR-23 性能基线实测回填，不编造数值 |
| NF-06 | SM-10 | `Lost` → `ReactivateSameProviderSession` → `Active` | 06/04 | **废弃** | XDR-12：换 CLI/Host 须新建 Provider Binding；**禁止复用原 Provider Session ID** |
| NF-07 | SM-11 | `Disabled` → `ReEnableResource` → 恢复态 | 04 | **冻结** | 目标态定为 `Identified`；重新探测/实测通过后按既有转换进入 `Verified`；恢复不沿用禁用前的能力结论 |
| NF-08 | SM-11 | `Needs Auth` → `AuthCompleted` → `Identified/Verified` | 04 | **冻结** | 认证成功 → `Identified`；能力探测/实测通过 → `Verified`；`auto-probe` 不得直接置 `Verified` |
| NF-09 | SM-12 | `Degraded` → `HealthRecoveredToOnline` → `Online` | 04 | **冻结（阈值待性能口径）** | 转换成立；恢复判定阈值引用性能口径（XDR-23），未实测前维持 `NOT_FROZEN` |
| NF-10 | SM-14 | `failed` → `RetryBackoffPolicy` → `needs-retry`/`delivered` | 07 | **冻结** | 退避与重试上限作为可配置策略参数，默认值随 11 策略口径冻结（最晚 I6 前）；参数未定前不写死数值 |
| NF-11 | SM-14 | `responded/closed` → `RedeliverClosed` → `delivered` | 07 | **延后** | 已关闭/已响应 Delivery 重投不属 MVP；保持禁止 |
| NF-12 | SM-15 | `关闭` → `ReopenInboxItem` → `待处理` | 07 | **延后** | Inbox 关闭后重开不属 MVP；以新消息恢复沟通 |
| NF-13 | SM-17 | `Rejected/ChangesRequested` → `RestartHandoff` → `Draft` | 07 | **延后** | 不重开旧 Handoff；以新建 Handoff 发起 |
| NF-14 | SM-18 | `Timed Out` → `EscalateGate` → `Escalated` | 07 | **延后** | 多级审批链 / 策略版本化属 P1/I9+（XDR-13）；MVP 不提供升级路径 |
| NF-15 | SM-20 | `cleaned` → `ClaimSameTaskAgain` → `unclaimed` | 08 | **延后** | `cleaned` 为终态；返工/重做新建任务，不重领同一任务 |
| NF-16 | SM-21 | `orphaned` → `TakeOverOrphan` → `ready` | 08 | **延后** | 接管守卫未定义，MVP 不提供；保持禁止，人工新建 Worktree 收口 |
| NF-17 | SM-24 | `Rejected` → `DirectApproveSameContext` → `Approved` | 09 | **废弃** | 追加历史禁止覆盖；须新 Context/版本重新审查（**禁止直接改判**） |
| NF-18 | SM-28 | `Closed` → `ReopenClosedDefect` → `Reopened` | 09 | **延后** | Closed 保持终态；新缺陷引用原缺陷 |
| NF-19 | SM-29 | `Max Rounds Exceeded` → `RestartAfterHumanWaiver` → 新 Cycle | 09 | **冻结** | S2-10 / XDR-14：须 R1（或经书面授权的 R2）人类显式 Waive，四字段 `reason/shaRange/expiresAt/riskOwner` 缺一拒绝；豁免开启新 Rework Cycle 并留审计 |
| NF-20 | SM-30 | `Rejected` → `DirectApproveSameRecord` → `Approved` | 09 | **废弃** | 同一签收记录禁止直接改判；须新建签收记录 |
| NF-21 | SM-31 | `delivered` → `ReopenDeliveredWorkItem` → 活动态 | 02 | **延后** | 已交付 Work Item 重开不属 MVP |
| NF-22 | SM-32 | `creating_session` → `RollbackToAssignment` → `assignment_prepared` | 02/06 | **冻结** | 会话创建失败回退 `Prepared`，不得生成 Attempt；失败原因留审计 |
| NF-23 | SM-33/34 | `Archived` → `RestoreToDraft` → `Draft` | 03 | **延后** | XDR-16 版本不可变；恢复须新建版本 |
| NF-24 | SM-38 | `Archived` → `RestoreOrganization` → `Active` | 03 | **延后** | 原文明确「待定」；不入 MVP |
| NF-25 | SM-40 | `Archived` → `RestoreWorkflowDraft` → `Draft` | 05 | **延后** | `Published` 为终态；归档恢复以新版本替代，不重开归档对象 |
| NF-26 | SM-41 | `已归档`/`已替代` → `RollbackToDraftOrPublished` → 回转 | 10 | **延后** | 不提供回转；重新发布新版本 |
| NF-27 | SM-43 | `Invalid` → `RestoreSource` → `Active` | 10 | **延后** | 失效来源恢复不属 MVP |
| NF-28 | SM-45 | `Deprecated/Archived` → `ReactivatePolicy` → `Active` | 11 | **延后** | 停用策略重新激活不属 MVP；以新版本发布替代 |

### 4.3 SM-49（01 `WorkspaceLayout` 整对象）

- 现状：《状态机》§3.12 SM-49 整对象 `NOT_FROZEN`（字段白名单、状态枚举、转换表均未定义；仅 XDR-01/20 冻结「01 持实例、本地按 `userId + organizationId + scope` 持久化、不含业务执行状态字段、关闭 Tab 不终止 Session」）。
- **建议裁决：延后（冻结前置条件）**——由 01 在 **I1 开工前**提交 `WorkspaceLayout` 字段白名单、`schemaVersion` 迁移策略、坏 Tab/失效引用降级与转换表，经同一冻结评审签署后生效；**未签署前 I1 对应实现不得开工**（与任务约束一致）。
- 本记录不编造 SM-49 状态行（遵循《状态机》§0.1）。

## 5. 05/06 逐 P0 用例缺口登记

### 5.1 方法

以《需求追踪矩阵》§3.2 登记的权威 P0（剔除历史别名）为分母，对照 11 份 PRD §6.2 可执行用例表逐条文本匹配；只统计「能被用例明确引用」的覆盖，聚合/间接引用不视为逐条覆盖。

### 5.2 05 Workflow（P0 18 条；现有用例 6 条：`EC-B1`–`EC-B6`）

| 需求 ID | 现状 | 建议 |
|-|-|-|
| `WF-001` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-002` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-003` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-004` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-005` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-006` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-007` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-008` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-009` | 仅聚合/间接引用（EC-B1「WF-001–009 快照只读」、EC-B5「合并后 P0」），无独立逐条断言 | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-011` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-012` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-013` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-014` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-015` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-016` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-017` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-018` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |
| `WF-REQ-020` | **无用例引用**（§6.2 6 条用例均未提及） | 由 05 按 EC-B5 的合并方式补逐条可执行用例（含输入、步骤、状态/事件断言、负向分支与 E2E:7） |

> 与《05 Workflow PRD》§6.2 备注一致：「当前 6 条仅覆盖 Blocker 专项；`WF-001–009`、`WF-REQ-001–010` 的全量逐 P0 用例尚待补齐」。本表按权威 ID 口径补齐为 18 条（`WF-001–009` 9 条 + `WF-REQ-011–018`、`WF-REQ-020` 9 条）。`WFR-001–011` 已按 XDR-04 移交 06，不在 05 缺口计数。

### 5.3 06 Agent Execution（权威 P0 46 条；现有用例 47 行：ASN-001–008、SES-001–012、OBS-001–008、EX-REQ-001–011、AT-* 8 条）

| 需求 ID | 现状 | 建议 |
|-|-|-|
| `ASN-009` | **无用例引用**（§6.2 全部用例文本零提及） | 06 补独立用例：Assignment 快照不可变性（CLI Fingerprint/Adapter/能力快照/`policyVersion`/`snapshotHash`）+ 负向（资源变化后旧 Attempt 不受影响） |
| `ASN-010` | **无用例引用**（§6.2 全部用例文本零提及） | 06 补独立用例：执行中暂停/取消/重新分配/补充指令与 termination proof、Fence 旧 Attempt |
| `EX-REQ-013`–`EX-REQ-020`（8 条） | 有 `AT-PLAN-01`→013、`AT-WR-01`→014、`AT-ATT-01`→015、`AT-BIND-01`→016、`AT-EVT-01`→017、`AT-EX-018`→018、`AT-EX-019`→019、`AT-EX-020`→020 的 PROPOSED 用例，但「需求 ID」列写用例自身 ID、未回指 EX-REQ 编号；06 §6.2 备注自认 `WFR-001–011` 移交后「尚未逐项展开用例，属 06 的用例缺口」 | 冻结后（§2 建议）将 8 条 AT 用例的「需求 ID」列回填为 `EX-REQ-013`–`020`，并按逐项 P0 展开（含输入/断言/负向/E2E:7）；在回填前按缺口登记 |

> 口径疑点（移交 I0-08）：06 §6.2 抬头写「覆盖现有 41 条 P0（ASN 10 + SES 12 + OBS 8 + EX-REQ 11）与 PROPOSED 6 条」，实际表内 47 行含 8 条 `AT-*` PROPOSED 用例；且「ASN 10」「OBS 8」含 3 条历史别名（ASN-005/008、OBS-007）。已按权威去重口径重算为：06 权威 P0 46 条（ASN 8 + SES 12 + OBS 7 + EX-REQ 19）。

**缺口合计**：05 = 18 条（逐条用例缺失）；06 = 10 条（2 条零覆盖 + 8 条映射未闭合）。合计 **28 条**。

## 6. 未决项清单

| 编号 | 未决项 | 所属 | 责任 | 解除条件 / 计划 |
|-|-|-|-|-|
| U-01 | §3.1 合计行「新增/改名 112（P0 106 / P1 6）」与逐模块/逐条计数（103 / 9）不一致 | 需求追踪矩阵 §3.1 | 主协调 → I0-08 | I0-08 对齐台账给出修订值并回写 §3.1 |
| U-02 | §5.2 与 06 §6.2 口径：06 抬头「41 条 P0 + PROPOSED 6 条」 vs 实际 47 行/8 条 PROPOSED 用例，且计数含别名 | 06 PRD §6.2 | 06 / I0-08 | I0-08 统一权威去重口径，06 回填用例需求映射列 |
| U-03 | SM-49 `WorkspaceLayout` 整对象未冻结 | 状态机 §3.12 | 01 | I1 开工前提交字段白名单/枚举/转换表并签署 |
| U-04 | 9 条 P1 PROPOSED 延后（`WB-REQ-019/020/021`、`RT-REQ-019/020`、`WF-REQ-019`、`KN-REQ-011/012/013`） | §2.3 | 产品 | MVP 后按 I9–I12 重排 |
| U-05 | 15 条延后状态转换与 4 条废弃转换的文本回写 | 状态机 §3.14 | 主协调 → 状态机维护 | 按 §4.2 建议值回写 §3.14 并标注「延后/废弃」 |
| U-06 | NF-05 Lost 阈值、NF-09 恢复阈值、NF-10 退避参数保持 NOT_FROZEN | 状态机 / 性能口径表 | 06/04/07 + 11 | XDR-23 性能基线实测回填（I0-06 起） |
| U-07 | 05/06 逐 P0 用例缺口 28 条（05=18、06=10） | §5 | 05 / 06 | 各自补充用例并回填需求 ID；未补前对应 P0 不得计通过率 |
| U-08 | 本记录及 79 格权限建议值尚未签署 | §7 | 产品负责人 / 技术负责人 | 在 §7 签署或提出退回项 |

## 7. 签署栏（已签署）

| 角色 | 签署人 | 结论（同意 / 附条件同意 / 退回） | 日期 |
|-|-|-|-|
| 产品负责人 | 薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎，统一授权） | 同意（含建议中的延后 / 废弃项处置） | 2027-01-02 |
| 技术负责人 | 薛帅辉（GitHub `sheldon-xue` / 看板 夜寒花碎，统一授权） | 同意（含建议中的延后 / 废弃项处置；SM-49 于 I1 开工前复核） | 2027-01-02 |

**签署方式与授权依据**：2027-01-02 18:35，项目所有者在 WorkBuddy 会话中明确授权「I0-07 §7 的签署（产品负责人 + 技术负责人）与 05/06 对补齐稿确认通过」，本栏据实记录该授权事实（本项目当前由所有者兼任产品与技术负责人双角色；如后续角色分离，可在本栏追加补签行）。

**签署后状态**：冻结 103 个 ID（新增 P0 93 + 改名 10）、79 格权限（允许 62 / 需审批 3 / 禁止 14）、28 条转换（冻结 9 / 废弃 4 / 延后 15）按本记录建议生效为 MVP 验收基线口径；被冻结项实现状态仍为 `NOT_TESTED`，**产品能力 `PASS = 0`**；延后 9 + 15 条不计入 MVP 通过率并登记责任；SM-49 延后至 I1 开工前复核；05/06 缺口 28 条补齐稿（`docs/reviews/i0-07-gap-cases.md`）已经 05/06 确认通过，`U-07` 解除（PRD §6.2 线上回写待知识库流程执行）。

---

*本记录由 I0-07 执行方（macOS）整理，依据均为飞书知识库 26 篇基线文档与 `docs/` 现有资产；未修改 L0 决策（L0 变更数 0），未新增需求 ID/E2E 编号。*
