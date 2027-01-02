// Maestro Workbench 分区骨架（I1-T01）
// 用 antd Layout 组装分区（对应原型分区见各组件顶部注释）：
// 1 AppBar（顶栏） 2 GlobalRail（rail 7 导航） 3 WorkspaceTree 4 双 Pane + Tab 5 Inspector 6 Bottom Dock
// 次级分区：G0.3 横幅（原型 `.g03-banner`，静态 Alert）+ ContextBar（原型 `.contextbar`，随路由）
// UI-FW：antd 默认主题、仅亮色；无视觉 token 定制、无全局样式覆盖。
import { Alert, Layout } from "antd";
import { useCallback, useEffect, useState } from "react";
import AppBar from "./layout/AppBar";
import BottomDock from "./layout/BottomDock";
import type { DockTabKey } from "./layout/BottomDock";
import ContextBar from "./layout/ContextBar";
import GlobalRail from "./layout/GlobalRail";
import type { RailRoute } from "./layout/GlobalRail";
import Inspector from "./layout/Inspector";
import Pane from "./layout/Pane";
import type { PaneState } from "./layout/Pane";
import { makeInitialPane } from "./layout/Pane";
import WorkspaceTree from "./layout/WorkspaceTree";

const { Header, Sider, Content } = Layout;

/** 原型默认 Tab 集（state.panes.left / state.panes.right） */
const INITIAL_LEFT: PaneState = makeInitialPane([
  { id: "chat", label: "Agent Chat · 空态" },
  { id: "board", label: "任务看板" },
  { id: "collab", label: "投递状态 / Inbox" },
  { id: "exec", label: "Execution Center" },
  { id: "gate", label: "Decision Gate" },
]);

const INITIAL_RIGHT: PaneState = makeInitialPane([
  { id: "workflow", label: "工作流画布" },
  { id: "preflight", label: "Preflight / 能力矩阵" },
  { id: "diff", label: "Diff Review · BLOCKED" },
  { id: "terminal", label: "Terminal · UNSUPPORTED" },
  { id: "knowledge", label: "知识审核发布" },
  { id: "policy", label: "权限 / 策略设置" },
]);

