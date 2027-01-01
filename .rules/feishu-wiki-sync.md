# 规则：Maestro 文档统一由飞书知识库管理和维护

- 生效日期：2027-01-01（同日修订：已同步到线上的文档，本地不再保留）
- 适用范围：Maestro 相关全部文档（产品需求、技术方案、ADR、源码审查报告与清单及后续新增文档）
- 原则：
  - 飞书知识库是文档的唯一维护源（single source of truth），所有 Maestro 文档都在知识库该父节点下统一管理和维护，不再另起知识库或散落其他位置。
  - `docs/` 不再保留已同步到知识库的本地 Markdown；需要起草时可在本地（或临时目录）写草稿，同步到知识库后即删除本地草稿。
  - 新增、修改、重命名、删除都在知识库进行，并在下方「文档清单」登记。

## 知识库位置

- 知识库入口（父节点）：[Maestro — AI Software Organization](https://my.feishu.cn/wiki/H7CPwyUTLiVER2k7fgQcZwTinfe)
  - node_token（父节点）：`H7CPwyUTLiVER2k7fgQcZwTinfe`
  - obj_token（父节点文档）：`PZbsdWcxBoAYQJxqUxRc2TgUnXg`
  - space_id：`7683189336593927346`
  - 父节点文档只放 `<sub-page-list>`，子页面按创建顺序自动列出；不要在父节点放正文，也不要删掉 sub-page-list。

## 文档清单

| 飞书知识库子文档 | node_token | obj_token |
|---|---|---|
| [Maestro 产品需求文档（PRD）](https://my.feishu.cn/wiki/KQ8uwWPMbiwsXrkt6czcTfM2n2b) | `KQ8uwWPMbiwsXrkt6czcTfM2n2b` | `C71adidmIo8CiexVwzOcK9QKnhe` |
| [Maestro 技术方案与整体架构设计](https://my.feishu.cn/wiki/SVgxwfpGbiQBF3kUZXecHjNlnPf) | `SVgxwfpGbiQBF3kUZXecHjNlnPf` | `HGaxdYdxOoc171xbr4rcuvdYnKf` |
| [Maestro Architecture Decision Records（ADR）v2.0](https://my.feishu.cn/wiki/QRMvwKeJzi0ZdEkRMApc4Jp1nCH) | `QRMvwKeJzi0ZdEkRMApc4Jp1nCH` | `VK7Rd2MK7okd6NxMatZczh8env0` |
| [Maestro × Orca P0 源码审查与 POC 报告](https://my.feishu.cn/wiki/B1pTwyqTIiQPdOkEEtnck6ojnwf) | `B1pTwyqTIiQPdOkEEtnck6ojnwf` | `EClndYMhOoS3OXxlqQucPyLDnUd` |
| [Maestro × Orca 源码复用审查清单](https://my.feishu.cn/wiki/FjATwqQXSiVtUfkWnmdcTqPbnfc) | `FjATwqQXSiVtUfkWnmdcTqPbnfc` | `IdG8dJKrmoRUgExMUvrcZe6Nnkf` |

以上 5 篇的本地 Markdown 已删除，只以知识库版本为准。

本地 `docs/` 仅剩未同步的非 Markdown 附件（不走本规则）：`maestro_workbench_prototype_v2.html`、`maestro_orca_p0_poc_bundle.zip`、`p0-poc-results.txt`。

## 工具与身份

- 使用 npm 版 lark-cli：`/Users/xuesh/.npm-global/lib/node_modules/@larksuite/cli/bin/lark-cli`（v1.0.102，绑定账号 薛帅辉，`~/.lark-cli/config.json` appId `cli_abb8d5c09d38dbd4`），命令统一带 `--as user`。
- 注意：PATH 上的 `lark-cli` 是豆包内置版（账号 夜寒花碎），对本知识库无权限（131006 permission_denied），不要用它操作本知识库。

## 操作流程

### 新增文档

- 空白新建（之后直接在飞书里编辑，或再 `docs +update` 写入内容）：

```bash
lark-cli wiki +node-create --parent-node-token H7CPwyUTLiVER2k7fgQcZwTinfe --title "<文档标题>" --as user
```

- 由 Markdown 草稿创建（草稿放临时目录，`--content` 用 `@./<草稿文件名>` 相对路径；同步成功后删除本地草稿）：

```bash
cd <草稿目录>
lark-cli docs +create --doc-format markdown \
  --title "<文档标题>" \
  --content "@./<草稿文件名>.md" \
  --parent-token H7CPwyUTLiVER2k7fgQcZwTinfe --as user
```

- 新文档会追加到子页面列表末尾；顺序有要求时按目标顺序依次创建。
- 创建后把返回的 `url` / `document_id` 与 `wiki +node-get` 查到的 `node_token` 登记进上方「文档清单」。

### 修改文档

- 直接在飞书知识库文档里编辑；批量操作可用：

```bash
lark-cli docs +update --doc "https://my.feishu.cn/wiki/<node_token>" \
  --command overwrite --doc-format markdown --content "@./<草稿>.md" --as user
```

- 小段改动可用 `--command str_replace --pattern '<旧文本>' --content '<新文本>'`。
- 改完回读核对，确认无截断、无缺表。

### 重命名 / 删除文档

- 重命名：`lark-cli drive +update-title --url '<wiki_url>' --title '<新标题>' --as user`（保留同一 node_token），随后更新「文档清单」。
- 删除：`lark-cli wiki +node-delete --node-token <node_token> --obj-type docx --as user --yes`，随后从「文档清单」移除该行（同时删除本地不该留的副本）。

### 校验要求

- 用 `docs +fetch --doc "<wiki_url>" --doc-format markdown` 回读，与草稿或预期内容比对关键段落/篇幅。
- 出现 `warnings`（降级）要在交付说明里写清楚：`<details>` / `<summary>` 标签会被丢弃（内部内容保留、摘要标题丢失）；` ```mermaid ` 代码块会转成白板块。
- 写文档时尽量不用 `<details>` / `<summary>`；需要图解用 mermaid 或原生表格。

## 约束

- 已同步到知识库的文档不再在本地保留副本；本地 `docs/` 不再作为文档的事实源。
- 本规则自身（`.rules/feishu-wiki-sync.md`）仅保存在本地仓库，不同步到知识库。
