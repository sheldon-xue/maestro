# Maestro 双端 Agent 自动认领执行规范 v1.1

- 生效日期：2027-01-03（v1.1 立即生效，替代 v1.0）｜适用范围：macOS（夜寒花碎）与 Windows（17600205346）两端自动认领执行全部迭代任务（I1～I8）
- 唯一事实源：飞书知识库文档体系 + 看板任务卡 + `sheldon-xue/maestro` main 分支；本规范入仓随 main 同步，两端以同一版本为准
- 授权基线：**所有 PR 合并、分支清理、状态流转、实现方案与技术选择由主 Agent 全权决策并默认授权，无需逐次确认**；遇歧义/冲突由主 Agent 选择并留痕；不得代签需求基线/G1/L0 决策类签署（除非用户明确书面授权）

## 1. 角色与双处理人

| 角色 | 职责 |
|---|---|
| 主 Agent（协调/决策） | 认领前矫正、认领/双指派、分支与 PR、统一验证、冲突裁决、问题选择、看板终评与闭环 |
| 实现子 Agent | 按主 Agent 简报完成代码/文档/清单；不 install、不 commit、不操作看板 |
| mac / Windows 执行者 | 按卡面「主执行平台」与 ROT-2 要求各执行一轮，证据回传对应卡 |

**双处理人规则**：需 mac + Windows 双执行的任务（ROT-2 类），由**最先认领者把任务指派给另一位**，形成双处理人共同持有（`assignee_ids` 含两人 ID：夜寒花碎 `fa8744f2-86ce-4895-b1f8-7efd217bd967`、17600205346 `76b924d0-3311-483a-bbd5-d99f8bde7dc9`）。双方各自回填半轮证据与评论；主轮执行者汇总闭环后置 done。单平台任务（ROT-1/ROT-4）由对应平台单持。

## 2. 认领前矫正（强制，先矫正再认领）

认领每张卡前必须核对并必要时修正卡片描述/状态：
1. **依赖核对（v1.1 分层）**：卡面【依赖】是**验收/合入门**，不是编码开工锁。依赖未 done 时：**禁止验收性认领与该卡 done**，但**必须认领并执行 `prep` 准备层**（接口契约/类型定义、单测骨架、原型对照表、取证脚本、静态审计、文档模板），将其登记为该卡下的 prep 子任务或独立准备卡；同时把父卡标 `watching`（看板评论留痕），依赖一满足立即重评估转入验收性执行。绝不允许「阻塞即停摆」
2. **现状基线**：仓库/知识库已落地的相关实现（骨架、占位、store、接口）是否使卡面描述过时；过时常先修正描述
3. **范围边界**：明确本卡交付与移交后续卡的行为（如原型帮助弹窗、localStorage 落地、富内容渲染）
4. **冲突预判**：检查同期并行卡是否触碰同一文件（`App.tsx`、`layout/`、`store`），由主 Agent 决定合并顺序与接口契约
5. 矫正结果回写卡描述或评论后再挂人认领转 running

## 3. 认领与分支流程

1. `todo_update` 挂处理人（双平台任务含两人）→ `todo_transition` 转 running → 评论登记分工与半轮口径
2. 同步 main（`git pull --ff-only`；网络瞬时故障按 §7 重试）→ `git worktree add /tmp/wt-<card> -b <type>/<card>-<slug> origin/main`
3. 主 Agent 写 BRIEF（输入/交付物/硬性约束/自检），派实现子 Agent；主 Agent 负责组装、交叉核对、补齐与统一验证
4. Commit 身份固定 `sheldon-xue <sheldon@users.noreply.github.com>`；push 使用 `-c http.proxy= -c http.version=HTTP/1.1`
5. PR 描述须含：子任务逐项对应、原型行号/知识库依据、验收核对、约束遵守、验证结果；**由主 Agent 直接合并**（`gh pr merge --merge`），合并后同步 main、删除本地/远端分支与 worktree、远端仅保留 main
6. 看板：按进度回填评论；主轮或双半轮均完成后置 done 并写终评；遗留项登记去向（卡号）

## 4. 实现约束（不可突破）

