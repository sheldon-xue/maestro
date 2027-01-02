// Maestro Workbench 分区骨架（I1-T01 → I1-T03）
// I1-T02 新增：state 路由（7 入口全可达 + ?route= URL query 初始化）、
// WorkspaceTree 按路由切换数据源（原型 renderTree L164-188）、Tree 选中联动 Inspector 标题、
// 非 workbench 路由渲染占位内容页（页面内容移交后续域卡）。
// I1-T03 新增：双 Pane + Tab 状态迁入可序列化 layout-store（splitRatio/panes/focusedPane）、
// 「+」视图选择菜单、Tab 拖拽排序与跨面板移动（原型 dragstart/dragover/drop L298-300）、
// 中列分隔条 pointer 拖拽分栏比例 28%~72%（原型 bindPaneResize L214）。
// I1-T04 新增：Inspector / Bottom Dock 状态集中入 layoutStore.ts（6 类交互 + URL 取证入口）；
// 与 I1-T03 的 Tab store（layout-store.ts）并存，经别名区分。
// I1-T05 新增：命令面板（⌘K/Ctrl+K、AppBar 搜索按钮、快捷操作按钮三入口）；
// 快捷键占位替换为 src/shortcuts.ts 集中注册（单监听分发 + 冲突检查表）。
// I1-T06 新增：挂载时按 ?uid&org[&scope] 归属恢复 v2 布局并订阅两份 store 自动持久化
// （复合键 maestro:layout:v2:${userId}:${organizationId}:${scope}；身份缺失保持内存态不写脏键）。
// 用 antd Layout 组装分区（对应原型分区见各组件顶部注释）：
// 1 AppBar（顶栏） 2 GlobalRail（rail 7 导航） 3 WorkspaceTree 4 双 Pane + Tab 5 Inspector 6 Bottom Dock
// 次级分区：G0.3 横幅（原型 `.g03-banner`，静态 Alert）+ ContextBar（原型 `.contextbar`，随路由）
// UI-FW：antd 默认主题、仅亮色；无视觉 token 定制、无全局样式覆盖。
import { Alert, Empty, Layout, Tag, Typography } from "antd";
import { useCallback, useEffect, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import AppBar from "./layout/AppBar";
import BottomDock from "./layout/BottomDock";
import CommandPalette from "./layout/CommandPalette";
import ContextBar from "./layout/ContextBar";
import GlobalRail from "./layout/GlobalRail";
import type { RailRoute } from "./layout/GlobalRail";
import Inspector from "./layout/Inspector";
import Pane from "./layout/Pane";
import type { PaneTabDragData } from "./layout/Pane";
import {
  activateTab,
  addViewTab,
  closeTab,
  focusPane,
  moveTab,
  setMaxPane,
  setSplitRatio,
  useLayoutStore as usePaneStore,
} from "./layout/layout-store";
import type { PaneKey } from "./layout/layout-store";
import WorkspaceTree from "./layout/WorkspaceTree";
import { layoutStore, useLayoutStore as useDockStore } from "./layout/layoutStore";
import {
  attachLayoutPersistence,
  parseLayoutOwnerFromSearch,
} from "./layout/layout-persistence-runtime";
import {
  ROUTE_DEFAULT_SELECTED,
  ROUTE_LABELS,
  ROUTE_TREE_DATA,
  findNodeTitle,
  parseRouteParam,
} from "./navigation/routes";
import { initGlobalShortcuts, registerShortcut, unregisterShortcut } from "./shortcuts";

const { Header, Sider, Content } = Layout;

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

/** 中列双 Pane 分隔条（原型 bindPaneResize L214：pointer 拖拽 + setPointerCapture，比例钳制 28%~72%） */
function PaneSplitter({ onDragRatio }: { onDragRatio: (ratio: number) => void }) {
  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>): void => {
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    // 原型以 #pane-zone 包裹矩形为基准；此处分隔条父节点即双 Pane 行容器
    const zone = e.currentTarget.parentElement;
    if (!zone) return;
    const rect = zone.getBoundingClientRect();
    onDragRatio((e.clientX - rect.left) / rect.width);
  };
  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="调整左右面板分栏比例"
      style={{
        width: 10,
        flex: "0 0 auto",
        cursor: "col-resize",
        borderRadius: 4,
        background: "rgba(5,5,5,0.10)",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    />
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
  // I1-T03：双 Pane + Tab 状态（splitRatio / panes / focusedPane / maxPane）
  const paneLayout = usePaneStore();
  // I1-T04：Inspector / Bottom Dock 状态入布局 store（与 T03 Tab 状态入 store 同构；不写 localStorage）
  const dockLayout = useDockStore();
  // I1-T05：命令面板开关（三入口：⌘K/Ctrl+K、AppBar 搜索按钮、快捷操作按钮）
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(
    () => new URLSearchParams(window.location.search).get("palette") === "open",
  );

  // I1-T06 持久化 + 仅测试/取证入口（README 已声明）：
  // 1) 按 ?uid&org[&scope] 归属恢复持久化布局并订阅两侧 store 自动保存（身份缺失 → 内存态）；
  // 2) 恢复后再应用 ?dock=collapsed|maximized&dockTab=…&inspector=closed|pinned 取证参数。
  useEffect(() => {
    const owner = parseLayoutOwnerFromSearch(window.location.search);
    const handle = attachLayoutPersistence(owner, window.localStorage);
    layoutStore.dispatch({ type: "apply-url-params", search: window.location.search });
    return () => handle.dispose();
  }, []);

  // 路由切换：联动重置 Tree 选中为该路由默认行（原型 setRoute → renderTree active 行）
  const handleRouteChange = useCallback((route: RailRoute): void => {
    setActiveRoute(route);
    setSelectedTreeKeys(ROUTE_DEFAULT_SELECTED[route]);
  }, []);

  // 命令面板选中结果：关面板 + 切路由（复用上方 setter 链路，原型 L286 data-route 分支）
  const handlePaletteSelectRoute = useCallback(
    (route: RailRoute): void => {
      setCommandPaletteOpen(false);
      handleRouteChange(route);
    },
    [handleRouteChange],
  );

  // AppBar 搜索按钮 / 快捷操作按钮：打开命令面板（原型 L250-251 两 action 均 searchModal）
  const handleOpenCommandPalette = useCallback((): void => {
    setCommandPaletteOpen(true);
  }, []);

  // ?route= 写回 URL（仅 replaceState，不触发导航；便于截图取证与后续 E2E）
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("route", activeRoute);
    window.history.replaceState(null, "", url.toString());
  }, [activeRoute]);

  // 快捷键（原型 L294-295）：经 shortcuts.ts 注册表集中登记、单监听分发。
  // Esc 仅在面板打开时消费（when 门槛），随 open 变化重登记。
  useEffect(() => {
    registerShortcut({
      id: "open-command-palette",
      displayKeys: "⌘K / Ctrl+K",
      match: (e) => (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k",
      handler: () => setCommandPaletteOpen(true),
    });
    registerShortcut({
      id: "close-overlay-escape",
      displayKeys: "Escape",
      match: (e) => e.key === "Escape",
      when: () => commandPaletteOpen,
      handler: () => setCommandPaletteOpen(false),
    });
    const cleanup = initGlobalShortcuts();
    return () => {
      cleanup();
      unregisterShortcut("open-command-palette");
      unregisterShortcut("close-overlay-escape");
    };
  }, [commandPaletteOpen]);

  // Pane 回调全部走 layout-store 动作（激活即聚焦，原型 activate-tab L229）
  const handlePaneActivate = useCallback((paneKey: PaneKey, activeKey: string): void => {
    activateTab(paneKey, activeKey);
  }, []);

  const handlePaneAddView = useCallback((paneKey: PaneKey, viewId: string): void => {
    addViewTab(paneKey, viewId);
  }, []);

  const handlePaneClose = useCallback((paneKey: PaneKey, targetKey: string): void => {
    closeTab(paneKey, targetKey);
  }, []);

  const handleFocusPane = useCallback((paneKey: PaneKey): void => {
    focusPane(paneKey);
  }, []);

  const handleToggleMaximize = useCallback((paneKey: PaneKey): void => {
    setMaxPane(paneKey);
  }, []);

  // Tab 拖放（原型 dragstart/dragover/drop L298-300 + move-tab L231）
  const handleDropTab = useCallback(
    (targetPane: PaneKey, drag: PaneTabDragData, targetIndex: number | null): void => {
      moveTab(drag.pane, drag.tabId, targetPane, targetIndex);
    },
    [],
  );

  // 分隔条拖拽：store 内钳制 28%~72%（原型 bindPaneResize L214）
  const handleSplitRatio = useCallback((ratio: number): void => {
    setSplitRatio(ratio);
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
        <AppBar
          activeRouteLabel={ROUTE_LABELS[activeRoute]}
          workItemId="MAESTRO-142"
          onOpenCommandPalette={handleOpenCommandPalette}
        />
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
                    {/* 分区 4：双 Pane + Tab（宽度由 splitRatio 控制，中间分隔条可拖拽） */}
                    <Pane
                      paneKey="left"
                      state={paneLayout.panes.left}
                      focused={paneLayout.focusedPane === "left"}
                      style={{
                        flex: "0 0 auto",
                        width: `calc(${(paneLayout.splitRatio * 100).toFixed(2)}% - 5px)`,
                      }}
                      onActivate={handlePaneActivate}
                      onAddView={handlePaneAddView}
                      onClose={handlePaneClose}
                      onFocusPane={handleFocusPane}
                      onDropTab={handleDropTab}
                      onToggleMaximize={handleToggleMaximize}
                    />
                    <PaneSplitter onDragRatio={handleSplitRatio} />
                    <Pane
                      paneKey="right"
                      state={paneLayout.panes.right}
                      focused={paneLayout.focusedPane === "right"}
                      onActivate={handlePaneActivate}
                      onAddView={handlePaneAddView}
                      onClose={handlePaneClose}
                      onFocusPane={handleFocusPane}
                      onDropTab={handleDropTab}
                      onToggleMaximize={handleToggleMaximize}
                    />
                  </>
                ) : (
                  <RoutePlaceholder route={activeRoute} />
                )}
              </Content>

              {/* 分区 6：Bottom Dock（切 Tab 强制展开，□ maximize 205↔300px） */}
              <BottomDock
                collapsed={dockLayout.dockCollapsed}
                onToggle={() => layoutStore.dispatch({ type: "dock-expand" })}
                activeTab={dockLayout.dockActiveTab}
                onTabChange={(tab) => layoutStore.dispatch({ type: "dock-tab", tab })}
                maximized={dockLayout.dockMaximized}
                onMaximize={() => layoutStore.dispatch({ type: "dock-maximize" })}
              />
            </Layout>

            {/* 分区 5：Inspector（标题随 Tree 选中联动，内容仍占位；pin 仅视觉标记） */}
            <Sider
              width={dockLayout.inspectorCollapsed ? 28 : 276}
              theme="light"
              style={{ background: "#fff", height: "100%" }}
            >
              <Inspector
                collapsed={dockLayout.inspectorCollapsed}
                onToggle={() => layoutStore.dispatch({ type: "toggle-inspector" })}
                workItemId="MAESTRO-142"
                selectedTitle={selectedTreeTitle ?? undefined}
                pinned={dockLayout.inspectorPinned}
                onTogglePin={() => layoutStore.dispatch({ type: "inspector-pin" })}
              />
            </Sider>
          </Layout>
        </Layout>
      </Layout>

      {/* I1-T05：命令面板（原型 searchModal；Esc/遮罩关闭，选中切路由） */}
      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectRoute={handlePaletteSelectRoute}
      />
    </Layout>
  );
}
