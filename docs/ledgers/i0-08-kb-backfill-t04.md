# I0-08 回填子任务 T-04 · 知识库 §6.2「需求 ID」列回填记录

- 日期：2027-01-03｜执行平台：macOS（ROT-4，知识库文本层回填）
- 关联：I0-08 台账未决项 T-04（看板子任务 `rmRq8P`，无依赖队列）；基线见 `docs/ledgers/i0-08-test-ledger.md` §5.5 与 §7
- 执行依据：`docs/process/dual-agent-claim-execution-spec.md` v1.1 §6 永不空转（无依赖队列）；授权基线不涉及需求基线/L0 变更与知识库签署
- 边界：仅改写 9 篇 L1 PRD §6.2 可执行验收场景表的「需求 ID」列文本，不改动需求条目、验收步骤、预期结果、能力状态列；`PASS = 0`、`NOT_TESTED`、文本层口径不变

## 1. 方法

1. `lark-cli docs +fetch --doc-format xml --detail with-ids --scope full` 定位各 PRD §6.2 用例表中目标行的「需求 ID」单元格段落 block（仅匹配表头首列为「用例 ID」的验收场景表，避免与需求条目表同名 ID 混淆）。
2. 逐格执行 `lark-cli docs +update --command block_replace --block-id <单元格段落 block>`，以 `<p><code>新值</code></p>` 精确替换该单元格；不使用整篇 `overwrite`，不改动其它块。
3. 全部写操作后重新 `docs +fetch --doc-format markdown` 回读并与写前全文逐行 diff 校验。

## 2. 涉及文档与版本增量

| 模块 PRD | doc token | revision（前→后） | 改写行数 |
|-|-|-|-|
| 02 Work Center | `XbPzwSzy7iw1PxkAz5PcdLqlnHe` | 14→22 | 8 |
| 03 AI Organization | `DxovwhC8IiuQWzk2C4icZlq9nE6` | 14→21 | 7 |
| 04 Agent & Runtime Management | `M8fJw3GCni4qKtkaYwwckUYEnhg` | 14→22 | 8 |
| 06 Agent Execution Management | `VXGTwdAW2iiLFukcUpqc1gc9nAb` | 25→28 | 3 |
| 07 Agent Collaboration Center | `KRN5wCpeEijRMZk6svBcEspvnEc` | 14→16 | 2 |
| 08 Workspace & Git | `W1F9wxuw9ihz0ckDEXOcOpH4nuj` | 12→20 | 8 |
| 09 Code Review & Quality Governance | `TCjdwQ3cHilpifkFirwcdMRjnWb` | 14→17 | 3 |
| 10 Knowledge Center | `XES1wrEUNi6Pc8k6VB8c27Cannb` | 9→12 | 3 |
| 11 System Settings | `Sb6twuJjUi8DAvkFa5lcQ69lnZe` | 11→16 | 5 |
| **合计** | 9 篇 | — | **47** |

> 每篇 revision 增量与改写行数逐一相等（单次 `block_replace` 递增 1 个 revision），无额外写操作。

## 3. 逐条映射（47 条）

处置口径：历史别名 34 行回填权威有效 P0 编号（依据台账 §3.1 别名承接表，多个承接对象以 ` + ` 连接）；Blocker/负向专项 13 行统一标注「专项用例（不计覆盖率）」，保留原 Blocker/负向编号以便追溯。

