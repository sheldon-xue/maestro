// 对应原型分区：pane-zone / .pane（双 Pane + Pane Tabs）
// 语义：左右双面板，每面板独立 antd Tabs（可新增/切换/关闭，两 Pane 互不影响）；
// 原型默认 Tab 集：左（Agent Chat·空态/任务看板/投递状态 Inbox/Execution Center/Decision Gate）、
// 右（工作流画布/Preflight·能力矩阵/Diff Review·BLOCKED/Terminal·UNSUPPORTED/知识审核发布/权限·策略设置）
import { Button, Empty, Tabs, Typography } from "antd";
import type { TabsProps } from "antd";

export interface PaneTabItem {
  id: string;
  label: string;
}

export interface PaneState {
  activeKey: string;
  tabs: PaneTabItem[];
}

export interface PaneProps {
  /** "left" | "right"，用于回调区分两个独立面板 */
  paneKey: "left" | "right";
  state: PaneState;
  onActivate: (paneKey: "left" | "right", activeKey: string) => void;
  onAdd: (paneKey: "left" | "right") => void;
  onClose: (paneKey: "left" | "right", targetKey: string) => void;
}

export function makeInitialPane(tabs: PaneTabItem[]): PaneState {
  return { activeKey: tabs[0]?.id ?? "", tabs };
}

export default function Pane({ paneKey, state, onActivate, onAdd, onClose }: PaneProps) {
  const items: TabsProps["items"] = state.tabs.map((tab) => ({
    key: tab.id,
    label: tab.label,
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

  return (
    <section
      style={{
        minWidth: 0,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        border: "1px solid rgba(5,5,5,0.06)",
        borderRadius: 10,
        overflow: "hidden",
        flex: 1,
      }}
    >
      <Tabs
        type="editable-card"
        size="small"
        style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}
        items={items}
        activeKey={state.activeKey}
        onChange={(key) => onActivate(paneKey, key)}
        onEdit={(targetKey, action) => {
          if (action === "add") onAdd(paneKey);
          else if (typeof targetKey === "string") onClose(paneKey, targetKey);
        }}
        tabBarExtraContent={{
          right: (
            <Button
              type="text"
              size="small"
              onClick={() => console.log(`[pane:${paneKey}] 移动活动 Tab 到另一面板（占位）`)}
            >
              ⇥
            </Button>
          ),
        }}
      />
    </section>
  );
}
