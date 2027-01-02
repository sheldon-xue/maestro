import { describe, expect, it, vi } from "vitest";
import {
  INITIAL_LAYOUT_STATE,
  createLayoutStore,
  layoutReducer,
  parseLayoutUrlParams,
} from "./layoutStore";

function reducer(state = INITIAL_LAYOUT_STATE, action: Parameters<typeof layoutReducer>[1]) {
  return layoutReducer(state, action);
}

describe("layoutReducer · 6 类交互", () => {
  it("初始状态：dock 展开、非最大化、Tab=events、Inspector 展开、未固定（原型 state 默认值）", () => {
    expect(INITIAL_LAYOUT_STATE).toEqual({
      dockCollapsed: false,
      dockMaximized: false,
      dockActiveTab: "events",
      inspectorCollapsed: false,
      inspectorPinned: false,
    });
  });

  it("toggle-dock：切换 dockCollapsed（原型 L223 toggle-dock）", () => {
    const open = reducer(INITIAL_LAYOUT_STATE, { type: "toggle-dock" });
    expect(open.dockCollapsed).toBe(true);
    expect(reducer(open, { type: "toggle-dock" }).dockCollapsed).toBe(false);
  });

  it("dock-expand：与 toggle-dock 同语义（原型 L224 dock-expand）", () => {
    const next = reducer(INITIAL_LAYOUT_STATE, { type: "dock-expand" });
    expect(next.dockCollapsed).toBe(true);
    expect(next.dockMaximized).toBe(false);
  });

  it("dock-maximize：强制展开并切换 205↔300px 最大化态（原型 L225 dock-maximize）", () => {
    const collapsed = { ...INITIAL_LAYOUT_STATE, dockCollapsed: true };
    const next = reducer(collapsed, { type: "dock-maximize" });
    expect(next.dockCollapsed).toBe(false);
    expect(next.dockMaximized).toBe(true);
    expect(reducer(next, { type: "dock-maximize" }).dockMaximized).toBe(false);
    expect(reducer(next, { type: "dock-maximize" }).dockCollapsed).toBe(false);
  });

  it("dock-tab：切 Tab 强制展开（原型 setDockTab → state.dockOpen=true）", () => {
    const collapsed = { ...INITIAL_LAYOUT_STATE, dockCollapsed: true, dockActiveTab: "events" as const };
    const next = reducer(collapsed, { type: "dock-tab", tab: "terminal" });
    expect(next.dockCollapsed).toBe(false);
    expect(next.dockActiveTab).toBe("terminal");
  });

  it("dock-tab：切换到当前 Tab 且已展开时返回原引用（无谓渲染规避）", () => {
    expect(reducer(INITIAL_LAYOUT_STATE, { type: "dock-tab", tab: "events" })).toBe(
      INITIAL_LAYOUT_STATE,
    );
  });

  it("toggle-inspector：切换 inspectorCollapsed（原型 L221 toggle-inspector）", () => {
    const next = reducer(INITIAL_LAYOUT_STATE, { type: "toggle-inspector" });
    expect(next.inspectorCollapsed).toBe(true);
    expect(reducer(next, { type: "toggle-inspector" }).inspectorCollapsed).toBe(false);
  });

  it("inspector-pin：切换 inspectorPinned 且互不影响折叠态（原型 L222 inspector-pin）", () => {
    const pinned = reducer(INITIAL_LAYOUT_STATE, { type: "inspector-pin" });
    expect(pinned.inspectorPinned).toBe(true);
    expect(pinned.inspectorCollapsed).toBe(false);
    expect(reducer(pinned, { type: "inspector-pin" }).inspectorPinned).toBe(false);
  });
});

describe("parseLayoutUrlParams · 截图取证入口", () => {
  it("空参数返回空对象", () => {
    expect(parseLayoutUrlParams("")).toEqual({});
    expect(parseLayoutUrlParams("?route=workbench")).toEqual({});
  });

  it("解析 dock/dockTab/inspector 合法值", () => {
    expect(parseLayoutUrlParams("?dock=collapsed")).toEqual({ dockCollapsed: true });
    expect(parseLayoutUrlParams("?dock=maximized")).toEqual({
      dockCollapsed: false,
      dockMaximized: true,
    });
    expect(parseLayoutUrlParams("?dockTab=terminal")).toEqual({ dockActiveTab: "terminal" });
    expect(parseLayoutUrlParams("?inspector=closed")).toEqual({ inspectorCollapsed: true });
    expect(parseLayoutUrlParams("?inspector=pinned")).toEqual({
      inspectorCollapsed: false,
      inspectorPinned: true,
    });
  });

  it("非法值一律忽略", () => {
    expect(parseLayoutUrlParams("?dock=wide&dockTab=hack&inspector=float")).toEqual({});
  });
});

describe("createLayoutStore · observable store", () => {
  it("dispatch 更新状态并通知订阅者；无变化不通知", () => {
    const store = createLayoutStore();
    const listener = vi.fn();
    const unsub = store.subscribe(listener);
    store.dispatch({ type: "dock-tab", tab: "inbox" });
    expect(store.getState().dockActiveTab).toBe("inbox");
    expect(store.getState().dockCollapsed).toBe(false);
    expect(listener).toHaveBeenCalledTimes(1);
    store.dispatch({ type: "dock-tab", tab: "inbox" });
    expect(listener).toHaveBeenCalledTimes(1);
    unsub();
    store.dispatch({ type: "inspector-pin" });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getState().inspectorPinned).toBe(true);
  });

  it("apply-url-params：一次 dispatch 批量进入截图态", () => {
    const store = createLayoutStore();
    store.dispatch({
      type: "apply-url-params",
      search: "?dock=maximized&dockTab=tests&inspector=pinned",
    });
    expect(store.getState()).toEqual({
      dockCollapsed: false,
      dockMaximized: true,
      dockActiveTab: "tests",
      inspectorCollapsed: false,
      inspectorPinned: true,
    });
  });

  it("store 初始状态可注入（不依赖模块单例）", () => {
    const store = createLayoutStore({ ...INITIAL_LAYOUT_STATE, inspectorCollapsed: true });
    expect(store.getState().inspectorCollapsed).toBe(true);
  });
});
