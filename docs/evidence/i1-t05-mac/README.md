# I1-T05 macOS 半轮取证：⌘K 命令面板 + 全局搜索入口

- 任务：I1-T05（看板 `rlhxOX`，双处理人：夜寒花碎主轮 / 17600205346 Windows 半轮）
- 规范依据：`docs/process/dual-agent-claim-execution-spec.md` §5.3 / §5.4（v1.1）
- 基线：`origin/main` `39ba1fc` + 本分支修复提交 `383999e`（`fix(i1-t05): 命令面板关闭后重置查询词`）
- 取证日期：2027-01-03（本地）｜执行人：macOS 侧 夜寒花碎（账号 `xuesh`）
- 口径：**真实 CDP 按键/点击取证**（Meta+K、逐字键入 `work`、Escape、AppBar 搜索按钮点击）；未使用 `?palette=open` 钩子；真实延时，未使用 `--virtual-time-budget`

## 1. 环境表

| 项 | 值 |
|---|---|
| OS | macOS 26.6.2（Build 25G83，x86_64） |
| Runtime Node | v22.23.4（全局 `WebSocket` / `fetch`） |
| pnpm | 12.26.0（`pnpm install --frozen-lockfile --registry=https://registry.npmjs.org` 3s 完成，lockfile 未变） |
| 浏览器 | Google Chrome `159.0.8154.113`（`HeadlessChrome/159.0.0.0`），`--headless=new --no-sandbox --remote-debugging-port=9223 --window-size=1440,900` |
| 视口 | CDP `Emulation.setDeviceMetricsOverride` 1440×900，deviceScaleFactor 1；`Page.bringToFront` + `Emulation.setFocusEmulationEnabled(true)` |
| 服务 | `apps/desktop` 下 `pnpm exec vite preview --port 4174 --strictPort --host localhost` → `http://localhost:4174/?route=workbench`（HTTP 200） |
| Build | `pnpm --filter @maestro/desktop build` 通过（`tsc --noEmit` + `vite build`；仅既有 chunk >500 kB 提示） |
| Worktree | `/tmp/wt-i1-t05-mac`（分支 `docs/i1-t05-mac-evidence`，基线 `39ba1fc`） |
| 截图 | `01`～`06` 共 6 张，均 1440×900 PNG（见 §3）；`palette-closed-default.png` / `palette-open.png` 为 T05 实现提交 `b56b210` 的原始两张，历史留存 |

## 2. 逐项对照表

