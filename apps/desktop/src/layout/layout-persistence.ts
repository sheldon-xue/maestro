// I1-T06 prep：WorkspaceLayout v2 持久化契约（纯函数模块，无 DOM / localStorage 副作用）
// 事实源：docs/process/i1-t06-prep-contract.md + i1-t06-prep-contract-addendum.md
// 同时覆盖两份现有 store：
// - T03: apps/desktop/src/layout/layout-store.ts（splitRatio / panes / focusedPane / maxPane）
// - T04: apps/desktop/src/layout/layoutStore.ts（dockCollapsed / dockMaximized / dockActiveTab /
//   inspectorCollapsed / inspectorPinned）
// 字段白名单：仅持久化视图引用与布局壳诊断态，绝不携带 Session / Attempt / Run / 三态 / Employee.cli。
import type { DockTabKey } from "./BottomDock";
import {
  DEFAULT_SPLIT_RATIO,
  MAX_SPLIT_RATIO,
  MIN_SPLIT_RATIO,
  PANE_VIEWS,
  clampSplitRatio,
  makeInitialLayoutState,
  type PaneKey,
  type PaneLayoutState,
  type PaneTabRef,
  type WorkspaceLayoutState,
} from "./layout-store";
import { INITIAL_LAYOUT_STATE, type LayoutStoreState } from "./layoutStore";

export const LAYOUT_STORAGE_PREFIX = "maestro:layout:v2:";
export const LAYOUT_SCHEMA_VERSION_V2 = 2;
const LAYOUT_SCHEMA_VERSION_V1 = 1;

export interface LayoutOwner {
  userId: string;
  organizationId: string;
  scope: string;
}

export interface DockPersistedState {
  collapsed: boolean;
  maximized: boolean;
  activeTab: DockTabKey;
}

export interface InspectorPersistedState {
  collapsed: boolean;
  pinned: boolean;
}

/** 合并两侧 store 的可恢复布局状态（纯视图引用 / 布局壳，无运行态） */
export interface PersistedLayoutState extends WorkspaceLayoutState {
  dock: DockPersistedState;
  inspector: InspectorPersistedState;
}

/** v2 payload：schemaVersion + owner/scope/savedAt + 两侧布局状态 */
export interface PersistedLayoutV2 extends PersistedLayoutState {
  schemaVersion: 2;
  owner: LayoutOwner;
  savedAt: number;
}

export interface MigrateV1ToV2Result {
  payload: PersistedLayoutV2;
  state: PersistedLayoutState;
  /** 迁移前原始 v1 副本（PRD：schemaVersion 迁移须保留原始副本） */
  rawBackup: string;
}

export interface DeserializeResult {
  state: PersistedLayoutState;
  /** 是否由 v1 迁移而来 */
  migrated: boolean;
  /** 是否发生坏数据降级（含部分字段修复） */
  degraded: boolean;
  /** 迁移或降级时保留原始字符串副本 */
  rawBackup?: string;
  reason?: string;
}

const DOCK_TAB_KEYS: ReadonlySet<string> = new Set(["terminal", "events", "inbox", "tests"]);
const DEFAULT_DOCK_TAB: DockTabKey = "events";
const KNOWN_VIEW_IDS: ReadonlySet<string> = new Set(PANE_VIEWS.map((view) => view.id));
const VIEW_LABELS: ReadonlyMap<string, string> = new Map(PANE_VIEWS.map((view) => [view.id, view.label]));
const DEFAULT_PANE_FIRST_VIEW: Readonly<Record<PaneKey, string>> = {
  left: "chat",
  right: "workflow",
};
const NUMBERED_TAB_RE = /^(.+)-(\d+)$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isPaneKey(value: unknown): value is PaneKey {
  return value === "left" || value === "right";
}

