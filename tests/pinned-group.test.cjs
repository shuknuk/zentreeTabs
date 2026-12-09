const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'sidepanel.js'), 'utf8');
const start = source.indexOf('async function groupUnpinnedTabs(');
const end = source.indexOf('\n}', start);
assert.ok(start >= 0 && end > start);
const helper = source.slice(start, end + 2);
const cases = [
  ['pinned only',[1],undefined,null,0,1],
  ['mixed selection',[1,2],undefined,null,0,1],
  ['unpinned only',[2,3],undefined,42,1,0],
  ['existing group',[2],7,42,1,0],
  ['closed or other-window tab',[99],undefined,null,0,1],
  ['duplicate IDs',[2,2],undefined,42,1,0],
  ['empty selection',[],undefined,null,0,0]
];
for (const [name, ids, groupId, expected, nCalls, nAlerts] of cases) {
  test(name, async () => {
    const calls = [], alerts = [];
    const chrome = { tabs: {
      query: async () => [{id:1,pinned:true},{id:2,pinned:false},{id:3,pinned:false}],
      group: async options => { calls.push(options); return 42; }
    }};
    const group = new Function('chrome','alert',helper+'\nreturn groupUnpinnedTabs;')(chrome, msg => alerts.push(msg));
    assert.equal(await group(ids,groupId),expected);
    assert.equal(calls.length,nCalls);
    assert.equal(alerts.length,nAlerts);
    if (nCalls) assert.deepEqual(calls[0],groupId===undefined?{tabIds:[...new Set(ids)]}:{tabIds:[...new Set(ids)],groupId});
  });
}
