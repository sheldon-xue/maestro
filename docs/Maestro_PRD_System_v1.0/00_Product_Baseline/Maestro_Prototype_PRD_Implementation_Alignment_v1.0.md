# Maestro 原型—PRD—实现一致性规则 v1.0

## 1. 三类基线必须分开

| 类别 | 负责回答 | 本体系中的文件 |
|---|---|---|
| 产品需求基线 | 目标产品必须具备哪些能力、边界和规则 | L0 + 11 份 L1 |
| 交互基线 | 用户如何进入、观察、操作能力 | `maestro_workbench_prototype_v2.html` + 页面交互规范 |
| 实现基线 | 当前代码真实完成了哪些能力、测试证据如何 | 仓库代码、Schema、IPC/API、测试报告、真实客户端验收 |

三类基线不允许相互替代。原型未展示某能力不代表产品不需要；PRD 定义了某能力不代表原型/代码已实现；页面有按钮不代表服务端动作可用。

## 2. 当前 Workbench 原型交互基线

- 一级导航：工作台、工作中心、AI 组织、工作流、知识中心、质量治理、设置。
- App Shell：Global App Bar、Global Navigation、Workspace Tree、Context Header、Main Surface、Inspector、Bottom Dock。
- 当前双 Pane：每个 Pane 各自拥有 Tab Bar；可激活/关闭/移动 Tab、聚焦 Pane、切换左右/上下布局和比例。
- 视图：Agent Chat、Board、Workflow Canvas/Run、Terminal、Diff Review、Collaboration Room、Artifact。
- Inspector：当前对象上下文详情。
- Bottom Dock：Terminal、运行事件、Agent Inbox、测试输出。

## 3. 当前原型中的模拟交互（不得作为真实能力验收）

根据 HTML 原型实现代码，以下行为是演示/前端模拟，需要后续接入真实服务并测试：CLI 扫描结果、Agent Chat 自动回复、终端命令输入输出、Workflow 暂停请求、Diff 审查通过、协作消息发送与 Inbox 处理、创建 Work Item/Employee/Workflow 等模拟数据持久化动作、设置保存。原型中状态变化主要在浏览器内存中，不等同于数据库/Daemon 持久化或真实 CLI 执行。

## 4. 产品能力的交互补全顺序

对于产品需求中未在原型呈现的能力，执行顺序为：
1. 依据 L0/L1 明确用户任务、领域对象、状态和权限；
2. 编写页面级交互规格（入口、页面结构、字段、动作、反馈、异常态）；
3. 更新 Workbench 原型或对应页面原型；
4. 评审确认后进入开发；
5. 通过真实桌面客户端操作、服务端状态和测试证据验收。

不能用“GAP 列表”替代完整模块 PRD，也不能仅为了符合原型而删除目标需求。
