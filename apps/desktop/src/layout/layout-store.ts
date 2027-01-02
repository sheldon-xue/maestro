// I1-T03：可序列化双 Pane + Tab 布局 store（纯模块，不引第三方 state 库）
// 原型依据：docs/prototype/maestro_workbench_prototype_v2.html
// - 「+」视图集合：openAddTab 弹窗 option / handleModalSubmit add-tab labels 表（L216）
// - activate-tab（L229）：激活 Tab 同时聚焦所在 Pane（state.selectedPane = pane）
// - close-tab（L214 closeTab）：每面板至少保留 1 个 Tab
// - move-tab（L231）/ dragstart / dragover / drop（L298-300）：Tab 排序与跨面板移动
// - bindPaneResize（L214）：分隔条比例钳制 28%~72
// - pane-maximize / restore-layout（L232-233）：本卡仅登记 maxPane 字段（console 占位）
// - saveWorkspaceLayout（L308）：Tab 仅存 id/label 视图引用（不含任何运行态）；
//   本卡不落 localStorage（I1-T06 消费 serialize/deserialize 即可）
import { useSyncExternalStore } from "react";

export type PaneKey = "left" | "right";

/** Tab 仅存视图引用（id + label），不携带任何运行态（无 Run / 进程 / 流式数据字段） */
export interface PaneTabRef {
  id: string;
  label: string;
}

export interface PaneLayoutState {
  activeKey: string;
  tabs: PaneTabRef[];
}

export interface WorkspaceLayoutState {
  /** 左 Pane 宽度占比，恒被钳制在 [MIN_SPLIT_RATIO, MAX_SPLIT_RATIO]（原型 bindPaneResize L214） */
  splitRatio: number;
  panes: Record<PaneKey, PaneLayoutState>;
  /** 当前聚焦的 Pane（原型 state.selectedPane，activate-tab / drop 时更新，L229 / L300） */
  focusedPane: PaneKey;
  /** 原型 state.maxPane（pane-maximize / restore-layout L232-233）：本卡仅字段登记，不做完整最大化 */
  maxPane: PaneKey | null;
}

export const MIN_SPLIT_RATIO = 0.28;
export const MAX_SPLIT_RATIO = 0.72;
export const DEFAULT_SPLIT_RATIO = 0.5;

/** 序列化 schema 版本（对齐原型 saveWorkspaceLayout schemaVersion: 1，L308） */
const LAYOUT_SCHEMA_VERSION = 1;

/** 「+」视图选择集合（原型 openAddTab / handleModalSubmit add-tab labels 表，L216） */
export interface PaneViewDefinition {
  id: string;
  label: string;
}

export const PANE_VIEWS: readonly PaneViewDefinition[] = [
  { id: "chat", label: "Agent Chat · 空态" },
  { id: "board", label: "任务看板" },
  { id: "collab", label: "投递状态 / Inbox" },
  { id: "exec", label: "Execution Center" },
  { id: "gate", label: "Decision Gate" },
  { id: "workflow", label: "工作流画布" },
  { id: "preflight", label: "Preflight / 能力矩阵" },
  { id: "diff", label: "Diff Review · BLOCKED" },
  { id: "terminal", label: "Terminal · UNSUPPORTED" },
  { id: "knowledge", label: "知识审核发布" },
  { id: "policy", label: "权限 / 策略设置" },
  { id: "artifact", label: "交付产物" },
];

/** 原型默认 Tab 集（state.panes.left / state.panes.right） */
const DEFAULT_LEFT_VIEWS: readonly string[] = ["chat", "board", "collab", "exec", "gate"];
const DEFAULT_RIGHT_VIEWS: readonly string[] = [
  "workflow",
  "preflight",
  "diff",
  "terminal",
  "knowledge",
  "policy",
];

function viewLabelOf(viewId: string): string {
  return PANE_VIEWS.find((view) => view.id === viewId)?.label ?? viewId;
}

function makeDefaultPane(pane: PaneKey): PaneLayoutState {
  const ids = pane === "left" ? DEFAULT_LEFT_VIEWS : DEFAULT_RIGHT_VIEWS;
  const tabs: PaneTabRef[] = ids.map((id) => ({ id, label: viewLabelOf(id) }));
  return { activeKey: tabs[0]?.id ?? "", tabs };
}

