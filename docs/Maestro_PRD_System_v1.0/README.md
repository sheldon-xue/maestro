# Maestro PRD 文档体系 v1.0

## 目录

- `00_Product_Baseline/`：L0 产品总需求 PRD、原型/需求/实现一致性规则。
- `01_Module_PRDs/`：11 份 L1 模块详细 PRD。
- `02_Traceability_and_Acceptance/`：需求追踪矩阵、端到端验收场景集。
- `03_Module_Agent_Briefs/`：11 个模块专家 Agent 任务书和跨模块集成审查任务书，可分配给本地 Agent CLI/其他 Agent 执行独立审查。
- `source_baselines/`：本次整理使用的原始输入材料副本（供审阅追溯）。

## 阅读顺序

1. 先阅读 `00_Product_Baseline/Maestro_L0_Product_Requirements_PRD_v1.0.md`，确认产品边界、核心对象、业务链路和 11 模块职责。
2. 阅读 `00_Product_Baseline/Maestro_Prototype_PRD_Implementation_Alignment_v1.0.md`，明确原型、需求和实现状态分离。
3. 阅读 11 份 L1，按实际负责模块进行产品/交互/技术评审。
4. 用 `02_Traceability_and_Acceptance/` 检查 L0 决策、模块需求、迭代和验收证据是否闭环。
5. 将 PRD 需求映射到仓库已有实现和 I0–I12 任务；不能按文件标题直接认定功能已经实现。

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
- 本次按 11 个模块专业工作流分区编制并进行一致性整理；当前执行环境未提供可启动独立 subagent 的执行入口，因此未声称已启动真实 subagent。已提供 11 份模块专家 Agent 任务书和 1 份跨模块集成审查任务书，便于后续分派给本地 Agent CLI/其他 Agent 独立审查。

## 文档状态和建议评审

本包为可评审的 v1.0 候选基线，尚需产品负责人确认各模块优先级、字段字典、权限矩阵、页面级交互规格和精确性能指标。具体迭代实现顺序仍以 `Maestro_AI_Software_Organization_迭代规划.md` 为准；本包不改变其 I0–I12 路线编号。
