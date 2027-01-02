// I1-T05：命令面板（对应原型 searchModal / .command-overlay，L47 / L215 / L250-251 / L286 / L294-295）
// 语义：顶部输入框 + 结果列表（原型 data-route 结果项），选中 → 关面板 + setRoute；
// Esc / 点遮罩关闭（Esc 由 src/shortcuts.ts 单监听统一消费，Modal 设 keyboard=false）。
// 空数据态：输入无匹配时显示「无匹配结果」（Empty），不接真实搜索数据。
// UI-FW：antd 默认亮色；不引入新依赖。
import { Empty, Input, Modal, Typography } from "antd";
import { useEffect, useState } from "react";
// 逻辑层（结果源 + 过滤纯函数）抽出为 command-palette-model.ts，纯函数导出供单测
import { COMMAND_ITEMS, filterCommandItems } from "./command-palette-model";
import type { RailRoute } from "./GlobalRail";

export { COMMAND_ITEMS, filterCommandItems } from "./command-palette-model";
export type { CommandItem } from "./command-palette-model";

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  /** 选中结果 → 关面板 + 切路由（复用 App 的 activeRoute setter 链路） */
  onSelectRoute: (route: RailRoute) => void;
}

export default function CommandPalette({ open, onClose, onSelectRoute }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const results = filterCommandItems(COMMAND_ITEMS, query);

  // 关闭后重置查询词：对齐原型 closeModal() 清空 overlay DOM（重开为初始空输入 + 7 条结果）。
  // Esc 经 shortcuts.ts 直接置 open=false 不走 handleClose，故统一在 open 变 false 时复位。
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const handleSelect = (route: RailRoute): void => {
    setQuery("");
    onSelectRoute(route);
  };

  const handleClose = (): void => {
    setQuery("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      closable={false}
      // Esc 由 shortcuts.ts 单监听在「面板打开」门槛下统一消费，关闭双通道
      keyboard={false}
      maskClosable
      width={580}
      styles={{ content: { padding: 0, borderRadius: 12, overflow: "hidden" } }}
      style={{ top: 120 }}
      title={null}
    >
      {/* 原型 .command-box input：autofocus 输入框（即全局搜索入口占位） */}
      <div style={{ borderBottom: "1px solid #edf0f4" }}>
        <Input
          autoFocus
          variant="borderless"
          size="large"
          placeholder="搜索工作项、员工、项目，或输入命令…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="命令面板搜索"
        />
      </div>

      {/* 原型 .command-results：结果列表 / 空态 */}
      <div style={{ padding: 8, maxHeight: 320, overflow: "auto" }}>
        {results.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<span>无匹配结果</span>}
            style={{ padding: "24px 0" }}
          />
        ) : (
          results.map((item) => (
            <div
              key={item.route}
              role="option"
              aria-label={`前往${item.label}`}
              onClick={() => handleSelect(item.route)}
              style={{
                height: 38,
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "0 9px",
                borderRadius: 7,
                fontSize: 13,
                color: "#637187",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f1f3ff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <span aria-hidden>▸</span>
              <span>前往{item.label}</span>
            </div>
          ))
        )}
      </div>

      {/* 原型底部说明（L215）：标注全局搜索为占位，数据态归后续域卡 */}
      <div style={{ padding: "6px 11px", borderTop: "1px solid #edf0f4" }}>
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          ⌘/Ctrl+K 命令面板 · 全局搜索（占位，数据态归后续域卡）
        </Typography.Text>
      </div>
    </Modal>
  );
}