export function makeInitialLayoutState(): WorkspaceLayoutState {
  return {
    splitRatio: DEFAULT_SPLIT_RATIO,
    panes: { left: makeDefaultPane("left"), right: makeDefaultPane("right") },
    focusedPane: "left",
    maxPane: null,
  };
}

// ---------------------------------------------------------------------------
// 纯状态变换（可直接单测；store 动作是对它们的薄封装）
// ---------------------------------------------------------------------------

/** 比例钳制（原型 bindPaneResize：Math.max(28, Math.min(72, ...))，L214） */
export function clampSplitRatio(ratio: number): number {
  if (!Number.isFinite(ratio)) {
    return DEFAULT_SPLIT_RATIO;
  }
  return Math.min(MAX_SPLIT_RATIO, Math.max(MIN_SPLIT_RATIO, ratio));
}

function replacePane(
  state: WorkspaceLayoutState,
  pane: PaneKey,
  next: PaneLayoutState,
): WorkspaceLayoutState {
  return { ...state, panes: { ...state.panes, [pane]: next } };
}

function clampIndex(index: number, length: number): number {
  return Math.max(0, Math.min(length, Math.round(index)));
}

export function withFocusedPane(state: WorkspaceLayoutState, pane: PaneKey): WorkspaceLayoutState {
  if (state.focusedPane === pane) {
    return state;
  }
  return { ...state, focusedPane: pane };
}

/** 激活 Tab 并聚焦所在 Pane（原型 activate-tab L229：state.selectedPane = pane） */
export function withActivatedTab(
  state: WorkspaceLayoutState,
  pane: PaneKey,
  activeKey: string,
): WorkspaceLayoutState {
  const paneState = state.panes[pane];
  if (!paneState.tabs.some((tab) => tab.id === activeKey)) {
    return state;
  }
  if (paneState.activeKey === activeKey && state.focusedPane === pane) {
    return state;
  }
  return replacePane({ ...state, focusedPane: pane }, pane, { ...paneState, activeKey });
}

/** 关闭 Tab，至少保留 1 个（原型 closeTab L214）；关闭活动 Tab 时激活相邻前一个 */
export function withClosedTab(
  state: WorkspaceLayoutState,
  pane: PaneKey,
  targetKey: string,
): WorkspaceLayoutState {
  const paneState = state.panes[pane];
  if (paneState.tabs.length <= 1) {
    return state;
  }
  const idx = paneState.tabs.findIndex((tab) => tab.id === targetKey);
  if (idx < 0) {
    return state;
  }
  const tabs = paneState.tabs.filter((tab) => tab.id !== targetKey);
  const activeKey =
    paneState.activeKey === targetKey
      ? tabs[Math.max(0, idx - 1)]?.id ?? tabs[0].id
      : paneState.activeKey;
  return replacePane(state, pane, { activeKey, tabs });
}

/** 视图选择加入 Tab：同 Pane 已有同名视图时追加序号（id 与 label 同步编号） */
export function withViewTabAdded(
  state: WorkspaceLayoutState,
  pane: PaneKey,
  viewId: string,
): WorkspaceLayoutState {
  const view = PANE_VIEWS.find((item) => item.id === viewId);
  if (!view) {
    return state;
  }
  const paneState = state.panes[pane];
  const existing = paneState.tabs.filter(
    (tab) => tab.id === viewId || tab.id.startsWith(`${viewId}-`),
  ).length;
  const id = existing === 0 ? viewId : `${viewId}-${existing + 1}`;
  const label = existing === 0 ? view.label : `${view.label} · ${existing + 1}`;
  return replacePane({ ...state, focusedPane: pane }, pane, {
    activeKey: id,
    tabs: [...paneState.tabs, { id, label }],
  });
}

/**
 * Tab 移动：from === to 时为同 Pane 内排序，否则跨面板移动。
 * - 源面板仅剩 1 个 Tab 时拒绝跨面板移动（原型 drop L300 / move-tab L231 守卫）
 * - 移动 / 排序后聚焦目标 Pane，目标面板 activeKey 指向被移动 Tab（原型 L231 / L300）
 */
