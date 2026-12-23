const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm');
const events = {},
  nodes = new Map();
const node = (selector) => {
  if (!nodes.has(selector))
    nodes.set(selector, {
      value: '',
      innerHTML: '',
      textContent: '',
      focused: false,
      focus() {
        this.focused = true;
      },
      setAttribute(k, v) {
        this[k] = v;
      },
      showModal() {
        this.open = true;
      },
      close() {
        this.open = false;
      },
    });
  return nodes.get(selector);
};
const context = {
  window: { A11Y_EXPERIENCES: [], addEventListener() {} },
  location: { hash: '#/vision2/test' },
  document: {
    querySelector: node,
    addEventListener(type, fn) {
      (events[type] ??= []).push(fn);
    },
  },
};
for (const file of [
  'src/shared/dialog-window.js',
  'src/experiences/vision2/content.js',
  'src/experiences/vision2/scenario.js',
  'src/experiences/vision2/plates.js',
  'src/experiences/vision2/color-guide.js',
])
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context);
const w = context.window,
  products = w.A11Y_VISION2_CONTENT.products,
  help = w.A11Y_VISION2_HELP;
const click = (selector, dataset = {}) => {
  const target = {
    dataset,
    closest: (s) => (s === selector ? target : null),
    setAttribute(k, v) {
      this[k] = v;
    },
    focus() {},
  };
  for (const f of events.click) f({ target });
  return target;
};
assert.match(w.A11Y_VISION2.render('test'), /<dialog[^>]*aria-labelledby="v2-help-title"/);
assert.doesNotMatch(help.render(), /Skip to palette/);
assert.match(help.render(), /not a validated clinical test/);
assert.match(help.render(), /assets\/vision2\/plates\/plate-01.svg/);
const bank = w.A11Y_VISION2_PLATES;
assert.equal(bank.length, 24);
assert.equal(new Set(bank.map((p) => p.answer)).size, 24);
assert.ok(bank.every((p) => /^\d{2}$/.test(p.answer)));
assert.match(help.render(), /<form id="v2-plate-answer" novalidate/);
assert.doesNotMatch(help.render(), /pattern=|maxlength=|inputmode="numeric"/);
const submit = () => {
  for (const f of events.submit) f({ target: { id: 'v2-plate-answer' }, preventDefault() {} });
};
assert.match(help.render(), /data-v2-palette disabled/);
assert.doesNotMatch(w.A11Y_VISION2.render('test'), /data-v2-labels|Show color labels/);
assert.doesNotMatch(help.render(), /Your suitcase color guide/);
click('[data-v2-help]');
assert.equal(node('#v2-color-help').open, true);
click('[data-v2-palette]');
assert.doesNotMatch(
  help.render(),
  /Your suitcase color guide/,
  'Unsolved challenge cannot open palette',
);
click('[data-v2-digit]', { v2Digit: '3' });
submit();
assert.match(node('.v2-help-feedback').textContent, /new plate/);
assert.match(help.render(), /plate-02.svg/);
assert.equal(node('#v2-plate-number').value, '');
assert.doesNotMatch(help.render(), /Your suitcase color guide/);
click('[data-v2-palette]');
assert.doesNotMatch(help.render(), /Your suitcase color guide/, 'Wrong answer cannot open palette');
click('[data-v2-answer-clear]');
assert.match(help.render(), /plate-03.svg/);
click('[data-v2-digit]', { v2Digit: '2' });
submit();
assert.equal(
  node('[data-v2-palette]').disabled,
  true,
  'Wrong partial answer must rotate and remain locked',
);
assert.match(help.render(), /plate-04.svg/);
click('[data-v2-digit]', { v2Digit: '4' });
click('[data-v2-digit]', { v2Digit: '5' });
submit();
assert.equal(node('[data-v2-palette]').disabled, false);
click('[data-v2-palette]');
assert.match(help.render(), /Your suitcase color guide/);
assert.equal(node('#v2-help-title').focused, true);
for (const p of products) assert.ok(help.render().includes(`background-color:${p.paint}`));
assert.doesNotMatch(
  help.render(),
  /V17|V24|V31|V42/,
  'Guide must map colors, not disclose suitcase references',
);
click('[data-v2-palette-filter]');
for (const p of products)
  assert.ok(help.render().includes(`background-color:${w.A11Y_VISION2.simulateColor(p.paint)}`));