| 模块 PRD | 用例 ID | 原「需求 ID」列 | 回填后「需求 ID」列 | 处置 |
|-|-|-|-|-|
| 02 Work Center | `TC-B01` | Blocker B-01 | `专项用例（不计覆盖率）：Blocker B-01` | 专项标注 |
| 02 Work Center | `TC-B02` | Blocker B-02 | `专项用例（不计覆盖率）：Blocker B-02` | 专项标注 |
| 02 Work Center | `TC-B03` | Blocker B-03 | `专项用例（不计覆盖率）：Blocker B-03` | 专项标注 |
| 02 Work Center | `TC-B04` | Blocker B-04 | `专项用例（不计覆盖率）：Blocker B-04` | 专项标注 |
| 02 Work Center | `TC-B05` | Blocker B-05 | `专项用例（不计覆盖率）：Blocker B-05` | 专项标注 |
| 02 Work Center | `TC-B06` | Blocker B-06 | `专项用例（不计覆盖率）：Blocker B-06` | 专项标注 |
| 02 Work Center | `WC-TC-16` | WORK-020 | `WC-REQ-011 + WC-REQ-012` | 别名回填 |
| 02 Work Center | `WC-TC-25..34` | GIT-001..010（归属 08 后为引用验证） | `WS-GIT-001..010` | 别名回填 |
| 03 AI Organization | `ORG-TC-003` | ORG-003 | `ORG-003a + ORG-003b` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-001` | ORG-REQ-001 | `ORG-001 + ORG-005` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-002` | ORG-REQ-002 | `ROLE-002` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-003` | ORG-REQ-003 | `EMP-003 + EMP-005` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-004` | ORG-REQ-004 | `EMP-001 + EMP-008` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-005` | ORG-REQ-005 | `TEAM-003 + TEAM-005 + TEAM-008` | 别名回填 |
| 03 AI Organization | `ORG-REQ-TC-007` | ORG-REQ-007 | `ROLE-001 + TEAM-001` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-001` | RT-REQ-001 | `RT-REQ-011` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-002` | RT-REQ-002 | `RT-REQ-012` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-003` | RT-REQ-003 | `RT-REQ-013` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-004` | RT-REQ-004 | `RT-REQ-014` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-005` | RT-REQ-005 | `RT-REQ-015` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-006` | RT-REQ-006 | `RT-REQ-016` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-007` | RT-REQ-007 | `RT-REQ-017` | 别名回填 |
| 04 Agent & Runtime Management | `RT-REQ-008` | RT-REQ-008 | `RT-REQ-018` | 别名回填 |
| 06 Agent Execution Management | `ASN-005` | ASN-005 | `EX-REQ-002` | 别名回填 |
| 06 Agent Execution Management | `ASN-008` | ASN-008 | `EX-REQ-004` | 别名回填 |
| 06 Agent Execution Management | `OBS-007` | OBS-007 | `EX-REQ-010` | 别名回填 |
| 07 Agent Collaboration Center | `COL-AT-P0-05` | COL-005 | `COL-REQ-005` | 别名回填 |
| 07 Agent Collaboration Center | `COL-AT-P0-18` | HOF-003 | `COL-REQ-006` | 别名回填 |
| 08 Workspace & Git | `WS-TC-02` | PROJ-002 | `WS-REQ-001` | 别名回填 |
| 08 Workspace & Git | `WS-TC-05` | PROJ-005 | `WS-REQ-002` | 别名回填 |
| 08 Workspace & Git | `WS-TC-07` | PROJ-007 | `WS-REQ-003` | 别名回填 |
| 08 Workspace & Git | `WS-TC-B01` | Blocker 专项：B-02/B-05、L0-D14E2E-13（原文双反引号） | `专项用例（不计覆盖率）：Blocker B-02/B-05、L0-D14、E2E-13` | 专项标注 |
| 08 Workspace & Git | `WS-TC-B02` | Blocker 专项：B-05/B-07、E2E-14（原文双反引号） | `专项用例（不计覆盖率）：Blocker B-05/B-07、E2E-14` | 专项标注 |
| 08 Workspace & Git | `WS-TC-B03` | Blocker 专项：B-05、GIT-003 消歧 | `专项用例（不计覆盖率）：Blocker B-05、GIT-003 消歧` | 专项标注 |
| 08 Workspace & Git | `WS-TC-B04` | Blocker 专项：B-07、L0-D12E2E-16（原文双反引号） | `专项用例（不计覆盖率）：Blocker B-07、L0-D12、E2E-16` | 专项标注 |
| 08 Workspace & Git | `WS-TC-B05` | Blocker 专项：B-03、L0E2E-18（原文双反引号） | `专项用例（不计覆盖率）：Blocker B-03、L0、E2E-18` | 专项标注 |
| 09 Code Review & Quality Governance | `AT-ART-005` | ART-005 | `QG-REQ-002` | 别名回填 |
| 09 Code Review & Quality Governance | `AT-ART-006` | ART-006 | `QG-REQ-001 + QG-REQ-003` | 别名回填 |
| 09 Code Review & Quality Governance | `AT-QLT-008` | QLT-008 | `QG-REQ-012` | 别名回填 |
| 10 Knowledge Center | `KN-NEG-01` | 负向/边界专项：BLK-04 正式决策 vs 普通聊天 | `专项用例（不计覆盖率）：负向/边界专项 BLK-04 正式决策 vs 普通聊天` | 专项标注 |
| 10 Knowledge Center | `KN-NEG-02` | 负向/边界专项：BLK-05 权限不越界 | `专项用例（不计覆盖率）：负向/边界专项 BLK-05 权限不越界` | 专项标注 |
| 10 Knowledge Center | `KN-NEG-03` | 负向/边界专项：语义检索能力门控 | `专项用例（不计覆盖率）：负向/边界专项 语义检索能力门控` | 专项标注 |
| 11 System Settings | `AT-SET-001` | SET-001 | `SET-REQ-002` | 别名回填 |
| 11 System Settings | `AT-SET-003` | SET-003 | `SET-REQ-011` | 别名回填 |
| 11 System Settings | `AT-SET-004` | SET-004 | `SET-REQ-013` | 别名回填 |
| 11 System Settings | `AT-SET-005` | SET-005 | `SET-REQ-014` | 别名回填 |
| 11 System Settings | `AT-SET-006` | SET-006 | `SET-REQ-012` | 别名回填 |

