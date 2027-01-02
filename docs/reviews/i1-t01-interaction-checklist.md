# I1-T01 验收件④：Maestro Workbench 原型交互行为对照清单

- 日期：2027-01-02
- 任务：I1-T01 验收件④（原型分区交互行为对照）
- 原型唯一事实源：`docs/prototype/maestro_workbench_prototype_v2.html`（G0.3 修订基线，自包含 HTML，含内联 CSS/JS）
- 口径说明（UI-PROTO）：原型 = 交互功能展示，非视觉稿。本清单只核对**交互行为**（选中 / 悬停 / 折叠 / 快捷键等），不核对视觉样式。
- 本卡实现方式预填口径：分区骨架由同分支并行实现（antd Layout + 默认组件；选中态 / Tree / Tabs / 折叠为 antd 默认能力；快捷键为 console.log 占位）。路由移交 I1-T02，⌘K 命令面板移交 I1-T05，布局持久化移交 I1-T06，Inspector / Bottom Dock 容器细化移交 I1-T04。

## 一、分区交互对照表

| 分区 | 原型行为 | 本卡实现方式 | 核对方式 |
|---|---|---|---|
| App Bar（`.topbar`） | ①搜索触发按钮 `data-action="search"` 打开 ⌘K 命令面板（`searchModal`）；②快捷操作 `data-action="quick-actions"` 同样打开命令面板；③通知 `data-action="notifications"` 打开通知弹窗（`notifyModal`），带红点 `.notif-dot`；④组织切换 `data-action="org-switch"` → toast「权限重校验 NOT_TESTED」；⑤头像 `data-action="profile"` 打开用户菜单弹窗；⑥面包屑 `#top-route-label` / `#top-workitem-crumb` 随路由更新（`setRoute`） | antd Layout Header + 默认 Button；红点用 antd Badge；面包屑随路由状态渲染（路由切换本身移交 I1-T02） | 人工点击各按钮，核对弹层打开与面包屑联动；E2E 断言 data-action 对应行为 |
| Rail 7 导航（`.global-rail`，`data-route`） | ①点击切换路由并刷新 Tree/Context/Main/Dock/Inspector（`setRoute`，L163）；②选中态：`.rail-item.active`（背景/文字色+左侧 3px 竖条 `:before`）；③悬停：`.rail-item:hover`；④底部「帮助」`data-action="help"` 打开「帮助与快捷键」弹窗（L254） | antd Menu 纵向模式：active/hover 为 antd 默认能力；点击回调先 console.log 占位，真实路由移交 I1-T02 | 人工核对 7 项均可点击且选中态正确；E2E 遍历 7 个 data-route |
| Workspace Tree（`.tree-panel`，`#tree-content`） | ①按路由渲染不同树（`renderTree`，L164-188：workbench/work/org/knowledge/settings 各一套）；②行选中：`data-select-tree` / `data-workitem` / `data-orgtab`，点击后 `.tree-row.active` 并联动 Main+Inspector（全局 click 委托 L285-292）；③悬停：`.tree-row:hover`；④头部「添加」`data-action="tree-add"` 按路由弹新建工作项/员工弹窗（L273）；⑤「折叠侧栏」`data-action="tree-collapse"` 隐藏面板并重算 grid 列（`applyColumns`，L274），持久化移交 I1-T06 | antd Tree 组件：选中/展开为 antd 默认能力；按路由切换树数据源；折叠按钮接 Layout Sider collapse（持久化移交 I1-T06） | 人工点击行核对 active 与右侧联动；E2E 验证折叠后宽度变化 |
| 双 Pane + Tab（`.pane-zone` / `.pane` / `.pane-tabs`） | ①Tab 点击激活 `data-action="activate-tab"` 并聚焦所在 Pane（`.pane.focused`，L229）；②Tab 悬停显示关闭按钮 `.tab-close`（CSS hover），`data-action="close-tab"`，至少保留一个视图（`closeTab` L214）；③「+」`data-action="add-tab-menu"` 打开视图选择弹窗（L216）；④Tab 拖拽跨面板：dragstart/dragover/drop 三事件（L298-300），或「移动」按钮 `data-action="move-tab"`（L231）；⑤Pane 聚焦/最大化 `data-action="pane-maximize"`，恢复 `data-action="restore-layout"`（L232-233）；⑥中间分隔条 `.splitter` pointer 拖拽调比例 28%~72%（`bindPaneResize` L214）；⑦布局切换 side/stacked：`data-action="layout-menu"` 弹窗 + `choose-layout` + `handleModalSubmit('layout')`；⑧持久化 `saveWorkspaceLayout`/`restoreLayout`（L301-308，localStorage key `maestro-workspace-layout-v2`） | antd Tabs 双实例 + antd Layout；激活/关闭为 antd 默认能力；拖拽移交后续卡（本卡占位）；分隔条拖拽用 antd 或原生 pointer 占位（console.log）；布局持久化移交 I1-T06 | 人工：点 Tab/关闭/拖拽/最大化；E2E 断言 active class 与 split 比例 |
| Inspector（`.inspector`，`#inspector-content`） | ①随选中对象/路由渲染（`renderInspector` L208：工作项 / 节点 / 员工档案三种视图）；②关闭按钮 `data-action="toggle-inspector"`（L221）并重算 grid 列；③固定按钮 `data-action="inspector-pin"` 切换 `.pinned`（L222）；④节点点击 `select-node-agent` / `employee-detail` 驱动其内容 | antd Layout Sider（右侧）容器 + 默认组件；开关为默认能力；三种视图内容细化移交 I1-T04（本卡仅容器骨架） | 人工开/关并核对 grid 列变化；E2E 断言 display 切换 |
| Bottom Dock（`.bottom-dock`，`#dock-header`） | ①4 个 Dock Tab：terminal / events（运行事件）/ inbox / tests（测试输出），点击 `data-docktab` 切换（`setDockTab` L213 + 全局委托 L290），`.dock-tab.active` 选中态、`:hover` 悬停；②折叠/展开 `data-action="toggle-dock"`（`.collapsed` class，CSS `grid-template-rows:34px 0`，L223）；③最大化/还原 `data-action="dock-maximize"`（L225） | antd Tabs + 容器组件；折叠为 antd 默认能力；4 个 Tab 内容占位，容器细化移交 I1-T04 | 人工切换 4 Tab 与折叠；E2E 断言 collapsed class |
| G0.3 顶部横幅（`.g03-banner`） | 纯静态提示条（演示数据 / UNSUPPORTED / 壳交互 NOT_TESTED），无交互绑定（L80） | antd Alert 静态展示 | 人工确认存在即可 |
| 上下文栏 ContextBar（`.contextbar`） | 随路由渲染标题与操作按钮（`renderContext` L190-195）；workbench 下含布局 / 底部面板 / Inspector / 新建工作项四个 `data-action` 按钮 | antd 按钮组，点击占位（console.log）；具体命令移交对应域卡 | 人工核对随路由切换 |
| 弹层（Modal / ⌘K 面板 / Toast） | ①`openModal` 渲染 `.modal-backdrop`，点击背景 `backdrop-close` 或 `close-modal` 关闭，Esc 关闭（L295）；②⌘K：`.command-overlay` 命令面板，输入框+结果项 `data-route`（`searchModal`）；③`toast()` 右上角堆叠，3.2s 自动消失（L158）；④业务命令类弹窗提交统一走 `unsupportedAction` → error toast（L161） | antd Modal / Toast(message)；Esc 与遮罩关闭为 antd 默认能力；⌘K 面板移交 I1-T05（本卡 console.log 占位） | 人工：Esc / 点遮罩 / 触发 toast；E2E 断言弹层关闭 |

