// 布局 store（I1-T04）—— Inspector / Bottom Dock 状态集中管理。
// 与 I1-T03「Tab 状态入 store」同构：状态集中在 store，组件经 props 接收 + 回调派发；
// 仅内存态，不写 localStorage（持久化归 I1-T06）。
import { useSyncExternalStore } from "react";
import type { DockTabKey } from "./BottomDock";

export interface LayoutStoreState {
  /** 底部 Dock 折叠（原型 state.dockOpen 取反） */
  dockCollapsed: boolean;
  /** 底部 Dock 最大化：205px ↔ 300px（原型 dock-maximize） */
  dockMaximized: boolean;
  /** Dock 活动 Tab（原型 state.dockTab，默认 events） */
  dockActiveTab: DockTabKey;
  /** Inspector 折叠（原型 state.showInspector 取反） */
  inspectorCollapsed: boolean;
  /** Inspector 固定态标记（原型 inspector-pin，仅布局壳视觉） */
  inspectorPinned: boolean;
}

export const INITIAL_LAYOUT_STATE: LayoutStoreState = {
  dockCollapsed: false,
  dockMaximized: false,
  dockActiveTab: "events",
  inspectorCollapsed: false,
  inspectorPinned: false,
};

export type LayoutStoreAction =
  | { type: "toggle-dock" }
  | { type: "dock-expand" }
  | { type: "dock-maximize" }
  | { type: "dock-tab"; tab: DockTabKey }
  | { type: "toggle-inspector" }
  | { type: "inspector-pin" }
  | { type: "apply-url-params"; search: string };

/** Dock Tab 合法键（供 URL 参数白名单校验） */
const DOCK_TAB_KEYS: ReadonlySet<string> = new Set(["terminal", "events", "inbox", "tests"]);

/**
 * 解析布局 URL 参数（仅测试/取证入口，README 已声明）：
 * ?dock=open|collapsed|maximized&dockTab=terminal|events|inbox|tests&inspector=open|closed|pinned
 * 非法值一律忽略，返回 Partial（无参数时为空对象）。
 */
export function parseLayoutUrlParams(search: string): Partial<LayoutStoreState> {
  const params = new URLSearchParams(search);
  const result: Partial<LayoutStoreState> = {};
  const dock = params.get("dock");
  if (dock === "collapsed") result.dockCollapsed = true;
  else if (dock === "open") result.dockCollapsed = false;
  else if (dock === "maximized") {
    result.dockCollapsed = false;
    result.dockMaximized = true;
  }
  const dockTab = params.get("dockTab");
  if (dockTab && DOCK_TAB_KEYS.has(dockTab)) result.dockActiveTab = dockTab as DockTabKey;
  const inspector = params.get("inspector");
  if (inspector === "closed") result.inspectorCollapsed = true;
  else if (inspector === "open") result.inspectorCollapsed = false;
  else if (inspector === "pinned") {
    result.inspectorCollapsed = false;
    result.inspectorPinned = true;
  }
  return result;
}

/** 布局 reducer（纯函数，原型 action handlers 逐一对应；无变化时返回原引用） */
export function layoutReducer(state: LayoutStoreState, action: LayoutStoreAction): LayoutStoreState {
  switch (action.type) {
    case "toggle-dock": // 原型 L223 toggle-dock
      return { ...state, dockCollapsed: !state.dockCollapsed };
    case "dock-expand": // 原型 L224 dock-expand（与 toggle-dock 同语义）
      return { ...state, dockCollapsed: !state.dockCollapsed };
    case "dock-maximize": // 原型 L225 dock-maximize：默认 205px ↔ 300px，且强制展开
      return { ...state, dockCollapsed: false, dockMaximized: !state.dockMaximized };
    case "dock-tab": // 原型 L213 setDockTab：切 Tab 强制 dockOpen=true
      if (action.tab === state.dockActiveTab && !state.dockCollapsed) return state;
      return { ...state, dockActiveTab: action.tab, dockCollapsed: false };
    case "toggle-inspector": // 原型 L221 toggle-inspector
      return { ...state, inspectorCollapsed: !state.inspectorCollapsed };
    case "inspector-pin": // 原型 L222 inspector-pin
      return { ...state, inspectorPinned: !state.inspectorPinned };
    case "apply-url-params": {
      const patch = parseLayoutUrlParams(action.search);
      if (Object.keys(patch).length === 0) return state;
      return { ...state, ...patch };
    }
    default:
      return state;
  }
}

/** 极简 observable store（同构于 T03「状态入 store」模式；测试可直接驱动 dispatch） */
export interface LayoutStore {
  getState: () => LayoutStoreState;
  dispatch: (action: LayoutStoreAction) => void;
  /** I1-T06：以持久化恢复的布局壳状态整体替换当前状态（不经过 reducer） */
  hydrateState: (next: LayoutStoreState) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createLayoutStore(initial: LayoutStoreState = INITIAL_LAYOUT_STATE): LayoutStore {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    getState: () => state,
    dispatch: (action) => {
      const next = layoutReducer(state, action);
      if (next === state) return;
      state = next;
      listeners.forEach((listener) => listener());
    },
    hydrateState: (next) => {
      state = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** 模块级单例（App 全局共享；非 localStorage，刷新即回默认） */
export const layoutStore = createLayoutStore();

/** React 接入：useSyncExternalStore 订阅整棵布局状态 */
export function useLayoutStore(): LayoutStoreState {
  return useSyncExternalStore(layoutStore.subscribe, layoutStore.getState, layoutStore.getState);
}
