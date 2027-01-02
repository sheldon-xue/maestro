// I1-T06 验收接线：layout-persistence-runtime 单测（复合键 / 首次无键 / 往返 / v1→v2 / 坏键清理 / 身份缺失不写脏键）
import { afterEach, describe, expect, it } from "vitest";
import {
  LAYOUT_STORAGE_PREFIX,
  LAYOUT_SCHEMA_VERSION_V2,
  buildLayoutKey,
  makeDefaultPersistedState,
  type LayoutOwner,
} from "./layout-persistence";
import {
  attachLayoutPersistence,
  parseLayoutOwnerFromSearch,
  restoreLayoutFromStorage,
  saveLayoutToStorage,
  type LayoutStorage,
} from "./layout-persistence-runtime";
import {
  INITIAL_LAYOUT_STATE,
  layoutStore,
} from "./layoutStore";
import {
  addViewTab,
  closeTab,
  getLayoutSnapshot,
  hydrateLayoutState,
  makeInitialLayoutState,
  serializeLayout,
  setMaxPane,
  setSplitRatio,
  activateTab,
} from "./layout-store";

const OWNER: LayoutOwner = { userId: "u-1001", organizationId: "org-42", scope: "workbench" };
const T0 = 1_800_000_000_000;

function memoryStorage(seed: Record<string, string> = {}): LayoutStorage & { dump: () => Record<string, string> } {
  const map = new Map<string, string>(Object.entries(seed));
  return {
    getItem: (key) => (map.has(key) ? (map.get(key) as string) : null),
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
    dump: () => Object.fromEntries(map.entries()),
  };
}

function resetStores(): void {
  hydrateLayoutState(makeInitialLayoutState());
  layoutStore.hydrateState(INITIAL_LAYOUT_STATE);
}

afterEach(() => {
  resetStores();
});

describe("parseLayoutOwnerFromSearch", () => {
  it("uid+org 齐全时 scope 默认 workbench", () => {
    expect(parseLayoutOwnerFromSearch("?uid=u-1&org=o-1")).toEqual({
      userId: "u-1",
      organizationId: "o-1",
      scope: "workbench",
    });
  });

  it("显式 scope 生效；任一缺失/空白返回 null（保持内存态）", () => {
    expect(parseLayoutOwnerFromSearch("?uid=u-1001&org=org-42&scope=workbench")).toEqual(OWNER);
    expect(parseLayoutOwnerFromSearch("?uid=u-1")).toBeNull();
    expect(parseLayoutOwnerFromSearch("?org=o-1")).toBeNull();
    expect(parseLayoutOwnerFromSearch("?uid=%20&org=o-1")).toBeNull();
    expect(parseLayoutOwnerFromSearch("")).toBeNull();
  });
});

describe("restoreLayoutFromStorage", () => {
  it("无持久化键：返回默认态且不写入", () => {
    const storage = memoryStorage();
    const out = restoreLayoutFromStorage(OWNER, storage, () => T0);
    expect(out.status).toBe("none");
    expect(out.state).toEqual(makeDefaultPersistedState());
    expect(storage.dump()).toEqual({});
  });

  it("身份缺失：memory-only，不读不写", () => {
    const storage = memoryStorage({ [LAYOUT_STORAGE_PREFIX + "x"]: "dirty" });
    const out = restoreLayoutFromStorage(null, storage, () => T0);
    expect(out.status).toBe("memory-only");
    expect(storage.dump()).toEqual({ [LAYOUT_STORAGE_PREFIX + "x"]: "dirty" });
  });

  it("坏 JSON：回退默认并清理坏键", () => {
    const key = buildLayoutKey(OWNER) as string;
    const storage = memoryStorage({ [key]: "{bad json" });
    const out = restoreLayoutFromStorage(OWNER, storage, () => T0);
    expect(out.status).toBe("degraded");
    expect(out.degraded).toBe(true);
    expect(out.state).toEqual(makeDefaultPersistedState());
    expect(storage.getItem(key)).toBeNull();
  });

  it("未知 schemaVersion：回退默认并清理坏键", () => {
    const key = buildLayoutKey(OWNER) as string;
    const storage = memoryStorage({ [key]: JSON.stringify({ schemaVersion: 99, panes: {} }) });
    const out = restoreLayoutFromStorage(OWNER, storage, () => T0);
    expect(out.status).toBe("degraded");
    expect(out.state).toEqual(makeDefaultPersistedState());
    expect(storage.getItem(key)).toBeNull();
  });

  it("v1（T03 serializeLayout 产物）：迁移为 v2 并写回规范化载荷", () => {
    const key = buildLayoutKey(OWNER) as string;
    const v1 = serializeLayout({
      ...makeInitialLayoutState(),
      splitRatio: 0.62,
      focusedPane: "right",
    });
    const storage = memoryStorage({ [key]: v1 });
    const out = restoreLayoutFromStorage(OWNER, storage, () => T0);
    expect(out.status).toBe("migrated");
    expect(out.migrated).toBe(true);
    expect(out.state.splitRatio).toBe(0.62);
    expect(out.state.focusedPane).toBe("right");
    expect(out.state.dock).toEqual({ collapsed: false, maximized: false, activeTab: "events" });
    expect(out.state.inspector).toEqual({ collapsed: false, pinned: false });
    const written = JSON.parse(storage.getItem(key) as string) as Record<string, unknown>;
    expect(written.schemaVersion).toBe(LAYOUT_SCHEMA_VERSION_V2);
    expect((written.owner as LayoutOwner).userId).toBe(OWNER.userId);
    expect(written.savedAt).toBe(T0);
  });

  it("v2 带坏 Tab / 越界 splitRatio：降级修复并写回规范化载荷", () => {
    const key = buildLayoutKey(OWNER) as string;
    const raw = JSON.stringify({
      schemaVersion: 2,
      owner: { userId: "other", organizationId: "other", scope: "workbench" },
      savedAt: 1,
      splitRatio: 0.95,
      panes: {
        left: { activeKey: "ghost", tabs: [{ id: "ghost", label: "x" }, { id: "chat", label: "Agent Chat" }] },
        right: { activeKey: "workflow", tabs: [{ id: "workflow", label: "W" }] },
      },
      focusedPane: "left",
      maxPane: null,
      dock: { collapsed: true, maximized: false, activeTab: "tests" },
      inspector: { collapsed: false, pinned: true },
    });
    const storage = memoryStorage({ [key]: raw });
    const out = restoreLayoutFromStorage(OWNER, storage, () => T0);
    expect(out.status).toBe("degraded");
    expect(out.degraded).toBe(true);
    expect(out.state.splitRatio).toBe(0.72);
    expect(out.state.panes.left.tabs.map((t) => t.id)).toEqual(["chat"]);
    expect(out.state.panes.left.activeKey).toBe("chat");
    expect(out.state.dock.activeTab).toBe("tests");
    expect(out.state.inspector.pinned).toBe(true);
    const written = JSON.parse(storage.getItem(key) as string) as Record<string, unknown>;
    expect(written.schemaVersion).toBe(LAYOUT_SCHEMA_VERSION_V2);
    // 不信任 raw.owner，统一采用入参 owner
    expect(written.owner).toEqual(OWNER);
    expect(written.savedAt).toBe(T0);
  });
});

