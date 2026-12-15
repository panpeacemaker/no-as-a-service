// Sanity check for the reason lists: run with `npm test`.
const assert = require('node:assert');
const fs = require('node:fs');

for (const file of ['reasons.json', 'reasons.cs.json']) {
  const list = JSON.parse(fs.readFileSync(file, 'utf-8'));
  assert.ok(Array.isArray(list) && list.length > 0, `${file}: must be a non-empty array`);
  for (const [i, r] of list.entries()) {
    assert.ok(typeof r === 'string' && r.trim() === r && r.length > 0, `${file}[${i}]: must be a trimmed non-empty string`);
  }
  if (file !== 'reasons.json') {
    // The upstream English list is left as-is; our own lists must not repeat lines.
    assert.strictEqual(new Set(list).size, list.length, `${file}: contains duplicates`);
  }
  console.log(`${file}: ${list.length} reasons OK`);
}