/** 复合键；三段任一为空或非字符串时返回 null，拒绝持久化脏键 */
export function buildLayoutKey(owner: LayoutOwner | null | undefined): string | null {
  if (
    !isRecord(owner) ||
    !isNonEmptyString(owner.userId) ||
    !isNonEmptyString(owner.organizationId) ||
    !isNonEmptyString(owner.scope)
  ) {
    return null;
  }
  return `${LAYOUT_STORAGE_PREFIX}${owner.userId}:${owner.organizationId}:${owner.scope}`;
}

/** PANE_VIEWS 白名单（含 withViewTabAdded 生成的 `${viewId}-${n}` 序号副本，n >= 2） */
function isAllowedTabId(id: unknown): id is string {
  if (typeof id !== "string") return false;
  if (KNOWN_VIEW_IDS.has(id)) return true;
  const match = NUMBERED_TAB_RE.exec(id);
  return Boolean(match && KNOWN_VIEW_IDS.has(match[1]) && Number(match[2]) >= 2);
}

function labelForTab(id: string, label: unknown): string {
  if (typeof label === "string" && label.length > 0) {
    return label;
  }
  const match = NUMBERED_TAB_RE.exec(id);
  if (match && KNOWN_VIEW_IDS.has(match[1])) {
    return `${VIEW_LABELS.get(match[1]) ?? match[1]} · ${Number(match[2])}`;
  }
  return VIEW_LABELS.get(id) ?? id;
}

function defaultPane(pane: PaneKey): PaneLayoutState {
  const id = DEFAULT_PANE_FIRST_VIEW[pane];
  return { activeKey: id, tabs: [{ id, label: labelForTab(id, null) }] };
}

export function makeDefaultPersistedState(): PersistedLayoutState {
  return {
    ...makeInitialLayoutState(),
    dock: {
      collapsed: INITIAL_LAYOUT_STATE.dockCollapsed,
      maximized: INITIAL_LAYOUT_STATE.dockMaximized,
      activeTab: INITIAL_LAYOUT_STATE.dockActiveTab,
    },
    inspector: {
      collapsed: INITIAL_LAYOUT_STATE.inspectorCollapsed,
      pinned: INITIAL_LAYOUT_STATE.inspectorPinned,
    },
  };
}

interface NormalizeResult {
  state: PersistedLayoutState;
  reasons: string[];
}

