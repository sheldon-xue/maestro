// 对应原型分区：bottom-dock / .bottom-dock（底部 Dock）
// 语义：4 个 Dock Tab（原型 renderDock 顺序）：Terminal / 运行事件 / Agent Inbox / 测试输出；
// 交互占位：可折叠，折叠后保留仅剩 Dock 头 + 展开手柄
import { Button, Tabs, Tag, Typography } from "antd";

export type DockTabKey = "terminal" | "events" | "inbox" | "tests";

export interface BottomDockProps {
  collapsed: boolean;
  onToggle: () => void;
  activeTab: DockTabKey;
  onTabChange: (key: DockTabKey) => void;
}

/** 原型 dock 头部 Tab 顺序与名称 */
const DOCK_TABS: ReadonlyArray<readonly [DockTabKey, string]> = [
  ["terminal", "Terminal"],
  ["events", "运行事件"],
  ["inbox", "Agent Inbox"],
  ["tests", "测试输出"],
];

export default function BottomDock({ collapsed, onToggle, activeTab, onTabChange }: BottomDockProps) {
  return (
    <section
      style={{
        borderTop: "1px solid rgba(5,5,5,0.06)",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        height: collapsed ? 42 : 205,
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      {/* dock-header：折叠手柄 + Dock Tab */}
      <div
        style={{
          height: 42,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          padding: "0 11px",
          gap: 4,
          borderBottom: "1px solid rgba(5,5,5,0.06)",
        }}
      >
        <Button type="text" size="small" onClick={onToggle} title={collapsed ? "展开" : "收起"}>
          {collapsed ? "⌃" : "⌄"}
        </Button>
        <Tabs
          activeKey={activeTab}
          onChange={(key) => onTabChange(key as DockTabKey)}
          items={DOCK_TABS.map(([key, label]) => ({ key, label }))}
          size="small"
          style={{ flex: 1, minWidth: 0 }}
        />
        <Typography.Text type="secondary" style={{ fontSize: 9, whiteSpace: "nowrap" }}>
          仅布局壳 · NOT_TESTED
        </Typography.Text>
      </div>

      {/* dock-body：折叠时隐藏内容 */}
      {!collapsed && (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            padding: "8px 12px",
            background: "#f8fafc",
            fontSize: 10,
          }}
        >
          {activeTab === "terminal" && (
            <Typography.Text type="secondary">
              ➜ 数据源不可用（UNSUPPORTED）：实际终端由 Runtime PTY Session 提供。
            </Typography.Text>
          )}
          {activeTab === "events" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span>— INFO 无真实运行事件；数据源来自事件订阅（NOT_TESTED）</span>
              <span>— UNSUPPORTED 不以原型静态文本冒充运行证据</span>
            </div>
          )}
          {activeTab === "inbox" && <Tag>UNSUPPORTED · 暂无待处理投递（Delivery 态由服务端驱动）</Tag>}
          {activeTab === "tests" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span>— NOT_TESTED 测试输出未接通；数值阈值 NOT_FROZEN</span>
              <span>— UNSUPPORTED PASS = 0</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
