# I1 静态违规审计台账：原型 6 类禁用逻辑清零 + UI-FW / UI-INTERACT 约束

- 日期：2027-01-03｜执行平台：macOS（ROT-4：审计/台账类单平台可执行）
- 关联：I1 退出条件「原型 6 类违规逻辑按禁用台账清零并标 `UNSUPPORTED`」「原型违规关键词/逻辑清零；原型整改验证记录」；《双端 Agent 自动认领执行规范 v1.1》§6 无依赖队列「静态违规审计」
- 看板：I1-T07（违规清零）验收依赖 I1-T06（Windows 半轮证据未回传，仍 running）；本台账为其 **prep 层静态审计产出**，不改动任何看板状态
- 代码基线：`origin/main` `39ba1fc`；扫描对象 `apps/desktop/src` 生产源码 **18 个**（`.ts/.tsx`，排除 `*.test.*`）与 `apps/desktop/package.json`
- 依据：《统一字段字典 v1.0》§2.2 原型 6 类违规逻辑禁用台账；规范 v1.1 §4 实现约束（UI-FW / UI-INTERACT）
- 口径：**静态审计 ≠ 运行层能力**。`PASS = 0`、运行层 `NOT_TESTED` 不变；不新增或改写任何需求 ID / 能力状态；不代签任何基线或签署项

## 1. 方法

| 项 | 内容 |
|---|---|
| 工具 | `scripts/audit-ui-violations.mjs`（零依赖，仅 Node 内置模块；本轮新增入仓） |
| 命令 | `node scripts/audit-ui-violations.mjs`（Markdown 审计表，命中即退出码 1）；`--json`（结构化）；`--self-test`（阳性对照）；`--verbose`（附扫描文件清单） |
| 规则集 | 12 条：11 条源码文本/逻辑规则（V1-a/V1-b、V2-a/V2-b、V3、V4、V5、V6、FW-1、FW-2、IX-1）+ 1 条依赖白名单（FW-3） |
| 扫描边界 | 只扫 `apps/desktop/src` 生产源码；排除 `*.test.*`（测试夹具可含违规样例）；**不扫描** `docs/prototype/`（原型 HTML 是交互参考基线，其 6 类违规逻辑按字段字典 §2.2 登记为 `UNSUPPORTED` 保留，不计为实现违规） |
| 防假清零 | `--self-test` 为每条规则配一条「应命中」样例：**11/11 命中**（见 §4），证明规则非空转 |
| 不覆盖 | 运行层行为（真实客户端、真实 Run/Session/Assignment、网络与权限校验）不在静态审计范围，维持 `NOT_TESTED` |

## 2. 原型 6 类禁用逻辑逐项审计（字段字典 §2.2）

| # | 原型违规逻辑（§2.2） | 正式替换契约 | 审计规则 | 命中 | 结论 |
|-|-|-|-|-|-|
| 1 | 分配时 `a.cli=cli`、`a.device=runtime` 写回全局 `agents`；新建员工表单含「所属团队」单选 | CLI/Runtime 仅写入 06 `ExecutionAssignment` 不可变快照；团队归属由 `Team Member` 关系表达 | V1-a、V1-b | 0 | **CLEAR（静态）** |
| 2 | 点击「打开员工会话」即生成 `maestro_session_01...` 并写 `agents[who].status='已启动'`；全局单值 `state.agent` | 仅 `Preflight Passed → Assignment Locked → attemptId+fenceToken → Session → LaunchAttempt` 创建；Chat 无有效 Assignment/Attempt 显空态，禁止前端生成 Session ID | V2-a、V2-b | 0 | **CLEAR（静态）** |
| 3 | 新建工作流弹窗含「默认团队」；Team 固定绑定 Workflow | Team/Workflow 独立定义与版本化，在 `Execution Plan Snapshot` 中组合 | V3 | 0 | **CLEAR（静态）** |
| 4 | 工作流画布节点写死「Iris Chen · Claude Code · Attempt #02」「Noah Wang · Codex CLI · Attempt #01」 | Node 仅声明 `roleRequirementRef`；候选经 03 只读查询、06 在 Node Run Ready 后建 Assignment，多候选不静默锁定 | V4 | 0 | **CLEAR（静态）** |
| 5 | 聊天自由文本直写 `{type:'DECISION',status:'done'}`，普通消息改正式业务状态 | 结构化命令白名单 + 07 领域服务校验；仅发领域事件，不直接改 NodeRun/Assignment | V5 | 0 | **CLEAR（静态）** |
| 6 | `workflow-pause` / `approve-diff` 仅 `addEvent(...)` + Toast；静态「已验证」CLI 与模拟扫描 | 拆 `Pause Dispatch`（领域层）与 `Interrupt/Cancel Attempt`（Host 能力门控 + termination proof）；质量结果由 09 版本锚定证据判定 | V6 | 0 | **CLEAR（静态）** |

