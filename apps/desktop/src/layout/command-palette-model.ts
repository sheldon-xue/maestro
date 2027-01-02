// I1-T05：命令面板逻辑层（纯函数 + 结果源常量，与 UI 解耦便于单测）
// 事实源：原型 searchModal 结果项（.command-item[data-route]，L215）与 rail 7 导航。
import type { RailRoute } from "./GlobalRail";

/** 命令面板结果项（原型 .command-item[data-route] 语义：7 个路由导航项） */
export interface CommandItem {
  route: RailRoute;
  /** 显示标题（= 路由名，同原型「打开 Maestro 工作台」等导航语义） */
  label: string;
  /** 标题拼音首字母前缀（供过滤匹配，如 工作台 → gzt） */
  pinyin: string;
}

/**
 * 面板结果源：7 个路由导航项（顺序与 GlobalRail / 原型 rail 一致）。
 * 注意：不接真实搜索数据——全局搜索为占位，数据态归后续域卡。
 */
export const COMMAND_ITEMS: CommandItem[] = [
  { route: "workbench", label: "工作台", pinyin: "gzt" },
  { route: "work", label: "工作中心", pinyin: "gzzx" },
  { route: "org", label: "AI 组织", pinyin: "aizz" },
  { route: "workflows", label: "工作流", pinyin: "gzl" },
  { route: "knowledge", label: "知识中心", pinyin: "zszx" },
  { route: "quality", label: "质量治理", pinyin: "zlzl" },
  { route: "settings", label: "设置", pinyin: "sz" },
];

/**
 * 过滤纯函数：按输入对「标题文本前缀 / 拼音首字母前缀 / 路由 key 前缀」做
 * 大小写不敏感的前缀匹配；空输入返回全部（原型首屏即列出候选）。
 */
export function filterCommandItems(items: CommandItem[], query: string): CommandItem[] {
  const q = query.trim().toLowerCase();
  if (q === "") {
    return items;
  }
  return items.filter(
    (item) =>
      item.label.toLowerCase().startsWith(q) ||
      item.pinyin.startsWith(q) ||
      item.route.startsWith(q),
  );
}