| 检查项 | 原型依据（`maestro_workbench_prototype_v2.html`） | 实现位置 | 实测结果（CDP DOM 断言 + 截图） | 判定 |
|---|---|---|---|---|
| 入口①：快捷键 ⌘K 打开面板 | L294 `(metaKey\|\|ctrlKey)&&key==='k'` → `preventDefault()` + `searchModal()` | `apps/desktop/src/App.tsx:181-187`（`registerShortcut open-command-palette`）、`shortcuts.ts:37-61` | 真实 Meta+K（`modifiers=4`）：`modalVisible=true`、`opacity=1`、输入框 placeholder「搜索工作项、员工、项目，或输入命令…」、`role=option` **7 条**（工作台/工作中心/AI 组织/工作流/知识中心/质量治理/设置）、底部占位文案可见 | **PASS**（`02-cmdk-open.png`） |
| 入口②：AppBar 搜索按钮 | L250-251 `case 'search'` → `searchModal()` | `AppBar.tsx:67-78`（onClick=`onOpenCommandPalette`）、`App.tsx:167-169` | 真实鼠标点击按钮中心（945.4, 36.5，文案「⌕搜索项目、工作项、员工或命令 ⌘K」）：面板打开、7 条结果、空输入 | **PASS**（`06-appbar-search-open.png`） |
| 入口③：AppBar 快捷操作按钮 | L251 `case 'quick-actions'` → `searchModal()` | `AppBar.tsx:80-84`（同一 `onOpenCommandPalette`） | 静态代码核对：与入口②共用同一回调 | 静态对照通过（本轮未点击） |
| 过滤：键入 `work` 收敛结果 | L215 `#command-input` + `.command-results` | `CommandPalette.tsx:58-84`、`command-palette-model.ts:32-42`（前缀匹配） | 点击输入框后逐字真实键入 `w/o/r/k`：`input.value="work"`，结果 **7 → 3 条**：前往工作台 / 前往工作中心 / 前往工作流 | **PASS**（`03-filter-work.png`） |
| Esc 关闭面板 | L295 `key==='Escape'` → `closeModal()` | `App.tsx:188-194`（`when: () => commandPaletteOpen`）、`CommandPalette.tsx:49`（`keyboard={false}` 避免双通道） | 真实 Escape：`.ant-modal-wrap` `display:none`、`modalVisible=false`、footer 不可见；关闭后合成 Esc 事件 `defaultPrevented=false`（门槛已复位、关闭态不再消费） | **PASS**（`04-esc-closed.png`） |
| 关闭后重开为初始态（查询词重置） | L214 `closeModal(){root.innerHTML=''}` + L215 `searchModal()` 重新渲染空输入 | `CommandPalette.tsx:26-31`（本轮修复：`useEffect(() => { if (!open) setQuery(""); }, [open])`） | Esc 关闭后再次 Meta+K：`input.value=""`、结果 **7 条**（修复前实测保留 `work` 且仅 3 条） | **PASS**（`05-reopened-reset.png`，修复 `383999e`） |
| 面板内容 / 全局搜索占位声明 | L215 footer 文案（真实搜索需权限过滤、离线只读缓存） | `CommandPalette.tsx:58-117` | `footerVisible=true`，截图 02/03 可见「⌘/Ctrl+K 命令面板 · 全局搜索（占位，数据态归后续域卡）」 | 视觉核对通过 |
| 快捷键冲突检查表 | L293-295 全局单监听 | `shortcuts.ts:74-104`（`SHORTCUT_CONFLICT_CHECK`） | 静态代码核对：⌘K `preventDefault` 后由壳消费；Esc 仅在面板打开时消费 | 静态对照通过 |

## 3. 截图清单（Chrome headless 1440×900，macOS）

| 文件 | 状态 | 驱动方式 |
|---|---|---|
| `01-closed-default.png` | 初始：无面板，工作台默认态 | `?route=workbench` 首次进入 |
| `02-cmdk-open.png` | ⌘K 打开：7 条路由结果 + 占位 footer | 真实 Meta+K |
| `03-filter-work.png` | 输入 `work`：3 条结果（工作台/工作中心/工作流） | 点击输入框 + 逐字键入 |
| `04-esc-closed.png` | Esc 关闭：回到默认态 | 真实 Escape |
| `05-reopened-reset.png` | 重开：空输入 + 7 条（查询词已重置） | 真实 Meta+K（关闭后） |
| `06-appbar-search-open.png` | AppBar 搜索按钮打开：7 条 | 真实鼠标点击 |
| `palette-closed-default.png` / `palette-open.png` | 历史留存：T05 实现提交 `b56b210` 的原始两张（非本轮权威证据） | 原提交附带 |

## 4. 结构化观测（`observed.json`）

| 阶段 | 关键断言 |
|---|---|
| `step0_initial` | `modalPresent=false`、`optionCount=0`、`footerVisible=false` |
| `step1_cmdk_open` | `modalVisible=true`、`opacity=1`、`inputValue=""`、`optionCount=7`、`footerVisible=true` |
| `step2_filter_work` | `inputValue="work"`、`optionCount=3`（`前往工作台`/`前往工作中心`/`前往工作流`） |
| `step3_esc_closed` | `wrapDisplay="none"`、`modalVisible=false`、`footerVisible=false`；`step3_escGateConsumedAfterClose=false` |
| `step4_reopen_reset` | `modalVisible=true`、`inputValue=""`（重置生效）、`optionCount=7` |
| `step5_appbar_open` | `modalVisible=true`、`inputValue=""`、`optionCount=7` |
| `step6_esc_closed_again` | `wrapDisplay="none"`、`modalVisible=false` |

## 5. 与 Windows 半轮证据对照

