// 对应原型分区：inspector / .inspector（右侧 Inspector 面板）
// 语义：选中对象的详情面板（原型默认展示工作项详情 kv 区块）；
// 交互占位：可折叠，折叠后保留可展开手柄
import { Button, Tag, Typography } from "antd";

export interface InspectorProps {
  collapsed: boolean;
  onToggle: () => void;
  workItemId: string;
  /** Workspace Tree 当前选中行标题（I1-T02 联动：缺省回退 workItemId，内容仍占位） */
  selectedTitle?: string;
  /** 固定态标记（原型 inspector-pin，仅布局壳视觉，不影响行为） */
  pinned?: boolean;
  onTogglePin?: () => void;
}

/** 原型 .inspector-section 的 kv 示例数据（工作项详情占位） */
const KV_ROWS: ReadonlyArray<readonly [string, string]> = [
  ["状态", "进行中"],
  ["负责人", "Alex Morgan"],
  ["截止", "今天"],
  ["进度", "68%"],
];

export default function Inspector({
  collapsed,
  onToggle,
  workItemId,
  selectedTitle,
  pinned = false,
  onTogglePin,
}: InspectorProps) {
  if (collapsed) {
    // 折叠后留可展开手柄
    return (
      <div
        style={{
          width: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "10px 0",
          background: "#fff",
          borderInlineStart: "1px solid rgba(5,5,5,0.06)",
          height: "100%",
        }}
      >
        <Button type="text" size="small" onClick={onToggle}>
          ⟨
        </Button>
        <Typography.Text style={{ writingMode: "vertical-rl", fontSize: 10, letterSpacing: 2 }}>
          INSPECTOR
        </Typography.Text>
      </div>
    );
  }

  return (
    <aside
      style={{
        width: 276,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff",
        borderInlineStart: "1px solid rgba(5,5,5,0.06)",
        height: "100%",
      }}
    >
      {/* inspector-header */}
      <div
        style={{
          height: 52,
          flexShrink: 0,
          padding: "0 13px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(5,5,5,0.06)",
        }}
      >
        <Typography.Text strong style={{ fontSize: 11, letterSpacing: 0.3 }}>
          INSPECTOR
        </Typography.Text>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          {pinned && <Tag color="processing" style={{ fontSize: 9, lineHeight: "16px" }}>PINNED</Tag>}
          <Button
            type="text"
            size="small"
            onClick={onTogglePin}
            title="固定面板（仅布局壳）"
            style={pinned ? { color: "#1677ff" } : undefined}
            data-testid="inspector-pin"
          >
            ⌑
          </Button>
          <Button type="text" size="small" onClick={onToggle} title="关闭">
            ✕
          </Button>
        </div>
      </div>

      {/* inspector-scroll：工作项详情占位 */}
      <div style={{ padding: 13, overflow: "auto", minHeight: 0 }}>
        <section style={{ borderBottom: "1px solid rgba(5,5,5,0.06)", paddingBottom: 14, marginBottom: 13 }}>
          <Typography.Text type="secondary" style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.65 }}>
            WORKITEM
          </Typography.Text>
          <Typography.Title level={5} style={{ margin: "8px 0 2px" }}>
            {selectedTitle ?? workItemId}
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ fontSize: 10, marginBottom: 8 }}>
            重构工作项详情与多面板 Workspace
          </Typography.Paragraph>
          <Tag>演示数据 · UNSUPPORTED</Tag>
        </section>

        <section style={{ borderBottom: "1px solid rgba(5,5,5,0.06)", paddingBottom: 14, marginBottom: 13 }}>
          <Typography.Text type="secondary" style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.65 }}>
            DETAIL
          </Typography.Text>
          {KV_ROWS.map(([k, v]) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                margin: "9px 0",
                fontSize: 10,
              }}
            >
              <Typography.Text type="secondary">{k}</Typography.Text>
              <Typography.Text>{v}</Typography.Text>
            </div>
          ))}
        </section>
      </div>
    </aside>
  );
}
