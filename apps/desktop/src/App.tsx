// Maestro Workbench 分区骨架（I1-T01 → I1-T02）
// I1-T02 新增：state 路由（7 入口全可达 + ?route= URL query 初始化）、
// WorkspaceTree 按路由切换数据源（原型 renderTree L164-188）、Tree 选中联动 Inspector 标题、
// 非 workbench 路由渲染占位内容页（页面内容移交后续域卡）。
// 用 antd Layout 组装分区（对应原型分区见各组件顶部注释）：
// 1 AppBar（顶栏） 2 GlobalRail（rail 7 导航） 3 WorkspaceTree 4 双 Pane + Tab 5 Inspector 6 Bottom Dock
// 次级分区：G0.3 横幅（原型 `.g03-banner`，静态 Alert）+ ContextBar（原型 `.contextbar`，随路由）
// UI-FW：antd 默认主题、仅亮色；无视觉 token 定制、无全局样式覆盖。
import { Alert, Empty, Layout, Tag, Typography } from "antd";
import { useCallback, useEffect, useState } from "react";
import AppBar from "./layout/AppBar";
import BottomDock from "./layout/BottomDock";
import ContextBar from "./layout/ContextBar";
import GlobalRail from "./layout/GlobalRail";
import type { RailRoute } from "./layout/GlobalRail";
import Inspector from "./layout/Inspector";
import Pane from "./layout/Pane";
import type { PaneState } from "./layout/Pane";
import { makeInitialPane } from "./layout/Pane";
import WorkspaceTree from "./layout/WorkspaceTree";
import { layoutStore, useLayoutStore } from "./layout/layoutStore";
import {
  ROUTE_DEFAULT_SELECTED,
  ROUTE_LABELS,
  ROUTE_TREE_DATA,
  findNodeTitle,
  parseRouteParam,
} from "./navigation/routes";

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

/** 非 workbench 路由的占位内容页（标注路由名与「占位页」，内容移交后续域卡） */
function RoutePlaceholder({ route }: { route: RailRoute }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: "grid",
        placeItems: "center",
        background: "#fff",
        border: "1px solid rgba(5,5,5,0.06)",
        borderRadius: 8,
      }}
    >
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span>
            {ROUTE_LABELS[route]} · route: <Typography.Text code>{route}</Typography.Text> — 占位页
          </span>
        }
      >
        <Tag>内容移交后续迭代 · 演示数据 / UNSUPPORTED</Tag>
      </Empty>
    </div>
  );
}

