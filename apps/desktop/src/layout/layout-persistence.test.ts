// I1-T06 prep：layout-persistence 单测（覆盖复合键 / v1→v2 迁移 / v2 往返 / 坏数据降级 / 字段白名单）
import { describe, expect, it } from "vitest";
import {
  INITIAL_LAYOUT_STATE,
  layoutReducer,
  type LayoutStoreState,
} from "./layoutStore";
import {
  DEFAULT_SPLIT_RATIO,
  MAX_SPLIT_RATIO,
  MIN_SPLIT_RATIO,
  serializeLayout,
  withActivatedTab,
  withMaxPane,
  withSplitRatio,
  withViewTabAdded,
  type WorkspaceLayoutState,
} from "./layout-store";
import {
  LAYOUT_SCHEMA_VERSION_V2,
  LAYOUT_STORAGE_PREFIX,
  buildLayoutKey,
  deserializePersistedLayout,
  fromLayoutStoreStates,
  makeDefaultPersistedState,
  migrateV1ToV2,
  serializePersistedLayout,
  toLayoutStoreState,
  type LayoutOwner,
  type PersistedLayoutState,
} from "./layout-persistence";

const OWNER: LayoutOwner = { userId: "u-1001", organizationId: "org-42", scope: "workbench" };
const SAVED_AT = 1_800_000_000_000;

const FORBIDDEN_KEYS = [
  "MaestroSessionId",
  "ProviderSessionId",
  "AttemptId",
  "WorkflowRunId",
  "executionOutcome",
  "qualityResult",
  "businessAcceptance",
  "Employee",
  "cli",
];

function collectKeys(value: unknown, out: Set<string> = new Set()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) collectKeys(item, out);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      out.add(key);
      collectKeys(child, out);
    }
  }
  return out;
}

function samplePersistedState(): PersistedLayoutState {
  let paneLayout: WorkspaceLayoutState = makeDefaultPersistedState();
  paneLayout = withViewTabAdded(paneLayout, "left", "artifact");
  paneLayout = withSplitRatio(paneLayout, 0.63);
  paneLayout = withMaxPane(paneLayout, "right");
  const chromeLayout: LayoutStoreState = layoutReducer(
    layoutReducer(INITIAL_LAYOUT_STATE, { type: "dock-tab", tab: "tests" }),
    { type: "toggle-dock" },
  );
  return fromLayoutStoreStates(paneLayout, chromeLayout);
}

describe("buildLayoutKey · 复合键与脏键拒绝", () => {
  it("合法三段生成约定复合键", () => {
    expect(LAYOUT_STORAGE_PREFIX).toBe("maestro:layout:v2:");
    expect(buildLayoutKey(OWNER)).toBe("maestro:layout:v2:u-1001:org-42:workbench");
  });

  it("userId / organizationId / scope 任一为空返回 null", () => {
    expect(buildLayoutKey({ ...OWNER, userId: "" })).toBeNull();
    expect(buildLayoutKey({ ...OWNER, organizationId: "" })).toBeNull();
    expect(buildLayoutKey({ ...OWNER, scope: "" })).toBeNull();
    expect(buildLayoutKey({ ...OWNER, scope: "   " })).toBeNull();
  });

  it("任一段非字符串或 owner 缺失返回 null", () => {
    expect(buildLayoutKey({ ...OWNER, userId: 123 as unknown as string })).toBeNull();
    expect(buildLayoutKey({ ...OWNER, organizationId: null as unknown as string })).toBeNull();
    expect(buildLayoutKey(null)).toBeNull();
    expect(buildLayoutKey(undefined)).toBeNull();
  });
});

