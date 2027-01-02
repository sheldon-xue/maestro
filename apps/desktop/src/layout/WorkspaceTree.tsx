// 对应原型分区：tree-panel / .tree-panel（左侧树面板）
// I1-T02：树数据按路由切换，数据源见 src/navigation/routes.ts（原型 renderTree L164-188 七套归属）；
// antd Tree 保持选中/展开/悬停默认能力；「折叠侧栏」按钮仍为占位（console.log）。
import { Button, Space, Tag, Tooltip, Tree, Typography } from "antd";
import type { DataNode } from "antd/es/tree";
import type { RailRoute } from "./GlobalRail";
import { ROUTE_TREE_DATA, ROUTE_TREE_TITLES } from "../navigation/routes";

export interface WorkspaceTreeProps {
  route: RailRoute;
  selectedKeys: string[];
  onSelect: (keys: string[]) => void;
}

/** 项目卡片（原型 .tree-project，L166 / L184）：workbench 族 + org 各一张，knowledge / settings 无卡片 */
const PROJECT_CARDS: Partial<Record<RailRoute, { name: string; meta: string; withMenu: boolean }>> = {
  workbench: { name: "Maestro Desktop", meta: "maestro-app · main", withMenu: true },
  work: { name: "Maestro Desktop", meta: "maestro-app · main", withMenu: true },
  workflows: { name: "Maestro Desktop", meta: "maestro-app · main", withMenu: true },
  quality: { name: "Maestro Desktop", meta: "maestro-app · main", withMenu: true },
  org: { name: "Maestro Labs", meta: "AI Software Organization", withMenu: false },
};

/** 各路由默认展开的分组节点（对应原型各分支 tree-section） */
const EXPANDED_KEYS: Record<RailRoute, string[]> = {
  workbench: ["structure", "workitems", "resources", "workflows"],
  work: ["structure", "workitems", "resources", "workflows"],
  workflows: ["structure", "workitems", "resources", "workflows"],
  quality: ["structure", "workitems", "resources", "workflows"],
  org: ["org-management", "org-resources"],
  knowledge: ["knowledge-spaces", "knowledge-types"],
  settings: ["settings-config"],
};

export default function WorkspaceTree({ route, selectedKeys, onSelect }: WorkspaceTreeProps) {
  const treeData: DataNode[] = ROUTE_TREE_DATA[route];
  const projectCard = PROJECT_CARDS[route];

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
          {ROUTE_TREE_TITLES[route]}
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

      {/* 项目卡片（原型 .tree-project；knowledge / settings 原型无此卡片） */}
      {projectCard && (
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
                {projectCard.name}
              </Typography.Text>
              <div style={{ fontSize: 9, color: "rgba(0,0,0,0.45)" }}>{projectCard.meta}</div>
            </div>
            {projectCard.withMenu && <Tag style={{ marginInlineStart: "auto" }}>•••</Tag>}
          </Space>
        </div>
      )}

      {/* 按路由切换的层级树（可选中） */}
      <div style={{ overflow: "auto", padding: "8px 9px 20px", minHeight: 0 }}>
        <Tree
          key={route}
          blockNode
          showLine={false}
          defaultExpandedKeys={EXPANDED_KEYS[route]}
          selectedKeys={selectedKeys}
          onSelect={(keys) => onSelect(keys.map(String))}
          treeData={treeData}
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