describe("attachLayoutPersistence 往返（两侧 store 统一持久化）", () => {
  it("身份缺失：不创建键、不写 storage，store 仍可内存操作", () => {
    const storage = memoryStorage();
    const handle = attachLayoutPersistence(null, storage, () => T0);
    expect(handle.snapshot.status).toBe("memory-only");
    expect(handle.snapshot.key).toBeNull();
    setSplitRatio(0.6);
    expect(storage.dump()).toEqual({});
    handle.dispose();
  });

  it("首次进入写默认以外不落盘；修改任一 store 自动保存；重启恢复两侧状态", () => {
    const storage = memoryStorage();
    const first = attachLayoutPersistence(OWNER, storage, () => T0);
    expect(first.snapshot.status).toBe("none");
    expect(storage.dump()).toEqual({});

    // T03：分栏比例 / 新增 Tab / 激活 Tab / maxPane；T04：dock / inspector
    setSplitRatio(0.65);
    addViewTab("left", "diff");
    activateTab("left", "diff");
    setMaxPane("right");
    layoutStore.dispatch({ type: "dock-maximize" });
    layoutStore.dispatch({ type: "dock-tab", tab: "tests" });
    layoutStore.dispatch({ type: "inspector-pin" });
    layoutStore.dispatch({ type: "toggle-inspector" });

    const key = buildLayoutKey(OWNER) as string;
    expect(Object.keys(storage.dump())).toEqual([key]);
    const saved = JSON.parse(storage.getItem(key) as string) as Record<string, unknown>;
    expect(saved.schemaVersion).toBe(LAYOUT_SCHEMA_VERSION_V2);
    expect(saved.splitRatio).toBe(0.65);
    expect(saved.focusedPane).toBe("left");
    expect(saved.maxPane).toBe("right");
    expect(saved.dock).toEqual({ collapsed: false, maximized: true, activeTab: "tests" });
    expect(saved.inspector).toEqual({ collapsed: true, pinned: true });
    first.dispose();

    // 模拟重启：重置为默认态后重新 attach 同一 owner
    resetStores();
    const second = attachLayoutPersistence(OWNER, storage, () => T0);
    expect(second.snapshot.status).toBe("restored");
    expect(second.snapshot.migrated).toBe(false);
    expect(getLayoutSnapshot().splitRatio).toBe(0.65);
    expect(getLayoutSnapshot().focusedPane).toBe("left");
    expect(getLayoutSnapshot().maxPane).toBe("right");
    expect(getLayoutSnapshot().panes.left.activeKey).toBe("diff");
    expect(getLayoutSnapshot().panes.left.tabs.map((t) => t.id)).toEqual(["chat", "board", "collab", "exec", "gate", "diff"]);
    expect(layoutStore.getState()).toEqual({
      dockCollapsed: false,
      dockMaximized: true,
      dockActiveTab: "tests",
      inspectorCollapsed: true,
      inspectorPinned: true,
    });
    second.dispose();
  });

  it("关闭 Tab 后重启不恢复已关闭 Tab（仅存视图引用）", () => {
    const storage = memoryStorage();
    const first = attachLayoutPersistence(OWNER, storage, () => T0);
    closeTab("left", "gate");
    first.dispose();
    resetStores();
    const second = attachLayoutPersistence(OWNER, storage, () => T0);
    expect(getLayoutSnapshot().panes.left.tabs.map((t) => t.id)).not.toContain("gate");
    second.dispose();
  });

  it("saveLayoutToStorage 对非法 owner 返回 false 且不写", () => {
    const storage = memoryStorage();
    const ok = saveLayoutToStorage(
      { userId: "", organizationId: "org", scope: "workbench" },
      makeInitialLayoutState(),
      INITIAL_LAYOUT_STATE,
      storage,
      T0,
    );
    expect(ok).toBe(false);
    expect(storage.dump()).toEqual({});
  });
});