/** 白名单重建：只读取约定字段并产出全新对象，任何注入的运行态字段均被剥离 */
function normalizeState(input: unknown): NormalizeResult {
  const defaults = makeDefaultPersistedState();
  const reasons: string[] = [];
  const obj = isRecord(input) ? input : {};

  let splitRatio = defaults.splitRatio;
  if (typeof obj.splitRatio === "number" && Number.isFinite(obj.splitRatio)) {
    splitRatio = clampSplitRatio(obj.splitRatio);
    if (splitRatio !== obj.splitRatio) reasons.push("split-ratio-clamped");
  } else if (obj.splitRatio !== undefined) {
    reasons.push("invalid-split-ratio");
  }

  const panesRaw = isRecord(obj.panes) ? obj.panes : {};
  const panes: Record<PaneKey, PaneLayoutState> = { left: defaults.panes.left, right: defaults.panes.right };
  for (const pane of ["left", "right"] as const) {
    const rawPane = panesRaw[pane];
    const rawTabs = isRecord(rawPane) && Array.isArray(rawPane.tabs) ? rawPane.tabs : [];
    const tabs: PaneTabRef[] = [];
    const seen = new Set<string>();
    for (const item of rawTabs) {
      if (!isRecord(item)) {
        reasons.push("unknown-tab-id");
        continue;
      }
      const id = item.id;
      if (!isAllowedTabId(id)) {
        reasons.push("unknown-tab-id");
        continue;
      }
      if (seen.has(id)) {
        reasons.push("duplicate-tab-id");
        continue;
      }
      seen.add(id);
      tabs.push({ id, label: labelForTab(id, item.label) });
    }
    if (tabs.length === 0) {
      panes[pane] = defaultPane(pane);
      reasons.push("empty-tabs");
    } else {
      const activeKey = isRecord(rawPane) && typeof rawPane.activeKey === "string"
        && tabs.some((tab) => tab.id === rawPane.activeKey)
        ? rawPane.activeKey
        : tabs[0].id;
      if (isRecord(rawPane) && typeof rawPane.activeKey !== "string") {
        if (rawPane.activeKey !== undefined) reasons.push("invalid-active-key");
      } else if (isRecord(rawPane) && !tabs.some((tab) => tab.id === rawPane.activeKey)) {
        reasons.push("invalid-active-key");
      }
      panes[pane] = { activeKey, tabs };
    }
  }

  const focusedPane = isPaneKey(obj.focusedPane) ? obj.focusedPane : defaults.focusedPane;
  if (obj.focusedPane !== undefined && !isPaneKey(obj.focusedPane)) reasons.push("invalid-focused-pane");
  let maxPane: PaneKey | null = defaults.maxPane;
  if (obj.maxPane === null || isPaneKey(obj.maxPane)) {
    maxPane = obj.maxPane;
  } else if (obj.maxPane !== undefined) {
    reasons.push("invalid-max-pane");
  }

  let dock = defaults.dock;
  if (obj.dock !== undefined) {
    const rawDock = isRecord(obj.dock) ? obj.dock : {};
    const collapsed = typeof rawDock.collapsed === "boolean" ? rawDock.collapsed : defaults.dock.collapsed;
    const maximized = typeof rawDock.maximized === "boolean" ? rawDock.maximized : defaults.dock.maximized;
    const activeTab = typeof rawDock.activeTab === "string" && DOCK_TAB_KEYS.has(rawDock.activeTab)
      ? (rawDock.activeTab as DockTabKey)
      : DEFAULT_DOCK_TAB;
    if (
      !isRecord(obj.dock) ||
      typeof rawDock.collapsed !== "boolean" ||
      typeof rawDock.maximized !== "boolean" ||
      !DOCK_TAB_KEYS.has(rawDock.activeTab as string)
    ) {
      reasons.push("invalid-dock");
    }
    dock = { collapsed, maximized, activeTab };
  }

  let inspector = defaults.inspector;
  if (obj.inspector !== undefined) {
    const rawInspector = isRecord(obj.inspector) ? obj.inspector : {};
    const collapsed = typeof rawInspector.collapsed === "boolean"
      ? rawInspector.collapsed
      : defaults.inspector.collapsed;
    const pinned = typeof rawInspector.pinned === "boolean" ? rawInspector.pinned : defaults.inspector.pinned;
    if (!isRecord(obj.inspector) || typeof rawInspector.collapsed !== "boolean" || typeof rawInspector.pinned !== "boolean") {
      reasons.push("invalid-inspector");
    }
    inspector = { collapsed, pinned };
  }

  return {
    state: { splitRatio, panes, focusedPane, maxPane, dock, inspector },
    reasons,
  };
}

function sanitizeOwner(owner: LayoutOwner): LayoutOwner {
  return {
    userId: typeof owner.userId === "string" ? owner.userId : "",
    organizationId: typeof owner.organizationId === "string" ? owner.organizationId : "",
    scope: typeof owner.scope === "string" ? owner.scope : "",
  };
}

/** v1（T03 serializeLayout 产物）→ v2：补 owner / savedAt:0 / dock+inspector 默认值，并保留原始副本 */
export function migrateV1ToV2(v1: string | Record<string, unknown>, owner: LayoutOwner): MigrateV1ToV2Result {
  const rawBackup = typeof v1 === "string" ? v1 : JSON.stringify(v1);
  let parsed: unknown = null;
  try {
    parsed = typeof v1 === "string" ? JSON.parse(v1) : v1;
  } catch {
    parsed = null;
  }
  const { state } = normalizeState(parsed);
  const payload: PersistedLayoutV2 = {
    schemaVersion: LAYOUT_SCHEMA_VERSION_V2,
    owner: sanitizeOwner(owner),
    savedAt: 0,
    ...state,
  };
  return { payload, state, rawBackup };
}

