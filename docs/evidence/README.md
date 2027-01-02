# Maestro E2E:7 证据目录模板与采集规范

- 日期：2027-01-02
- 任务：I0-09（看板 `r8d5IG`）｜迭代 I0｜里程碑 M1
- 依据：《端到端验收场景集》「测试证据统一要求」（`E2E:7`）、《需求追踪矩阵》§5.1 / §7.1、《技术架构》§0.2 / §17、《字段字典》§1.2 双轴
- 口径：**文本层 FROZEN / 运行层 NOT_TESTED，`PASS = 0`**；本模板只提供证据载体与采集方式，不产生任何 `PASS`。

## 1. 目录规范

每条证据独立目录，路径规则固定为 `docs/evidence/<E2E 编号>/<YYYYMMDD>-<7 位 Commit SHA>-<平台>/`：

```text
docs/evidence/
  E2E-17/                                  # 场景编号：E2E-01 ~ E2E-20（不新增编号）
    20270102-191aac3-macos/                # 日期 - 7 位 SHA - 平台（macos | windows | linux）
      evidence.md                          # 主证据表（15 字段，模板见 _template/evidence.md）
      env.txt                              # 环境快照（由 scripts/collect-evidence-env.mjs 生成）
      logs/                                # 日志 / 事件流（events.jsonl、command-*.txt）
      artifacts/                           # Artifact / Diff / 截图 / 录屏
      defects.md                           # 缺陷记录（无缺陷也保留文件并写「无」）
  _template/                               # 空模板（不随发布打包）
    evidence.md
    defects.md
    logs/.gitkeep
    artifacts/.gitkeep
```

约定：

- 一条证据只对应一个 E2E 场景、一个 Commit SHA、一个平台；换 SHA 或换平台必须新建目录，**旧 SHA 的 PASS 不得复用于新 SHA**（`NR-11` / `NR-14`）。
- `.gitignore` 忽略 `*.log`，因此日志文件统一使用 `.txt` / `.jsonl`，不使用 `.log` 后缀。
- 录屏等大文件建议存制品库/网盘并在 `evidence.md` 登记链接与 SHA-256 摘要；仓库内至少保留可复核的截图/摘要。
- 任何证据文件不得出现 Token、密钥、凭证、私有推理或未授权文件内容（`E2E-18`、`SET-REQ-009`）；提交前脱敏。

## 2. E2E:7 字段表（15 槽位）

> **字段计数说明（必读）**：基线原文《端到端验收场景集·测试证据统一要求》并列出的字段名为 14 个（场景 ID、代码 Commit SHA、构建版本、OS、Runtime Node、Agent CLI/Host 名称与版本、Adapter/协议版本、前置数据、执行人、操作步骤、预期/实际结果、日志/事件、Artifact/截图或录屏、缺陷 ID），但全文口径称「15 项证据字段」。本模板把「预期/实际结果」拆为「预期结果」「实际结果」两列，使槽位与「15 项」口径一致。**U-01 已裁决（2027-01-02 18:55，用户授权）：按「15 槽位」口径冻结**；基线原文 14 字段名的枚举修订待知识库流程（见 `docs/reviews/i0-09-contract-poc-boundary.md` §7 / §8）。

| # | 字段 | 要求 | 采集方式 |
|-|-|-|-|
| 1 | 场景 ID | `E2E-01`～`E2E-20`（只引用既有编号，不编造） | 人工 |
| 2 | 代码 Commit SHA | 40 位 SHA（`git rev-parse HEAD`）；工作区必须 CLEAN | 脚本（env.txt） |
| 3 | 构建版本 | 安装包/制品版本号；未打包时如实写 NOT_COLLECTED | 脚本（env.txt）＋人工核对 |
| 4 | OS | 操作系统版本 + 架构 | 脚本（env.txt） |
| 5 | Runtime Node | 主机的 Runtime Node 标识/角色（如 macOS 开发机、Windows 测试机） | 脚本（主机信息）＋人工补节点角色/ID |
| 6 | Agent CLI/Host 名称与版本 | 真实安装的 CLI/Host 名称与版本；未探测到写 NOT_FOUND，不推断 | 脚本（PATH 探测）＋人工确认 |
| 7 | Adapter/协议版本 | Adapter 版本与协议版本（如 `pty-bridge-v1`）；未实现写 NOT_IMPLEMENTED | 人工 |
| 8 | 前置数据 | 测试前数据库/组织/项目/工作项夹具与初始状态 | 人工 |
| 9 | 执行人 | 操作系统账号 + 工单/看板执行者 | 脚本（系统账号）＋人工 |
| 10 | 操作步骤 | 逐步、可重复、含输入数据 | 人工 |
| 11 | 预期结果 | 可断言的期望（含状态/事件/数据库断言） | 人工 |
| 12 | 实际结果 | 真实观察结果；与第 11 项不符即 FAIL | 人工 |
| 13 | 日志/事件（含 Event ID） | 事件流、命令输出、数据库导出；含 Event ID / 关键 ID | 人工收集落 `logs/` |
| 14 | Artifact/截图或录屏 | 产物、Diff、截图、录屏；大文件登记链接与 SHA-256 | 人工落 `artifacts/` |
| 15 | 缺陷 ID | 关联缺陷编号（如 `DEF-xxx`）；无缺陷写「无」 | 人工（`defects.md`） |

