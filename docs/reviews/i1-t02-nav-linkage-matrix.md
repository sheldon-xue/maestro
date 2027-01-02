# I1-T02 验收件②：导航联动矩阵（7 一级入口 ↔ Tree / 内容区 / ContextBar 联动）

- 日期：2027-01-02
- 任务：I1-T02 验收件②（导航联动矩阵，对照原型）
- 原型唯一事实源：`docs/prototype/maestro_workbench_prototype_v2.html`（`setRoute` L163 / `renderTree` L164-188 / `renderContext` L190-195）
- 实现：`apps/desktop/src/navigation/routes.ts`（路由注册 + 7 套树数据）+ `App.tsx`（state 路由 + `?route=` 初始化）
- 口径：UI-PROTO 交互对照；路由切换时 Tree 数据源、ContextBar 标题、AppBar 面包屑同步刷新（`setRoute` 语义）；内容区为占位页（antd Empty，页面实装归后续迭代各域卡）

## 联动矩阵（7 入口）

| # | 入口（data-route） | Tree 标题（原型依据） | Tree 数据（renderTree 行号） | 默认选中 | 内容区（本卡） | ContextBar |
|---|---|---|---|---|---|---|
| 1 | `workbench` | PROJECT WORKSPACE | L164-182 共用分支（项目结构 + 工作项 MAESTRO-142~130 + 执行资源 + 工作流×2） | MAESTRO-142 | 占位页 | PROJECT WORKSPACE + 4 操作（布局/底部面板/Inspector/新建工作项，占位） |
| 2 | `work` | WORK CENTER | 同上共用分支 | MAESTRO-142 | 占位页 | WORK CENTER |
| 3 | `org` | ORGANIZATION | L183-185（部门/员工树，`data-orgtab`） | 空（原型无 active 行） | 占位页 | ORGANIZATION |
| 4 | `workflows` | WORKFLOW LIBRARY | 共用分支（工作流×2 节点） | MAESTRO-142 | 占位页 | WORKFLOW LIBRARY |
| 5 | `knowledge` | KNOWLEDGE | L186-187 | 首行 | 占位页 | KNOWLEDGE |
| 6 | `quality` | QUALITY CENTER | 共用分支（原型 renderTree 无独立分支，明确属共用） | MAESTRO-142 | 占位页 | QUALITY CENTER |
| 7 | `settings` | SETTINGS | L188 else 分支 | 首行 | 占位页 | SETTINGS |

## 联动行为口径

| 联动项 | 原型行为（依据） | 本卡实现 |
|---|---|---|
| 路由切换 | `setRoute`（L163）：刷新 Tree / ContextBar / Main / Dock / Inspector | state 路由：切换时重置 Tree 选中、更新树数据源/标题、ContextBar 与面包屑同步；Dock/Inspector 保持容器骨架（内容联动移交 I1-T04） |
| URL 初始化 | 原型无（纯内存 state） | 新增 `?route=` 初始化 + replaceState 回写（非法值回退 `workbench`）；仅用于截图取证与 E2E，不构成原型行为发明 |
| Tree 选中 → Inspector | 全局 click 委托（L285-292）联动 Main+Inspector | 选中标题传入 Inspector 标题联动；内容仍占位（I1-T04） |
| Dock 随路由 | `setDockTab` 由路由/场景触发（L213） | 保持 T01 骨架默认 Tab，联动移交 I1-T04 |

## 核对记录

- 路由表核对：7/7 入口经 `?route=` 全部可达（macOS 本机截图取证 `docs/evidence/i1-t02-mac/`，见验收件①）
- Tree 标题与 navLabels 逐项与原型 `title.textContent` 核对一致（实现子代理自查 + 主代理抽核）
