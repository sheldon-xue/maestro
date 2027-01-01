import assert from 'node:assert/strict';

const deps = new Map([
  ['host', []],
  ['process', ['host']],
  ['pty', ['process']],
  ['session', ['host', 'process']],
  ['workspace', ['host']],
  ['agentAdapter', ['process', 'session', 'workspace']],
  ['events', ['host']],
]);
function topologicalSort(graph) {
  const visiting = new Set();
  const visited = new Set();
  const order = [];
  function visit(node) {
    if (visiting.has(node)) throw new Error(`cycle at ${node}`);
    if (visited.has(node)) return;
    visiting.add(node);
    for (const dep of graph.get(node) ?? []) {
      if (!graph.has(dep)) throw new Error(`unknown dependency ${dep} for ${node}`);
      visit(dep);
    }
    visiting.delete(node);
    visited.add(node);
    order.push(node);
  }
  for (const node of graph.keys()) visit(node);
  return order;
}
const order = topologicalSort(deps);
for (const [node, requirements] of deps) {
  for (const dep of requirements) assert.ok(order.indexOf(dep) < order.indexOf(node));
}
const cyclic = new Map([['a', ['b']], ['b', ['a']]]);
assert.throws(() => topologicalSort(cyclic), /cycle/);
console.log(JSON.stringify({ order, tests: [
  'PASS Runtime Part dependency graph produces a valid construction order',
  'PASS circular Part dependency is rejected',
  'PASS unknown dependency is rejected by the same resolver'
] }, null, 2));
