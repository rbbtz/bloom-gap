const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../src/bloom.js');
const D = require('../data/blooms.js');
const weeks = (from, to, n = 20) => Array.from({ length: 53 }, (_, i) => (i + 1 >= from && i + 1 <= to ? n : 0));
const plant = (id, from, to) => ({ id, name: `p${id}`, records: 100, bloom: { from, to } });
test('a stray record far from the main bloom does not stretch the window', () => { const w = weeks(20, 25, 60); w[45] = 2; const b = B.bloomWindow(w); assert.ok(b.from >= 19 && b.to <= 26); });
test('gaps are the runs of weeks with nothing in bloom', () => { assert.deepEqual(B.gaps([plant(1, 16, 20), plant(2, 25, 60)]), [{ from: 14, to: 15 }, { from: 21, to: 24 }]); assert.deepEqual(B.gaps([]), [{ from: 14, to: 44 }]); });
test('suggestions fill the most empty weeks first', () => { const all = [plant(1, 20, 44), plant(2, 14, 16), plant(3, 14, 19)]; assert.deepEqual(B.suggest([all[0]], all).map((s) => [s.plant.id, s.fills]), [[3, 6], [2, 3]]); });
test('the fewest-plants answer covers the season, and no smaller set does', () => {
  const all = B.usable(D.plants), pick = B.fewest(all);
  assert.deepEqual(B.gaps(pick), []);
  const sets = (n, from = 0) => (n === 0 ? [[]] : all.slice(from).flatMap((p, i) => sets(n - 1, from + i + 1).map((s) => [p, ...s])));
  for (let n = 1; n < pick.length; n++) assert.ok(sets(n).every((s) => B.gaps(s).length), `${n} plants are enough`);
});
test('README numbers match the data', () => { const all = B.usable(D.plants); const five = all.filter((p) => ['Echinacea purpurea', 'Rudbeckia hirta', 'Asclepias tuberosa', 'Asclepias syriaca', 'Monarda fistulosa'].includes(p.latin)); assert.equal(all.length, 28); assert.deepEqual(B.gaps(five), [{ from: 14, to: 21 }]); assert.deepEqual(B.fewest(all).map((p) => p.name), ['northern spicebush', 'red columbine', 'black-eyed Susan']); });
