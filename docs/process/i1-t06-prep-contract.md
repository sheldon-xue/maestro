# I1-T06 prep 层契约：WorkspaceLayout 持久化（v1.1 永不空转产出）

- 日期：2027-01-03｜任务：I1-T06 prep 层（验收依赖 T04/T05 未闭环，按规范 v1.1 §2.1 先产契约压缩关键路径）
- 实现事实源：`apps/desktop/src/layout/layout-store.ts`（T03 已合并，`serializeLayout()` / `deserializeLayout()`）；原型 `saveWorkspaceLayout` / `restoreLayout`（L301-308，localStorage key `maestro-workspace-layout-v2`）

## ① 复合键与存储抽象

| 项 | 契约 |
|---|---|
| 复合键 | `maestro:layout:v2:${userId}:${organizationId}:${scope}`，`scope` 取 `workbench`（默认）；三段均非空字符串，缺失时拒绝持久化并回退内存态 |
| 后端/本地顺序 | 本地 Tauri 持久化优先（localStorage 或 Tauri store 适配层）； userId/organizationId 未就绪时只保持内存态，不写脏键 |
| payload | 沿用 `serializeLayout()` 输出：`{ schemaVersion: 1, splitRatio, panes: {left,right}{activeKey,tabs:[{id,label}]}, focusedPane, maxPane }`；Tab 只存视图引用不持运行态 |

## ② schemaVersion 迁移策略（含 v1→v2 演练）

- 当前版本 `1`（T03 原型对齐）；T06 验收引入 `2`（增加 `userId/organizationId/scope` 归属元信息与 `savedAt`）
- 迁移链：`migrateV1ToV2(v1)` = 补 `scope:"workbench"`、`owner` 占位、`savedAt:0`；字段保留 splitRatio/panes/focusedPane/maxPane
- 读取顺序：`deserialize(raw)` → 解析 `schemaVersion` → `1` 走 `migrateV1ToV2` → `2` 直通 → 未知/非法版本回退 `createDefaultLayout()` 并清理坏键
- v1→v2 演练断言：v1 样本（T03 序列化产物）经迁移后布局全字段等价、新版本号=2、可二次序列化往返

## ③ 坏 Tab / 失效引用安全降级

- `deserialize` 后逐 Pane 校验：`tabs` 按 `PANE_VIEWS`（layout-store.ts L44）白名单过滤未知 `id`；非法 tab 剔除、重复 id 去重
- 过滤后每 Pane 至少保留 1 Tab（空则注入默认首项）；`activeKey` 不在存活集合时回退该 Pane 首项
- `splitRatio` 钳制 `[0.28, 0.72]`；`focusedPane/maxPane` 非 `left/right/null` 回退默认；整段 JSON 解析失败回退默认布局且不抛异常

## ④ 重启恢复验收清单（双平台各一轮，XP-DUAL）

1. 修改分栏比例 / 新增或关闭 Tab / 切换 pane 聚焦 / 折叠 Dock / 固定 Inspector
2. 关闭应用进程并重启（macOS + Windows 各一轮）
3. 断言：复合键命中 → 加载并迁移 → 布局状态与关闭前一致（`splitRatio`、各 Pane `tabs`/`activeKey`、`focusedPane`、`maxPane`、dock/inspector 折叠态）
4. 注入坏数据（非法 JSON / 未知版本 / 未知 Tab id / 空 tabs）→ 重启 → 断言安全降级且不崩溃
5. 证据：`docs/evidence/i1-t06-mac/` 与 `docs/evidence/i1-t06-win/`（截图 + 对照表 + 命令日志）

## ⑤ 与在途卡接口边界

- T04（Inspector/Dock 容器）负责把高度/折叠/激活 tab 状态入同一 `layout-store.ts`；本卡消费该 store 并负责持久化，不改 T04 的交互实现
- T07（违规清零）验收「关闭 Tab 不杀后台 Run」：本卡序列化仅含视图引用，天然不携带 Run 状态
