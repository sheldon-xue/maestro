// 对应原型分区：tree-panel / .tree-panel（PROJECT WORKSPACE 侧栏）
// 语义：项目卡片 + 四个分组的示例层级（项目结构 / 工作项 / 执行资源 / 工作流），节点可选中
// 交互占位：antd Tree 选中态；「折叠侧栏」按钮占位（console.log）
import { Button, Space, Tag, Tooltip, Tree, Typography } from "antd";
import type { DataNode } from "antd/es/tree";

export interface WorkspaceTreeProps {
  selectedKeys: string[];
  onSelect: (keys: string[]) => void;
}

/** 原型 workbench 路由下的示例层级（PROJECT WORKSPACE） */
const TREE_DATA: DataNode[] = [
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

export default function WorkspaceTree({ selectedKeys, onSelect }: WorkspaceTreeProps) {
  return (
    <aside
      style={{
        width: 258,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff",
        borderInlineEnd: "1px solid rgba(5,5,5,0.06)",
        height: "100%",
      }}
    >
      {/* tree-header */}
      <div
        style={{
          height: 54,
          flexShrink: 0,
          padding: "0 15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(5,5,5,0.06)",
        }}
      >
        <Typography.Text type="secondary" style={{ fontWeight: 700, letterSpacing: 0.8, fontSize: 11 }}>
          PROJECT WORKSPACE
        </Typography.Text>
        <Space size={2}>
          <Tooltip title="添加">
            <Button type="text" size="small" onClick={() => console.log("[tree] 添加（占位）")}>
              ＋
            </Button>
          </Tooltip>
          <Tooltip title="折叠侧栏">
            <Button
              type="text"
              size="small"
              onClick={() => console.log("[tree] 折叠侧栏（占位，本卡不实现持久化）")}
            >
              ⟨
            </Button>
          </Tooltip>
        </Space>
      </div>

      {/* 项目卡片（原型 .tree-project） */}
      <div style={{ padding: "10px 12px 4px" }}>
        <Space size={8}>
          <div
            style={{
              width: 27,
              height: 27,
              borderRadius: 7,
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
              fontSize: 10,
            }}
          >
            M
          </div>
          <div>
            <Typography.Text strong style={{ fontSize: 11 }}>
              Maestro Desktop
            </Typography.Text>
            <div style={{ fontSize: 9, color: "rgba(0,0,0,0.45)" }}>maestro-app · main</div>
          </div>
          <Tag style={{ marginInlineStart: "auto" }}>•••</Tag>
        </Space>
      </div>

      {/* 示例层级树（可选中） */}
      <div style={{ overflow: "auto", padding: "8px 9px 20px", minHeight: 0 }}>
        <Tree
          blockNode
          showLine={false}
          defaultExpandedKeys={["structure", "workitems", "resources", "workflows"]}
          selectedKeys={selectedKeys}
          onSelect={(keys) => onSelect(keys.map(String))}
          treeData={TREE_DATA}
        />
      </div>

      {/* tree-foot */}
      <div style={{ padding: "8px 15px", borderTop: "1px solid rgba(5,5,5,0.06)", fontSize: 10 }}>
        <Typography.Text type="secondary">LOCAL RUNTIME</Typography.Text>
        <div>
          <Tag>未连接 · 需真实客户端验证</Tag>
        </div>
      </div>
    </aside>
  );
}
