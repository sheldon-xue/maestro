# I1-T02 Windows 半轮取证：7 入口截图 × 导航联动矩阵对照

- 日期：2027-01-02
- 分支：`feat/i1-t02-win-half`（基线 = main @ c3830dd，PR #17 mac 半轮）
- 联动矩阵事实源：`docs/reviews/i1-t02-nav-linkage-matrix.md`（预期列引用其行号）
- 结论：**7/7 PASS**（org 入口有一条面包屑观察项，见下文"观察项"，不构成 FAIL——矩阵未对逐入口面包屑文本作规定）

## 环境

| 项 | 值 |
|---|---|
| OS | Windows 10.0.26300.10251（build 10251） |
| 浏览器 | Microsoft Edge 159.0.4402.78（`--headless=new` 无头截图） |
| node / pnpm | v22.23.4 / 12.26.0 |
| main HEAD（拉取后） | c3830dd `Merge pull request #17 from sheldon-xue/feat/i1-t02-routes` |
| BUILD_RC | 0（`tsc --noEmit` + `vite build`，8.87s） |
| preview | `vite preview --port 4173`（http://localhost:4173） |
| 截图分辨率 | 1440×900，`--hide-scrollbars` |

## 7 入口对照表

| 入口（route key） | 预期要点（矩阵行） | 实测（截图） | 判定 |
|---|---|---|---|
| `workbench`（route_workbench.png） | Tree 标题 PROJECT WORKSPACE、树含 项目结构+工作项 MAESTRO-142~130+执行资源+工作流×2、默认选中 MAESTRO-142、ContextBar=PROJECT WORKSPACE + 4 操作（矩阵 L13） | 左导航「工作台」高亮；Tree 标题 PROJECT WORKSPACE；MAESTRO-142·68% 选中高亮；顶栏 PROJECT WORKSPACE + 布局/底部面板/Inspector/新建工作项 4 操作；面包屑 工作台/MAESTRO-142；内容占位 | PASS |
| `work`（route_work.png） | Tree WORK CENTER、共用分支、默认 MAESTRO-142、ContextBar WORK CENTER（矩阵 L14） | 左导航「工作中心」高亮；Tree WORK CENTER；MAESTRO-142 选中；ContextBar WORK CENTER（无 4 操作）；面包屑 工作中心/MAESTRO-142；内容区显示「工作中心 · route: work — 占位页」 | PASS |
| `org`（route_org.png） | Tree ORGANIZATION、部门/员工树（组织管理/资源管理）、默认选中空、ContextBar ORGANIZATION（矩阵 L15） | 左导航「AI 组织」高亮；Tree ORGANIZATION，数据为 组织管理（组织总览/AI 员工/团队/角色定义）+ 资源管理（Runtime Nodes/Agent CLI 安装）；树无任何选中行（与原型无 active 行一致）；ContextBar ORGANIZATION；面包屑 AI 组织/MAESTRO-142 | PASS（含观察项①） |
| `workflows`（route_workflows.png） | Tree WORKFLOW LIBRARY、共用分支含工作流×2、默认 MAESTRO-142、ContextBar WORKFLOW LIBRARY（矩阵 L16） | 左导航「工作流」高亮；Tree WORKFLOW LIBRARY；共用分支含 工作流→软件研发标准流程/质量保障流程 两节点；MAESTRO-142 选中；ContextBar WORKFLOW LIBRARY | PASS |
| `knowledge`（route_knowledge.png） | Tree KNOWLEDGE（矩阵 L17，原型 L186-187）、默认选中首行、ContextBar KNOWLEDGE | 左导航「知识中心」高亮；Tree KNOWLEDGE（知识空间×4 + 内容类型×3）；首行「Maestro 项目知识」选中高亮，Inspector 标题联动为「Maestro 项目知识」；ContextBar KNOWLEDGE | PASS |
| `quality`（route_quality.png） | Tree QUALITY CENTER、共用分支（原型无独立分支，矩阵 L18）、默认 MAESTRO-142、ContextBar QUALITY CENTER | 左导航「质量治理」高亮；Tree QUALITY CENTER；数据为共用分支（项目结构/工作项/执行资源/工作流）；MAESTRO-142 选中；ContextBar QUALITY CENTER | PASS |
| `settings`（route_settings.png） | Tree SETTINGS（原型 L188 else 分支）、默认选中首行、ContextBar SETTINGS（矩阵 L19） | 左导航「设置」高亮；Tree SETTINGS（配置→基础设置/成员与权限/Runtime 设置/Agent Adapter/审计与日志）；首行「基础设置」选中高亮，Inspector 标题联动为「基础设置」；ContextBar SETTINGS | PASS |

## 观察项（非 FAIL）

1. **org 路由面包屑/Inspector 残留 MAESTRO-142**：矩阵 L15 仅规定 Tree 默认选中为空与 ContextBar=ORGANIZATION，未规定逐入口面包屑文本与无选中时 Inspector 行为；实测面包屑第二段与 Inspector 标题保持 MAESTRO-142（URL 初始化无点击，全局 click 委托未触发）。与矩阵 L25「切换时重置 Tree 选中」一致，Inspector 联动移交 I1-T04（矩阵 L27）。如实记录，供验收裁量。
2. 无头截图只能验证静态渲染（URL `?route=` 初始化 → 导航高亮/树数据/默认选中/ContextBar）；点击导航切换的交互路径未在本轮覆盖，联动正确性以 URL 参数 + 渲染内容判断。

## 命令清单

```bash
cd D:/WWW/maestro
git checkout main && git pull origin main          # 65aa557 -> c3830dd (fast-forward)
git checkout -b feat/i1-t02-win-half
pnpm --filter @maestro/desktop build               # BUILD_RC=0
pnpm --filter @maestro/desktop exec vite preview --port 4173 --strictPort   # 后台

# 截图（对 7 个 route 逐个执行）
"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new \
  --disable-gpu --window-size=1440,900 --hide-scrollbars \
  --screenshot="<OUT>/route_<key>.png" \
  "http://localhost:4173/?route=<key>"              # key ∈ workbench work org workflows knowledge quality settings
```

完整命令输出见 `command-log.txt`。mac 半轮对照件：`docs/evidence/i1-t02-mac/`（7 张）。