export default function App() {
  // state 路由：初始值来自 ?route= URL query（非法值回退 workbench，见 parseRouteParam）
  const [activeRoute, setActiveRoute] = useState<RailRoute>(() =>
    parseRouteParam(new URLSearchParams(window.location.search).get("route")),
  );
  // Tree 选中：初始为当前路由的默认选中行（原型 active 行，见 ROUTE_DEFAULT_SELECTED）
  const [selectedTreeKeys, setSelectedTreeKeys] = useState<string[]>(() =>
    ROUTE_DEFAULT_SELECTED[activeRoute],
  );
  const [leftPane, setLeftPane] = useState<PaneState>(INITIAL_LEFT);
  const [rightPane, setRightPane] = useState<PaneState>(INITIAL_RIGHT);
  // I1-T04：Inspector / Bottom Dock 状态入布局 store（与 T03 Tab 状态入 store 同构；不写 localStorage）
  const layout = useLayoutStore();

  // 仅测试/取证入口（README 已声明）：?dock=collapsed|maximized&dockTab=…&inspector=closed|pinned
  useEffect(() => {
    layoutStore.dispatch({ type: "apply-url-params", search: window.location.search });
  }, []);

  // 路由切换：联动重置 Tree 选中为该路由默认行（原型 setRoute → renderTree active 行）
  const handleRouteChange = useCallback((route: RailRoute): void => {
    setActiveRoute(route);
    setSelectedTreeKeys(ROUTE_DEFAULT_SELECTED[route]);
  }, []);

  // ?route= 写回 URL（仅 replaceState，不触发导航；便于截图取证与后续 E2E）
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("route", activeRoute);
    window.history.replaceState(null, "", url.toString());
  }, [activeRoute]);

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

  // Tree 选中 → Inspector 标题联动（当前路由树数据中按 key 反查标题）
  const selectedTreeTitle =
    selectedTreeKeys.length > 0
      ? findNodeTitle(ROUTE_TREE_DATA[activeRoute], selectedTreeKeys[0])
      : null;

  return (
    <Layout style={{ height: "100vh", minWidth: 800 }}>
      {/* 分区 1：App Bar（面包屑随路由） */}
      <Header
        style={{
          height: 58,
          padding: 0,
          background: "#fff",
          borderBottom: "1px solid rgba(5,5,5,0.06)",
          lineHeight: "normal",
        }}
      >
        <AppBar activeRouteLabel={ROUTE_LABELS[activeRoute]} workItemId="MAESTRO-142" />
      </Header>

      {/* G0.3 横幅：原型 `.g03-banner`，纯静态提示（演示数据 / UNSUPPORTED / 壳交互 NOT_TESTED） */}
      <Alert
        type="warning"
        showIcon
        style={{ borderRadius: 0, padding: "4px 12px", fontSize: 12 }}
        message="演示数据 · 部分交互 UNSUPPORTED · 壳交互 NOT_TESTED（G0.3 横幅占位）"
      />

      <Layout style={{ minHeight: 0, flex: 1 }}>
        {/* 分区 2：rail 7 导航（点击切换 state 路由） */}
        <Sider width={68} theme="light" style={{ background: "#fff", height: "100%", overflow: "auto" }}>
          <GlobalRail activeRoute={activeRoute} onRouteChange={handleRouteChange} />
        </Sider>

        {/* 中央列：ContextBar +（Workspace Tree / 主内容 / Inspector） */}
        <Layout style={{ minHeight: 0, height: "100%", display: "flex", flexDirection: "column" }}>
          {/* 次级分区：ContextBar（原型 `.contextbar`，随路由渲染标题与操作占位） */}
          <ContextBar
            activeRoute={activeRoute}
            onToggleDock={() => layoutStore.dispatch({ type: "toggle-dock" })}
            onToggleInspector={() => layoutStore.dispatch({ type: "toggle-inspector" })}
          />

          <Layout style={{ minHeight: 0, flex: 1 }}>
            {/* 分区 3：Workspace Tree（数据源随路由切换） */}
            <Sider width={258} theme="light" style={{ background: "#fff", height: "100%" }}>
              <WorkspaceTree
                route={activeRoute}
                selectedKeys={selectedTreeKeys}
                onSelect={setSelectedTreeKeys}
              />
            </Sider>

            {/* 中列：主内容 + Bottom Dock（workbench 为双 Pane，其余路由为占位页） */}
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
                {activeRoute === "workbench" ? (
                  <>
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
                  </>
                ) : (
                  <RoutePlaceholder route={activeRoute} />
                )}
              </Content>

              {/* 分区 6：Bottom Dock（切 Tab 强制展开，□ maximize 205↔300px） */}
              <BottomDock
                collapsed={layout.dockCollapsed}
                onToggle={() => layoutStore.dispatch({ type: "dock-expand" })}
                activeTab={layout.dockActiveTab}
                onTabChange={(tab) => layoutStore.dispatch({ type: "dock-tab", tab })}
                maximized={layout.dockMaximized}
                onMaximize={() => layoutStore.dispatch({ type: "dock-maximize" })}
              />
            </Layout>

            {/* 分区 5：Inspector（标题随 Tree 选中联动，内容仍占位；pin 仅视觉标记） */}
            <Sider
              width={layout.inspectorCollapsed ? 28 : 276}
              theme="light"
              style={{ background: "#fff", height: "100%" }}
            >
              <Inspector
                collapsed={layout.inspectorCollapsed}
                onToggle={() => layoutStore.dispatch({ type: "toggle-inspector" })}
                workItemId="MAESTRO-142"
                selectedTitle={selectedTreeTitle ?? undefined}
                pinned={layout.inspectorPinned}
                onTogglePin={() => layoutStore.dispatch({ type: "inspector-pin" })}
              />
            </Sider>
          </Layout>
        </Layout>
      </Layout>
    </Layout>
  );
}
