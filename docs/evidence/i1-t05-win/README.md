# I1-T05 Windows 半轮取证：⌘K 命令面板 + 全局搜索入口

- 任务：I1-T05（看板 `rlhxOX`，双处理人：夜寒花碎主轮 / 17600205346 Windows 半轮）
- 规范依据：`docs/process/dual-agent-claim-execution-spec.md` §5.3 / §5.4（v1.1）
- 基线：`main` = `72e8bbcdc3e156af6c8439187821eccdea4e81af`，worktree 分支 `evidence/i1-t05-win-half`
- 取证日期：2027-01-03（本地）｜执行人：Windows 侧 17600205346（账号 `xuesh`）
- 口径：**真实 CDP 按键取证**，未使用 `?palette=open` 钩子，未使用 `--virtual-time-budget`

## 1. 环境表

| 项 | 值 |
|---|---|
| OS | Microsoft Windows 11 家庭版 中文版（10.0.26300.0，x64） |
| Runtime Node | v22.23.4（全局 WebSocket 客户端） |
| pnpm | 12.26.0（v12 自动从本地 store 还原 `node_modules`：+294 包 100% reused，0 downloaded；未显式执行 `pnpm install`） |
| 浏览器 | Microsoft Edge `Edg/159.0.4402.78`（`HeadlessChrome/159.0.0.0`），`--headless=new --no-sandbox --remote-debugging-port=9223 --window-size=1440,900` |
| 视口 | CDP `Emulation.setDeviceMetricsOverride` 1440×900，deviceScaleFactor 1 |
| 服务 | `vite preview --port 4174 --strictPort --host 127.0.0.1` → `http://127.0.0.1:4174/`（HTTP 200） |
| Build | `pnpm --filter @maestro/desktop build` 通过（`tsc --noEmit` + `vite build`，1445 modules，20.28s；仅 chunk >500 kB 警告） |
| Worktree | `C:/Users/xuesh/AppData/Local/Temp/wt-i1-t05-win` |
| 截图 | `00-initial.png` / `01-ctrl-k-open.png` / `02-esc-closed.png` / `03-filter-results.png`（均 1440×900 PNG） |

## 2. 逐项对照表

| 检查项 | 原型依据行 | 实现位置 | 实测结果（CDP DOM + 截图） | 判定 |
|---|---|---|---|---|
| 入口：AppBar 搜索按钮 / 快捷操作按钮 | `docs/prototype/maestro_workbench_prototype_v2.html:250-251`（`case 'search'` / `case 'quick-actions'` → `searchModal()`） | `apps/desktop/src/App.tsx:156-157,246` | 静态代码链路核对一致（两按钮共用 `handleOpenCommandPalette`）；本轮未逐项点击 | 静态对照通过（未点击实测） |
| 快捷键：Ctrl+K 打开面板 | 原型 `:294`（`(metaKey\|\|ctrlKey) && key==='k'` → `preventDefault()` + `searchModal()`），样式 `:47` | `apps/desktop/src/App.tsx:167-186`、`apps/desktop/src/shortcuts.ts:49-65` | `Input.dispatchKeyEvent` 发送真实 Ctrl + KeyK（modifiers=2，keyDown/char/keyUp）；sleep 2s 后 `.ant-modal` opacity=1、7 条 `role=option`、搜索输入框占位符正确 | **PASS**（`01-ctrl-k-open.png`） |
| Esc 关闭面板 | 原型 `:295`（`key==='Escape'` → `closeModal()`） | `apps/desktop/src/App.tsx:177-183`（`when: () => commandPaletteOpen`）、`CommandPalette.tsx:27`（`keyboard={false}` 避免双通道） | 真实 `Escape` keyDown/keyUp，sleep 1s 后 `.ant-modal` 不存在、回到工作台初始态 | **PASS**（`02-esc-closed.png`） |
| 过滤：输入 "work" 收敛结果 | 原型 `:215`（`#command-input` + `.command-results` 结果列表）；`:47` 样式 | `apps/desktop/src/layout/CommandPalette.tsx:40-58`、`command-palette-model.ts:22-52`（`filterCommandItems` 前缀匹配） | 再次真实 Ctrl+K 打开后点击输入框（`Input.dispatchMouseEvent`），以 `rawKeyDown/char/keyUp` 逐字输入 `work`；sleep 1s 后 `input.value === "work"`，结果由 7 条收敛为 3 条：`前往工作台 / 前往工作中心 / 前往工作流`（对应 `workbench` / `work` / `workflows` 路由前缀） | **PASS**（`03-filter-results.png`） |
| 面板内容 / 全局搜索占位说明 | 原型 `:215`（footer 声明真实搜索需权限过滤、离线只读缓存） | `CommandPalette.tsx:60-97` | `01-ctrl-k-open.png` 可见 7 条 7 路由导航项与底部「⌘/Ctrl+K 命令面板 · 全局搜索（占位，数据态归后续域卡）」；无匹配空态与结果点击切路由见未核验项 | 视觉核对通过 |
| 快捷键冲突检查表 | 原型 `:293-295` 全局单监听 | `apps/desktop/src/shortcuts.ts:72-96`（`SHORTCUT_CONFLICT_CHECK`） | 静态代码核对：Chrome/Edge `Ctrl+K` 地址栏默认行为由 `preventDefault()` 拦截；Esc 只在面板打开时消费，Modal `keyboard=false` | 静态对照通过 |