> 「CLEAR（静态）」= 当前生产源码中不存在该违规模式，且该行为在壳阶段以占位/`UNSUPPORTED` 标注呈现；**不等于**该能力已通过真实客户端验证（运行层仍 `NOT_TESTED`、`PASS = 0`）。

## 3. UI 约束审计（规范 v1.1 §4）

| 规则 | 约束 | 审计项 | 命中 | 结论 |
|-|-|-|-|-|
| FW-1 | UI-FW | `ConfigProvider` 主题定制（仅 antd 5 默认亮色主题） | 0 | CLEAR |
| FW-2 | UI-FW | 全局样式覆盖（`.css/.scss/.less` 导入、`:global`、`<style>`；`apps/desktop/src` 下无任何样式文件） | 0 | CLEAR |
| FW-3 | UI-FW | 新增 UI 依赖：`apps/desktop/package.json` 直接依赖白名单外项 | 0 | CLEAR |
| IX-1 | UI-INTERACT | 浏览器原生 `alert/confirm/prompt`（含 `window.*`；排除 `message.confirm` 等非原生调用） | 0 | CLEAR |

依赖基线（白名单 = 当前基线，新增即报 FW-3）：

- `dependencies`：`@tauri-apps/api`、`antd`、`react`、`react-dom`
- `devDependencies`：`@tauri-apps/cli`、`@types/react`、`@types/react-dom`、`@vitejs/plugin-react`、`typescript`、`vite`、`vitest`

## 4. 阳性对照（`--self-test`，11/11 命中）

| 规则 | 应命中样例 | 结果 |
|-|-|-|
| V1-a | `agents[who].cli = cli;` | PASS |
| V1-b | `<label>所属团队</label>` | PASS |
| V2-a | `const id = 'maestro_session_01';` | PASS |
| V2-b | `agents[who].status = '已启动';` | PASS |
| V3 | `配置可复用节点、依赖关系和默认团队` | PASS |
| V4 | `Iris Chen · Claude Code · Attempt #02` | PASS |
| V5 | `{type:'DECISION',status:'done'}` | PASS |
| V6 | `unsupportedAction('workflow-pause');` | PASS |
| FW-1 | `<ConfigProvider theme={{ token: {} }}>` | PASS |
| FW-2 | `import './global.css';` | PASS |
| IX-1 | `window.confirm('确定删除？');` | PASS |

> 调参留痕：首轮 V4 规则用宽泛姓名列表（含 `Alex Morgan`）误报 `Inspector.tsx:20` 的工作项「负责人」演示占位（非工作流节点执行人）；已收窄为「AI 员工名 + CLI/Attempt 组合」与 `Claude Code|Codex CLI`、`Attempt #NN` 模式。首轮 IX-1 的 lookbehind 漏掉 `window.confirm(`；已改为显式允许 `window.` / `globalThis.` 前缀。

## 5. 实现侧关键证据（代码基线 `39ba1fc`）

