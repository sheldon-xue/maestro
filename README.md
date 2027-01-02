# Maestro — AI Software Organization Operating System

Local-first 的 AI 软件组织操作系统：模块化单体 Control Plane + Temporal + 独立 Runtime Node/Daemon + Maestro Workbench。让 AI 员工在真实 Workspace/Git/任务体系里领任务、干活、交付。

- 源码仓库：`https://github.com/sheldon-xue/maestro.git`（分支 `main`）
- 文档唯一事实源：[飞书知识库 — Maestro](https://my.feishu.cn/wiki/H7CPwyUTLiVER2k7fgQcZwTinfe)
- 文档维护规则：`.rules/feishu-wiki-sync.md`（仅本地，不入知识库）

## 文档架构（1 总览 + 6 分组 + 26 篇）

| 分组 | 内容 | 篇数 |
|---|---|---|
| 总览 | [Maestro 知识库总览](https://my.feishu.cn/wiki/XuwrwR4zfi0aHgk7WCAc6GS2ngf)（目录地图 · 阅读顺序 · 文档别名表） | 1 |
| 00 产品基线 | 产品总需求 PRD（L0）、原型—PRD—实现一致性规则 | 2 |
| 01 模块详细 PRD | 11 个模块的详细 PRD（L1）：Workbench / Work Center / AI Organization / Agent & Runtime / Workflow / Agent Execution / Collaboration Center / Workspace & Git / Code Review / Knowledge Center / System Settings | 11 |
| 02 追踪与验收 | 端到端验收场景集（E2E-01～20）、需求追踪矩阵（423 条唯一需求 ID，拆 1/2 与 2/2 两篇） | 3 |
| 03 技术与架构 | 技术方案与整体架构、ADR v2.0、Maestro × Orca 源码复用审查清单 | 3 |
| 04 全局规格与决策记录 | 产品决策记录（SIGNED · 24 项 XDR）、统一字段字典（含 Schema 禁令）、状态枚举与转换表、权限矩阵、性能指标口径表 | 5 |
| 05 里程碑与迭代路线 | 项目里程碑基线（M0–M8）、迭代路线图（I0–I12） | 2 |

各文档的 node_token 索引见 `.rules/feishu-wiki-sync.md` 或知识库总览。

## 基线状态口径

- 产品基线 SIGNED（产品决策记录 v1.0，24 项 XDR），文本层 FROZEN。
- 运行层 `NOT_TESTED`，**`PASS = 0`**：所有能力验收须以真实桌面客户端 + 后端/Runtime/Git 证据为准，模拟响应不计为通过。
- 性能数值、部分权限格与状态转换阈值按 `NOT_FROZEN` 管理，待 I0 设备基线实测冻结。
- 迭代路线：I0–I12 两阶段十三迭代；开发任务按「主分支领取 → 独立分支/Worktree → 独立 Code Review → 合并 → main 标记 Completed → 清理」纪律执行。

## 工具链版本（固定口径）

| 工具 | 固定版本 | 固定方式 |
|---|---|---|
| Node.js | v22.x（engines `>=22`，实测基线 v22.23.4） | `package.json` engines + lockfile |
| pnpm | 12.26.0 | `package.json` `packageManager` |
| Rust | 1.101.0（clippy/rustfmt） | `rust-toolchain.toml` |
| Tauri CLI | 2.13.1 | lockfile（`@tauri-apps/cli`） |
| PostgreSQL（内嵌） | 19.0.0-beta.20（embedded-postgres） | lockfile |
| **Temporal CLI** | **v1.11.0**（内嵌 Temporal Server v1.33.0 / UI Server v2.61.0） | `scripts/dev-up.mjs` 启动前校验；升级须同步修改脚本内 `TEMPORAL_CLI_VERSION` 与本表 |

- mac 本机 `pnpm install --frozen-lockfile` 需显式官方源：`--registry=https://registry.npmjs.org`（npmmirror 缺 `@embedded-postgres/darwin-x64@19.0.0-beta.20`，镜像差异）。
- `scripts/dev-up.mjs` 在启动前校验 PATH 上 `temporal` 存在且版本为 v1.11.0，不匹配则拒绝启动并输出安装指引。
- 版本校验状态：Temporal CLI 版本守卫 PASS（本机无 temporal → 拒绝路径实测）；`temporal server start-dev` + 内嵌 PG 端到端连通 `NOT_TESTED`。

## 本地目录

```
docs/
├── prototype/maestro_workbench_prototype_v2.html   # Workbench 交互原型（交互参考，不限定目标能力范围）
└── assets/poc/                                     # Orca 契约 POC 附件
    ├── README.md                                   # POC 包说明
    ├── scripts/                                    # 5 个 POC 脚本（attempt-fencing / git-worktree-claim /
    │                                               #   process-host-contract / pty-wire-contract / runtime-part-graph）
    └── results/p0-poc-results.txt                  # POC 执行结果记录
.rules/
└── feishu-wiki-sync.md                             # 知识库同步规则与 26 篇文档 node_token 清单（仅本地）
```

已同步到知识库的文档不在本地保留 Markdown 副本；新增、修改、重命名、删除一律在知识库进行。

## 合并冲突解决（PR #21 ↔ PR #20）

`feat/i1-t04-inspector-dock`（PR #21）合并 `origin/main`（已含 PR #20 = I1-T05 ⌘K 命令面板）时，`apps/desktop/src/App.tsx` 出现 2 处冲突。解决策略：**状态统一走 `layoutStore.ts`（T04），完整保留 I1-T05 ⌘K 链路，并存 T03 的 `layout-store.ts`**（两个 `useLayoutStore` 经 `useDockStore` / `usePaneStore` 别名区分）。

核对点：

| 来源 | 保留内容 | 核对位置 |
|---|---|---|
| I1-T04（PR #21） | `dockCollapsed` / `dockMaximized` / `dockActiveTab` / `inspectorCollapsed` / `inspectorPinned` 全走 `layoutStore` reducer；`?dock` / `?dockTab` / `?inspector` 取证入口；ContextBar、BottomDock、Inspector 6 类交互接线 | `apps/desktop/src/App.tsx`、`apps/desktop/src/layout/layoutStore.ts` |
| I1-T05（PR #20） | `CommandPalette` import、`commandPaletteOpen`（含 `?palette=open` 初始化）、`handlePaletteSelectRoute`、`⌘K/Ctrl+K` + Esc 快捷键注册、AppBar 搜索按钮 / 快捷操作按钮入口 | `apps/desktop/src/App.tsx`、`apps/desktop/src/layout/CommandPalette.tsx`、`apps/desktop/src/shortcuts.ts` |
| I1-T03 | 双 Pane + Tab / splitRatio / focusedPane / maxPane / 拖拽状态仍走 `layout-store.ts` | `apps/desktop/src/layout/layout-store.ts` |

- 删除：main 侧 `useState(false)` 的 `inspectorCollapsed` / `dockCollapsed` / `dockTab` 及其 setter，以及 HEAD 侧冲突残留的旧 `PaneState` / `INITIAL_LEFT` / `INITIAL_RIGHT`；命令面板仅切路由，无与 dock 状态耦合的命令动作。
- 验证：`pnpm lint`、`pnpm test`、`pnpm --filter @maestro/desktop test`、`pnpm build` 均 RC=0；Edge 无头（CDP 等待动画）截图 `docs/evidence/i1-t04-win/07-conflict-merge-palette.png`（`?palette=open`）与 `08-conflict-merge-dock.png`（`?dock=maximized&dockTab=terminal&palette=open`，双端功能同时渲染）。
