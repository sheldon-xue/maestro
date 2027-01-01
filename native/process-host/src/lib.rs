// Process Host wire contract 占位实现（对应 Orca process-host 的 stdout/stderr 帧协议思路）。
// 完整 Orca 源码移植在 I5-T05 按 ORCA-LOCK/ORCA-REF 执行；此处仅固化帧结构供 CI 验证。

const STDOUT_TYPE: u8 = 0x01;

/// 按帧协议封装一段 stdout payload：`[type:1][len:u32 be][payload]`。
pub fn stdout_frame(payload: &[u8]) -> Vec<u8> {
    let mut frame = Vec::with_capacity(payload.len() + 5);
    frame.push(STDOUT_TYPE);
    frame.extend_from_slice(&(payload.len() as u32).to_be_bytes());
    frame.extend_from_slice(payload);
    frame
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn stdout_frame_matches_wire_contract() {
        let frame = stdout_frame(b"hello");
        assert_eq!(&frame[..5], &[0x01, 0, 0, 0, 5]);
        assert_eq!(&frame[5..], b"hello");
    }

    #[test]
    fn empty_payload_is_still_a_valid_frame() {
        assert_eq!(stdout_frame(b""), vec![0x01, 0, 0, 0, 0]);
    }

    #[test]
    fn utf8_multibyte_payload_keeps_byte_length() {
        let frame = stdout_frame("中文".as_bytes());
        assert_eq!(&frame[..5], &[0x01, 0, 0, 0, 6]);
        assert_eq!(frame.len(), 11);
    }
}
