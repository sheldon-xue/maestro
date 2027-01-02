# I1-T04 Windows 证据 · Inspector & Bottom Dock 交互 + 布局 store 状态

- 分支：`feat/i1-t04-inspector-dock`（基于 main HEAD `07c1040`）
- 平台：Windows 11 · node v22.23.4 · pnpm 12.26.0
- 构建：`pnpm --filter @maestro/desktop build && pnpm exec vite preview --port 4173`
- 截图：Edge 无头模式 `--headless=new --window-size=1440,900 --hide-scrollbars`

## 6 类交互对照表

| # | 交互 | 原型依据（maestro_workbench_prototype_v2.html） | 实现 | 验证方式 | 判定 |
|---|------|------|------|----------|------|
| 1 | toggle-dock（ContextBar「底部面板」按钮） | L223 `case'toggle-dock':state.dockOpen=!state.dockOpen` | `layoutStore.ts` reducer `toggle-dock`；`ContextBar.tsx` onToggleDock → dispatch；`App.tsx` 接线 | 单测 layoutStore.test.ts「toggle-dock」+ 截图 01↔02（URL 入口）+ live 点击 | PASS |
| 2 | dock-expand（dock 头部箭头 ⌄/⌃） | L224 `case'dock-expand'`（同 toggle-dock 语义）；renderDock 头部 `${state.dockOpen?'⌄':'⌃'}` | `BottomDock.tsx:70-79` expand 按钮（data-testid=dock-expand）；reducer `dock-expand` | 单测「dock-expand」+ 截图 02（折叠态 ⌃ 手柄） | PASS |
| 3 | dock-maximize（□ 按钮，205↔300px） | L225 `case'dock-maximize':state.dockOpen=true;…style.height…?'':'300px'` | `BottomDock.tsx:31-34 dockHeight()`（折叠 42 / 默认 205 / 最大化 300）+ `BottomDock.tsx:95-104` □ 按钮；reducer `dock-maximize` 强制展开并切换 dockMaximized | 单测「dock-maximize」+ 截图 03（300px）vs 01（205px） | PASS |
| 4 | dock-tab 切换强制展开 | L213 `function setDockTab(tab){state.dockTab=tab;state.dockOpen=true;…}` | reducer `dock-tab`（dockCollapsed 置 false）；`BottomDock.tsx` onTabChange → dispatch | 单测「dock-tab：切 Tab 强制展开」+ live 浏览器点击验证（折叠态下点击「测试输出」→ dock 展开且该 Tab 激活）+ 截图 06 | PASS |
| 5 | toggle-inspector | L221 `case'toggle-inspector':state.showInspector=!state.showInspector` | reducer `toggle-inspector`；`ContextBar.tsx` onToggleInspector + `Inspector.tsx` ✕/⟨ 手柄 | 单测「toggle-inspector」+ 截图 04（关闭，留 28px 手柄） | PASS |
| 6 | inspector-pin（固定态标记） | L222 `case'inspector-pin':state.inspectorPinned=!…classList.toggle('pinned')`（原型仅 toast + class，无行为） | `Inspector.tsx:86-96` ⌑ 按钮（title=固定面板（仅布局壳））+ PINNED Tag 视觉态；reducer `inspector-pin` | 单测「inspector-pin」+ 截图 05（PINNED 标记） | PASS |

## 截图清单（Edge 无头 1440x900）

| 文件 | 状态 | 驱动方式 |
|------|------|----------|
| 01-dock-open-default.png | dock 展开 205px，Tab=运行事件（原型默认 dockTab='events'） | `?route=workbench` |
| 02-dock-collapsed.png | dock 折叠（仅头 42px，⌃ 手柄） | `?route=workbench&dock=collapsed` |
| 03-dock-maximized.png | dock 最大化 300px，Terminal 空态 UNSUPPORTED | `?route=workbench&dock=maximized&dockTab=terminal` |
| 04-inspector-closed.png | Inspector 关闭（28px 竖排手柄） | `?route=workbench&inspector=closed` |
| 05-inspector-pinned.png | Inspector PINNED 标记 | `?route=workbench&inspector=pinned` |
| 06-dock-tab-force-open.png | dock 展开且 Tab=测试输出（交互 4 的终态） | `?route=workbench&dockTab=tests` |

### 临时取证入口声明（README 声明项）

`App.tsx` 挂载时解析一次 `?dock=open|collapsed|maximized&dockTab=…&inspector=open|closed|pinned`
（`layoutStore.ts` `parseLayoutUrlParams`，非法值忽略）。**仅用于无头截图取证与后续 E2E，
不参与持久化（I1-T06），不写 localStorage。**

交互 4（切 Tab 强制展开）无法由无头截图直接驱动点击，采用三重验证：
单测覆盖 reducer 行为 + live 浏览器（WorkBuddy Browser）真实点击确认 +
截图 06 呈现等价终态（展开 + 测试输出 Tab 激活）。

## 空态文案对照（逐 tab，保留 UNSUPPORTED / NOT_TESTED）

| Tab | 原型语义（renderDock，原型 L206） | 实现文案（BottomDock.tsx） |
|-----|------|------|
| Terminal | ➜ 数据源不可用（UNSUPPORTED）；不展示静态测试输出；实际终端由 04 Runtime PTY Session 提供，绑定 attemptId + fenceToken | 同义保留，含「数据源不可用（UNSUPPORTED）」与 04 Runtime PTY Session / attemptId + fenceToken 说明 |
| 运行事件 | UNSUPPORTED 无真实运行事件；不展示静态 WorkflowRun / Attempt 文本；数据源来自 06/04 事件订阅（NOT_TESTED / PASS = 0） | Tag「UNSUPPORTED」+ 原文语义两行，NOT_TESTED / PASS = 0 保留 |
| Agent Inbox | UNSUPPORTED 暂无待处理投递；Delivery 4+2 态由服务端驱动，Inbox 6 态只读展示；Ack 需 acknowledgeDelivery(deliveryId, dedupeKey) | Tag「UNSUPPORTED」+ Delivery 4+2 / Inbox 6 态 / acknowledgeDelivery 说明 |
| 测试输出 | NOT_TESTED 测试输出未接通；数值阈值 NOT_FROZEN（待 I0 设备基线实测）；UNSUPPORTED PASS = 0；禁止以原型静态断言或 Contract-POC 冒充真实客户端证据 | Tag「NOT_TESTED」+「UNSUPPORTED」两行，语义逐条保留 |

## 布局 store 新增状态（layoutStore.ts）

| 字段 | 用途 |
|------|------|
| dockCollapsed | 底部 Dock 折叠（原型 dockOpen 取反） |
| dockMaximized | Dock 最大化 205↔300px |
| dockActiveTab | Dock 活动 Tab（默认 events，同原型） |
| inspectorCollapsed | Inspector 折叠 |
| inspectorPinned | Inspector 固定态标记（仅视觉） |

纯内存态（不写 localStorage，持久化归 I1-T06）；React 接入 `useSyncExternalStore`。

## 验证记录

- `pnpm lint` RC=0（新增 layoutStore.ts / layoutStore.test.ts 后重跑）
- `pnpm test` RC=0（15 tests passed，含新增 14 例）
- `pnpm build` RC=0（修复 Inspector PINNED Tag 后重跑）
- 完整输出见 command-log.txt