describe("migrateV1ToV2 · v1 迁移全字段等价 + rawBackup", () => {
  it("T03 serializeLayout 产物迁移后布局字段全等价、版本=2、owner/savedAt/dock/inspector 补齐、rawBackup 保留", () => {
    const v1State = withMaxPane(
      withActivatedTab(withSplitRatio(makeDefaultPersistedState(), 0.61), "left", "board"),
      "right",
    );
    const rawV1 = serializeLayout(v1State);
    const { payload, state, rawBackup } = migrateV1ToV2(rawV1, OWNER);

    expect(rawBackup).toBe(rawV1);
    expect(payload.schemaVersion).toBe(LAYOUT_SCHEMA_VERSION_V2);
    expect(payload.owner).toEqual(OWNER);
    expect(payload.savedAt).toBe(0);
    expect(payload.splitRatio).toBe(v1State.splitRatio);
    expect(payload.panes).toEqual(v1State.panes);
    expect(payload.focusedPane).toBe(v1State.focusedPane);
    expect(payload.maxPane).toBe(v1State.maxPane);
    expect(payload.dock).toEqual({
      collapsed: INITIAL_LAYOUT_STATE.dockCollapsed,
      maximized: INITIAL_LAYOUT_STATE.dockMaximized,
      activeTab: INITIAL_LAYOUT_STATE.dockActiveTab,
    });
    expect(payload.inspector).toEqual({
      collapsed: INITIAL_LAYOUT_STATE.inspectorCollapsed,
      pinned: INITIAL_LAYOUT_STATE.inspectorPinned,
    });
    expect(state).toEqual({
      splitRatio: v1State.splitRatio,
      panes: v1State.panes,
      focusedPane: v1State.focusedPane,
      maxPane: v1State.maxPane,
      dock: payload.dock,
      inspector: payload.inspector,
    });
  });

  it("deserializePersistedLayout 识别 v1：migrated=true、degraded=false、rawBackup 保留", () => {
    const rawV1 = serializeLayout(makeDefaultPersistedState());
    const result = deserializePersistedLayout(rawV1, OWNER);
    expect(result.migrated).toBe(true);
    expect(result.degraded).toBe(false);
    expect(result.rawBackup).toBe(rawV1);
    expect(result.state.splitRatio).toBe(DEFAULT_SPLIT_RATIO);
  });

  it("v1 迁移产物可二次序列化为 v2 并往返一致", () => {
    const rawV1 = serializeLayout(withSplitRatio(makeDefaultPersistedState(), 0.68));
    const { payload } = migrateV1ToV2(rawV1, OWNER);
    const rawV2 = JSON.stringify(payload);
    const restored = deserializePersistedLayout(rawV2, OWNER);
    expect(restored.migrated).toBe(false);
    expect(restored.degraded).toBe(false);
    expect(restored.state.splitRatio).toBe(0.68);
    expect(restored.state.panes).toEqual(payload.panes);
  });
});

describe("serializePersistedLayout · v2 往返与两侧 store 兼容", () => {
  it("v2 序列化往返一致（含 dock / inspector / owner / savedAt）", () => {
    const state = samplePersistedState();
    const raw = serializePersistedLayout(state, OWNER, SAVED_AT);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw as string) as Record<string, unknown>;
    expect(parsed.schemaVersion).toBe(LAYOUT_SCHEMA_VERSION_V2);
    expect(parsed.owner).toEqual(OWNER);
    expect(parsed.savedAt).toBe(SAVED_AT);
    expect(Object.keys(parsed).sort()).toEqual([
      "dock",
      "focusedPane",
      "inspector",
      "maxPane",
      "owner",
      "panes",
      "savedAt",
      "schemaVersion",
      "splitRatio",
    ]);
    const restored = deserializePersistedLayout(raw as string, OWNER);
    expect(restored.degraded).toBe(false);
    expect(restored.migrated).toBe(false);
    expect(restored.state).toEqual(state);
  });

  it("与 T03/T04 现有 store 类型互通（fromLayoutStoreStates ↔ toLayoutStoreState）", () => {
    const state = samplePersistedState();
    expect(toLayoutStoreState(state)).toEqual({
      dockCollapsed: true,
      dockMaximized: false,
      dockActiveTab: "tests",
      inspectorCollapsed: false,
      inspectorPinned: false,
    });
    const chrome = layoutReducer(INITIAL_LAYOUT_STATE, { type: "toggle-inspector" });
    const merged = fromLayoutStoreStates(makeDefaultPersistedState(), chrome);
    expect(merged.inspector.collapsed).toBe(true);
  });

  it("脏 owner 拒绝序列化；反序列化脏 owner 降级为默认态", () => {
    expect(serializePersistedLayout(samplePersistedState(), { ...OWNER, userId: "" })).toBeNull();
    const result = deserializePersistedLayout(
      serializePersistedLayout(samplePersistedState(), OWNER, SAVED_AT) as string,
      { ...OWNER, scope: "" },
    );
    expect(result.degraded).toBe(true);
    expect(result.reason).toBe("invalid-owner");
    expect(result.state).toEqual(makeDefaultPersistedState());
  });
});

