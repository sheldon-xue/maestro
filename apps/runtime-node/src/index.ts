// Runtime Node 本地状态骨架：心跳序号推进。
// 完整设备身份/租约/Spool 模型在 I0-05 与 I5 落地（技术架构 §8、ADR-029）。
export interface Heartbeat {
  deviceId: string;
  seq: number;
  ts: number;
}

export function nextHeartbeat(prev?: Heartbeat, deviceId = "local"): Heartbeat {
  return { deviceId, seq: (prev?.seq ?? 0) + 1, ts: Date.now() };
}
