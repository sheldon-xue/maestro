// 对应原型分区：global-rail / .global-rail（左侧竖向 7 导航图标栏）
// 语义：工作台 / 工作中心 / AI 组织 / 工作流 / 知识中心 / 质量治理 / 设置（+ 底部「帮助」动作）
// 交互占位：点击选中（选中态高亮）；图标以字符/Emoji 占位（lockfile 中 @ant-design/icons
// 仅为 antd 传递依赖、未在本包声明，按简报约束不引入）
import { Button, Divider, Tooltip } from "antd";
import { useState } from "react";

export type RailRoute =
  | "workbench"
  | "work"
  | "org"
  | "workflows"
  | "knowledge"
  | "quality"
  | "settings";

export interface RailItem {
  key: RailRoute;
  label: string;
  glyph: string;
}

/** 原型 7 个导航项，名称与顺序与原型一致 */
export const RAIL_ITEMS: RailItem[] = [
  { key: "workbench", label: "工作台", glyph: "▣" },
  { key: "work", label: "工作中心", glyph: "▤" },
  { key: "org", label: "AI 组织", glyph: "👥" },
  { key: "workflows", label: "工作流", glyph: "🔀" },
  { key: "knowledge", label: "知识中心", glyph: "📚" },
  { key: "quality", label: "质量治理", glyph: "🛡" },
  { key: "settings", label: "设置", glyph: "⚙" },
];

export interface GlobalRailProps {
  activeRoute: RailRoute;
  onRouteChange: (route: RailRoute) => void;
}

export default function GlobalRail({ activeRoute, onRouteChange }: GlobalRailProps) {
  const [hovered, setHovered] = useState<RailRoute | null>(null);

  return (
    <nav
      style={{
        width: 68,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "12px 7px",
        gap: 5,
        background: "#fff",
        borderInlineEnd: "1px solid rgba(5,5,5,0.06)",
        height: "100%",
      }}
    >
      {RAIL_ITEMS.slice(0, 6).map((item) => {
        const active = item.key === activeRoute;
        return (
          <Tooltip key={item.key} title={item.label} placement="right">
            <Button
              type="text"
              onClick={() => onRouteChange(item.key)}
              onMouseEnter={() => setHovered(item.key)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: 52,
                height: 48,
                display: "flex",
                flexDirection: "column",
                gap: 3,
                fontSize: 9,
                color: active ? "#1677ff" : undefined,
                background: active ? "#e6f4ff" : hovered === item.key ? undefined : "transparent",
                fontWeight: active ? 600 : 400,
              }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>{item.glyph}</span>
              <span>{item.label}</span>
            </Button>
          </Tooltip>
        );
      })}

      {/* 原型：rail-divider 后是「设置」，最底部为「帮助」动作（不参与路由选中态） */}
      <Divider style={{ width: 34, minWidth: 34, margin: "8px 0" }} />

      <Tooltip title="设置" placement="right">
        <Button
          type="text"
          onClick={() => onRouteChange("settings")}
          style={{
            width: 52,
            height: 48,
            display: "flex",
            flexDirection: "column",
            gap: 3,
            fontSize: 9,
            color: activeRoute === "settings" ? "#1677ff" : undefined,
            background: activeRoute === "settings" ? "#e6f4ff" : "transparent",
            fontWeight: activeRoute === "settings" ? 600 : 400,
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>⚙</span>
          <span>设置</span>
        </Button>
      </Tooltip>

      <div style={{ marginTop: "auto" }}>
        <Tooltip title="帮助" placement="right">
          <Button
            type="text"
            onClick={() => console.log("[rail] 帮助（占位：原型为帮助与快捷键弹窗）")}
            style={{
              width: 52,
              height: 48,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              fontSize: 9,
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }}>❓</span>
            <span>帮助</span>
          </Button>
        </Tooltip>
      </div>
    </nav>
  );
}