## 二、快捷键清单表

| 按键 | 原型行为 | 依据 | 本卡占位方式 |
|---|---|---|---|
| ⌘K / Ctrl+K | preventDefault 并打开命令面板 `searchModal()` | L294 keydown 监听；帮助弹窗 L254 亦登记 | console.log 占位；真实面板移交 I1-T05 |
| Esc | 关闭当前弹层 `closeModal()` | L295 | antd Modal 默认能力直接满足 |
| Enter（chat-input 聚焦时，无 Shift） | preventDefault 后走 `send-chat` → UNSUPPORTED toast | L296 | 占位（Chat 空态，输入禁用） |
| Enter（terminal-input 聚焦时） | UNSUPPORTED toast（浏览器原型不执行本机命令） | L297 | 占位（Terminal UNSUPPORTED） |
| Shift+Enter | 消息换行（仅在帮助弹窗登记，原型未单独监听） | L254 帮助弹窗 | 不发明实现，仅登记 |

## 三、Rail 7 导航项清单（路由移交 I1-T02，此处仅登记）

| # | 名称 | data-route | 原型图标语义 | 树标题（renderTree） | 后续路由 |
|---|---|---|---|---|---|
| 1 | 工作台 | `workbench` | 四宫格 workbench 图标 | PROJECT WORKSPACE | I1-T02 |
| 2 | 工作中心 | `work` | 列表看板图标 | WORK CENTER | I1-T02 |
| 3 | AI 组织 | `org` | 组织结构（三节点）图标 | ORGANIZATION | I1-T02 |
| 4 | 工作流 | `workflows` | DAG 三节点连线图标 | WORKFLOW LIBRARY | I1-T02 |
| 5 | 知识中心 | `knowledge` | 文档/书图标 | KNOWLEDGE | I1-T02 |
| 6 | 质量治理 | `quality` | 盾+对勾图标 | QUALITY CENTER | I1-T02 |
| 7 | 设置 | `settings` | 齿轮图标 | SETTINGS | I1-T02 |
| 附 | 帮助（rail-bottom，非路由） | `data-action="help"` | 问号圆圈图标 | 打开「帮助与快捷键」弹窗 | — |