- **UI-FW**：antd 5 默认主题、仅亮色；禁止 ConfigProvider 定制与全局样式覆盖；不新增 UI 依赖（图标包未声明为直接依赖时不用）
- **UI-PROTO**：原型是交互功能展示而非视觉稿；分区齐全不可删减；交互逐项对照原型并注明依据（函数名/行号/data-action）
- **UI-INTERACT**：禁止浏览器原生 `alert/confirm/prompt`；按《字段字典》§2.2 禁用台账清零
- **能力状态诚实**：如实区分 `PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；无真实客户端实测不得标 PASS；真实客户端操作才算验收，Mock/静态页/文本声明不算；`PASS = 0` 与运行层 NOT_TESTED 口径在对应能力域未实测前保持
- **Orca 移植**：锁定 40 位 Commit SHA、保留 MIT Notice、完整依赖闭包与双平台实测；不 Fork 整库、不替代 Temporal；平台范围以 ADR-032 为准（仅 macOS / Windows）

## 5. 验证与证据门禁

1. **本地四件必过**：`tsc --noEmit`、`vitest run`、`vite build`、`pnpm lint`（任一失败不得建 PR）
2. **CI 双平台必绿**：`macos-latest` + `windows-latest` skeleton job；主 Agent 跟踪至结论（GitHub API 偶发 502/504，按 §7 复查）
3. **真实客户端取证**：按 ROT-2 各执行一轮；截图存 `docs/evidence/<card-id>-mac|win/`，附 README 对照表与命令日志
4. **截图规范**：headless Chrome 必须 `--no-sandbox`；`--virtual-time-budget` 会冻结 CSS 过渡（antd Modal 停在 opacity 0），带动画/过渡态的截图须用 CDP + 真实延时（Node 22 全局 WebSocket：`Page.navigate` → sleep → `Page.captureScreenshot`，脚本可参考 `/tmp/cdp-shot.mjs`）；允许用 `?route=` / `?palette=open` 等 URL 初始化钩子辅助取证，不得改变业务行为
5. **对照与序列化**：状态类任务附序列化往返单测；交互类任务附逐项原型对照表

## 6. 永不空转机制（v1.1 新增）

1. **双队列调度**：主队列（按迭代/卡号顺序的验收性任务）+ **无依赖队列**（I0-08 回填子任务 `rd0Bnw`/`rzO3Ks`/`rmRq8P`、静态违规审计、取证脚本、契约/模板产出）。主队列阻塞时自动取无依赖队列执行，保持持续产出
2. **契约先行 + 并行半轮**：ROT-2 任务由主 Agent 先冻结共享接口契约（store schema / 类型 / 导出）并入 main，两端基于同一契约**同时**执行各自半轮、各自出 PR；主 Agent 先合契约再合证据，rebase 消解冲突。半轮拆为**独立子卡挂双处理人**，避免「等对方」黑盒化
3. **watching + 双重重评估**：阻塞卡登记 watching；① 事件驱动——任一依赖卡转 done 或 PR 合并后立即重跑可认领性检查；② 定时兜底——定时巡检兜底（recurring automation，每小时扫看板与 main；受调度工具最小粒度约束，依赖完成由事件驱动即时重评估）自动认领新解锁卡并继续执行，无需人工触发
4. **关键路径压缩**：阻塞期间提前产出下游卡的 schema、迁移样例、对照表与证据模板，使依赖解锁后可直接进入编码与真实验收

## 7. 自动推进顺序与问题决策

- 按迭代号与卡号顺序推进；同迭代内按依赖与文件冲突面排序；两张卡并行时主 Agent 指定一方先合入另一方再 rebase
- 遇问题（依赖阻塞、接口冲突、原型歧义、测试失败、平台行为差异）由**主 Agent 选择方案并留痕**：优先遵循原型与知识库 → 其次最小改动保持既有行为不回退 → 再其次登记移交后续卡；不得停滞等待确认
- 若确属需求基线/L0 变更或知识库正式签署，主 Agent 仅产出提案稿并登记待用户授权，不代签

## 8. 本机环境与常见故障

- 本机 `pnpm install --frozen-lockfile` 需加 `--registry=https://registry.npmjs.org`（默认 npmmirror 缺 beta 包 manifest，minimumReleaseAge 拒装）
- GitHub 网络偶发 `Empty reply` / `Failed to connect` / 代理 504：等待后以 HTTP/1.1 重试；CI 结论以 `gh api repos/.../actions/runs/<id>/jobs` 复核，不凭 watch 退出码猜测
- 看板成员 ID：夜寒花碎 `fa8744f2-86ce-4895-b1f8-7efd217bd967`；17600205346 `76b924d0-3311-483a-bbd5-d99f8bde7dc9`（勿用显示名指派）
- 不删除 `.workbuddy` 目录；每次实质进展追加项目日志 `.workbuddy/memory/YYYY-MM-DD.md`

---

*本规范随 main 同步；两端 Agent 在每轮认领前读取最新版本。*