export function withTabMoved(
  state: WorkspaceLayoutState,
  from: PaneKey,
  tabId: string,
  to: PaneKey,
  targetIndex: number | null = null,
): WorkspaceLayoutState {
  const source = state.panes[from];
  const fromIdx = source.tabs.findIndex((tab) => tab.id === tabId);
  if (fromIdx < 0) {
    return state;
  }
  const moved = source.tabs[fromIdx];

  if (from === to) {
    const tabs = [...source.tabs];
    tabs.splice(fromIdx, 1);
    const insertIdx =
      targetIndex === null
        ? tabs.length
        : clampIndex(targetIndex > fromIdx ? targetIndex - 1 : targetIndex, tabs.length);
    tabs.splice(insertIdx, 0, moved);
    return replacePane({ ...state, focusedPane: to }, from, {
      activeKey: source.activeKey,
      tabs,
    });
  }

  // 跨面板：源面板至少保留 1 个 Tab（原型 L300 if (from.tabs.length <= 1) return）
  if (source.tabs.length <= 1) {
    return state;
  }
  const tabs = source.tabs.filter((tab) => tab.id !== tabId);
  const sourceActive =
    source.activeKey === tabId
      ? tabs[Math.max(0, fromIdx - 1)]?.id ?? tabs[0].id
      : source.activeKey;
  const dest = state.panes[to];
  const destTabs = [...dest.tabs];
  destTabs.splice(
    targetIndex === null ? destTabs.length : clampIndex(targetIndex, destTabs.length + 1),
    0,
    moved,
  );
  const next = replacePane(state, from, { activeKey: sourceActive, tabs });
  return replacePane({ ...next, focusedPane: to }, to, { activeKey: moved.id, tabs: destTabs });
}

export function withSplitRatio(
  state: WorkspaceLayoutState,
  ratio: number,
): WorkspaceLayoutState {
  const next = clampSplitRatio(ratio);
  if (next === state.splitRatio) {
    return state;
  }
  return { ...state, splitRatio: next };
}

/** pane-maximize / restore-layout（L232-233）：本卡仅登记字段，不做完整最大化 */
export function withMaxPane(
  state: WorkspaceLayoutState,
  pane: PaneKey | null,
): WorkspaceLayoutState {
  if (state.maxPane === pane) {
    return state;
  }
  return { ...state, maxPane: pane };
}

// ---------------------------------------------------------------------------
// 可序列化：纯 JSON（可由 I1-T06 直接 localStorage 落地，对齐原型 saveWorkspaceLayout L308）
// ---------------------------------------------------------------------------

function serializePane(pane: PaneLayoutState): { activeKey: string; tabs: PaneTabRef[] } {
  // 仅保留 id/label 视图引用，剥离任何运行态字段
  return {
    activeKey: pane.activeKey,
    tabs: pane.tabs.map((tab) => ({ id: tab.id, label: tab.label })),
  };
}

export function serializeLayout(input: WorkspaceLayoutState = getLayoutSnapshot()): string {
  return JSON.stringify({
    schemaVersion: LAYOUT_SCHEMA_VERSION,
    splitRatio: clampSplitRatio(input.splitRatio),
    panes: {
      left: serializePane(input.panes.left),
      right: serializePane(input.panes.right),
    },
    focusedPane: input.focusedPane,
    maxPane: input.maxPane,
  });
}

function parsePaneKey(raw: unknown): PaneKey | null {
  return raw === "left" || raw === "right" ? raw : null;
}

function parsePane(raw: unknown): PaneLayoutState | null {
  if (typeof raw !== "object" || raw === null) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.tabs)) {
    return null;
  }
  const tabs: PaneTabRef[] = [];
  for (const item of obj.tabs) {
    if (typeof item !== "object" || item === null) {
      continue;
    }
    const tab = item as Record<string, unknown>;
    if (typeof tab.id !== "string" || typeof tab.label !== "string") {
      continue;
    }
    tabs.push({ id: tab.id, label: tab.label });
  }
  if (tabs.length === 0) {
    return null;
  }
  const activeKey =
    typeof obj.activeKey === "string" && tabs.some((tab) => tab.id === obj.activeKey)
      ? obj.activeKey
      : tabs[0].id;
  return { activeKey, tabs };
}

