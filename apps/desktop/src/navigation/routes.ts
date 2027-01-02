// I1-T02：路由注册与各路由 Workspace Tree 数据源
// 事实源：docs/prototype/maestro_workbench_prototype_v2.html
// - 7 个导航项与显示名：navLabels（原型 L152）
// - 树数据归属：renderTree（原型 L164-188）
//   * workbench / work / workflows / quality 共用「PROJECT WORKSPACE」树（L164-182）
//   * org 专用 ORGANIZATION 树（L183-185）
//   * knowledge 专用 KNOWLEDGE 树（L186-187）
//   * settings 走 else 分支 SETTINGS 树（L188）
// 原型 7 路由均有对应树数据（quality 属共用分支），无「空树登记」分支；
// 若后续原型补齐新分支，在此按行号登记，不发明原型没有的层级。
import type { DataNode } from "antd/es/tree";
import { RAIL_ITEMS } from "../layout/GlobalRail";
import type { RailRoute } from "../layout/GlobalRail";

/** 全部合法路由 key（来源：原型 rail 7 项 / navLabels L152） */
export const ROUTE_IDS: readonly RailRoute[] = RAIL_ITEMS.map((item) => item.key);

/** 解析 ?route= URL 参数：非法/缺失回退 workbench（原型 state.route 默认值，L150） */
export function parseRouteParam(raw: string | null): RailRoute {
  return raw !== null && (ROUTE_IDS as readonly string[]).includes(raw) ? (raw as RailRoute) : "workbench";
}

/** 路由显示名（原型 navLabels，L152） */
export const ROUTE_LABELS: Record<RailRoute, string> = {
  workbench: "工作台",
  work: "工作中心",
  org: "AI 组织",
  workflows: "工作流",
  knowledge: "知识中心",
  quality: "质量治理",
  settings: "设置",
};

/** Workspace Tree 面板标题（原型 renderTree 内 title.textContent，L165 / L184 / L187 / L188） */
export const ROUTE_TREE_TITLES: Record<RailRoute, string> = {
  workbench: "PROJECT WORKSPACE",
  work: "WORK CENTER",
  org: "ORGANIZATION",
  workflows: "WORKFLOW LIBRARY",
  knowledge: "KNOWLEDGE",
  quality: "QUALITY CENTER",
  settings: "SETTINGS",
};

/** 各路由默认选中节点（原型 active 行）：工作项默认 MAESTRO-142（L174）；
 * knowledge / settings 首行 active（L187 / L188）；org 原型无默认 active 行（L185） */
export const ROUTE_DEFAULT_SELECTED: Record<RailRoute, string[]> = {
  workbench: ["MAESTRO-142"],
  work: ["MAESTRO-142"],
  workflows: ["MAESTRO-142"],
  quality: ["MAESTRO-142"],
  org: [],
  knowledge: ["knowledge-maestro"],
  settings: ["settings-basic"],
};

/** 共用「PROJECT WORKSPACE」树（原型 L166-182：项目结构 / 工作项 / 执行资源 / 工作流） */
const PROJECT_WORKSPACE_TREE: DataNode[] = [
  {
    key: "structure",
    title: "项目结构",
    selectable: false,
    children: [
      { key: "overview", title: "项目总览" },
      {
        key: "repository",
        title: "仓库 (2)",
        children: [
          { key: "branch-main", title: "main（当前）" },
          { key: "worktrees", title: "Worktrees (3)" },
        ],
      },
    ],
  },
  {
    key: "workitems",
    title: "工作项",
    selectable: false,
    children: [
      { key: "MAESTRO-142", title: "MAESTRO-142 · 68%" },
      { key: "MAESTRO-139", title: "MAESTRO-139 · 92%" },
      { key: "MAESTRO-136", title: "MAESTRO-136 · 41%" },
      { key: "MAESTRO-130", title: "MAESTRO-130" },
      { key: "new-workitem", title: "＋ 新建工作项" },
    ],
  },
  {
    key: "resources",
    title: "执行资源",
    selectable: false,
    children: [
      { key: "agents", title: "AI 员工 (4 · 演示)" },
      { key: "inbox", title: "Agent Inbox（演示）" },
      { key: "artifacts", title: "产物与文档" },
    ],
  },
  {
    key: "workflows",
    title: "工作流",
    selectable: false,
    children: [
      { key: "workflow-standard", title: "软件研发标准流程" },
      { key: "workflow-qa", title: "质量保障流程" },
    ],
  },
];

/** org 专用树（原型 L184-185：组织管理 / 资源管理） */
const ORG_TREE: DataNode[] = [
  {
    key: "org-management",
    title: "组织管理",
    selectable: false,
    children: [
      { key: "org-overview", title: "组织总览" },
      { key: "org-employees", title: "AI 员工（演示）" },
      { key: "org-teams", title: "团队（演示）" },
      { key: "org-roles", title: "角色定义（演示）" },
    ],
  },
  {
    key: "org-resources",
    title: "资源管理",
    selectable: false,
    children: [
      { key: "org-runtime", title: "Runtime Nodes" },
      { key: "org-cli", title: "Agent CLI 安装" },
    ],
  },
];

/** knowledge 专用树（原型 L187：知识空间 / 内容类型） */
const KNOWLEDGE_TREE: DataNode[] = [
  {
    key: "knowledge-spaces",
    title: "知识空间",
    selectable: false,
    children: [
      { key: "knowledge-maestro", title: "Maestro 项目知识" },
      { key: "knowledge-org", title: "组织知识库" },
      { key: "knowledge-engineering", title: "工程规范" },
      { key: "knowledge-agent", title: "Agent 经验" },
    ],
  },
  {
    key: "knowledge-types",
    title: "内容类型",
    selectable: false,
    children: [
      { key: "knowledge-prd", title: "PRD 文档" },
      { key: "knowledge-arch", title: "架构方案" },
      { key: "knowledge-test-report", title: "测试报告" },
    ],
  },
];

/** settings 专用树（原型 L188 else 分支：配置） */
const SETTINGS_TREE: DataNode[] = [
  {
    key: "settings-config",
    title: "配置",
    selectable: false,
    children: [
      { key: "settings-basic", title: "基础设置" },
      { key: "settings-members", title: "成员与权限" },
      { key: "settings-runtime", title: "Runtime 设置" },
      { key: "settings-adapter", title: "Agent Adapter" },
      { key: "settings-audit", title: "审计与日志" },
    ],
  },
];

/** 各路由 Workspace Tree 数据源（归属见文件头注释） */
export const ROUTE_TREE_DATA: Record<RailRoute, DataNode[]> = {
  workbench: PROJECT_WORKSPACE_TREE,
  work: PROJECT_WORKSPACE_TREE,
  workflows: PROJECT_WORKSPACE_TREE,
  quality: PROJECT_WORKSPACE_TREE,
  org: ORG_TREE,
  knowledge: KNOWLEDGE_TREE,
  settings: SETTINGS_TREE,
};

/** 在树数据中按 key 查找节点标题（用于 Tree 选中 → Inspector 标题联动） */
export function findNodeTitle(nodes: DataNode[], key: string): string | null {
  for (const node of nodes) {
    if (String(node.key) === key) {
      return typeof node.title === "string" ? node.title : key;
    }
    if (node.children) {
      const found = findNodeTitle(node.children, key);
      if (found !== null) {
        return found;
      }
    }
  }
  return null;
}
