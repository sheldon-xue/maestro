import { Space, Typography, Button, Tag } from "antd";

// UI-FW 约束：antd 默认主题，MVP 仅亮色，不做任何主题定制。
// UI-PROTO 约束：原型 = 交互功能展示，分区骨架齐全不可删减。
export default function App() {
  return (
    <Space direction="vertical" size="middle" style={{ padding: 24 }}>
      <Typography.Title level={3}>Maestro Workbench</Typography.Title>
      <Space wrap>
        <Tag color="default">Tauri 2 + React + antd</Tag>
        <Tag color="default">I0-04 骨架</Tag>
      </Space>
      <Button type="primary">工作台就绪</Button>
    </Space>
  );
}