/** 反序列化：非法 / 损坏输入回退默认布局（对齐原型 restoreLayout L301-307 回退策略） */
export function deserializeLayout(raw: string): WorkspaceLayoutState {
  const fallback = makeInitialLayoutState();
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) {
      return fallback;
    }
    const obj = data as Record<string, unknown>;
    if (obj.schemaVersion !== LAYOUT_SCHEMA_VERSION) {
      return fallback;
    }
    if (typeof obj.panes !== "object" || obj.panes === null) {
      return fallback;
    }
    const panesRaw = obj.panes as Record<string, unknown>;
    const left = parsePane(panesRaw.left);
    const right = parsePane(panesRaw.right);
    if (!left || !right) {
      return fallback;
    }
    const splitRatio =
      typeof obj.splitRatio === "number" && Number.isFinite(obj.splitRatio)
        ? obj.splitRatio
        : DEFAULT_SPLIT_RATIO;
    return {
      splitRatio: clampSplitRatio(splitRatio),
      panes: { left, right },
      focusedPane: parsePaneKey(obj.focusedPane) ?? "left",
      maxPane: parsePaneKey(obj.maxPane),
    };
  } catch {
    return fallback;
  }
}

// ---------------------------------------------------------------------------
// store：模块级单一状态 + useSyncExternalStore（不引第三方 state 库）
// ---------------------------------------------------------------------------

type LayoutListener = () => void;

let layoutState: WorkspaceLayoutState = makeInitialLayoutState();
const listeners = new Set<LayoutListener>();

function notify(next: WorkspaceLayoutState): void {
  if (next === layoutState) {
    return;
  }
  layoutState = next;
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeLayout(listener: LayoutListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getLayoutSnapshot(): WorkspaceLayoutState {
  return layoutState;
}

export function useLayoutStore(): WorkspaceLayoutState {
  return useSyncExternalStore(subscribeLayout, getLayoutSnapshot);
}

/** I1-T06：以持久化恢复的 Pane/Tab 布局整体替换当前状态（不经过动作校验） */
export function hydrateLayoutState(state: WorkspaceLayoutState): void {
  notify(state);
}

// ---------------------------------------------------------------------------
// store 动作（App / Pane 直接调用）
// ---------------------------------------------------------------------------

export function focusPane(pane: PaneKey): void {
  notify(withFocusedPane(layoutState, pane));
}

export function activateTab(pane: PaneKey, activeKey: string): void {
  notify(withActivatedTab(layoutState, pane, activeKey));
}

export function closeTab(pane: PaneKey, targetKey: string): void {
  const next = withClosedTab(layoutState, pane, targetKey);
  if (next === layoutState) {
    console.log("[pane] 每个面板至少保留一个视图");
    return;
  }
  notify(next);
}

export function addViewTab(pane: PaneKey, viewId: string): void {
  notify(withViewTabAdded(layoutState, pane, viewId));
}

/** Tab 排序（from === to）或跨面板移动；源面板仅剩 1 个 Tab 时拒绝移动 */
export function moveTab(
  from: PaneKey,
  tabId: string,
  to: PaneKey,
  targetIndex: number | null = null,
): void {
  const next = withTabMoved(layoutState, from, tabId, to, targetIndex);
  if (next === layoutState) {
    console.log("[pane] 当前面板至少保留一个视图，已取消移动");
    return;
  }
  notify(next);
}

export function setSplitRatio(ratio: number): void {
  notify(withSplitRatio(layoutState, ratio));
}

/** pane-maximize / restore-layout（原型 L232-233）占位：仅登记 maxPane 字段 */
export function setMaxPane(pane: PaneKey | null): void {
  console.log(
    `[layout] pane-maximize/restore-layout（原型 L232-233）仅登记 maxPane=${pane ?? "null"}，完整最大化移交后续卡`,
  );
  notify(withMaxPane(layoutState, pane));
}
