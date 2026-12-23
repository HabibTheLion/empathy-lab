// Enumerate every assignment: the published clues must identify exactly one catalogue.
const assert = require('node:assert/strict');
global.window = { A11Y_EXPERIENCES: [] };
require('../src/experiences/vision2/content.js');
const content = window.A11Y_VISION2_CONTENT;
function permutations(xs) {
  return xs.length
    ? xs.flatMap((x, i) => permutations(xs.filter((_, j) => j !== i)).map((rest) => [x, ...rest]))
    : [[]];
}
const solutions = permutations(content.products)
  .map((ps) =>
    Object.fromEntries(['Pink', 'Yellow', 'Blue', 'Green'].map((color, i) => [color, ps[i]])),
  )
  .filter(
    (p) =>
      p.Pink.shell === 'Rigid' &&
      p.Yellow.wheels === 4 &&
      p.Blue.wheels === 2 &&
      p.Green.shell === 'Soft' &&
      Number(p.Pink.id.slice(1)) < Number(p.Blue.id.slice(1)),
  );
assert.equal(
  solutions.length,
  1,
  'Clues must yield one solution, without relying on visible colors',
);
for (const [color, product] of Object.entries(solutions[0])) assert.equal(product.color, color);
assert.deepEqual(
  content.tasks.map((t) => solutions[0][t.color].id),
  ['V42', 'V31'],
);
assert.equal(new Set(content.products.map((p) => p.id)).size, 4);
console.log('24 possible color assignments checked; exactly one solution: Yellow V42, Blue V31.');
