# I1-T06 macOS 半轮证据 · WorkspaceLayout 持久化（v2 复合键 / 重启恢复 / 坏数据降级 / v1→v2 迁移）

- 任务：I1-T06（ROT-2 双平台；本目录为 macOS 半轮，Windows 半轮由 Windows 执行者另出）
- 平台：macOS 26.6.2（Build 25G83）· node v22.23.4 · pnpm 12.26.0 · Chrome headless（CDP，真实点击/拖拽 + 持久 profile 重启）
- 基线：`origin/main` `1c0d6f0` + 本分支 `feat/i1-t06-persistence-wiring`
- 构建：`pnpm --filter @maestro/desktop build && pnpm exec vite preview --port 4174`
- 口径：布局壳持久化验收；业务数据仍为演示数据 / UNSUPPORTED，运行层 `NOT_TESTED`、`PASS = 0` 不变。

## 1. 实现接线（本分支）

| 文件 | 变更 |
|---|---|
| `apps/desktop/src/layout/layout-persistence-runtime.ts` | 新增：`parseLayoutOwnerFromSearch`（`?uid&org[&scope]`，缺失即 memory-only）、`restoreLayoutFromStorage`（v2 读取/坏键清理/v1→v2 迁移/降级修复写回）、`saveLayoutToStorage`、`attachLayoutPersistence`（恢复两侧 store + 订阅自动保存） |
| `apps/desktop/src/layout/layout-store.ts` | 新增 `hydrateLayoutState` 恢复入口（不改动既有动作语义） |
| `apps/desktop/src/layout/layoutStore.ts` | 新增 `hydrateState` 恢复入口（不改动 reducer 语义） |
| `apps/desktop/src/App.tsx` | 挂载 effect：按 owner 恢复并订阅自动持久化，随后应用 T04 取证 URL 参数 |
| `apps/desktop/src/layout/layout-persistence-runtime.test.ts` | 新增 12 例单测（复合键/首次无键/坏 JSON/未知版本/v1 迁移/坏 Tab 降级/往返/无 owner 不写脏键） |

复合键：`maestro:layout:v2:${userId}:${organizationId}:${scope}`；轨迹身份未就绪（URL 无 `uid`/`org`）时保持纯内存态、不读不写 localStorage。取证 URL 钩子 `?uid=u-1001&org=org-42` 仅提供归属身份，不改变业务行为。

## 2. 重启恢复验收清单对照（macOS 实测）

| # | 动作 | 执行方式 | 结果 |
|---|---|---|---|
| 1 | 修改分栏比例 | CDP 真实鼠标拖拽分隔条（`aria-label=调整左右面板分栏比例`） | splitRatio 0.5 → 0.6119 |
| 1 | 新增 Tab + 激活 | 点击左 Pane 「＋」→ 选择 `Diff Review · BLOCKED` | 左 Pane tabs 追加 diff 且 activeKey=diff |
| 1 | 切换 pane 聚焦/激活 | 点击右 Pane `Preflight / 能力矩阵` | 右 Pane activeKey=preflight |
| 1 | 切换 Dock Tab | 点击 `测试输出` | dock.activeTab=tests |
| 1 | 折叠 Dock | 点击 `底部面板`（`data-testid=toggle-dock`） | dock.collapsed=true |
| 1 | 固定 Inspector | 点击 `data-testid=inspector-pin` | inspector.pinned=true（PINNED 标签可见） |
| 2 | 关闭浏览器进程并重启（同一 user-data-dir profile） | 终止 Chrome 后重新启动并打开同一 URL | 复合键命中，自动加载 v2 |
| 3 | 断言状态一致 | 对比 `observed.json` after ↔ restored | splitRatio 0.6119、左/右 activeKey 与 tabs、dock collapsed/activeTab、inspector pinned 全部一致；`02-after-adjust.png` 与 `03-after-restart-restored.png` 视觉一致 |
| 4 | 注入坏 JSON（`{bad json`）→ 重载 | `localStorage.setItem` 后重载 | 回退默认布局、不崩溃、坏键被清理（`raw=null`） |
| 4 | 注入 v1 载荷（schemaVersion=1, splitRatio=0.62）→ 重载 | 同上 | 迁移为 schemaVersion=2 并写回（含 owner/savedAt/dock/inspector 默认），splitRatio 保留 0.62 |
| 4 | 注入坏 v2（未知 Tab `ghost`、splitRatio 0.95）→ 重载 | 同上 | 降级修复：ghost 剔除并注入默认首项 chat、splitRatio 钳制 0.72、bad raw.owner 被入参 owner 覆盖并写回 |
| 5 | 无 owner 访问（`?route=workbench`）并点击折叠 Dock | 点击后检查 localStorage | 不产生新键、不修改既有键（memory-only） |

## 3. 截图清单（Chrome headless 1440x900，macOS）

| 文件 | 状态 |
|---|---|
| screenshots/01-initial-default.png | 首次进入（无持久化键）默认布局；localStorage 为空 |
| screenshots/02-after-adjust.png | 真实交互后：左 Diff 激活、右 Preflight 激活、dock 折叠且 activeTab=测试输出、Inspector PINNED、分栏变宽 |
| screenshots/03-after-restart-restored.png | 关闭浏览器重启后：与 02 完全一致的恢复态 |
| screenshots/04-bad-json-degraded.png | 坏 JSON：安全降级回默认布局且坏键被清理 |
| screenshots/05-v1-migrated.png | v1 schemaVersion=1 迁移为 v2（splitRatio 0.62、focusedPane=right） |
| screenshots/06-badtab-degraded.png | 未知 Tab/越界 splitRatio 降级修复并写回（左 chat、比例 0.72、dock 折叠、PINNED） |
| screenshots/07-no-owner-memory-only.png | 无 owner：不读写 localStorage，保持内存态 |

## 4. 结构化观测（observed.json）

`observed.json` 保存各阶段 `{raw, parsed, activeTabs, dockCollapsed, pinnedTag, siderWidths}` 观测值，关键断言：

- after/restored: `schemaVersion=2`, `owner={userId:"u-1001",organizationId:"org-42",scope:"workbench"}`, `splitRatio≈0.6119`, `dock={collapsed:true,maximized:false,activeTab:"tests"}`, `inspector={collapsed:false,pinned:true}`
- degraded(bad json): `raw=null`（坏键已清理）
- migrated(v1): `schemaVersion=2`, `splitRatio=0.62`, 补齐 `dock/inspector/owner/savedAt`
- badtab: `splitRatio=0.72`, 左 Pane 仅 `chat`，`owner` 为入参 owner
- noOwner: 操作前后 localStorage 键集合一致

## 5. 验证记录（macOS）

- `tsc --noEmit`：RC=0
- `vitest run`：6 files / 69 tests passed（含新增 layout-persistence-runtime.test.ts 12 例）
- `vite build`：RC=0
- `pnpm lint`：RC=0
- 完整命令输出见 `command-log.txt`

## 6. 遗留

- Windows 半轮重启恢复取证（`docs/evidence/i1-t06-win/`）待 Windows 执行者完成；本卡保持 running，双半轮齐备后汇总闭环。
