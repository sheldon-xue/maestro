// ContextBar（上下文栏）—— 对应原型 `.contextbar`（renderContext，随路由渲染标题与操作按钮）。
// I1-T01 仅骨架：标题随路由、workbench 路由下 4 个操作按钮为点击占位（console.log）；
// 各路由操作命令细化移交对应域卡（见 docs/reviews/i1-t01-interaction-checklist.md §一）。
// UI-FW：antd 默认组件，不做视觉定制。
import { Button, Space } from "antd";
import type { RailRoute } from "./GlobalRail";

interface ContextBarProps {
  activeRoute: RailRoute;
  /** 底部面板开合（原型 toggle-dock；未传时保持占位行为） */
  onToggleDock?: () => void;
  /** Inspector 开合（原型 toggle-inspector；未传时保持占位行为） */
  onToggleInspector?: () => void;
}

const ROUTE_TITLES: Record<RailRoute, string> = {
  workbench: "PROJECT WORKSPACE",
  work: "WORK CENTER",
  org: "ORGANIZATION",
  workflows: "WORKFLOW LIBRARY",
  knowledge: "KNOWLEDGE",
  quality: "QUALITY CENTER",
  settings: "SETTINGS",
};

export default function ContextBar({ activeRoute, onToggleDock, onToggleInspector }: ContextBarProps) {
  const logPlaceholder = (action: string): void => {
    console.log(`[contextbar] ${action}（占位，移交后续域卡）`);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "6px 12px",
        background: "#fff",
        borderBottom: "1px solid rgba(5,5,5,0.06)",
      }}
    >
      <strong style={{ fontSize: 12, letterSpacing: 1 }}>{ROUTE_TITLES[activeRoute]}</strong>
      {activeRoute === "workbench" && (
        <Space size={4}>
          <Button size="small" onClick={() => logPlaceholder("布局切换 side/stacked")}>
            布局
          </Button>
          <Button
            size="small"
            onClick={onToggleDock ?? (() => logPlaceholder("底部面板开合"))}
            data-testid="toggle-dock"
          >
            底部面板
          </Button>
          <Button
            size="small"
            onClick={onToggleInspector ?? (() => logPlaceholder("Inspector 开合"))}
            data-testid="toggle-inspector"
          >
            Inspector
          </Button>
          <Button size="small" type="primary" onClick={() => logPlaceholder("新建工作项")}>
            新建工作项
          </Button>
        </Space>
      )}
    </div>
  );
}