describe("deserializePersistedLayout · 坏数据安全降级", () => {
  function v2With(mutate: (obj: Record<string, unknown>) => void): string {
    const obj = JSON.parse(serializePersistedLayout(samplePersistedState(), OWNER, SAVED_AT) as string);
    mutate(obj);
    return JSON.stringify(obj);
  }

  it("非法 JSON / 非对象 payload 回退默认并标记 degraded、不抛异常", () => {
    for (const raw of ["{not-json", "", "null", "[]"]) {
      expect(() => deserializePersistedLayout(raw, OWNER)).not.toThrow();
      const result = deserializePersistedLayout(raw, OWNER);
      expect(result.degraded).toBe(true);
      expect(result.state).toEqual(makeDefaultPersistedState());
      expect(result.rawBackup).toBe(raw);
    }
  });

  it("未知 schemaVersion / 非法版本回退默认并标记 degraded", () => {
    for (const version of [3, 99, "2", null, undefined]) {
      const raw = v2With((obj) => { obj.schemaVersion = version; });
      expect(() => deserializePersistedLayout(raw, OWNER)).not.toThrow();
      const result = deserializePersistedLayout(raw, OWNER);
      expect(result.degraded).toBe(true);
      expect(result.reason).toBe("unknown-schema-version");
      expect(result.state).toEqual(makeDefaultPersistedState());
    }
  });

  it("未知 tab id 按 PANE_VIEWS 白名单剔除，保留合法 tab", () => {
    const raw = v2With((obj) => {
      const panes = obj.panes as Record<string, { tabs: Array<Record<string, unknown>> }>;
      panes.left.tabs.push({ id: "evil-run-tab", label: "hack" });
      panes.right.tabs = [{ id: "unknown-view", label: "x" }, { id: "diff", label: "Diff Review · BLOCKED" }];
    });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.reason).toContain("unknown-tab-id");
    expect(result.state.panes.left.tabs.some((tab) => tab.id === "evil-run-tab")).toBe(false);
    expect(result.state.panes.right.tabs.map((tab) => tab.id)).toEqual(["diff"]);
  });

  it("空 tabs 时每 Pane 至少注入 1 个默认 Tab，activeKey 回退首项", () => {
    const raw = v2With((obj) => {
      const panes = obj.panes as Record<string, { activeKey: string; tabs: unknown[] }>;
      panes.left = { activeKey: "missing", tabs: [] };
      panes.right = { activeKey: "missing", tabs: [] };
    });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.reason).toContain("empty-tabs");
    expect(result.state.panes.left.tabs.map((t) => t.id)).toEqual(["chat"]);
    expect(result.state.panes.right.tabs.map((t) => t.id)).toEqual(["workflow"]);
    expect(result.state.panes.left.activeKey).toBe("chat");
    expect(result.state.panes.right.activeKey).toBe("workflow");
  });

  it("非法 splitRatio 钳制到 [0.28, 0.72]（含 NaN / 字符串）", () => {
    expect(deserializePersistedLayout(v2With((obj) => { obj.splitRatio = 0.95; }), OWNER).state.splitRatio)
      .toBe(MAX_SPLIT_RATIO);
    expect(deserializePersistedLayout(v2With((obj) => { obj.splitRatio = 0.02; }), OWNER).state.splitRatio)
      .toBe(MIN_SPLIT_RATIO);
    const bad = deserializePersistedLayout(v2With((obj) => { obj.splitRatio = "wide"; }), OWNER);
    expect(bad.degraded).toBe(true);
    expect(bad.state.splitRatio).toBe(DEFAULT_SPLIT_RATIO);
  });

  it("非法 dock.activeTab 回退 events，dock/inspector 非布尔字段回退默认", () => {
    const raw = v2With((obj) => {
      obj.dock = { collapsed: "yes", maximized: 1, activeTab: "hack" };
      obj.inspector = { collapsed: null, pinned: "pinned" };
    });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.state.dock).toEqual({ collapsed: false, maximized: false, activeTab: "events" });
    expect(result.state.inspector).toEqual({ collapsed: false, pinned: false });
  });

  it("重复 tab id 去重，activeKey 非法回退首项", () => {
    const raw = v2With((obj) => {
      const panes = obj.panes as Record<string, { activeKey: string; tabs: Array<Record<string, unknown>> }>;
      panes.left.tabs = [
        { id: "chat", label: "Agent Chat · 空态" },
        { id: "chat", label: "duplicate" },
        { id: "board", label: "任务看板" },
      ];
      panes.left.activeKey = "not-exists";
    });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.reason).toContain("duplicate-tab-id");
    expect(result.state.panes.left.tabs.map((t) => t.id)).toEqual(["chat", "board"]);
    expect(result.state.panes.left.activeKey).toBe("chat");
  });

  it("focusedPane / maxPane 非法回退默认", () => {
    const raw = v2With((obj) => { obj.focusedPane = "center"; obj.maxPane = "both"; });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.state.focusedPane).toBe("left");
    expect(result.state.maxPane).toBeNull();
  });

  it("PANE_VIEWS 序号副本（artifact-2）合法保留，伪造非法序号被剔除", () => {
    const raw = v2With((obj) => {
      const panes = obj.panes as Record<string, { activeKey: string; tabs: Array<Record<string, unknown>> }>;
      panes.left.tabs = [
        { id: "chat", label: "Agent Chat · 空态" },
        { id: "artifact-2", label: "交付产物 · 2" },
        { id: "artifact-1", label: "forged" },
      ];
      panes.left.activeKey = "artifact-2";
    });
    const result = deserializePersistedLayout(raw, OWNER);
    expect(result.degraded).toBe(true);
    expect(result.state.panes.left.tabs.map((t) => t.id)).toEqual(["chat", "artifact-2"]);
    expect(result.state.panes.left.activeKey).toBe("artifact-2");
  });
});

