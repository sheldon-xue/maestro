# E2E:7 证据记录 — <E2E-XX> <场景简称>

> 本文件为 `docs/evidence/<E2E-XX>/<YYYYMMDD>-<7位SHA>-<平台>/evidence.md` 的模板。
> 复制后把全部 `<...>` 占位替换为真实内容；**不得留空**（缺任一字段不得标 `PASS`）。
> 状态取值：`PASS / FAIL / BLOCKED / NOT_TESTED / UNSUPPORTED`；`PASS` 仅当 15 槽位齐全 + 真实客户端操作。

- 证据目录：`docs/evidence/<E2E-XX>/<YYYYMMDD>-<7位SHA>-<平台>/`
- 能力状态 / 证据状态（双轴，取值见 `docs/ledgers/capability-status-ledger.md`）：`<Not Tested|Supported|Unsupported>` × `<NOT_TESTED|PASS|FAIL|BLOCKED|UNSUPPORTED>`
- 文本层冻结状态：`FROZEN`；运行层：`NOT_TESTED`

## 1. E2E:7 十五槽位

| # | 字段 | 值 |
|-|-|-|
| 1 | 场景 ID | `<E2E-XX>` |
| 2 | 代码 Commit SHA | `<40 位 SHA>`（须与 `env.txt` 一致；工作区 CLEAN） |
| 3 | 构建版本 | `<版本号 或 NOT_COLLECTED> ` |
| 4 | OS | `<type release (platform/arch)>`（须与 `env.txt` 一致） |
| 5 | Runtime Node | `<节点角色/ID；主机信息取自 env.txt>` |
| 6 | Agent CLI/Host 名称与版本 | `<名称 @ 版本 / 或 NOT_FOUND>`（须与 `env.txt` 一致） |
| 7 | Adapter/协议版本 | `<Adapter 版本、协议版本，如 pty-bridge-v1 / NOT_IMPLEMENTED>` |
| 8 | 前置数据 | `<组织/项目/工作项/数据库夹具与初始状态>` |
| 9 | 执行人 | `<系统账号 + 看板执行者>` |
| 10 | 操作步骤 | 见 §2 |
| 11 | 预期结果 | 见 §3 |
| 12 | 实际结果 | 见 §3 |
| 13 | 日志/事件（含 Event ID） | `<logs/ 下文件清单与关键 Event ID>` |
| 14 | Artifact/截图或录屏 | `<artifacts/ 下文件清单，或制品链接 + SHA-256>` |
| 15 | 缺陷 ID | `<DEF-xxx / 无>`（与 `defects.md` 一致） |

## 2. 操作步骤（字段 10）

1. `<步骤 1：真实桌面客户端中的操作与输入>`
2. `<步骤 2 ...>`
3. `<步骤 3 ...>`

## 3. 预期 / 实际（字段 11 / 12）

| 断言 | 预期结果 | 实际结果 | 判定 |
|-|-|-|-|
| `<状态断言>` | `<期望状态/事件>` | `<观察到的状态>` | `<PASS/FAIL>` |
| `<事件断言>` | `<期望事件与顺序>` | `<观察到的 Event ID>` | `<PASS/FAIL>` |
| `<数据库断言>` | `<期望持久化记录>` | `<查询结果/导出文件>` | `<PASS/FAIL>` |
| `<负向断言>` | `<期望拒绝/错误码>` | `<观察到的错误码>` | `<PASS/FAIL>` |

## 4. 证据清单

- `env.txt`：`scripts/collect-evidence-env.mjs` 生成的环境快照
- `logs/`：
  - `<文件名>` — `<内容说明>`
- `artifacts/`：
  - `<文件名>` — `<内容说明 / 链接 + SHA-256>`
- `defects.md`：缺陷记录

## 5. 结论

- 本场景证据状态：`<NOT_TESTED | BLOCKED | FAIL | PASS>`
- 不通过 / 阻塞原因（如实）：`<...>`
- 复核（独立 Code Review / 验收人）：`<待复核 / 复核人 + 日期>`