## 3. CDP 脚本要点（脚本存于系统临时目录，未入仓）

路径：`C:/Users/xuesh/AppData/Local/Temp/i1-t05-win-cdp.mjs`（Node 22 全局 `WebSocket` / `fetch`）。

1. `fetch('http://127.0.0.1:9223/json/list')` 取 page target，`new WebSocket(webSocketDebuggerUrl)`，以自增 id 的 `send(method, params)` 收发。
2. `Page.enable` + `Runtime.enable` + `Emulation.setDeviceMetricsOverride(1440,900,1,false)`；`Page.navigate` → `sleep(2000)`（真实延时，替代 `--virtual-time-budget`，避免 antd Modal 过渡冻结在 opacity 0）。
3. 真实 Ctrl+K：`keyDown Control(modifiers=2)` → `keyDown/char/keyUp k(modifiers=2)` → `keyUp Control(modifiers=0)`；`sleep(2000)` 后 `Page.captureScreenshot(format:'png')` 写 `01-ctrl-k-open.png`。
4. `Escape` keyDown/keyUp → `sleep(1000)` → `02-esc-closed.png`；再 Ctrl+K → `sleep(1500)` → 定位 `.ant-modal input` 中心并 `Input.dispatchMouseEvent` 点击 → 逐字 `rawKeyDown/char/keyUp` 输入 `work` → `sleep(1000)` → `03-filter-results.png`。
5. 每步用 `Runtime.evaluate` 读取 `.ant-modal` opacity、`input.value`、`document.activeElement` 与 `role=option` 文本，作为 DOM 断言写入 `command-log.txt`。
6. 诊断记录：headless=new 下 `--window-size=1440,900` 实际渲染视口约 368×320，需用 `Emulation.setDeviceMetricsOverride` 校正；antd Modal 打开后初始焦点在 `DIV`（非输入框），需点击输入框后再发送真实字符键。**未触发成功前的两次诊断失败已如实记录在 `command-log.txt`，最终三项以真实按键通过。**

## 4. 未核验项 / 限制

- 本轮未实测：AppBar 搜索按钮与快捷操作按钮点击、结果项点击选中后切路由、遮罩点击关闭、无匹配「无匹配结果」空态、Esc 在面板关闭态不消费、macOS ⌘K 实际平台键位。
- 证据来自 Edge headless Web 壳预览（`vite preview`）而非 Tauri 原生窗口；原生 WebView 的浏览器级 `Ctrl+K` 拦截需另在桌面壳中复验。
- 全局搜索为原型占位（不接真实搜索数据），符合 I1-T05 范围；`?palette=open` 取证钩子在本轮未使用。
