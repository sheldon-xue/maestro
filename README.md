# Maestro — AI Software Organization Operating System

Local-first 的 AI 软件组织操作系统：模块化单体 Control Plane + Temporal + 独立 Runtime Node/Daemon + Maestro Workbench。让 AI 员工在真实 Workspace/Git/任务体系里领任务、干活、交付。

- 源码仓库：`https://github.com/sheldon-xue/maestro.git`（分支 `main`）
- 文档唯一事实源：[飞书知识库 — Maestro](https://my.feishu.cn/wiki/H7CPwyUTLiVER2k7fgQcZwTinfe)
- 文档维护规则：`.rules/feishu-wiki-sync.md`（仅本地，不入知识库）

## 文档架构（1 总览 + 6 分组 + 26 篇）

| 分组 | 内容 | 篇数 |
|---|---|---|
| 总览 | [Maestro 知识库总览](https://my.feishu.cn/wiki/XuwrwR4zfi0aHgk7WCAc6GS2ngf)（目录地图 · 阅读顺序 · 文档别名表） | 1 |
| 00 产品基线 | 产品总需求 PRD（L0）、原型—PRD—实现一致性规则 | 2 |
| 01 模块详细 PRD | 11 个模块的详细 PRD（L1）：Workbench / Work Center / AI Organization / Agent & Runtime / Workflow / Agent Execution / Collaboration Center / Workspace & Git / Code Review / Knowledge Center / System Settings | 11 |
| 02 追踪与验收 | 端到端验收场景集（E2E-01～20）、需求追踪矩阵（423 条唯一需求 ID，拆 1/2 与 2/2 两篇） | 3 |
| 03 技术与架构 | 技术方案与整体架构、ADR v2.0、Maestro × Orca 源码复用审查清单 | 3 |
| 04 全局规格与决策记录 | 产品决策记录（SIGNED · 24 项 XDR）、统一字段字典（含 Schema 禁令）、状态枚举与转换表、权限矩阵、性能指标口径表 | 5 |
| 05 里程碑与迭代路线 | 项目里程碑基线（M0–M8）、迭代路线图（I0–I12） | 2 |

各文档的 node_token 索引见 `.rules/feishu-wiki-sync.md` 或知识库总览。

## 基线状态口径

- 产品基线 SIGNED（产品决策记录 v1.0，24 项 XDR），文本层 FROZEN。
- 运行层 `NOT_TESTED`，**`PASS = 0`**：所有能力验收须以真实桌面客户端 + 后端/Runtime/Git 证据为准，模拟响应不计为通过。
- 性能数值、部分权限格与状态转换阈值按 `NOT_FROZEN` 管理，待 I0 设备基线实测冻结。
- 迭代路线：I0–I12 两阶段十三迭代；开发任务按「主分支领取 → 独立分支/Worktree → 独立 Code Review → 合并 → main 标记 Completed → 清理」纪律执行。

## 本地目录

```
docs/
├── prototype/maestro_workbench_prototype_v2.html   # Workbench 交互原型（交互参考，不限定目标能力范围）
└── assets/poc/                                     # Orca 契约 POC 附件
    ├── README.md                                   # POC 包说明
    ├── scripts/                                    # 5 个 POC 脚本（attempt-fencing / git-worktree-claim /
    │                                               #   process-host-contract / pty-wire-contract / runtime-part-graph）
    └── results/p0-poc-results.txt                  # POC 执行结果记录
.rules/
└── feishu-wiki-sync.md                             # 知识库同步规则与 26 篇文档 node_token 清单（仅本地）
```

已同步到知识库的文档不在本地保留 Markdown 副本；新增、修改、重命名、删除一律在知识库进行。
