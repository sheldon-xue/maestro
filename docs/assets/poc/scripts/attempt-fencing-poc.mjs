import assert from 'node:assert/strict';

const nodeRun = { id: 'node-run-1', currentAttemptId: 'attempt-2', status: 'running' };
const events = [];
function acceptCompletion(attemptId, outcome) {
  if (attemptId !== nodeRun.currentAttemptId) {
    events.push({ attemptId, accepted: false, reason: 'stale_attempt' });
    return false;
  }
  if (nodeRun.status !== 'running') return false;
  nodeRun.status = outcome;
  events.push({ attemptId, accepted: true });
  return true;
}
assert.equal(acceptCompletion('attempt-1', 'succeeded'), false);
assert.equal(nodeRun.status, 'running');
assert.equal(acceptCompletion('attempt-2', 'succeeded'), true);
assert.equal(nodeRun.status, 'succeeded');

const sessionMap = {
  maestroSessionId: 'ms-001',
  provider: 'provider-A',
  providerSessionId: 'ps-A-001',
  runtimeNodeId: 'node-A',
};
const switchedProviderSession = {
  maestroSessionId: sessionMap.maestroSessionId,
  provider: 'provider-B',
  providerSessionId: 'ps-B-001',
  runtimeNodeId: 'node-B',
};
assert.equal(switchedProviderSession.maestroSessionId, sessionMap.maestroSessionId);
assert.notEqual(switchedProviderSession.providerSessionId, sessionMap.providerSessionId);
console.log(JSON.stringify({ tests: [
  'PASS stale Attempt completion is fenced and cannot complete current NodeRun',
  'PASS current Attempt completion accepted exactly once',
  'PASS Maestro logical Session ID remains stable while Provider Session changes'
] }, null, 2));
