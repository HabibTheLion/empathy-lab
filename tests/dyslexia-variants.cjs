const assert = require('node:assert/strict');
const fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path');
const listeners = {};
const context = {
  window: { A11Y_EXPERIENCES: [] },
  location: { hash: '' },
  document: {
    addEventListener(type, fn) {
      (listeners[type] ??= []).push(fn);
    },
  },
};
for (const file of ['src/experiences/dyslexia/content.js', 'src/experiences/dyslexia/scenario.js'])
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
let resets = 0;
const original = context.window.A11Y_DYSLEXIA;
const clone = context.window.A11Y_CREATE_DYSLEXIA_EXPERIENCE({
  id: 'dyslexia-v2',
  name: 'Dyslexia V2',
  prefix: 'dv2',
  simulator: {
    controls: () => '<aside>Simulation options</aside>',
    reset() {
      resets++;
    },
  },
});
assert.match(original.render('test'), /id="dy-booking"/);
assert.doesNotMatch(original.render('test'), /ad-preview|Simulation options/);
assert.match(clone.render('test'), /id="dv2-booking"/);
assert.match(clone.render('test'), /id="ad-preview"/);
const submit = (id, values) =>
  listeners.submit.forEach((fn) =>
    fn({
      target: { id, elements: { namedItem: (name) => ({ value: values[name] }) } },
      preventDefault() {},
    }),
  );
const answers = Object.fromEntries(
  context.window.A11Y_DYSLEXIA_CONTENT.fields.map((f) => [f.id, f.answer]),
);
submit('dv2-booking', answers);
assert.equal(context.location.hash, '/dyslexia-v2/complete');
assert.match(clone.render('complete'), /You found the right details!/);
assert.match(original.render('complete'), /No response recorded yet/);
submit('dy-booking', { room: 'wrong', time: 'wrong', item: 'wrong' });
assert.equal(context.location.hash, '/dyslexia/complete');
assert.match(original.render('complete'), /Some details are incorrect/);
assert.match(clone.render('complete'), /You found the right details!/);
listeners.click.forEach((fn) =>
  fn({ target: { closest: (selector) => selector === '[data-dyslexia-start="dyslexia-v2"]' } }),
);
assert.equal(resets, 1);
assert.match(clone.render('complete'), /No response recorded yet/);
assert.match(original.render('complete'), /Some details are incorrect/);
console.log(
  'Original and V2: isolated drafts/results, correct/incorrect paths, reset targeting and email-only simulator markup verified.',
);