| 位置 | 事实 | 对应约束 |
|---|---|---|
| `apps/desktop/src/layout/layout-persistence.ts:7` | 字段白名单注释：仅持久化视图引用与布局壳诊断态，绝不携带 Session / Attempt / Run / 三态 / `Employee.cli` | §2.2-1、§2.2-2 |
| `apps/desktop/src/layout/layout-store.ts:49` | `PANE_VIEWS` 视图白名单（`chat` 标注「Agent Chat · 空态」、`diff` 标注 `BLOCKED`、`terminal` 标注 `UNSUPPORTED`） | 视图引用模型 / 能力状态诚实 |
| `apps/desktop/src/layout/Pane.tsx:124` | 视图内容为壳占位文案（不接业务数据） | §2.2-6（不以演示数据冒充业务结果） |
| `apps/desktop/src/layout/Inspector.tsx:18-24,116` | 工作项 kv 演示占位数据 + `Tag` 标注「演示数据 · UNSUPPORTED」 | §2.2-6 |
| `apps/desktop/src/layout/BottomDock.tsx:125,147` | 文案标注「数据源来自 06 / 04 事件订阅（NOT_TESTED / PASS = 0）」「UNSUPPORTED；PASS = 0；禁止以原型静态断言或 Contract-POC 代替」 | 能力状态诚实 |
| `apps/desktop/src/App.tsx:261,266` | G0.3 横幅静态提示「演示数据 · 部分交互 UNSUPPORTED · 壳交互 NOT_TESTED」 | 能力状态诚实 |
| `apps/desktop/src/shortcuts.ts:1-10` | 快捷键集中注册表（单一 keydown 监听分发），无静态 Toast 冒充业务命令 | §2.2-6 |
| `apps/desktop/src/**` | `find` 无任何 `.css/.scss` 文件；无 `ConfigProvider`；无原生弹窗调用 | UI-FW / UI-INTERACT |

## 6. 未闭环项与移交

| 项 | 现状 | 移交 / 解除条件 |
|---|---|---|
| 运行层「关闭 Tab 不终止后台 Run/Session」事件/状态断言 | 壳阶段无真实 Run/Session 可终止，`NOT_TESTED`；静态侧已保证布局序列化只含视图引用（`layout-persistence.ts:7`） | I1-T06 Windows 半轮证据闭环 → I1-T07 验收性执行时以真实客户端 + 真实 Run 取证（E2E-17） |
| 违规清零的运行层复验（Chat 空态、禁止前端 Session ID 的运行时断言） | `NOT_TESTED` | 同上（I1-T07） |
| 审计脚本接入 CI 门禁 | 本轮不改 `.github/workflows`；脚本已支持 `--self-test` 与退出码 | 移交 I1-T07 / 后续 CI 卡纳入 skeleton job |
| 原型 HTML 内 6 类违规逻辑 | 原型为交互参考基线，违规逻辑按字段字典 §2.2 登记 `UNSUPPORTED` 保留，不作实现依据 | 不删除；若后续要整改原型，另立卡 |
| I0-08 无依赖队列 T-02（`rd0Bnw`）36 条无引用 P0 补用例 | 36 条均为 `PROPOSED / NOT_FROZEN`，知识库需求追踪矩阵仅存截断摘要（原文以「…」结尾），且新增用例会改变 296 条用例基线 → 按规范 §7 属需用户授权的基线变更，**本轮仅登记不代写** | 待用户授权后补提案稿并回写 |
| I0-08 无依赖队列 T-03（`rzO3Ks`）剩余 9 条 05 直连用例 | 提案稿已在 `docs/reviews/i0-07-gap-cases.md` §2（`WF-REQ-011`～`WF-REQ-018`、`WF-REQ-020`）；回写 05 PRD §6.2 属基线变更，**待授权** | 同上 |

## 7. 复跑方法

```bash
# 静态审计（0 命中 → 退出码 0；有命中 → 打印明细并退出码 1）
node scripts/audit-ui-violations.mjs

# 规则阳性对照（应输出「阳性对照：11/11 命中」）
node scripts/audit-ui-violations.mjs --self-test

# 结构化输出（供 CI / 后续看板消费）
node scripts/audit-ui-violations.mjs --json
```