describe("字段白名单 · 禁止运行态与三态字段", () => {
  it("外部 payload 注入禁止字段后，序列化输出与恢复态均不含这些字段", () => {
    const raw = serializePersistedLayout(samplePersistedState(), OWNER, SAVED_AT) as string;
    const injected = JSON.parse(raw);
    Object.assign(injected, {
      MaestroSessionId: "sess-1",
      ProviderSessionId: "prov-1",
      AttemptId: "attempt-1",
      WorkflowRunId: "run-1",
      executionOutcome: "success",
      qualityResult: { passed: true },
      businessAcceptance: { accepted: true },
      Employee: { cli: "run-agent", mcp: "tools" },
    });
    injected.panes.left.tabs[0].MaestroSessionId = "sess-in-tab";
    injected.dock.cli = "cli-in-dock";
    const dirtyRaw = JSON.stringify(injected);

    const restored = deserializePersistedLayout(dirtyRaw, OWNER);
    expect(restored.degraded).toBe(false);
    const stateKeys = collectKeys(restored.state);
    for (const key of FORBIDDEN_KEYS) expect(stateKeys.has(key)).toBe(false);

    const cleanRaw = serializePersistedLayout(restored.state, OWNER, SAVED_AT) as string;
    for (const key of FORBIDDEN_KEYS) expect(cleanRaw).not.toContain(key);
    expect(JSON.stringify(restored.state)).not.toContain("run-agent");
  });

  it("输入 state 注入禁止字段后，serializePersistedLayout 输出白名单纯净", () => {
    const dirtyState = {
      ...samplePersistedState(),
      MaestroSessionId: "sess-2",
      ProviderSessionId: "prov-2",
      AttemptId: "attempt-2",
      WorkflowRunId: "run-2",
      executionOutcome: "failed",
      qualityResult: { score: 1 },
      businessAcceptance: false,
      Employee: { cli: "secret-cli" },
    } as PersistedLayoutState;
    const raw = serializePersistedLayout(dirtyState, OWNER, SAVED_AT) as string;
    for (const key of FORBIDDEN_KEYS) expect(raw).not.toContain(key);
    expect(raw).not.toContain("secret-cli");
    const restoredKeys = collectKeys(deserializePersistedLayout(raw, OWNER).state);
    for (const key of FORBIDDEN_KEYS) expect(restoredKeys.has(key)).toBe(false);
  });
});
