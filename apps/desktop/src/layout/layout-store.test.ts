// I1-T03：layout-store 单测
// 覆盖简报四类：① 序列化往返等值 ② 比例钳制边界（0.28 / 0.72）
// ③ Tab 关闭至少保留 1 ④ 跨面板移动后 activeKey 正确；另覆盖视图选择追加序号
import { describe, expect, it } from "vitest";
import {
  DEFAULT_SPLIT_RATIO,
  MAX_SPLIT_RATIO,
  MIN_SPLIT_RATIO,
  clampSplitRatio,
  deserializeLayout,
  makeInitialLayoutState,
  serializeLayout,
  withClosedTab,
  withTabMoved,
  withActivatedTab,
  withViewTabAdded,
} from "./layout-store";

describe("layout-store", () => {
  describe("序列化往返（serialize → deserialize 等值）", () => {
    it("默认布局往返等值", () => {
      const state = makeInitialLayoutState();
      expect(deserializeLayout(serializeLayout(state))).toEqual(state);
    });

    it("经激活/关闭/移动变换后的布局往返等值", () => {
      let state = makeInitialLayoutState();
      state = withTabMoved(state, "left", "board", "right", 1);
      state = withClosedTab(state, "left", "chat");
      state = withViewTabAdded(state, "right", "artifact");
      const restored = deserializeLayout(serializeLayout(state));
      expect(restored).toEqual(state);
      // 序列化产物为纯 JSON 且仅含约定字段
      const parsed = JSON.parse(serializeLayout(state)) as Record<string, unknown>;
      expect(Object.keys(parsed).sort()).toEqual(
        ["focusedPane", "maxPane", "panes", "schemaVersion", "splitRatio"].sort(),
      );
      // Tab 仅存 id/label 视图引用，不含运行态字段
      const panes = parsed.panes as Record<
        string,
        { activeKey: string; tabs: Array<Record<string, unknown>> }
      >;
      for (const pane of [panes.left, panes.right]) {
        for (const tab of pane.tabs) {
          expect(Object.keys(tab).sort()).toEqual(["id", "label"]);
        }
      }
    });

    it("非法 / 损坏 JSON 回退默认布局（原型 restoreLayout L301-307 回退策略）", () => {
      expect(deserializeLayout("not-json")).toEqual(makeInitialLayoutState());
      expect(deserializeLayout(JSON.stringify({ schemaVersion: 99 }))).toEqual(
        makeInitialLayoutState(),
      );
    });
  });

  describe("比例钳制边界（原型 bindPaneResize L214：28 ~ 72）", () => {
    it("clampSplitRatio 上下界与恒等", () => {
      expect(clampSplitRatio(0)).toBe(MIN_SPLIT_RATIO);
      expect(clampSplitRatio(1)).toBe(MAX_SPLIT_RATIO);
      expect(clampSplitRatio(-5)).toBe(MIN_SPLIT_RATIO);
      expect(clampSplitRatio(0.28)).toBe(0.28);
      expect(clampSplitRatio(0.72)).toBe(0.72);
      expect(clampSplitRatio(0.5)).toBe(0.5);
      expect(clampSplitRatio(Number.NaN)).toBe(DEFAULT_SPLIT_RATIO);
    });

    it("反序列化时越界比例同样被钳制", () => {
      const raw = serializeLayout(makeInitialLayoutState());
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      parsed.splitRatio = 0.95;
      const restored = deserializeLayout(JSON.stringify(parsed));
      expect(restored.splitRatio).toBe(MAX_SPLIT_RATIO);
      parsed.splitRatio = 0.1;
      expect(deserializeLayout(JSON.stringify(parsed)).splitRatio).toBe(MIN_SPLIT_RATIO);
    });
  });

  describe("Tab 关闭至少保留 1（原型 closeTab L214）", () => {
    it("仅剩 1 个 Tab 时关闭被拒绝", () => {
      const state = makeInitialLayoutState();
      const single = { ...state, panes: { ...state.panes, left: { activeKey: "chat", tabs: [{ id: "chat", label: "Agent Chat · 空态" }] } } };
      const next = withClosedTab(single, "left", "chat");
      expect(next).toBe(single);
      expect(next.panes.left.tabs).toHaveLength(1);
    });

    it("关闭活动 Tab 后激活相邻前一个（原型 idx-1），非活动 Tab 关闭不动 activeKey", () => {
      const state = withActivatedTab(makeInitialLayoutState(), "left", "gate");
      const closedActive = withClosedTab(state, "left", "gate");
      expect(closedActive.panes.left.tabs.map((t) => t.id)).toEqual(["chat", "board", "collab", "exec"]);
      expect(closedActive.panes.left.activeKey).toBe("exec");
      const closedInactive = withClosedTab(state, "left", "board");
      expect(closedInactive.panes.left.activeKey).toBe("gate");
    });
  });

  describe("跨面板移动后 activeKey 正确（原型 drop L300 / move-tab L231）", () => {
    it("移动活动 Tab：目标 activeKey 指向被移动 Tab，源回退相邻 Tab，源至少保留 1", () => {
      const state = makeInitialLayoutState();
      const moved = withTabMoved(state, "left", "chat", "right", null);
      expect(moved.panes.left.tabs.map((t) => t.id)).toEqual(["board", "collab", "exec", "gate"]);
      expect(moved.panes.left.activeKey).toBe("board");
      expect(moved.panes.right.tabs.map((t) => t.id)).toEqual([
        "workflow",
        "preflight",
        "diff",
        "terminal",
        "knowledge",
        "policy",
        "chat",
      ]);
      expect(moved.panes.right.activeKey).toBe("chat");
      expect(moved.focusedPane).toBe("right");
    });

    it("移动非活动 Tab：源 activeKey 不变；指定目标位置时插入到该位置之前", () => {
      const state = makeInitialLayoutState();
      const moved = withTabMoved(state, "left", "collab", "right", 1);
      expect(moved.panes.left.activeKey).toBe("chat");
      expect(moved.panes.right.tabs.map((t) => t.id)).toEqual([
        "workflow",
        "collab",
        "preflight",
        "diff",
        "terminal",
        "knowledge",
        "policy",
      ]);
      expect(moved.panes.right.activeKey).toBe("collab");
    });

    it("源面板仅剩 1 个 Tab 时拒绝跨面板移动（原型 L300 守卫）", () => {
      const state = makeInitialLayoutState();
      const single = {
        ...state,
        panes: { ...state.panes, left: { activeKey: "chat", tabs: [{ id: "chat", label: "Agent Chat · 空态" }] } },
      };
      expect(withTabMoved(single, "left", "chat", "right", null)).toBe(single);
    });

    it("同 Pane 内排序：落到目标 Tab 之前，activeKey 不变", () => {
      const state = makeInitialLayoutState();
      const reordered = withTabMoved(state, "left", "chat", "left", 2);
      expect(reordered.panes.left.tabs.map((t) => t.id)).toEqual(["board", "chat", "collab", "exec", "gate"]);
      expect(reordered.panes.left.activeKey).toBe("chat");
      expect(reordered.focusedPane).toBe("left");
    });
  });

  describe("视图选择新增：同 Pane 重复视图追加序号", () => {
    it("首次加入使用视图 id 与原型 label，重复加入编号递增", () => {
      let state = makeInitialLayoutState();
      state = withViewTabAdded(state, "left", "artifact");
      const first = state.panes.left.tabs.at(-1);
      expect(first).toEqual({ id: "artifact", label: "交付产物" });
      expect(state.panes.left.activeKey).toBe("artifact");
      state = withViewTabAdded(state, "left", "artifact");
      state = withViewTabAdded(state, "left", "artifact");
      expect(state.panes.left.tabs.map((t) => t.label).slice(-2)).toEqual([
        "交付产物 · 2",
        "交付产物 · 3",
      ]);
    });
  });
});
