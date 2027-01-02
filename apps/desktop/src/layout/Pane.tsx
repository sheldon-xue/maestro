// 对应原型分区：pane-zone / .pane（双 Pane + Pane Tabs）
// 语义：左右双面板，每面板独立 antd Tabs（视图选择新增 / 切换 / 关闭，两 Pane 互不影响）。
// I1-T03 新增（原型依据 maestro_workbench_prototype_v2.html）：
// - 新建改为「+」视图选择菜单（原型 openAddTab 弹窗集合 / add-tab labels 表，L216）
// - Tab 点击激活并聚焦所在 Pane（原型 activate-tab L229；focused 边框高亮）
// - 关闭至少保留 1（原型 closeTab L214，closable 联动）
// - HTML5 DnD Tab 排序 + 跨面板拖移（原型 dragstart/dragover/drop L298-300，无第三方依赖）
// - pane-maximize 按钮（原型 L232-233）：仅 console 占位，完整最大化移交后续卡
import { Button, Dropdown, Empty, Tabs, Typography } from "antd";
import type { MenuProps } from "antd";
import type { TabsProps } from "antd";
import type { CSSProperties, DragEvent as ReactDragEvent } from "react";
import { useMemo } from "react";
import { PANE_VIEWS } from "./layout-store";
import type { PaneKey, PaneLayoutState } from "./layout-store";

/** dataTransfer 载荷（原型 dragstart L298：{pane, tab}） */
interface DragPayload {
  pane: string;
  tab: string;
}

/** 解析后的拖拽来源（来源 Pane + 被拖 Tab id） */
export interface PaneTabDragData {
  pane: PaneKey;
  tabId: string;
}

export interface PaneProps {
  paneKey: PaneKey;
  state: PaneLayoutState;
  focused: boolean;
  /** 外部布局样式（左 Pane 由 splitRatio 控宽） */
  style?: CSSProperties;
  onActivate: (paneKey: PaneKey, activeKey: string) => void;
  onAddView: (paneKey: PaneKey, viewId: string) => void;
  onClose: (paneKey: PaneKey, targetKey: string) => void;
  onFocusPane: (paneKey: PaneKey) => void;
  /** Tab 拖放：targetIndex 为 null 时追加到末尾（原型 drop L300 push 语义） */
  onDropTab: (targetPane: PaneKey, drag: PaneTabDragData, targetIndex: number | null) => void;
  onToggleMaximize: (paneKey: PaneKey) => void;
}

/** 解析 dataTransfer（原型 drop L300 JSON.parse(getData('text/plain'))，非法载荷忽略） */
function parseDragPayload(event: ReactDragEvent): PaneTabDragData | null {
  try {
    const raw: unknown = JSON.parse(event.dataTransfer.getData("text/plain"));
    if (typeof raw !== "object" || raw === null) {
      return null;
    }
    const obj = raw as Record<string, unknown>;
    if (typeof obj.pane !== "string" || typeof obj.tab !== "string") {
      return null;
    }
    if (obj.pane !== "left" && obj.pane !== "right") {
      return null;
    }
    return { pane: obj.pane, tabId: obj.tab };
  } catch {
    return null;
  }
}

export default function Pane({
  paneKey,
  state,
  focused,
  style,
  onActivate,
  onAddView,
  onClose,
  onFocusPane,
  onDropTab,
  onToggleMaximize,
}: PaneProps) {
  const paneTitle = paneKey === "left" ? "左侧" : "右侧";

  // 「+」视图选择菜单：集合取原型 add-tab labels 表（L216）
  const addViewMenu: MenuProps = useMemo(
    () => ({
      items: PANE_VIEWS.map((view) => ({ key: view.id, label: view.label })),
      onClick: ({ key }) => onAddView(paneKey, key),
    }),
    [paneKey, onAddView],
  );

  const items: TabsProps["items"] = state.tabs.map((tab, index) => ({
    key: tab.id,
    label: (
      <span
        draggable
        onDragStart={(e) => {
          // 原型 dragstart L298：写入 {pane, tab}，effectAllowed = move
          e.dataTransfer.setData(
            "text/plain",
            JSON.stringify({ pane: paneKey, tab: tab.id } satisfies DragPayload),
          );
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragOver={(e) => {
          // 原型 dragover L299：在 Tab 条上允许放置
          e.preventDefault();
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const drag = parseDragPayload(e);
          if (drag) {
            // 落到具体 Tab 上：移动 / 排序到该 Tab 之前
            onDropTab(paneKey, drag, index);
          }
        }}
      >
        {tab.label}
      </span>
    ),
    closable: state.tabs.length > 1, // 原型：每面板至少保留一个视图
    children: (
      <div style={{ padding: 16 }}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Typography.Text type="secondary">
              「{tab.label}」视图内容占位（本卡仅分区骨架，不接业务数据）
            </Typography.Text>
          }
        />
      </div>
    ),
  }));

  const handleDropAppend = (e: ReactDragEvent): void => {
    e.preventDefault();
    const drag = parseDragPayload(e);
    if (drag) {
      // 落到 Tab 条空白处：追加到末尾（原型 drop L300 dest.tabs.push 语义）
      onDropTab(paneKey, drag, null);
    }
  };

  return (
    <section
      style={{
        minWidth: 0,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        border: focused ? "1px solid #1677ff" : "1px solid rgba(5,5,5,0.06)",
        boxShadow: focused ? "0 0 0 2px rgba(22,119,255,0.15)" : "none",
        borderRadius: 10,
        overflow: "hidden",
        flex: 1,
        ...style,
      }}
      // 点击面板任意处即聚焦（原型 activate-tab L229 state.selectedPane = pane）
      onMouseDown={() => onFocusPane(paneKey)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDropAppend}
    >
      <Tabs
        type="editable-card"
        size="small"
        hideAdd
        style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}
        items={items}
        activeKey={state.activeKey}
        onChange={(key) => onActivate(paneKey, key)}
        onEdit={(targetKey, action) => {
          if (action === "remove" && typeof targetKey === "string") onClose(paneKey, targetKey);
        }}
        tabBarExtraContent={{
          left: (
            <Dropdown menu={addViewMenu} trigger={["click"]}>
              <Button
                type="text"
                size="small"
                aria-label={`向${paneTitle}面板添加视图`}
                title="打开视图（原型 add-tab-menu L228）"
              >
                ＋
              </Button>
            </Dropdown>
          ),
          right: (
            <>
              <Button
                type="text"
                size="small"
                title="最大化当前面板（占位：仅登记 maxPane，原型 pane-maximize L232）"
                onClick={() => onToggleMaximize(paneKey)}
              >
                ⤢
              </Button>
              <Button
                type="text"
                size="small"
                title="移动活动 Tab 到另一面板（原型 move-tab L231）"
                onClick={() => {
                  const other: PaneKey = paneKey === "left" ? "right" : "left";
                  onDropTab(other, { pane: paneKey, tabId: state.activeKey }, null);
                }}
              >
                ⇥
              </Button>
            </>
          ),
        }}
      />
    </section>
  );
}
