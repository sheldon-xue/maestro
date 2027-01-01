# 规则：Maestro 文档统一由飞书知识库管理和维护

- 生效日期：2027-01-01（同日修订：已同步到线上的文档，本地不再保留）
- 适用范围：Maestro 相关全部文档（产品需求、技术方案、ADR、源码审查报告与清单及后续新增文档）
- 原则：
  - 飞书知识库是文档的唯一维护源（single source of truth），所有 Maestro 文档都在知识库该父节点下统一管理和维护，不再另起知识库或散落其他位置。
  - `docs/` 不再保留已同步到知识库的本地 Markdown；需要起草时可在本地（或临时目录）写草稿，同步到知识库后即删除本地草稿。
  - 新增、修改、重命名、删除都在知识库进行，并在下方「文档清单」登记。

## 文档清单（2027-01-01 重建为分层目录结构，G0.3 裁决后同步更新；2027-01-02 新增 06 里程碑与迭代路线）

- 知识库入口（父节点）：[Maestro — AI Software Organization](https://my.feishu.cn/wiki/H7CPwyUTLiVER2k7fgQcZwTinfe)
  - node_token（父节点）：`H7CPwyUTLiVER2k7fgQcZwTinfe`
  - obj_token（父节点文档）：`PZbsdWcxBoAYQJxqUxRc2TgUnXg`
  - space_id：`7683189336593927346`
  - 父节点文档只放 `<sub-page-list>`，不删除。

总览：[Maestro PRD 文档体系 v1.0（总览）](https://my.feishu.cn/wiki/XuwrwR4zfi0aHgk7WCAc6GS2ngf) | `XuwrwR4zfi0aHgk7WCAc6GS2ngf`

### 00 产品基线（Product Baseline）

目录节点：[00 产品基线（Product Baseline）](https://my.feishu.cn/wiki/EUfgw0pIriBfp2kXTqecrmP2n5e) | `EUfgw0pIriBfp2kXTqecrmP2n5e`

| 子文档 | node_token |
|---|---|
| [Maestro 产品总需求 PRD（L0）](https://my.feishu.cn/wiki/P3u0w4TRIi7O3tk9GILckuHLnGc) | `P3u0w4TRIi7O3tk9GILckuHLnGc` |
| [Maestro 原型—PRD—实现一致性规则 v1.0](https://my.feishu.cn/wiki/OKG6wDbfDiz1BNkYICxcYzjknz0) | `OKG6wDbfDiz1BNkYICxcYzjknz0` |

### 01 模块详细 PRD（Module PRDs）

目录节点：[01 模块详细 PRD（Module PRDs）](https://my.feishu.cn/wiki/S7BUwP21yiBOvzkp5LxcvPmxn7f) | `S7BUwP21yiBOvzkp5LxcvPmxn7f`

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

目录节点：[02 追踪与验收（Traceability & Acceptance）](https://my.feishu.cn/wiki/QxxOwQitpiF5C9kg6CKcfcpBnE9) | `QxxOwQitpiF5C9kg6CKcfcpBnE9`

| 子文档 | node_token |
|---|---|
| [Maestro 端到端验收场景集 v1.0](https://my.feishu.cn/wiki/RfkwwxMgYieeNyky0Oncw2hRn3c) | `RfkwwxMgYieeNyky0Oncw2hRn3c` |
| [Maestro 需求追踪矩阵（L3） v1.0 · 第 1/2 部分](https://my.feishu.cn/wiki/COvnwxbSLiCM3yks5AOckHABnRb) | `COvnwxbSLiCM3yks5AOckHABnRb` |
| [Maestro 需求追踪矩阵（L3） v1.0 · 第 2/2 部分](https://my.feishu.cn/wiki/CF3ywT02EiVsNJkSPtlcv7ngnmd) | `CF3ywT02EiVsNJkSPtlcv7ngnmd` |

### 03 模块专家 Agent 任务书（Module Agent Briefs）

目录节点：[03 模块专家 Agent 任务书（Module Agent Briefs）](https://my.feishu.cn/wiki/MljlwHFHSi4KtkkmNS2caam3nXc) | `MljlwHFHSi4KtkkmNS2caam3nXc`

| 子文档 | node_token |
|---|---|
| [11 模块 PRD 集成审查任务书](https://my.feishu.cn/wiki/IgcTwm6QkiQiJfkYpWdcpchAnkf) | `IgcTwm6QkiQiJfkYpWdcpchAnkf` |
| [模块专家 Agent 任务书 — 01 Maestro Workbench](https://my.feishu.cn/wiki/PzN2wYWgBiMlU9k4xGAcU9PsnRf) | `PzN2wYWgBiMlU9k4xGAcU9PsnRf` |
| [模块专家 Agent 任务书 — 02 Work Center](https://my.feishu.cn/wiki/R4XTwuU8cifSvVkWfcicwe15nug) | `R4XTwuU8cifSvVkWfcicwe15nug` |
| [模块专家 Agent 任务书 — 03 AI Organization](https://my.feishu.cn/wiki/T4YQwdoBcih4MMkbDILctVn0nie) | `T4YQwdoBcih4MMkbDILctVn0nie` |
| [模块专家 Agent 任务书 — 04 Agent & Runtime Management](https://my.feishu.cn/wiki/XyF6wiH6Si7qXLkq9g1cIb1WnKh) | `XyF6wiH6Si7qXLkq9g1cIb1WnKh` |
| [模块专家 Agent 任务书 — 05 Workflow Management](https://my.feishu.cn/wiki/RzAywy81biQdYIkYm30cLgJ5nHc) | `RzAywy81biQdYIkYm30cLgJ5nHc` |
| [模块专家 Agent 任务书 — 06 Agent Execution Management](https://my.feishu.cn/wiki/JQOHwpoMSi1YHgkKejtca0LAn7d) | `JQOHwpoMSi1YHgkKejtca0LAn7d` |
| [模块专家 Agent 任务书 — 07 Agent Collaboration Center](https://my.feishu.cn/wiki/PObMwSGUeiiSiEkHqBjcPPdxnhf) | `PObMwSGUeiiSiEkHqBjcPPdxnhf` |
| [模块专家 Agent 任务书 — 08 Workspace & Git](https://my.feishu.cn/wiki/AVqiwgALViAicIkGKlAcBoKxn9f) | `AVqiwgALViAicIkGKlAcBoKxn9f` |
| [模块专家 Agent 任务书 — 09 Code Review & Quality Governance](https://my.feishu.cn/wiki/QhmuwZDteia3w2kwhZVcL2sQnbc) | `QhmuwZDteia3w2kwhZVcL2sQnbc` |
| [模块专家 Agent 任务书 — 10 Knowledge Center](https://my.feishu.cn/wiki/FkZowNCVAi4GxNk9ovUcS2ranNc) | `FkZowNCVAi4GxNk9ovUcS2ranNc` |
| [模块专家 Agent 任务书 — 11 System Settings](https://my.feishu.cn/wiki/MLLswJnBzijCwEkGlG1cWQuHnVf) | `MLLswJnBzijCwEkGlG1cWQuHnVf` |

### 04 技术与审查基线（Technical & Audit Baselines）

目录节点：[04 技术与审查基线（Technical & Audit Baselines）](https://my.feishu.cn/wiki/PJzawvKk6iEz3vkkgi4cVqa2nZe) | `PJzawvKk6iEz3vkkgi4cVqa2nZe`

| 子文档 | node_token |
|---|---|
| [Maestro 技术方案与整体架构设计](https://my.feishu.cn/wiki/Cic7wVe4limbD3ki6UDccNFpn7d) | `Cic7wVe4limbD3ki6UDccNFpn7d` |
| [Maestro Architecture Decision Records（ADR）v2.0](https://my.feishu.cn/wiki/GOFBw3HZSie8oNkCR0RcwHJVnab) | `GOFBw3HZSie8oNkCR0RcwHJVnab` |
| [Maestro × Orca P0 源码审查与 POC 报告](https://my.feishu.cn/wiki/VKQvwlqQ3ikhy2kQCHpc4VQYnXF) | `VKQvwlqQ3ikhy2kQCHpc4VQYnXF` |
| [Maestro × Orca 源码复用审查清单](https://my.feishu.cn/wiki/Dk0BwFVLEiYdkok68YvceLx5n9V) | `Dk0BwFVLEiYdkok68YvceLx5n9V` |

### 05 全局规格与 G0.3 裁决（Global Specs & Decisions）

目录节点：[05 全局规格与 G0.3 裁决（Global Specs & Decisions）](https://my.feishu.cn/wiki/M5JmwtycJi430iktQpMc7XLHnDg) | `M5JmwtycJi430iktQpMc7XLHnDg`

| 子文档 | node_token |
|---|---|
| [Maestro G0.3 产品决策记录（SIGNED · 24 项 XDR）](https://my.feishu.cn/wiki/REXGwTFadikbNXkLC1LcQPnxnbh) | `REXGwTFadikbNXkLC1LcQPnxnbh` |
| [Maestro G0.3 裁决签署与修订包总览](https://my.feishu.cn/wiki/Ty7Fwg9q8iyOZ5kDxvmcGGk7n1g) | `Ty7Fwg9q8iyOZ5kDxvmcGGk7n1g` |
| [Maestro G0.4 80 项 Blocker 闭环复核报告](https://my.feishu.cn/wiki/QMbEwxuPHiwG7UkrIe6c54e6nds) | `QMbEwxuPHiwG7UkrIe6c54e6nds` |
| [Maestro 统一字段字典 v1.0（含 Schema 禁令）](https://my.feishu.cn/wiki/AhGPwSp4Ii8U5MkDRxdco2ZTnDe) | `AhGPwSp4Ii8U5MkDRxdco2ZTnDe` |
| [Maestro 统一状态枚举与转换表 v1.0](https://my.feishu.cn/wiki/TKLvwCX4ni0n90kEQrFc4WTJn4e) | `TKLvwCX4ni0n90kEQrFc4WTJn4e` |
| [Maestro 角色×范围×动作权限矩阵 v1.0](https://my.feishu.cn/wiki/UYVmwnAlEikGc7kBBqZcQsxJnmN) | `UYVmwnAlEikGc7kBBqZcQsxJnmN` |
| [Maestro 全局性能指标口径表 v1.0](https://my.feishu.cn/wiki/GVU4wBXWMi6d10k3U9Hc3AlFn6c) | `GVU4wBXWMi6d10k3U9Hc3AlFn6c` |

### 06 里程碑与迭代路线（Roadmap & Milestones）

目录节点：[06 里程碑与迭代路线（Roadmap & Milestones）](https://my.feishu.cn/wiki/BnkNwhrzSigsckkTDGVcu6Y3n8e) | `BnkNwhrzSigsckkTDGVcu6Y3n8e`

| 子文档 | node_token |
|---|---|
| [Maestro 项目里程碑基线 v1.0（M0–M8 · 门禁与退出判据）](https://my.feishu.cn/wiki/MMNAwOfRWik7DGkNjZ0cqn8hnft) | `MMNAwOfRWik7DGkNjZ0cqn8hnft` |
| [Maestro 迭代路线图 v1.0（I0–I12 · 范围/依赖/交付/时间盒）](https://my.feishu.cn/wiki/Az8ywdNfeiE9etk9Babcalwfn3d) | `Az8ywdNfeiE9etk9Babcalwfn3d` |

2027-01-02 同步：新建 `06 里程碑与迭代路线` 分组（node_token `BnkNwhrzSigsckkTDGVcu6Y3n8e`，obj_token `LL4bdmdtcocqeDx9aUBcSxuNnyd`）并同步 2 篇（来源 `docs/Maestro_PRD_System_v1.0/05_Roadmap_and_Milestones/`，剥离一级标题后以 Docx 标题承载，表格 13 张 / 24 张，回读无 warnings、标题与表格行数一致）。同批更新：总览文档（`XuwrwR4zfi0aHgk7WCAc6GS2ngf`）overwrite 为新版 README；线上追踪矩阵两篇（`COvnwxbSLiCM3yks5AOckHABnRb` / `CF3ywT02EiVsNJkSPtlcv7ngnmd`）按 2027-01-02 统计修正 overwrite 成功（§3.1 分模块计数对齐 423，§7.1 有效验收 313 + 历史别名 60，60 行别名状态列归一，表格行数 511 / 404 与本地一致；第 1 篇首次 overwrite 客户端报 timeout 但服务端已完成，回读确认完整）。父节点下现为 1 篇总览 + 7 个分组目录 + 41 篇子文档。

旧平铺 5 篇已删除；其中技术方案 v2.0、ADR v2.0、P0 审查与 POC 报告、源码复用审查清单内容已迁入 `04 技术与审查基线`，旧 PRD v1.0 由新体系替代。

G0.3 签署裁决后同步：总览、L0、11 份 L1、追踪矩阵与技术架构已按 `04_Global_Specs/Decision_Record_v1.0.md` 更新；追踪矩阵因飞书 Docx 单表 2000 单元格上限与整篇导入超时，在线上拆为 `02` 目录下两篇（§1–§4 / §5–§8），本地 `docs/Maestro_PRD_System_v1.0/02_Traceability_and_Acceptance/Maestro_Requirements_Traceability_Matrix_v1.0.md` 保留完整单文件（§5.2 已拆为 5.2.1/5.2.2 两表，最大 1134 单元格）。全部目标能力维持 `NOT_TESTED/BLOCKED`、`PASS=0`，性能数值 `NOT_FROZEN`。

按用户 2027-01-01 明确要求，`docs/Maestro_PRD_System_v1.0/` 在 Git 仓库保留完整副本（含 `source_baselines/` 原始输入材料，后者不同步到知识库），作为本次基线提交与审阅追溯；已同步的正文以知识库为唯一维护源。

本地 `docs/` 现含 `Maestro_PRD_System_v1.0/`（Git 基线副本，含 G0.3 修订后的 `source_baselines/maestro_workbench_prototype_v2.html`）及 3 个未同步的非 Markdown 附件：`maestro_workbench_prototype_v2.html`（G0.3 前的历史附件，现行原型以 `Maestro_PRD_System_v1.0/source_baselines/` 内版本为准）、`maestro_orca_p0_poc_bundle.zip`、`p0-poc-results.txt`。

## 工具与身份

两条配置**都要保留**，执行时按当前机器的操作系统选择对应的一条，命令统一带 `--as user`：

| 操作系统 | CLI 绝对路径 | 版本 | 绑定账号 | `~/.lark-cli/config.json` appId |
|---|---|---|---|---|
| macOS | `/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli` | v1.0.102 | 薛帅辉 | `cli_abb8d5c09d38dbd4` |
| Windows | `C:/Users/xuesh/nodejs/lark-cli.cmd`（同目录另有 `lark-cli` / `lark-cli.ps1`） | v1.0.102 | 薛帅辉 | `cli_abb82ccdd9f8dbeb` |

- **选择规则**：先判定 `uname -s`（Git Bash / macOS）或 `$env:OS`（PowerShell）；macOS 用第一行绝对路径，Windows 用第二行绝对路径。两端账号均为薛帅辉，均对本知识库有权限，不允许混用或只保留其中一条。
- **禁止使用 PATH 上的 `lark-cli`**：那是豆包内置版（账号 夜寒花碎），对本知识库无权限（`131006 permission_denied`）。无论 macOS 还是 Windows，都必须用上表中的绝对路径；批量脚本（如 Python `subprocess`）在 Windows 上须指向 `C:/Users/xuesh/nodejs/lark-cli.cmd`，不可直接写 `lark-cli`。
- 执行前可用 `wiki +node-get --node-token H7CPwyUTLiVER2k7fgQcZwTinfe --as user` 验证所选 CLI 的身份与权限，返回 `ok: true` 且 `creator` 为薛帅辉（当前实测 `ou_b5303e7b3ae964b6000a18c5f28a5fa4`）后再写操作。

跨平台命令前缀（在 shell 中先执行一次，下文示例统一用 `"$LARK_CLI"`）：

```bash
case "$(uname -s)" in
  Darwin) LARK_CLI="/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli" ;;
  MINGW*|MSYS*|CYGWIN*) LARK_CLI="C:/Users/xuesh/nodejs/lark-cli.cmd" ;;
  *) echo "Unsupported OS"; exit 1 ;;
esac
```

PowerShell 对应写法：

```powershell
$LARK_CLI = if ($IsMacOS) {
  "/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli"
} elseif ($env:OS -eq "Windows_NT") {
  "C:/Users/xuesh/nodejs/lark-cli.cmd"
} else { throw "Unsupported OS" }
```

## 操作流程

> 先按上文「选择规则」设置 `LARK_CLI`，下列命令中的 `"$LARK_CLI"` 即所选平台的绝对路径 CLI。

### 新增文档

- 空白新建（之后直接在飞书里编辑，或再 `docs +update` 写入内容）：

```bash
"$LARK_CLI" wiki +node-create --parent-node-token H7CPwyUTLiVER2k7fgQcZwTinfe --title "<文档标题>" --as user
```

- 由 Markdown 草稿创建（草稿放临时目录，`--content` 用 `@./<草稿文件名>` 相对路径；同步成功后删除本地草稿）：

```bash
cd <草稿目录>
"$LARK_CLI" docs +create --doc-format markdown \
  --title "<文档标题>" \
  --content "@./<草稿文件名>.md" \
  --parent-token H7CPwyUTLiVER2k7fgQcZwTinfe --as user
```

- 新文档会追加到子页面列表末尾；顺序有要求时按目标顺序依次创建。
- 创建后把返回的 `url` / `document_id` 与 `wiki +node-get` 查到的 `node_token` 登记进上方「文档清单」。

### 修改文档

- 直接在飞书知识库文档里编辑；批量操作可用：

```bash
"$LARK_CLI" docs +update --doc "https://my.feishu.cn/wiki/<node_token>" \
  --command overwrite --doc-format markdown --content "@./<草稿>.md" --as user
```

- 小段改动可用 `--command str_replace --pattern '<旧文本>' --content '<新文本>'`。
- 改完回读核对，确认无截断、无缺表。

### 重命名 / 删除文档

- 重命名：`"$LARK_CLI" drive +update-title --url '<wiki_url>' --title '<新标题>' --as user`（保留同一 node_token），随后更新「文档清单」。
- 删除：`"$LARK_CLI" wiki +node-delete --node-token <node_token> --obj-type docx --as user --yes`，随后从「文档清单」移除该行（同时删除本地不该留的副本）。

### 校验要求

- 用 `docs +fetch --doc "<wiki_url>" --doc-format markdown` 回读，与草稿或预期内容比对关键段落/篇幅。
- 出现 `warnings`（降级）要在交付说明里写清楚：`<details>` / `<summary>` 标签会被丢弃（内部内容保留、摘要标题丢失）；` ```mermaid ` 代码块会转成白板块。
- 写文档时尽量不用 `<details>` / `<summary>`；需要图解用 mermaid 或原生表格。

## 约束

- 已同步到知识库的文档不再在本地保留副本；本地 `docs/` 不再作为文档的事实源。
- 例外（2027-01-01 用户明确决定）：`docs/Maestro_PRD_System_v1.0/` 作为 Git 基线提交与审阅追溯副本保留在本地和远端仓库；其中已同步到知识库的正文仅以知识库为唯一维护源，`source_baselines/` 仅留仓库不同步。
- 本规则自身（`.rules/feishu-wiki-sync.md`）仅保存在本地仓库，不同步到知识库。
