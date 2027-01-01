import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

function boundedSink(maxBytes, mode = 'head') {
  let bytesSeen = 0;
  let buffer = Buffer.alloc(0);
  return {
    write(chunk) {
      const incoming = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      bytesSeen += incoming.length;
      if (mode === 'head') {
        const remain = Math.max(0, maxBytes - buffer.length);
        if (remain) buffer = Buffer.concat([buffer, incoming.subarray(0, remain)]);
      } else {
        buffer = Buffer.concat([buffer, incoming]).subarray(-maxBytes);
      }
    },
    get bytesSeen() { return bytesSeen; },
    get truncated() { return bytesSeen > maxBytes; },
    text() { return buffer.toString('utf8'); },
    bytes() { return buffer.length; },
  };
}

function run(program, args, { timeoutMs = 5000, maxOutputBytes = 1024 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(program, args, {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32',
    });
    const out = boundedSink(maxOutputBytes, 'head');
    const err = boundedSink(maxOutputBytes, 'tail');
    let timedOut = false;
    let settled = false;
    const timer = setTimeout(() => {
      timedOut = true;
      try {
        if (process.platform !== 'win32' && child.pid) process.kill(-child.pid, 'SIGTERM');
        else child.kill('SIGTERM');
      } catch { /* process may already have exited */ }
      setTimeout(() => {
        try {
          if (process.platform !== 'win32' && child.pid) process.kill(-child.pid, 'SIGKILL');
          else child.kill('SIGKILL');
        } catch { /* process may already have exited */ }
      }, 250).unref();
    }, timeoutMs);
    child.stdout.on('data', (b) => out.write(b));
    child.stderr.on('data', (b) => err.write(b));
    child.once('error', (e) => {
      if (!settled) { settled = true; clearTimeout(timer); reject(e); }
    });
    child.once('close', (code, signal) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ code, signal, timedOut, stdout: out.text(), stderr: err.text(), stdoutBytes: out.bytes(), stderrBytes: err.bytes(), stdoutTruncated: out.truncated, stderrTruncated: err.truncated });
    });
  });
}

const report = [];
if (process.platform !== 'linux') {
  console.log(JSON.stringify({ skipped: true, reason: 'This POC uses /proc to verify parent/child process-group termination and is currently validated only on Linux.' }, null, 2));
  process.exit(0);
}
const normal = await run(process.execPath, ['-e', "process.stdout.write('hello-世界'); process.stderr.write('warn-✓')"], { maxOutputBytes: 64 });
assert.equal(normal.stdout, 'hello-世界');
assert.equal(normal.stderr, 'warn-✓');
report.push('PASS spawn + UTF-8 stdout/stderr capture');

const bounded = await run(process.execPath, ['-e', "process.stdout.write('0123456789'.repeat(100))"], { maxOutputBytes: 32 });
assert.equal(bounded.stdoutBytes, 32);
assert.equal(bounded.stdoutTruncated, true);
assert.equal(bounded.stdout, '01234567890123456789012345678901');
report.push('PASS bounded output capture (head strategy, 32-byte cap)');

const childTreeScript = `const { spawn } = require('node:child_process'); const child = spawn(process.execPath, ['-e', 'setInterval(()=>{}, 1000)'], { stdio: 'ignore' }); console.log(child.pid); setInterval(()=>{}, 1000);`;
const timeout = await run(process.execPath, ['-e', childTreeScript], { timeoutMs: 500, maxOutputBytes: 64 });
assert.equal(timeout.timedOut, true);
assert.ok(timeout.signal || timeout.code !== null);
const childPid = Number(timeout.stdout.trim().split(/\\s+/).at(-1));
assert.ok(Number.isInteger(childPid) && childPid > 0, 'child pid captured');
let childStopped = false;
for (let i = 0; i < 30; i++) {
  try {
    const stat = await import('node:fs/promises').then((fs) => fs.readFile(`/proc/${childPid}/stat`, 'utf8'));
    const state = stat.slice(stat.lastIndexOf(')') + 2, stat.lastIndexOf(')') + 3);
    if (state === 'Z') { childStopped = true; break; }
  } catch { childStopped = true; break; }
  await new Promise((resolve) => setTimeout(resolve, 50));
}
assert.equal(childStopped, true, `child process ${childPid} should be terminated or reaped`);
report.push('PASS timeout + process-group termination of parent and child on this POSIX host');

console.log(JSON.stringify({ host: process.platform, node: process.version, tests: report }, null, 2));