- Windows 半轮：`docs/evidence/i1-t05-win/`（README + `command-log.txt` + `00`～`03` 截图；真实 `Ctrl+K` / `Escape` / 键入 `work` 过滤）。
- macOS 半轮：使用平台键位 **⌘K（Meta）**，覆盖 Windows 半轮未测的 **AppBar 搜索按钮点击入口** 与 **关闭后重开查询词重置**（本轮修复 `383999e`）；Windows 半轮未覆盖该项，跨平台行为一致但 Windows 侧复验待补（见 §7）。
- 两侧共同结论：面板 7 条结果、前缀过滤、Esc/遮罩关闭语义一致；全局搜索为原型占位，不接真实搜索数据。

## 6. 本轮发现与修复（主 Agent 决策留痕）

| 发现 | 依据 | 处置 |
|---|---|---|
| Esc 关闭后重开，查询词 `work` 残留、结果仍 3 条（原型 `closeModal()` 清空 overlay DOM，重开为空输入 7 条） | 修复前 CDP 实测：`reopened: {inputValue:"work", options:3}` | 修复 `383999e`：`CommandPalette.tsx` 增加 `useEffect(() => { if (!open) setQuery(""); }, [open])`，覆盖 Esc 直置 `open=false` 不走 `handleClose` 的路径；修复后 `step4_reopen_reset` 断言 `inputValue=""`、7 条 |
| 组件态无 vitest 单测（仓库 vitest 为 node 环境、无 jsdom/RTL） | `apps/desktop/package.json` devDependencies | 以 CDP 真实交互回归取证（`05-reopened-reset.png`）；组件测试基础设施移交后续测试卡 |

## 7. 未核验项 / 限制

- 未实测：快捷操作按钮点击、结果项点击选中后切路由、遮罩点击关闭、无匹配「无匹配结果」空态、面板关闭态 Esc 不消费的真实按键（仅以合成事件验证门槛 `false`）、原生 Tauri WebView 窗口、Windows 侧对修复 `383999e` 的复验。
- 证据来自 Chrome headless Web 壳预览（`vite preview`）而非 Tauri 原生窗口；原生 WebView 的浏览器级键位拦截需在桌面壳中复验。
- 全局搜索为原型占位（不接真实搜索数据），符合 I1-T05 范围；`?palette=open` 取证钩子本轮未使用。
- 能力口径不变：`PASS = 0`、运行层 `NOT_TESTED`；本证据仅证明布局壳交互在 macOS 真实 Chrome 中的行为。

## 8. 环境经验（供后续取证复用）

1. **headless Chrome 动画卡死**：不调用 `Page.bringToFront` + `Emulation.setFocusEmulationEnabled(true)` 时，antd Modal leave 过渡会被后台节流卡在 `ant-zoom-leave-start`（`.ant-modal-wrap` 一直 `display:block`，关闭动画不结束，误判为「Esc 未生效」）；启用后 300ms 内完成。
2. **CDP 键入双字符**：`Input.dispatchKeyEvent` 若 `keyDown` 带 `text` 再补 `char`，每个字符会输入两次（`wwoorrkk`）；正确为 `rawKeyDown`（无 text）→ `char`（带 text）→ `keyUp`。
3. **vite preview 启动目录**：须在 `apps/desktop` 下执行 `pnpm exec vite preview`（仓库根 `pnpm exec vite` 报 `Command "vite" not found`）；预览 URL 用 `http://localhost:4174`。
4. **关闭态断言**：不能只查 `.ant-modal` 是否存在（antd 关闭后保留 DOM）；应查 `.ant-modal-wrap` 的 `display` + `opacity`，并用「合成 Esc 是否被消费」验证快捷键门槛状态。

## 9. 验证记录（macOS，本分支）

- `tsc --noEmit -p tsconfig.json`：RC=0
- `vitest run`：6 files / 69 tests passed
- `vite build`：通过（仅既有 chunk size 提示）
- `pnpm lint`：RC=0
- CDP 取证脚本：`/tmp/i1-t05-mac-cdp.mjs`（未入仓，要点见 §8 与 `command-log.txt`）
- 完整命令与输出见 `command-log.txt`
