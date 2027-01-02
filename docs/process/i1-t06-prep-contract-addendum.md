# I1-T06 prep 契约补充件（§⑤ 事实矫正）

- 日期：2027-01-03｜依据：主 Agent 核对源码；`docs/process/i1-t06-prep-contract.md` §⑤ 原表述不成立。
- 实测：T04 的 dock/inspector 状态不在 `layout-store.ts`，而在**另一份文件** `apps/desktop/src/layout/layoutStore.ts`（`dockCollapsed` / `dockMaximized` / `dockActiveTab` / `inspectorCollapsed` / `inspectorPinned`，纯内存 `useSyncExternalStore`）。
- T03 的 Tab/split 状态在 `apps/desktop/src/layout/layout-store.ts`（`serializeLayout()` / `deserializeLayout()`，`LAYOUT_SCHEMA_VERSION=1`）。
- 矫正后 §⑤：prep 契约统一覆盖两份 store，v2 payload 同时承载两侧状态；不改动 T03/T04 store 与业务组件。

## v2 payload 字段对应（`apps/desktop/src/layout/layout-persistence.ts`）

| 字段 | 来源 | 约束 |
|---|---|---|
| `schemaVersion` / `owner` / `savedAt` | prep 新增 | 固定 `2` / `{userId,organizationId,scope}` / 迁移填 `0`，保存时写时间戳 |
| `splitRatio`, `panes.{left,right}.{activeKey,tabs}`, `focusedPane`, `maxPane` | `layout-store.ts` | `PANE_VIEWS` 白名单、去重、每 Pane 至少 1 Tab、比例钳制 `[0.28,0.72]` |
| `dock.{collapsed,maximized,activeTab}` | `layoutStore.ts` | `activeTab` 仅 `terminal/events/inbox/tests` |
| `inspector.{collapsed,pinned}` | `layoutStore.ts` | 布尔白名单；运行态/Session/Attempt/Run/三态/Employee.cli 全剥离 |

## prep → 验收性执行接线边界

- 复合键 `maestro:layout:v2:${userId}:${organizationId}:${scope}`，三段均非空字符串；脏键拒绝持久化。`layout.restored` / `tab.degraded` 仅视图诊断，不改三态。
- 本轮仅交付纯函数契约模块与单测（含 v1→v2 `rawBackup` 原始副本）；`App.tsx` 运行时 load/save 与双平台重启恢复取证待 T04/T05 done 后由验收性执行接线并落证据。
