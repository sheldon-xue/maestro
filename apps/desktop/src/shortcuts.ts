// I1-T05：全局快捷键集中注册模块（单一 keydown 监听分发 + 注册表常量）
// 事实源：原型 keydown 监听（maestro_workbench_prototype_v2.html L294-295）：
//   ⌘K / Ctrl+K → 打开命令面板（preventDefault）；Escape → 关闭浮层（仅浮层打开时消费）。
// 帮助弹窗快捷键登记（原型 L254）不在此实现，移交后续域卡。
//
// 设计：
// - 所有快捷键经 registerShortcut 登记进 REGISTRY（按 id 唯一，重复登记覆盖旧的），
//   便于集中做冲突检查与后续扩展（帮助弹窗等）。
// - initGlobalShortcuts 只挂一个 window keydown 监听，内部统一走 dispatchKeyboardEvent
//   分发，避免多监听器重复触发。
// - dispatchKeyboardEvent 依赖注入事件形参（结构化最小接口，KeyboardEvent 天然满足），
//   可在单测中用假事件直接驱动。

/** 快捷键事件的最小结构接口（KeyboardEvent 结构兼容） */
export interface ShortcutEvent {
  key: string;
  metaKey: boolean;
  ctrlKey: boolean;
  preventDefault(): void;
}

export interface ShortcutBinding {
  /** 注册表唯一 id（重复注册覆盖同名旧绑定） */
  id: string;
  /** 展示用键位描述（用于冲突检查表 / 帮助弹窗登记） */
  displayKeys: string;
  /** 键位匹配；true 表示该事件命中此绑定 */
  match: (e: ShortcutEvent) => boolean;
  /** 可选消费门槛：仅当返回 true 才消费（如 Esc 仅在面板/弹层打开时生效） */
  when?: () => boolean;
  handler: (e: ShortcutEvent) => void;
}

const REGISTRY = new Map<string, ShortcutBinding>();

/** 注册（或按 id 覆盖）一条快捷键绑定 */
export function registerShortcut(binding: ShortcutBinding): void {
  REGISTRY.set(binding.id, binding);
}

/** 按 id 注销绑定 */
export function unregisterShortcut(id: string): void {
  REGISTRY.delete(id);
}

/** 测试/诊断用：当前注册表快照（displayKeys → id） */
export function listShortcutBindings(): { id: string; displayKeys: string }[] {
  return [...REGISTRY.values()].map(({ id, displayKeys }) => ({ id, displayKeys }));
}

/** 依次匹配注册表并分发；命中即 preventDefault + 执行 handler，返回是否消费 */
export function dispatchKeyboardEvent(e: ShortcutEvent): boolean {
  for (const binding of REGISTRY.values()) {
    if (binding.match(e) && (!binding.when || binding.when())) {
      e.preventDefault();
      binding.handler(e);
      return true;
    }
  }
  return false;
}

/** 挂载唯一的全局 keydown 监听；返回清理函数 */
export function initGlobalShortcuts(): () => void {
  const handler = (e: KeyboardEvent): void => {
    dispatchKeyboardEvent(e);
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}

/**
 * 快捷键冲突检查说明（当前注册：⌘K / Ctrl+K、Escape）
 * - ⌘K / Ctrl+K：
 *   * 浏览器：Chrome / Edge 中 Ctrl+K 默认聚焦地址栏搜索——本模块 preventDefault 后被壳消费，
 *     属期望行为；macOS Safari/Chrome ⌘K 无页面级默认绑定；Firefox 无冲突。
 *   * antd：Input / Select / Modal 等组件均无 ⌘K 默认绑定。
 *   * 结论：无冲突（preventDefault 后语义唯一）。
 * - Escape：
 *   * 浏览器：仅在全屏态下用于退出全屏，本应用无全屏态；无冲突。
 *   * antd：Modal / Select 下拉等自身以 Esc 关闭，属期望交互；命令面板 Modal 设 keyboard=false，
 *     Esc 统一由本模块在「面板打开」门槛下消费，避免双通道。
 *   * 结论：无冲突（消费条件限定为浮层打开时）。
 * - 后续登记（原型 L254 帮助与快捷键弹窗等）在此表追加行并复查。
 */
export const SHORTCUT_CONFLICT_CHECK: ReadonlyArray<{
  keys: string;
  browser: string;
  antd: string;
  conclusion: string;
}> = [
  {
    keys: "⌘K / Ctrl+K",
    browser: "Chrome/Edge Ctrl+K 地址栏搜索已 preventDefault 拦截；Safari/Firefox 无页面级冲突",
    antd: "antd 组件无 ⌘K 默认绑定",
    conclusion: "无冲突",
  },
  {
    keys: "Escape",
    browser: "浏览器仅全屏态用 Esc，本应用无全屏态",
    antd: "antd Modal/下拉自身 Esc 关闭属期望交互；面板 Modal keyboard=false，Esc 由本模块统一消费",
    conclusion: "无冲突",
  },
];
