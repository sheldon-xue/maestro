import { describe, expect, it } from "vitest";
import { COMMAND_ITEMS, filterCommandItems } from "./layout/command-palette-model";
import { ROUTE_IDS } from "./navigation/routes";

/** 构造假键盘事件（KeyboardEvent 结构兼容 shortcuts.ts 的 ShortcutEvent） */
function fakeEvent(init: { key: string; metaKey?: boolean; ctrlKey?: boolean }): KeyboardEvent {
  return {
    key: init.key,
    metaKey: init.metaKey ?? false,
    ctrlKey: init.ctrlKey ?? false,
    preventDefault: () => {},
  } as unknown as KeyboardEvent;
}

describe("shortcuts 注册表与分发", () => {
  it("⌘K / Ctrl+K 命中且被消费，preventDefault 被调用", async () => {
    const { dispatchKeyboardEvent, registerShortcut, unregisterShortcut } = await import("./shortcuts");
    let opened = 0;
    registerShortcut({
      id: "test-open-palette",
      displayKeys: "⌘K / Ctrl+K",
      match: (e) => (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k",
      handler: () => {
        opened += 1;
      },
    });
    let prevented = 0;
    const e = fakeEvent({ key: "k", metaKey: true });
    e.preventDefault = () => {
      prevented += 1;
    };
    expect(dispatchKeyboardEvent(e)).toBe(true);
    expect(opened).toBe(1);
    expect(prevented).toBe(1);
    // Ctrl+K（Windows/Linux）同样命中
    expect(dispatchKeyboardEvent(fakeEvent({ key: "K", ctrlKey: true }))).toBe(true);
    expect(opened).toBe(2);
    unregisterShortcut("test-open-palette");
  });

  it("Esc 带 when 门槛：面板打开才消费，未打开不消费", async () => {
    const { dispatchKeyboardEvent, registerShortcut, unregisterShortcut } = await import("./shortcuts");
    let open = false;
    let closed = 0;
    registerShortcut({
      id: "test-close-escape",
      displayKeys: "Escape",
      match: (e) => e.key === "Escape",
      when: () => open,
      handler: () => {
        closed += 1;
        open = false;
      },
    });
    expect(dispatchKeyboardEvent(fakeEvent({ key: "Escape" }))).toBe(false);
    expect(closed).toBe(0);
    open = true;
    expect(dispatchKeyboardEvent(fakeEvent({ key: "Escape" }))).toBe(true);
    expect(closed).toBe(1);
    expect(open).toBe(false);
    unregisterShortcut("test-close-escape");
  });

  it("未命中任何绑定时不消费、不调用 preventDefault", async () => {
    const { dispatchKeyboardEvent } = await import("./shortcuts");
    let prevented = 0;
    const e = fakeEvent({ key: "a" });
    e.preventDefault = () => {
      prevented += 1;
    };
    expect(dispatchKeyboardEvent(e)).toBe(false);
    expect(prevented).toBe(0);
  });

  it("listShortcutBindings 返回登记的 displayKeys（冲突检查表数据源）", async () => {
    const { registerShortcut, unregisterShortcut, listShortcutBindings } = await import("./shortcuts");
    registerShortcut({ id: "test-a", displayKeys: "⌘K / Ctrl+K", match: () => false, handler: () => {} });
    registerShortcut({ id: "test-b", displayKeys: "Escape", match: () => false, handler: () => {} });
    const ids = listShortcutBindings().map((b) => b.id);
    expect(ids).toContain("test-a");
    expect(ids).toContain("test-b");
    const keys = listShortcutBindings().map((b) => b.displayKeys);
    expect(keys).toContain("⌘K / Ctrl+K");
    expect(keys).toContain("Escape");
    unregisterShortcut("test-a");
    unregisterShortcut("test-b");
  });
});

describe("CommandPalette 过滤纯函数", () => {
  it("结果源覆盖全部 7 个路由", () => {
    expect(COMMAND_ITEMS.map((i) => i.route)).toEqual([...ROUTE_IDS]);
  });

  it("空输入返回全部 7 项", () => {
    expect(filterCommandItems(COMMAND_ITEMS, "")).toHaveLength(7);
    expect(filterCommandItems(COMMAND_ITEMS, "   ")).toHaveLength(7);
  });

  it("按标题文本前缀过滤（含大小写不敏感）", () => {
    expect(filterCommandItems(COMMAND_ITEMS, "工作").map((i) => i.route)).toEqual([
      "workbench",
      "work",
      "workflows",
    ]);
    expect(filterCommandItems(COMMAND_ITEMS, "设置").map((i) => i.route)).toEqual(["settings"]);
  });

  it("按拼音首字母前缀过滤", () => {
    expect(filterCommandItems(COMMAND_ITEMS, "gzt").map((i) => i.route)).toEqual(["workbench"]);
    expect(filterCommandItems(COMMAND_ITEMS, "sz").map((i) => i.route)).toEqual(["settings"]);
    expect(filterCommandItems(COMMAND_ITEMS, "ZLZL").map((i) => i.route)).toEqual(["quality"]);
  });

  it("按路由 key 前缀过滤", () => {
    expect(filterCommandItems(COMMAND_ITEMS, "work").map((i) => i.route)).toEqual(["workbench", "work", "workflows"]);
    expect(filterCommandItems(COMMAND_ITEMS, "knowledge")).toEqual([
      expect.objectContaining({ route: "knowledge" }),
    ]);
  });

  it("无匹配返回空数组（空数据态）", () => {
    expect(filterCommandItems(COMMAND_ITEMS, "不存在")).toEqual([]);
  });
});
