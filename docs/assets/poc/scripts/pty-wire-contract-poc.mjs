import assert from 'node:assert/strict';

const MAX_FRAME_PAYLOAD_BYTES = 16 * 1024 * 1024;
const KIND_CMD_JSON = 0x01;
const KIND_EVT_JSON = 0x81;
const KIND_EVT_DATA = 0x82;

function encodeFrame(kind, payload) {
  const bytes = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  if (bytes.length > MAX_FRAME_PAYLOAD_BYTES) throw new RangeError('payload exceeds maximum');
  const header = Buffer.alloc(5);
  header.writeUInt32BE(bytes.length, 0);
  header[4] = kind;
  return Buffer.concat([header, bytes]);
}

function decodeFrames(input) {
  const frames = [];
  let offset = 0;
  while (offset < input.length) {
    if (input.length - offset < 5) throw new Error('truncated frame header');
    const length = input.readUInt32BE(offset);
    const kind = input[offset + 4];
    if (length > MAX_FRAME_PAYLOAD_BYTES) throw new RangeError('payload exceeds maximum');
    if (input.length - offset - 5 < length) throw new Error('truncated frame payload');
    frames.push({ kind, payload: input.subarray(offset + 5, offset + 5 + length) });
    offset += 5 + length;
  }
  return frames;
}

const json = encodeFrame(KIND_EVT_JSON, Buffer.from(JSON.stringify({ ok: true, op: 'hello', version: 'pty-bridge-v1' })));
const rawData = Buffer.from([0x68, 0x69, 0xf0, 0x9f, 0x90, 0xb3]);
const dataPayload = Buffer.alloc(8 + rawData.length);
dataPayload.writeUInt32BE(42, 0);
dataPayload.writeInt32BE(1234, 4);
rawData.copy(dataPayload, 8);
const data = encodeFrame(KIND_EVT_DATA, dataPayload);
const decoded = decodeFrames(Buffer.concat([json, data]));
assert.equal(decoded.length, 2);
assert.equal(decoded[0].kind, KIND_EVT_JSON);
assert.deepEqual(JSON.parse(decoded[0].payload.toString()), { ok: true, op: 'hello', version: 'pty-bridge-v1' });
assert.equal(decoded[1].kind, KIND_EVT_DATA);
assert.equal(decoded[1].payload.readUInt32BE(0), 42);
assert.equal(decoded[1].payload.readInt32BE(4), 1234);
assert.deepEqual(decoded[1].payload.subarray(8), rawData);

assert.throws(() => decodeFrames(Buffer.from([0, 0, 0, 10, KIND_CMD_JSON, 1, 2])), /truncated frame payload/);
const oversized = Buffer.alloc(5);
oversized.writeUInt32BE(MAX_FRAME_PAYLOAD_BYTES + 1, 0);
oversized[4] = KIND_CMD_JSON;
assert.throws(() => decodeFrames(oversized), /exceeds maximum/);
console.log(JSON.stringify({ tests: [
  'PASS length-prefixed frame encode/decode',
  'PASS JSON event frame',
  'PASS binary PTY data frame with PTY id + foreground PGID + raw bytes',
  'PASS UTF-8 payload preserved as raw bytes',
  'PASS oversized frame rejected',
  'PASS truncated frame rejected'
], note: 'Protocol compatibility harness only; not a compiled Orca Rust PTY Host integration test.' }, null, 2));
