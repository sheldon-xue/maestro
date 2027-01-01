# 11 模块 PRD 集成审查任务书

## 目标
在 11 个模块专家审查完成后，由集成负责人对 L0 + 11 份 L1 + 追踪矩阵 + E2E 场景进行跨模块一致性审查。

## 集成检查清单
1. 同一个业务对象是否只由一个模块拥有权威生命周期；其他模块只引用/展示。
2. 术语是否统一：Work Item、Work Task、Workflow Node/Node Run、Execution Plan、Assignment、Attempt、Maestro Session、Provider Session、Workspace、Worktree。
3. Team 与 Workflow 的四种组合是否在 Work Center 流程完整支持。
4. Role Requirement → Team Member Qualification → Employee Candidate → Assignment 的映射链是否完整。
5. CLI Discovery 状态与能力证据是否能在 Assignment Preflight 中使用。
6. Session 是否只在真实执行时按需创建/唤醒；Resume 与 Reconstruct 是否明确区分。
7. Room/Inbox/Handoff/Decision Gate 是否独立且状态可追踪。
8. Git Claim 是否严格遵循 remote main claimed → feature branch/worktree → implement/verify → merge main → mark completed/push → cleanup。
9. Review/Test/Defect/Rework/Acceptance 是否绑定具体版本并有明确门禁。
10. 所有 P0 是否映射到迭代、测试场景和真实客户端证据。
11. 原型当前双 Pane、模拟行为与目标产品范围是否区分。
12. 权限、通知、审计、敏感数据策略是否跨模块一致。

## 输出
- Cross_Module_PRD_Review.md：Blocker/Major/Minor 问题及修复责任模块。
- Updated_Traceability_Matrix.md：需求、模块、迭代、测试和证据映射。
- L0_Decision_Requests.md：需要产品负责人裁决的冲突/未决事项。
- Release_Readiness.md：文档体系是否可冻结为产品基线及残余风险。
