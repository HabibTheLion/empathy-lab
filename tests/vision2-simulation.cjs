const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm');
const listeners = {};
const context = {
  window: { A11Y_EXPERIENCES: [], addEventListener() {} },
  location: { hash: '#/vision2/test' },
  document: {
    addEventListener(type, handler) {
      listeners[type] = handler;
    },
  },
};
for (const file of ['src/experiences/vision2/content.js', 'src/experiences/vision2/scenario.js'])
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context);
const content = context.window.A11Y_VISION2_CONTENT;
const render = () => context.window.A11Y_VISION2.render('test');
for (const html of [render(), render()]) {
  assert.match(html, /Blue-yellow simulation active/);
  assert.match(html, /before they appear/);
  assert.doesNotMatch(html, /enable its tritanopia/);
  assert.equal((html.match(/class="v2-case"/g) || []).length, 4);
  for (const p of content.products) {
    assert.ok(!html.includes(`fill="${p.paint}"`), `${p.id} must never render its original color`);
    assert.ok(
      html.includes(`${p.id} suitcase: ${p.shell.toLowerCase()} shell, ${p.wheels} wheels`),
    );
    assert.ok(html.includes(`data-v2-add="${p.id}"`));
  }
  assert.doesNotMatch(html, /data-v2-labels|Show color labels/);
  assert.match(html, /0 of 2 suitcases selected/);
}
listeners.click({
  target: { closest: (selector) => (selector === '[data-v2-start]' ? {} : null) },
});
assert.match(render(), /Blue-yellow simulation active/);
listeners.click({
  target: { closest: (selector) => (selector === '[data-v2-start]' ? {} : null) },
});
assert.doesNotMatch(render(), /data-v2-real-colors|Show real colors/);
for (const p of content.products) assert.ok(!render().includes(`fill="${p.paint}"`));
assert.equal(content.products.find((p) => p.id === 'V42').color, 'Yellow');
assert.equal(content.products.find((p) => p.id === 'V31').color, 'Blue');
assert.match(
  context.window.A11Y_VISION2.render('complete'),
  /built-in simulation is limited to the suitcase images/,
);
console.log(
  'Vision #2: simulated colors on every render, no real-color or label button, new-test reset verified; clues and answers unchanged.',
);