## 4. 校验结果

- **逐行 diff**：9 篇 PRD 写前/写后 markdown 全量比对，变化行数 = 47（每行仅第 2 列不同），其余行零变化；各文档总行数不变（327/283/280/371/341/303/321/237/263）。
- **回读核对**：47/47 目标单元格文本与目标值完全一致；用例表表头与行列数不变。
- **文档 revision**：写前 revision 取自写前 fetch，写后 revision = 写前 + 该文档改写次数（见 §2）。
- **未触碰**：需求条目正文、验收步骤/预期结果/证据形态/负向用例/关联 E2E/能力状态列均未改动；未改动任何 `PASS`/`NOT_TESTED` 口径，未修订需求基线，未做任何签署。

## 5. 台账口径影响（按 `i0-08-test-ledger.md` 口径推算）

- **T-04 闭环**：台账 T-04 指向的 55 条用例中，8 条 06 PROPOSED 用例（`AT-*` → `EX-REQ-013–020`）已在此前回填（06 PRD rev 25）；本轮完成剩余 47 条（历史别名 34 + Blocker/负向专项 13）→ T-04 55/55 处置完毕。
- **直连覆盖**：原 243/313（77.6%）→ 推算 266/313（85.0%）。构成：06 的 8 条 `EX-REQ-013–020`（前轮回填）+ 本轮 15 条仅别名承接 P0 因用例需求列回填转为直连（02：`WC-REQ-011`、`WC-REQ-012`；03：`EMP-008`、`ORG-003a`、`ORG-003b`、`ORG-005`、`TEAM-008`；04：`RT-REQ-011–018`）。`WC-TC-25..34` 回填 `WS-GIT-001..010` 仅修正用例侧引用，08 的 P0 直连统计不变。
- **仅别名承接**：32 → 推算 9，全部集中在 05（`WF-REQ-011–018`、`WF-REQ-020`，经 EC-B1/EC-B5 聚合口径出现）；T-03 剩余工作即 05 的直连用例补齐。
- **无用例引用**：38 条不变（01=8、02=10、03=4、08=12、10=2 共 36 条待 T-02 补用例；05=18、06=10 以 I0-07 缺口用例为准）。
- **能力口径**：文本层对齐不产生任何运行层证据，`PASS = 0` 不变；所有新增/回填用例仍为 `NOT_TESTED`。

## 6. 遗留与后续

- **T-02（`rd0Bnw`，36 条无引用 P0 补用例：01/02/03/08/10）**：本轮未执行，属独立无依赖子任务；需在各模块 §6.2 增补用例行（飞书表格插行需 block 级操作，另行排期）。
- **T-03（`rzO3Ks`）**：04/02/03/06 的仅别名承接 P0 已随本轮回填转为直连；剩余 05 的 9 条（`WF-REQ-011–018`、`WF-REQ-020`）需在 05 §6.2 补直连用例或按台账口径回填。
- **看板回填**：定时巡检会话未注入看板工具，子任务 `rmRq8P` 的评论/状态流转待有看板权限时回填（记录于 `.workbuddy/memory/` 当日日志）。