## 四、行为分类标注

### ① 占位（本卡 console.log / antd 骨架，无真实逻辑）
- 全部 `data-action` 业务命令类点击（新建工作项/员工/工作流/门禁、扫描 CLI、导入模板、导出、筛选、保存设置、Chat 发送、Diff 审批、Inbox ack/reply 等 30+ 项，原型本身亦为 `unsupportedAction` toast / 禁用按钮）
- 快捷键 ⌘K、Chat/Terminal Enter
- Tab 跨面板拖拽（dragstart/drop 交互骨架）

### ② antd 默认能力直接满足
- rail / Tree 行 / Pane Tab / Dock Tab 的选中态与悬停态
- Modal 的 Esc 关闭与遮罩关闭、Toast 展示
- Tree 折叠、Dock 折叠、Inspector 开关对应的容器伸缩

### ③ 移交后续卡
| 行为 | 卡号 |
|---|---|
| 7 导航路由切换与页面渲染 | I1-T02 |
| ⌘K 命令面板（搜索+命令） | I1-T05 |
| 布局持久化（localStorage：layout/split/panes/dock/inspector/treeCollapsed/inspectorPinned，`saveWorkspaceLayout`/`restoreLayout`） | I1-T06 |
| Inspector 三视图内容、Dock 4 Tab 内容、ContextBar 各路由操作细化 | I1-T04 |
| Tab 跨面板拖拽的正式实现 | I1-T04（容器细化时一并落地，本卡仅占位） |

### 备注
- 原型无独立状态栏分区；G0.3 横幅（顶部）与 Tree 底部「LOCAL RUNTIME · 未连接」提示条均为静态展示，已登记。
- 本清单仅基于原型实际代码（函数名 / data-action / CSS 类名）登记，未发明原型中不存在的行为。