/**
 * 反序列化并按 schemaVersion 分流：
 * 1 → migrateV1ToV2；2 → 白名单直通校验；未知/非法版本或坏 JSON → 回退默认并标记 degraded。
 * 解析全程不抛异常；raw.owner 不被信任，统一采用入参 owner。
 */
export function deserializePersistedLayout(raw: string, owner: LayoutOwner): DeserializeResult {
  const fallback = makeDefaultPersistedState();
  if (buildLayoutKey(owner) === null) {
    return { state: fallback, migrated: false, degraded: true, reason: "invalid-owner" };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { state: fallback, migrated: false, degraded: true, rawBackup: raw, reason: "invalid-json" };
  }
  if (!isRecord(parsed)) {
    return { state: fallback, migrated: false, degraded: true, rawBackup: raw, reason: "invalid-payload" };
  }
  const version = parsed.schemaVersion;
  if (version !== LAYOUT_SCHEMA_VERSION_V1 && version !== LAYOUT_SCHEMA_VERSION_V2) {
    return {
      state: fallback,
      migrated: false,
      degraded: true,
      rawBackup: raw,
      reason: "unknown-schema-version",
    };
  }
  const migrated = version === LAYOUT_SCHEMA_VERSION_V1;
  if (!isRecord(parsed.panes)) {
    return {
      state: fallback,
      migrated,
      degraded: true,
      rawBackup: raw,
      reason: "invalid-panes",
    };
  }
  const { state, reasons } = normalizeState(parsed);
  const result: DeserializeResult = {
    state,
    migrated,
    degraded: reasons.length > 0,
  };
  if (migrated || reasons.length > 0) result.rawBackup = raw;
  if (reasons.length > 0) result.reason = reasons.join(",");
  return result;
}

/**
 * 序列化 v2 JSON（纯视图引用 + 布局壳，无运行态）；
 * owner 非法时返回 null，拒绝写入脏键。savedAt 可注入以保证纯测试确定性。
 */
export function serializePersistedLayout(
  state: PersistedLayoutState,
  owner: LayoutOwner,
  savedAt: number = Date.now(),
): string | null {
  if (buildLayoutKey(owner) === null) return null;
  const { state: clean } = normalizeState(state);
  const payload: PersistedLayoutV2 = {
    schemaVersion: LAYOUT_SCHEMA_VERSION_V2,
    owner: sanitizeOwner(owner),
    savedAt: Number.isFinite(savedAt) ? savedAt : 0,
    ...clean,
  };
  return JSON.stringify(payload);
}

/** 从合并态提取 T04 layoutStore.ts 所需状态 */
export function toLayoutStoreState(state: PersistedLayoutState): LayoutStoreState {
  return {
    dockCollapsed: state.dock.collapsed,
    dockMaximized: state.dock.maximized,
    dockActiveTab: state.dock.activeTab,
    inspectorCollapsed: state.inspector.collapsed,
    inspectorPinned: state.inspector.pinned,
  };
}

/** 合并 T03 layout-store.ts 与 T04 layoutStore.ts 两侧快照（供后续 App.tsx 接线） */
export function fromLayoutStoreStates(
  paneLayout: WorkspaceLayoutState,
  chromeLayout: LayoutStoreState,
): PersistedLayoutState {
  return {
    ...paneLayout,
    dock: {
      collapsed: chromeLayout.dockCollapsed,
      maximized: chromeLayout.dockMaximized,
      activeTab: chromeLayout.dockActiveTab,
    },
    inspector: {
      collapsed: chromeLayout.inspectorCollapsed,
      pinned: chromeLayout.inspectorPinned,
    },
  };
}

export { MIN_SPLIT_RATIO, MAX_SPLIT_RATIO, DEFAULT_SPLIT_RATIO };