assert.match(help.render(), /Show original samples/);
click('[data-v2-help-close]');
assert.equal(node('#v2-color-help').open, false);
help.reset();
assert.match(help.render(), /data-v2-palette disabled/);
click('[data-v2-palette]');
assert.doesNotMatch(help.render(), /Your suitcase color guide/, 'Reset must relock access');
// Check palette separation in CIELAB D65, beyond merely unequal hex strings.
function lab(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((h) => {
      const v = parseInt(h, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
  const f = (v) => (v > 216 / 24389 ? Math.cbrt(v) : ((24389 / 27) * v + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047),
    y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b),
    z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
let min = Infinity;
for (let i = 0; i < products.length; i++)
  for (let j = 0; j < i; j++) {
    const a = lab(w.A11Y_VISION2.simulateColor(products[i].paint)),
      b = lab(w.A11Y_VISION2.simulateColor(products[j].paint));
    min = Math.min(min, Math.hypot(...a.map((v, k) => v - b[k])));
  }
assert.ok(min >= 25, `Filtered samples too close: minimum Delta E76 ${min}`);
click('[data-v2-start]');
assert.match(help.render(), /data-v2-palette disabled/);
// Repeated Clear operations must rotate every time and keep the answer blank.
const seen = new Set();
for (let i = 0; i < 48; i++) {
  const previous = help.render().match(/plate-(\d+)\.svg/)[1];
  if (i < 24) {
    assert.ok(!seen.has(previous));
    seen.add(previous);
  }
  click('[data-v2-answer-clear]');
  assert.notEqual(help.render().match(/plate-(\d+)\.svg/)[1], previous);
  assert.equal(node('#v2-plate-number').value, '');
  assert.equal(node('[data-v2-palette]').disabled, true);
}
// Check every answer key, with rejection of the previous plate's answer.
for (const p of bank) {
  assert.ok(fs.existsSync(p.src));
  const svg = fs.readFileSync(p.src, 'utf8');
  assert.ok((svg.match(/<circle/g) || []).length > 500);
  help.reset();
  while (!help.render().includes(p.src)) click('[data-v2-answer-clear]');
  node('#v2-plate-number').value = p.answer;
  submit();
  assert.equal(node('[data-v2-palette]').disabled, false);
  click('[data-v2-answer-clear]');
  assert.equal(node('[data-v2-palette]').disabled, true);
  node('#v2-plate-number').value = p.answer;
  submit();
  assert.equal(
    node('[data-v2-palette]').disabled,
    true,
    'Previous answer cannot unlock a new plate',
  );
}
console.log(
  `Color guide: all 24 unique two-digit answers, 48 rotations, no early repeats, wrong-answer/Clear gate, independent filter and reset verified; minimum simulated suitcase palette Delta E76 ${min.toFixed(1)}.`,
);
for (const answer of ['4', 'x', '12345', '']) {
  help.reset();
  node('#v2-plate-number').value = answer;
  for (const f of events.input) f({ target: { id: 'v2-plate-number' } });
  assert.match(help.render(), /plate-01.svg/, 'Typing alone must never compare or advance');
  submit();
  assert.match(
    help.render(),
    /plate-02.svg/,
    'Any nonmatching answer is handled only on submission',
  );
}
help.reset();
node('#v2-plate-number').value = bank[0].answer;
submit();
click('[data-v2-palette]');
assert.match(help.render(), /Your suitcase color guide/);
for (const f of events.close) f({ target: { id: 'v2-color-help' } });
assert.match(help.render(), /plate-01.svg/);
assert.match(help.render(), /data-v2-palette disabled/);
click('[data-v2-help]');
assert.doesNotMatch(help.render(), /Your suitcase color guide/);
assert.doesNotMatch(w.A11Y_VISION2.render('test'), /Show real colors|data-v2-real-colors/);
console.log(
  'Free text, submit-only comparison, close/reopen reset and removed real-color control verified.',
);