脚本自动采集字段 2/3/4/5/6/9 及主机辅助信息；其余字段在 `evidence.md` 人工填写，**不得留空**。

## 3. 脚本化采集方式

```bash
# 在仓库根目录执行；--out 目标即该条证据的 env.txt
node scripts/collect-evidence-env.mjs --out docs/evidence/E2E-XX/<dir>/env.txt
```

脚本（`scripts/collect-evidence-env.mjs`）行为与边界：

- 仅依赖 Node 内置模块（`node:child_process` / `node:fs` / `node:os` / `node:path`），零外部依赖；macOS / Linux / Windows 均可运行（Windows 下 `which` 通过 PATH 扫描 `.exe` 名称匹配可能不完整，未命中写 `NOT_FOUND`，不推断）。
- 采集：生成时间(UTC)、`git rev-parse HEAD`（40 位）、分支、工作区 CLEAN/DIRTY、构建版本（root `package.json` 无 `version` 时如实写 NOT_COLLECTED）、OS 与架构、主机名、Node 版本、pnpm/Rust/Cargo 版本、系统账号、常见 Agent CLI 候选（`claude`、`codex`、`gemini`、`qwen`、`cursor-agent`、`opencode`、`aider`、`copilot`、`goose`、`amp`）的 PATH 存在性与 `--version` 首行。
- **不采集**：任何环境变量、Token、密钥、用户私有文件内容。
- 工作区 DIRTY 时，脚本输出明确标注「SHA 不足以复现」，该状态不得作为 `PASS` 证据。
- 结果文件必须与 `evidence.md` 放在同一证据目录，`evidence.md` 的字段 2/4/5/6 必须与 `env.txt` 完全一致。

## 4. 判定规则（沿用基线，不新造）

1. `PASS` 仅当：真实桌面客户端 + 真实后端/CLI/远端操作、`verificationMethod = real-run`、15 槽位全部填写、证据目录已入库，缺任一字段即不得标 `PASS`（`E2E:7`）。
2. `FAIL`：真实运行结果与预期不符，或基线/原型实证违反 L0 硬约束。
3. `BLOCKED`：上游 SHA / §17 门槛 / 契约未闭环，无法执行。
4. `NOT_TESTED`：尚无真实客户端证据。
5. `UNSUPPORTED`：原型模拟、演示行为或未支持能力。
6. `auto-probe`（自动探测）不得标 `PASS`；Contract-POC 只写「策略契约验证 PASS」，不计入 E2E 证据；原型模拟一律 `UNSUPPORTED`。
7. 当前基线：**全部场景 `NOT_TESTED` / `BLOCKED`，`PASS = 0`**；`docs/evidence/` 下尚无任何已采集的真实证据目录。

## 5. 使用步骤

1. 在 `docs/evidence/<E2E-XX>/` 下新建 `<YYYYMMDD>-<7位SHA>-<平台>/`；
2. 复制 `docs/evidence/_template/` 的 `evidence.md`、`defects.md`、`logs/`、`artifacts/` 到新目录；
3. 运行 `node scripts/collect-evidence-env.mjs --out <新目录>/env.txt`；
4. 按 `evidence.md` 逐项填写 15 槽位，产物/日志落 `logs/`、`artifacts/`，缺陷入 `defects.md`；
5. 提交前检查：SHA 与 `env.txt` 一致、工作区 CLEAN、无密钥/敏感信息、`PASS` 判定满足 §4。

## 6. 相关文件

- 字段字典双轴与 15 项能力字典：`docs/ledgers/capability-status-ledger.md`
- Contract-POC 边界声明：`docs/reviews/i0-09-contract-poc-boundary.md`
- 现有 POC 资产：`docs/assets/poc/`
