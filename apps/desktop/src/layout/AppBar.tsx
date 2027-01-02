// 对应原型分区：AppBar / .topbar（顶栏）
// 语义：品牌 + 组织选择 + 面包屑 + 搜索触发器(⌘K) + 快捷操作/通知图标 + 运行时状态芯片 + 用户头像
// UI-FW：antd 默认主题仅亮色；图标用字符占位（不引入新依赖）
import { Avatar, Badge, Button, Select, Space, Tag, Tooltip, Typography } from "antd";

export interface AppBarProps {
  /** 当前激活的路由名（用于面包屑第二段） */
  activeRouteLabel: string;
  /** 当前选中的工作项 ID（面包屑第三段，原型中仅 workbench 路由显示） */
  workItemId: string;
  /** I1-T05：打开命令面板（原型 L250-251：search / quick-actions 两入口均打开面板） */
  onOpenCommandPalette: () => void;
}

export default function AppBar({ activeRouteLabel, workItemId, onOpenCommandPalette }: AppBarProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 18px",
        height: "100%",
        background: "#fff",
      }}
    >
      {/* 品牌 */}
      <Space size={10}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 9,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontWeight: 700,
          }}
        >
          M
        </div>
        <div>
          <Typography.Text strong style={{ fontSize: 16 }}>
            Maestro
          </Typography.Text>
          <div style={{ fontSize: 10, color: "rgba(0,0,0,0.45)", letterSpacing: 1.2 }}>
            AI SOFTWARE ORGANIZATION
          </div>
        </div>
      </Space>

      {/* 组织 + 面包屑 */}
      <Space size={8}>
        <Select
          size="small"
          defaultValue="maestro-labs"
          style={{ minWidth: 140 }}
          options={[{ value: "maestro-labs", label: "Maestro Labs" }]}
        />
        <Typography.Text type="secondary">/</Typography.Text>
        <Typography.Text strong>{activeRouteLabel}</Typography.Text>
        <Typography.Text type="secondary">/ {workItemId}</Typography.Text>
      </Space>

      <div style={{ flex: 1 }} />

      {/* 搜索触发器（⌘K，文案保持；I1-T05 接命令面板入口） */}
      <Button
        style={{ width: 260, textAlign: "left", color: "rgba(0,0,0,0.45)" }}
        onClick={onOpenCommandPalette}
      >
        <Space size={6}>
          <span>⌕</span>
          <span>搜索项目、工作项、员工或命令</span>
          <Tag style={{ marginInlineStart: "auto" }}>⌘ K</Tag>
        </Space>
      </Button>

      <Tooltip title="快捷操作">
        <Button type="text" onClick={onOpenCommandPalette}>
          ✳
        </Button>
      </Tooltip>
      <Tooltip title="通知">
        <Badge dot>
          <Button type="text">🔔</Button>
        </Badge>
      </Tooltip>

      <Tag>演示壳 · 数据源未接通</Tag>
      <Avatar size={30}>SX</Avatar>
    </div>
  );
}
