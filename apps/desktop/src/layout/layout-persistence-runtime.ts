// I1-T06 验收接线：WorkspaceLayout 持久化运行时（localStorage 复合键 + 恢复/自动保存 + 诊断）
// 事实源：docs/process/i1-t06-prep-contract.md / i1-t06-prep-contract-addendum.md
// 约束：
// - 复合键 maestro:layout:v2:${userId}:${organizationId}:${scope}；身份缺失时保持内存态、不写脏键
// - 仅存纯视图引用/布局壳（layout-persistence.ts 白名单），不携带 Session/Attempt/Run/三态/Employee.cli
// - 坏 JSON / 未知版本 → 回退默认并清理坏键；v1 → v2 迁移后写回规范化 v2；部分字段降级修复后写回
// - 取证 URL 钩子（不改变业务行为）：?uid=<id>&org=<id>[&scope=workbench] 提供 owner
import { getLayoutSnapshot, hydrateLayoutState, subscribeLayout, type WorkspaceLayoutState } from "./layout-store";
import { layoutStore, type LayoutStoreState } from "./layoutStore";
import {
  buildLayoutKey,
  deserializePersistedLayout,
  fromLayoutStoreStates,
  makeDefaultPersistedState,
  serializePersistedLayout,
  toLayoutStoreState,
  type LayoutOwner,
  type PersistedLayoutState,
} from "./layout-persistence";

export interface LayoutStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type LayoutLoadStatus = "none" | "restored" | "migrated" | "degraded" | "memory-only";

export interface LayoutPersistenceSnapshot {
  status: LayoutLoadStatus;
  key: string | null;
  migrated: boolean;
  degraded: boolean;
  reason?: string;
}

export interface LayoutPersistenceHandle {
  snapshot: LayoutPersistenceSnapshot;
  /** 立即保存当前两侧 store 快照（无 owner 或序列化失败时不写） */
  save: () => boolean;
  /** 取消订阅并停止自动保存 */
  dispose: () => void;
}

/** 从 URL query 解析持久化归属；uid 与 org 任一缺失/空白即返回 null（保持内存态） */
export function parseLayoutOwnerFromSearch(search: string): LayoutOwner | null {
  const params = new URLSearchParams(search);
  const userId = params.get("uid")?.trim() ?? "";
  const organizationId = params.get("org")?.trim() ?? "";
  const scopeRaw = params.get("scope")?.trim();
  const scope = scopeRaw && scopeRaw.length > 0 ? scopeRaw : "workbench";
  if (!userId || !organizationId) return null;
  return { userId, organizationId, scope };
}

const BAD_KEY_REASONS: ReadonlySet<string> = new Set([
  "invalid-owner",
  "invalid-json",
  "invalid-payload",
  "unknown-schema-version",
  "invalid-panes",
]);

export interface RestoreOutcome {
  state: PersistedLayoutState;
  status: LayoutLoadStatus;
  migrated: boolean;
  degraded: boolean;
  reason?: string;
}

/** 读取并校验持久化布局（纯函数，不触碰 store / 全局 window） */
export function restoreLayoutFromStorage(
  owner: LayoutOwner | null,
  storage: LayoutStorage,
  now: () => number = Date.now,
): RestoreOutcome {
  const key = buildLayoutKey(owner);
  if (!owner || key === null) {
    return { state: makeDefaultPersistedState(), status: "memory-only", migrated: false, degraded: false, reason: "invalid-owner" };
  }
  const raw = storage.getItem(key);
  if (raw === null) {
    return { state: makeDefaultPersistedState(), status: "none", migrated: false, degraded: false };
  }
  const result = deserializePersistedLayout(raw, owner);
  const badReason = result.reason?.split(",").some((r) => BAD_KEY_REASONS.has(r)) ?? false;
  if (badReason || (!result.migrated && !result.degraded && result.reason === "invalid-owner")) {
    storage.removeItem(key);
    return {
      state: makeDefaultPersistedState(),
      status: "degraded",
      migrated: false,
      degraded: true,
      reason: result.reason,
    };
  }
  if (result.migrated || result.degraded) {
    const normalized = serializePersistedLayout(result.state, owner, now());
    if (normalized !== null) storage.setItem(key, normalized);
  }
  return {
    state: result.state,
    status: result.migrated ? "migrated" : result.degraded ? "degraded" : "restored",
    migrated: result.migrated,
    degraded: result.degraded,
    reason: result.reason,
  };
}

/** 持久化当前两侧 store 合并快照；返回是否写入 */
export function saveLayoutToStorage(
  owner: LayoutOwner | null,
  paneLayout: WorkspaceLayoutState,
  chromeLayout: LayoutStoreState,
  storage: LayoutStorage,
  savedAt: number = Date.now(),
): boolean {
  const key = buildLayoutKey(owner);
  if (!owner || key === null) return false;
  const merged = fromLayoutStoreStates(paneLayout, chromeLayout);
  const json = serializePersistedLayout(merged, owner, savedAt);
  if (json === null) return false;
  storage.setItem(key, json);
  return true;
}

/** 把恢复态同时写回 T03 Pane/Tab store 与 T04 Dock/Inspector store */
export function applyPersistedLayout(state: PersistedLayoutState): void {
  hydrateLayoutState({
    splitRatio: state.splitRatio,
    panes: state.panes,
    focusedPane: state.focusedPane,
    maxPane: state.maxPane,
  });
  layoutStore.hydrateState(toLayoutStoreState(state));
}

/**
 * App 挂载时调用：恢复持久化布局 → 应用两侧 store → 订阅两侧 store 自动保存。
 * 身份缺失时直接返回 memory-only 句柄（不读不写 localStorage）。
 */
export function attachLayoutPersistence(
  owner: LayoutOwner | null,
  storage: LayoutStorage,
  now: () => number = Date.now,
): LayoutPersistenceHandle {
  const key = buildLayoutKey(owner);
  if (!owner || key === null) {
    const snapshot: LayoutPersistenceSnapshot = {
      status: "memory-only",
      key: null,
      migrated: false,
      degraded: false,
      reason: "invalid-owner",
    };
    return { snapshot, save: () => false, dispose: () => undefined };
  }
  const outcome = restoreLayoutFromStorage(owner, storage, now);
  applyPersistedLayout(outcome.state);
  const snapshot: LayoutPersistenceSnapshot = {
    status: outcome.status,
    key,
    migrated: outcome.migrated,
    degraded: outcome.degraded,
    reason: outcome.reason,
  };
  console.info("[layout] layout.restored", snapshot);
  if (outcome.degraded) {
    console.info("[layout] tab.degraded", { key, reason: outcome.reason ?? "unknown" });
  }
  let disposed = false;
  const persist = (): boolean => {
    if (disposed) return false;
    return saveLayoutToStorage(owner, getLayoutSnapshot(), layoutStore.getState(), storage, now());
  };
  const unsubscribePane = subscribeLayout(() => {
    persist();
  });
  const unsubscribeChrome = layoutStore.subscribe(() => {
    persist();
  });
  return {
    snapshot,
    save: persist,
    dispose: () => {
      disposed = true;
      unsubscribePane();
      unsubscribeChrome();
    },
  };
}
