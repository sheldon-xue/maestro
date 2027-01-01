# Maestro PRD 文档体系 v1.0

## 目录

- `00_Product_Baseline/`：L0 产品总需求 PRD、原型/需求/实现一致性规则。
- `01_Module_PRDs/`：11 份 L1 模块详细 PRD。
- `02_Traceability_and_Acceptance/`：需求追踪矩阵、端到端验收场景集。
- `03_Module_Agent_Briefs/`：11 个模块专家 Agent 任务书和跨模块集成审查任务书，可分配给本地 Agent CLI/其他 Agent 执行独立审查。
- `04_Global_Specs/`：G0.3 已签署裁决配套规格与裁决/交接/闭环报告，含签署决策记录、G0.3 总览与交接、G0.4 80 项 Blocker 闭环复核报告，以及四项全局规格（统一字段字典、统一状态枚举与转换表、角色×范围×动作权限矩阵、全局性能指标口径表）。文本层 FROZEN / 运行层 NOT_TESTED，PASS=0。
- `source_baselines/`：本次整理使用的原始输入材料副本（供审阅追溯）。

## 阅读顺序

1. 先阅读 `00_Product_Baseline/Maestro_L0_Product_Requirements_PRD_v1.0.md`，确认产品边界、核心对象、业务链路和 11 模块职责。
2. 阅读 `00_Product_Baseline/Maestro_Prototype_PRD_Implementation_Alignment_v1.0.md`，明确原型、需求和实现状态分离。
3. 阅读 `04_Global_Specs/Decision_Record_v1.0.md`（SIGNED，24 项 XDR 与 S0–S3 执行条款，L0 决策变更数 0）及 `04_Global_Specs/G0_3_Summary_and_Handoff.md`、`04_Global_Specs/G0_4_Blocker_Closure_Report.md`，确认签署裁决与闭环边界。
4. 阅读四项全局规格：`04_Global_Specs/Global_Field_Dictionary_v1.0.md`（统一字段字典与 Schema 禁令）、`04_Global_Specs/Global_State_Machines_v1.0.md`（统一状态枚举与转换表）、`04_Global_Specs/Global_Permission_Matrix_v1.0.md`（角色×范围×动作权限矩阵）、`04_Global_Specs/Global_Performance_Metrics_v1.0.md`（全局性能指标口径表）。
5. 阅读 11 份 L1，按实际负责模块进行产品/交互/技术评审。
6. 用 `02_Traceability_and_Acceptance/` 检查 L0 决策、模块需求、迭代和验收证据是否闭环。
7. 将 PRD 需求映射到仓库已有实现和 I0–I12 任务；不能按文件标题直接认定功能已经实现。

## 11 个模块

| 编号 | 模块 | 文件 |
|---|---|---|
| 01 | Maestro Workbench | `01_Maestro_Workbench_PRD_v1.0.md` |
| 02 | Work Center | `02_Work_Center_PRD_v1.0.md` |
| 03 | AI Organization | `03_AI_Organization_PRD_v1.0.md` |
| 04 | Agent & Runtime Management | `04_Agent_Runtime_Management_PRD_v1.0.md` |
| 05 | Workflow Management | `05_Workflow_Management_PRD_v1.0.md` |
| 06 | Agent Execution Management | `06_Agent_Execution_Management_PRD_v1.0.md` |
| 07 | Agent Collaboration Center | `07_Agent_Collaboration_Center_PRD_v1.0.md` |
| 08 | Workspace & Git | `08_Workspace_and_Git_PRD_v1.0.md` |
| 09 | Code Review & Quality Governance | `09_Code_Review_and_Quality_Governance_PRD_v1.0.md` |
| 10 | Knowledge Center | `10_Knowledge_Center_PRD_v1.0.md` |
| 11 | System Settings | `11_System_Settings_PRD_v1.0.md` |

## 基线说明

- 文档定义的是目标产品能力，不是当前代码实现报告。
- 现有 Workbench HTML 是交互基线，不是产品能力上限。
- 原型中模拟的 CLI、Agent、Terminal、Workflow、Review 行为必须替换为真实运行链路后才可验收。
- L0 核心决策不可被单个模块 PRD 或开发实现单方面覆盖。
- G0.3 签署裁决 S0–S2 文本层收敛、运行层 PASS=0、XDR-23 数值 NOT_FROZEN（待 I0 设备基线实测）；原型模拟标 `UNSUPPORTED`，Contract-POC 仅策略契约验证 PASS。
- 本次按 11 个模块专业工作流分区编制并进行一致性整理；已执行 11 份模块独立审查与跨模块集成审查，产物见 `04_Global_Specs/`。11 份模块专家 Agent 任务书和 1 份跨模块集成审查任务书仍保留，便于后续分派给本地 Agent CLI/其他 Agent 独立审查。

## 文档状态和建议评审

本包状态为 **G0.3 文本层 FROZEN / 运行层 NOT_TESTED，有条件 GO 仅允许进入 I0；不得宣布完全冻结或放行 I1–I8 标 PASS**。尚需产品负责人确认各模块优先级、页面级交互规格及 `NOT_FROZEN` 的权限格、状态转换与 XDR-23 性能数值阈值。具体迭代实现顺序仍以 `Maestro_AI_Software_Organization_迭代规划.md` 为准；本包不改变其 I0–I12 路线编号。
