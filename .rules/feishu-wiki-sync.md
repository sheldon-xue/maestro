# 规则：Maestro 文档统一由飞书知识库管理和维护

- 生效日期：2027-01-01；2027-01-02 完成知识库收敛（去过程化终稿覆盖、删除 15 篇过程文档、分组重编号 00–05、本地 Markdown 副本全部清除）。
- 适用范围：Maestro 相关全部文档（产品需求、技术方案、ADR、源码审查、全局规格、路线与里程碑及后续新增文档）。
- 原则：
  - 飞书知识库是文档的唯一维护源（single source of truth），所有 Maestro 文档都在知识库父节点下统一管理和维护，不再另起知识库或散落其他位置。
  - `docs/` 不保留任何已同步到知识库的本地 Markdown；本地只保留无法进入知识库的资产附件（原型 HTML、POC 脚本与结果）。
  - 新增、修改、重命名、删除都在知识库进行，并在下方「文档清单」登记。
  - 知识库文档是最终结论/结果内容：禁止在正文留下处理过程、评审草案引用、失效路径；能力口径统一为文本层 FROZEN / 运行层 `NOT_TESTED`，**`PASS = 0`**。

## 知识库入口

- 父节点：[Maestro — AI Software Organization](https://my.feishu.cn/wiki/H7CPwyUTLiVER2k7fgQcZwTinfe)
  - node_token（父节点）：`H7CPwyUTLiVER2k7fgQcZwTinfe`
  - space_id：`7683189336593927346`
  - 父节点只放 `<sub-page-list>`，不删除。

## 文档清单（最终结构：1 总览 + 6 分组 + 26 篇）

总览：[Maestro 知识库总览](https://my.feishu.cn/wiki/XuwrwR4zfi0aHgk7WCAc6GS2ngf) | `XuwrwR4zfi0aHgk7WCAc6GS2ngf`

### 00 产品基线（Product Baseline）
目录节点：`EUfgw0pIriBfp2kXTqecrmP2n5e`

| 子文档 | node_token |
|---|---|
| [Maestro 产品总需求 PRD（L0）](https://my.feishu.cn/wiki/P3u0w4TRIi7O3tk9GILckuHLnGc) | `P3u0w4TRIi7O3tk9GILckuHLnGc` |
| [Maestro 原型—PRD—实现一致性规则 v1.0](https://my.feishu.cn/wiki/OKG6wDbfDiz1BNkYICxcYzjknz0) | `OKG6wDbfDiz1BNkYICxcYzjknz0` |

### 01 模块详细 PRD（Module PRDs）
目录节点：`S7BUwP21yiBOvzkp5LxcvPmxn7f`

| 子文档 | node_token |
|---|---|
| [01 Maestro Workbench — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/GHiGwEeSviqJEWk3U2ac7ZkRnXe) | `GHiGwEeSviqJEWk3U2ac7ZkRnXe` |
| [02 Work Center — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/XbPzwSzy7iw1PxkAz5PcdLqlnHe) | `XbPzwSzy7iw1PxkAz5PcdLqlnHe` |
| [03 AI Organization — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/DxovwhC8IiuQWzk2C4icZlq9nE6) | `DxovwhC8IiuQWzk2C4icZlq9nE6` |
| [04 Agent & Runtime Management — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/M8fJw3GCni4qKtkaYwwckUYEnhg) | `M8fJw3GCni4qKtkaYwwckUYEnhg` |
| [05 Workflow Management — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/Fw7xwzngti5IkekivdtcgvEenlb) | `Fw7xwzngti5IkekivdtcgvEenlb` |
| [06 Agent Execution Management — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/VXGTwdAW2iiLFukcUpqc1gc9nAb) | `VXGTwdAW2iiLFukcUpqc1gc9nAb` |
| [07 Agent Collaboration Center — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/KRN5wCpeEijRMZk6svBcEspvnEc) | `KRN5wCpeEijRMZk6svBcEspvnEc` |
| [08 Workspace & Git — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/W1F9wxuw9ihz0ckDEXOcOpH4nuj) | `W1F9wxuw9ihz0ckDEXOcOpH4nuj` |
| [09 Code Review & Quality Governance — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/TCjdwQ3cHilpifkFirwcdMRjnWb) | `TCjdwQ3cHilpifkFirwcdMRjnWb` |
| [10 Knowledge Center — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/XES1wrEUNi6Pc8k6VB8c27Cannb) | `XES1wrEUNi6Pc8k6VB8c27Cannb` |
| [11 System Settings — 模块详细 PRD（L1）](https://my.feishu.cn/wiki/Sb6twuJjUi8DAvkFa5lcQ69lnZe) | `Sb6twuJjUi8DAvkFa5lcQ69lnZe` |

### 02 追踪与验收（Traceability & Acceptance）
目录节点：`QxxOwQitpiF5C9kg6CKcfcpBnE9`

| 子文档 | node_token |
|---|---|
| [Maestro 端到端验收场景集 v1.0](https://my.feishu.cn/wiki/RfkwwxMgYieeNyky0Oncw2hRn3c) | `RfkwwxMgYieeNyky0Oncw2hRn3c` |
| [Maestro 需求追踪矩阵（L3） v1.0 · 第 1/2 部分](https://my.feishu.cn/wiki/COvnwxbSLiCM3yks5AOckHABnRb) | `COvnwxbSLiCM3yks5AOckHABnRb` |
| [Maestro 需求追踪矩阵（L3） v1.0 · 第 2/2 部分](https://my.feishu.cn/wiki/CF3ywT02EiVsNJkSPtlcv7ngnmd) | `CF3ywT02EiVsNJkSPtlcv7ngnmd` |

### 03 技术与架构（Architecture & Technical）
目录节点：`PJzawvKk6iEz3vkkgi4cVqa2nZe`

| 子文档 | node_token |
|---|---|
| [Maestro 技术方案与整体架构设计](https://my.feishu.cn/wiki/Cic7wVe4limbD3ki6UDccNFpn7d) | `Cic7wVe4limbD3ki6UDccNFpn7d` |
| [Maestro Architecture Decision Records（ADR）v2.0](https://my.feishu.cn/wiki/GOFBw3HZSie8oNkCR0RcwHJVnab) | `GOFBw3HZSie8oNkCR0RcwHJVnab` |
| [Maestro × Orca 源码复用审查清单](https://my.feishu.cn/wiki/Dk0BwFVLEiYdkok68YvceLx5n9V) | `Dk0BwFVLEiYdkok68YvceLx5n9V` |

### 04 全局规格与决策记录（Global Specs & Decisions）
目录节点：`M5JmwtycJi430iktQpMc7XLHnDg`

| 子文档 | node_token |
|---|---|
| [Maestro 产品决策记录 v1.0（SIGNED · 24 项 XDR）](https://my.feishu.cn/wiki/REXGwTFadikbNXkLC1LcQPnxnbh) | `REXGwTFadikbNXkLC1LcQPnxnbh` |
| [Maestro 统一字段字典 v1.0（含 Schema 禁令）](https://my.feishu.cn/wiki/AhGPwSp4Ii8U5MkDRxdco2ZTnDe) | `AhGPwSp4Ii8U5MkDRxdco2ZTnDe` |
| [Maestro 统一状态枚举与转换表 v1.0](https://my.feishu.cn/wiki/TKLvwCX4ni0n90kEQrFc4WTJn4e) | `TKLvwCX4ni0n90kEQrFc4WTJn4e` |
| [Maestro 角色×范围×动作权限矩阵 v1.0](https://my.feishu.cn/wiki/UYVmwnAlEikGc7kBBqZcQsxJnmN) | `UYVmwnAlEikGc7kBBqZcQsxJnmN` |
| [Maestro 全局性能指标口径表 v1.0](https://my.feishu.cn/wiki/GVU4wBXWMi6d10k3U9Hc3AlFn6c) | `GVU4wBXWMi6d10k3U9Hc3AlFn6c` |

### 05 里程碑与迭代路线（Roadmap & Milestones）
目录节点：`BnkNwhrzSigsckkTDGVcu6Y3n8e`

| 子文档 | node_token |
|---|---|
| [Maestro 项目里程碑基线 v1.0（M0–M8 · 门禁与退出判据）](https://my.feishu.cn/wiki/MMNAwOfRWik7DGkNjZ0cqn8hnft) | `MMNAwOfRWik7DGkNjZ0cqn8hnft` |
| [Maestro 迭代路线图 v1.0（I0–I12 · 范围/依赖/交付/时间盒）](https://my.feishu.cn/wiki/Az8ywdNfeiE9etk9Babcalwfn3d) | `Az8ywdNfeiE9etk9Babcalwfn3d` |

## 已删除文档（2027-01-02，有价值事实已合并进保留文档）

- 「03 模块专家 Agent 任务书」整组（`MljlwHFHSi4KtkkmNS2caam3nXc` + 12 篇：集成审查 `IgcTwm6QkiQiJfkYpWdcpchAnkf`、模块任务书 `PzN2wYWgBiMlU9k4xGAcU9PsnRf`～`MLLswJnBzijCwEkGlG1cWQuHnVf`）——专项审查重点与集成检查清单已并入对应模块 PRD 与技术架构。
- G0.3 裁决总览 `Ty7Fwg9q8iyOZ5kDxvmcGGk7n1g`、G0.4 闭环复核报告 `QMbEwxuPHiwG7UkrIe6c54e6nds`——结论已并入里程碑基线、需求追踪矩阵与决策记录。
- Orca P0 审查与 POC 报告 `VKQvwlqQ3ikhy2kQCHpc4VQYnXF`——全部事实已并入《Maestro × Orca 源码复用审查清单》§23。

## 本地资产（docs/，不入知识库）

- `docs/prototype/maestro_workbench_prototype_v2.html` — Workbench 交互原型（交互参考，不限定目标能力范围；禁用逻辑清单见字段字典 §2.2）。
- `docs/assets/poc/README.md` — Orca POC 包说明。
- `docs/assets/poc/scripts/` — POC 脚本（attempt-fencing / git-worktree-claim / process-host-contract / pty-wire-contract / runtime-part-graph）。
- `docs/assets/poc/results/p0-poc-results.txt` — POC 执行结果记录。

## 工具与身份

两条配置**都要保留**，执行时按当前机器的操作系统选择对应的一条，命令统一带 `--as user`：

| 操作系统 | CLI 绝对路径 | 版本 | 绑定账号 |
|---|---|---|---|
| macOS | `/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli` | v1.0.102 | 薛帅辉 |
| Windows | `C:/Users/xuesh/nodejs/lark-cli.cmd`（同目录另有 `lark-cli` / `lark-cli.ps1`） | v1.0.102 | 薛帅辉 |

- **选择规则**：先判定 `uname -s`（Git Bash / macOS）或 `$env:OS`（PowerShell）；macOS 用第一行绝对路径，Windows 用第二行绝对路径。两端账号均为薛帅辉，均对本知识库有权限，不允许混用或只保留其中一条。
- **禁止使用 PATH 上的 `lark-cli`**：那是豆包内置版（账号 夜寒花碎），对本知识库无权限（`131006 permission_denied`）。无论 macOS 还是 Windows，都必须用上表中的绝对路径；批量脚本在 Windows 上须指向 `C:/Users/xuesh/nodejs/lark-cli.cmd`。
- 跨平台选择：

```bash
case "$(uname -s)" in
  Darwin) LARK_CLI="/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli" ;;
  MINGW*|MSYS*|CYGWIN*) LARK_CLI="C:/Users/xuesh/nodejs/lark-cli.cmd" ;;
  *) echo "Unsupported OS"; exit 1 ;;
esac
```

## 操作流程

> 先按上文「选择规则」设置 `LARK_CLI`，下列命令中的 `"$LARK_CLI"` 即所选平台的绝对路径 CLI。

### 拉取 / 新增 / 修改

```bash
# 拉取（回读校验）
"$LARK_CLI" docs +fetch --doc "https://my.feishu.cn/wiki/<node_token>" --doc-format markdown --as user

# 由 Markdown 草稿新建（草稿放临时目录，同步成功后删除；新文档追加到末尾，顺序有要求按目标顺序创建）
"$LARK_CLI" docs +create --doc-format markdown --title "<标题>" --content "@./<草稿>.md" \
  --parent-token H7CPwyUTLiVER2k7fgQcZwTinfe --as user

# 整篇覆盖更新（草稿须剥离一级标题，由 Docx 标题承载）
"$LARK_CLI" docs +update --doc "https://my.feishu.cn/wiki/<node_token>" \
  --command overwrite --doc-format markdown --content "@./<草稿>.md" --as user

# 小段替换
"$LARK_CLI" docs +update --doc "<wiki_url>" --command str_replace --pattern '<旧文本>' --content '<新文本>' --as user
```

- 大文档 overwrite 可能返回 network timeout，但服务端通常已完成——重拉回读校验，不要盲目重传。
- 飞书 Docx 单表 2000 单元格上限；超大表须拆分（追踪矩阵即因此拆为 1/2、2/2 两篇）。

### 重命名 / 删除 / 登记

- 重命名：`"$LARK_CLI" drive +update-title --url '<wiki_url>' --title '<新标题>' --as user`（保留同一 node_token），随后更新「文档清单」。
- 删除：`"$LARK_CLI" wiki +node-delete --node-token <node_token> --obj-type wiki --as user --yes`，随后从「文档清单」移除该行（同时删除本地不该留的副本）。
- 新建/删除/改名后必须在上方「文档清单」同步登记。

### 校验要求

- 写操作后用 `docs +fetch` 回读，与预期内容比对关键段落/篇幅/表格行数。
- `warnings`（降级）要在交付说明里写清楚：`<details>` / `<summary>` 标签会被丢弃；` ```mermaid ` 代码块会转成白板块。写文档时尽量不用 `<details>` / `<summary>`。
- 知识库正文禁止出现：过程性叙述（「本稿」「修订」「落盘」「评审稿」）、失效路径（`04_Global_Specs/`、`source_baselines/`、`STAGE/`）、阶段审查稿引用（`Review_xx:行号`、`g0_`、`Decision_Requests` 等）。文档别名统一用终稿文档名（如「字段字典」「权限矩阵」「状态机」「性能口径表」「需求追踪矩阵」）。

## 约束

- 已同步到知识库的文档不在本地保留副本；本地 `docs/` 不作为文档的事实源。
- 本规则自身（`.rules/feishu-wiki-sync.md`）仅保存在本地仓库，不同步到知识库。
- 仓库根 `README.md` 与知识库总览同源：更新一方时须同步另一方。
