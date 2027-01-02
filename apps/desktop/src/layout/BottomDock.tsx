// 对应原型分区：bottom-dock / .bottom-dock（底部 Dock）
// 语义：4 个 Dock Tab（原型 renderDock 顺序）：Terminal / 运行事件 / Agent Inbox / 测试输出；
// 交互（I1-T04）：头部 expand 箭头（⌄/⌃）+ □ maximize（205↔300px）+ 切 Tab 强制展开；
// 空态文案逐 tab 抄录原型 renderDock 语义，保留 UNSUPPORTED / NOT_TESTED 标注，不得美化。
import { Button, Tabs, Tag, Typography } from "antd";

export type DockTabKey = "terminal" | "events" | "inbox" | "tests";

export interface BottomDockProps {
  collapsed: boolean;
  onToggle: () => void;
  activeTab: DockTabKey;
  onTabChange: (key: DockTabKey) => void;
  /** 最大化态：dock-body 高度 205px → 300px（原型 dock-maximize） */
  maximized?: boolean;
  onMaximize?: () => void;
}

/** 原型 dock 头部 Tab 顺序与名称 */
const DOCK_TABS: ReadonlyArray<readonly [DockTabKey, string]> = [
  ["terminal", "Terminal"],
  ["events", "运行事件"],
  ["inbox", "Agent Inbox"],
  ["tests", "测试输出"],
];

/** Dock 高度三态：折叠 42 / 默认 205（原型 --dock:205px）/ 最大化 300 */
function dockHeight(collapsed: boolean, maximized: boolean): number {
  if (collapsed) return 42;
  return maximized ? 300 : 205;
}

export default function BottomDock({
  collapsed,
  onToggle,
  activeTab,
  onTabChange,
  maximized = false,
  onMaximize,
}: BottomDockProps) {
  return (
    <section
      style={{
        borderTop: "1px solid rgba(5,5,5,0.06)",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        height: dockHeight(collapsed, maximized),
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      {/* dock-header：折叠手柄 + Dock Tab + □ maximize（原型 renderDock 头部顺序） */}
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
        <Button
          type="text"
          size="small"
          onClick={onToggle}
          title={collapsed ? "展开" : "收起"}
          data-testid="dock-expand"
        >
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
        <Button
          type="text"
          size="small"
          onClick={onMaximize}
          title="最大化底部面板"
          data-testid="dock-maximize"
        >
          □
        </Button>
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
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <Typography.Text style={{ color: "#31936b" }}>
                ➜ 数据源不可用（UNSUPPORTED）
              </Typography.Text>
              <Typography.Text type="secondary">
                此处不展示静态测试输出；实际终端由 04 Runtime PTY Session 提供，并绑定
                attemptId + fenceToken。
              </Typography.Text>
            </div>
          )}
          {activeTab === "events" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span>
                <Tag>UNSUPPORTED</Tag> 无真实运行事件；不展示静态 WorkflowRun / Attempt 文本。
              </span>
              <Typography.Text type="secondary">
                数据源来自 06 / 04 事件订阅（NOT_TESTED / PASS = 0）。
              </Typography.Text>
            </div>
          )}
          {activeTab === "inbox" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span>
                <Tag>UNSUPPORTED</Tag> 暂无待处理投递；Delivery 4+2 态由服务端驱动，Inbox 6
                态只读展示。
              </span>
              <Typography.Text type="secondary">
                Ack 需 acknowledgeDelivery(deliveryId, dedupeKey)。
              </Typography.Text>
            </div>
          )}
          {activeTab === "tests" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span>
                <Tag>NOT_TESTED</Tag> 测试输出未接通；数值阈值 NOT_FROZEN（待 I0
                设备基线实测）
              </span>
              <span>
                <Tag>UNSUPPORTED</Tag> PASS = 0；禁止以原型静态断言或 Contract-POC
                冒充真实客户端证据
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
