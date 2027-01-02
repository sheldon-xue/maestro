# I1-T04 macOS 半轮证据 · Inspector & Bottom Dock 交互 + 布局 store 状态

- 任务：I1-T04（看板 `r1lBer`，双处理人：17600205346 Windows 主轮 / 夜寒花碎 macOS 半轮；ROT-2）
- 平台：macOS 26.6.2（Build 25G83）· node v22.23.4 · pnpm 12.26.0
- 基线：`origin/main` `1c0d6f0`（PR #21 `19d6c79` 已合并 T04 实现）
- 构建：`pnpm --filter @maestro/desktop build && pnpm exec vite preview --port 4173`
- 截图：Chrome headless `--headless=new --no-sandbox --window-size=1440,900`，CDP + 真实延时（`Page.navigate` → 2000ms → `Page.captureScreenshot`，脚本 `/tmp/cdp-shot.mjs`）
- 口径：本卡为布局壳交互验收，mock/静态页仅验证布局壳行为；业务数据仍为演示数据 / UNSUPPORTED，运行层 `NOT_TESTED`、`PASS = 0` 不变。

## 6 类交互对照表（macOS 实测）

| # | 交互 | 原型依据（maestro_workbench_prototype_v2.html） | 实现 | macOS 验证方式 | 判定 |
|---|------|------|------|----------|------|
| 1 | toggle-dock（ContextBar「底部面板」按钮） | L223 `case'toggle-dock':state.dockOpen=!state.dockOpen` | `layoutStore.ts` reducer `toggle-dock`；`ContextBar.tsx` onToggleDock → dispatch；`App.tsx` 接线 | 单测 layoutStore.test.ts「toggle-dock」+ 截图 01↔02（URL 入口） | PASS |
| 2 | dock-expand（dock 头部箭头 ⌄/⌃） | L224 `case'dock-expand'`（同 toggle-dock 语义）；renderDock 头部 `${state.dockOpen?'⌄':'⌃'}` | `BottomDock.tsx:70-79` expand 按钮（data-testid=dock-expand）；reducer `dock-expand` | 单测「dock-expand」+ 截图 02（折叠态 ⌃ 手柄） | PASS |
| 3 | dock-maximize（□ 按钮，205↔300px） | L225 `case'dock-maximize':state.dockOpen=true;…style.height…?'':'300px'` | `BottomDock.tsx:31-34 dockHeight()`（折叠 42 / 默认 205 / 最大化 300）+ `BottomDock.tsx:95-104` □ 按钮；reducer `dock-maximize` 强制展开并切换 dockMaximized | 单测「dock-maximize」+ 截图 03（300px）vs 01（205px） | PASS |
| 4 | dock-tab 切换强制展开 | L213 `function setDockTab(tab){state.dockTab=tab;state.dockOpen=true;…}` | reducer `dock-tab`（dockCollapsed 置 false）；`BottomDock.tsx` onTabChange → dispatch | 单测「dock-tab：切 Tab 强制展开」+ 截图 06（dock 展开 + 测试输出 Tab 激活） | PASS |
| 5 | toggle-inspector | L221 `case'toggle-inspector':state.showInspector=!state.showInspector` | reducer `toggle-inspector`；`ContextBar.tsx` onToggleInspector + `Inspector.tsx` ✕/⟨ 手柄 | 单测「toggle-inspector」+ 截图 04（关闭，留 28px 手柄） | PASS |
| 6 | inspector-pin（固定态标记） | L222 `case'inspector-pin':state.inspectorPinned=!…classList.toggle('pinned')`（原型仅 toast + class，无行为） | `Inspector.tsx:86-96` ⌑ 按钮（title=固定面板（仅布局壳））+ PINNED Tag 视觉态；reducer `inspector-pin` | 单测「inspector-pin」+ 截图 05（PINNED 标记） | PASS |

## 截图清单（Chrome headless 1440x900，macOS）

| 文件 | 状态 | 驱动方式 |
|------|------|----------|
| screenshots/01-dock-open-default.png | dock 展开 205px，Tab=运行事件（原型默认 dockTab='events'） | `?route=workbench` |
| screenshots/02-dock-collapsed.png | dock 折叠（仅头 42px，⌃ 手柄） | `?route=workbench&dock=collapsed` |
| screenshots/03-dock-maximized.png | dock 最大化 300px，Terminal 空态 UNSUPPORTED | `?route=workbench&dock=maximized&dockTab=terminal` |
| screenshots/04-inspector-closed.png | Inspector 关闭（28px 竖排手柄） | `?route=workbench&inspector=closed` |
| screenshots/05-inspector-pinned.png | Inspector PINNED 标记 | `?route=workbench&inspector=pinned` |
| screenshots/06-dock-tab-force-open.png | dock 展开且 Tab=测试输出 | `?route=workbench&dockTab=tests` |

## 与 Windows 主轮证据对照

- Windows 主轮证据：`docs/evidence/i1-t04-win/`（README + 命令日志，含 6 类交互对照、空态文案对照与 6 态截图）。
- macOS 半轮复核结论：6 类交互在 macOS 上渲染终态与 Windows 一致；`?dock` / `?dockTab` / `?inspector` 取证入口生效；仍不写 localStorage（持久化归 I1-T06）。

## 验证记录（macOS）

- `tsc --noEmit`：RC=0
- `vitest run`：5 files / 57 tests passed（含 layoutStore.test.ts 14 例、layout-persistence.test.ts 20 例）
- `vite build`：RC=0
- `pnpm lint`：RC=0
- 完整输出见 `command-log.txt`