const RAIL_LABELS: Record<RailRoute, string> = {
  workbench: "工作台",
  work: "工作中心",
  org: "AI 组织",
  workflows: "工作流",
  knowledge: "知识中心",
  quality: "质量治理",
  settings: "设置",
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RailRoute>("workbench");
  const [selectedTreeKeys, setSelectedTreeKeys] = useState<string[]>(["MAESTRO-142"]);
  const [leftPane, setLeftPane] = useState<PaneState>(INITIAL_LEFT);
  const [rightPane, setRightPane] = useState<PaneState>(INITIAL_RIGHT);
  const [inspectorCollapsed, setInspectorCollapsed] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [dockTab, setDockTab] = useState<DockTabKey>("events");

  // 快捷键占位（以原型为准：⌘K / Ctrl+K 搜索、Escape 关闭浮层；原型未定义的不发明）
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        console.log("[shortcut] ⌘K / Ctrl+K → 搜索 / 命令面板（占位）");
      }
      if (e.key === "Escape") {
        console.log("[shortcut] Escape → 关闭浮层（占位）");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handlePaneActivate = useCallback((paneKey: "left" | "right", activeKey: string): void => {
    const setter = paneKey === "left" ? setLeftPane : setRightPane;
    setter((prev) => ({ ...prev, activeKey }));
  }, []);

  const handlePaneAdd = useCallback((paneKey: "left" | "right"): void => {
    const setter = paneKey === "left" ? setLeftPane : setRightPane;
    setter((prev) => {
      const newId = `view-${Date.now().toString(36)}`;
      return { activeKey: newId, tabs: [...prev.tabs, { id: newId, label: "新视图（占位）" }] };
    });
  }, []);

  const handlePaneClose = useCallback((paneKey: "left" | "right", targetKey: string): void => {
    const setter = paneKey === "left" ? setLeftPane : setRightPane;
    setter((prev) => {
      if (prev.tabs.length <= 1) {
        console.log("[pane] 每个面板至少保留一个视图");
        return prev;
      }
      const idx = prev.tabs.findIndex((tab) => tab.id === targetKey);
      const tabs = prev.tabs.filter((tab) => tab.id !== targetKey);
      const activeKey =
        prev.activeKey === targetKey ? tabs[Math.max(0, idx - 1)]?.id ?? tabs[0].id : prev.activeKey;
      return { activeKey, tabs };
    });
  }, []);

  return (
    <Layout style={{ height: "100vh", minWidth: 800 }}>
      {/* 分区 1：App Bar */}
      <Header
        style={{
          height: 58,
          padding: 0,
          background: "#fff",
          borderBottom: "1px solid rgba(5,5,5,0.06)",
          lineHeight: "normal",
        }}
      >
        <AppBar activeRouteLabel={RAIL_LABELS[activeRoute]} workItemId="MAESTRO-142" />
      </Header>

      {/* G0.3 横幅：原型 `.g03-banner`，纯静态提示（演示数据 / UNSUPPORTED / 壳交互 NOT_TESTED） */}
      <Alert
        type="warning"
        showIcon
        style={{ borderRadius: 0, padding: "4px 12px", fontSize: 12 }}
        message="演示数据 · 部分交互 UNSUPPORTED · 壳交互 NOT_TESTED（G0.3 横幅占位）"
      />

      <Layout style={{ minHeight: 0, flex: 1 }}>
        {/* 分区 2：rail 7 导航 */}
        <Sider width={68} theme="light" style={{ background: "#fff", height: "100%", overflow: "auto" }}>
          <GlobalRail activeRoute={activeRoute} onRouteChange={setActiveRoute} />
        </Sider>

        {/* 中央列：ContextBar +（Workspace Tree / 双 Pane + Bottom Dock / Inspector） */}
        <Layout style={{ minHeight: 0, height: "100%", display: "flex", flexDirection: "column" }}>
          {/* 次级分区：ContextBar（原型 `.contextbar`，随路由渲染标题与操作占位） */}
          <ContextBar activeRoute={activeRoute} />

          <Layout style={{ minHeight: 0, flex: 1 }}>
            {/* 分区 3：Workspace Tree */}
            <Sider width={258} theme="light" style={{ background: "#fff", height: "100%" }}>
              <WorkspaceTree selectedKeys={selectedTreeKeys} onSelect={setSelectedTreeKeys} />
            </Sider>

            {/* 中列：双 Pane + Bottom Dock */}
            <Layout
              style={{
                background: "#f7f9fc",
                minHeight: 0,
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Content
                style={{
                  minHeight: 0,
                  flex: 1,
                  display: "flex",
                  gap: 8,
                  padding: "12px 12px 8px",
                  overflow: "hidden",
                }}
              >
                {/* 分区 4：双 Pane + Tab（两 Pane 独立操作） */}
                <Pane
                  paneKey="left"
                  state={leftPane}
                  onActivate={handlePaneActivate}
                  onAdd={handlePaneAdd}
                  onClose={handlePaneClose}
                />
                <Pane
                  paneKey="right"
                  state={rightPane}
                  onActivate={handlePaneActivate}
                  onAdd={handlePaneAdd}
                  onClose={handlePaneClose}
                />
              </Content>

              {/* 分区 6：Bottom Dock */}
              <BottomDock
                collapsed={dockCollapsed}
                onToggle={() => setDockCollapsed((prev) => !prev)}
                activeTab={dockTab}
                onTabChange={setDockTab}
              />
            </Layout>

            {/* 分区 5：Inspector */}
            <Sider
              width={inspectorCollapsed ? 28 : 276}
              theme="light"
              style={{ background: "#fff", height: "100%" }}
            >
              <Inspector
                collapsed={inspectorCollapsed}
                onToggle={() => setInspectorCollapsed((prev) => !prev)}
                workItemId="MAESTRO-142"
              />
            </Sider>
          </Layout>
        </Layout>
      </Layout>
    </Layout>
  );
}
