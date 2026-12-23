const assert = require('node:assert/strict');
global.window = { A11Y_EXPERIENCES: [] };
require('../src/experiences/dyslexia/content.js');
const engine = require('../src/shared/dyslexia-simulator/engine.js');
const source = window.A11Y_DYSLEXIA_CONTENT.message;
const originalSnapshot = JSON.parse(JSON.stringify(source));
const plain = (model) =>
  model.paragraphs.map((tokens) =>
    tokens
      .map((t) => (t.kind === 'text' ? t.text : t.chars.map((ch) => ch.text).join('')))
      .join(''),
  );
assert.deepEqual(
  plain(engine.createModel(source)),
  source,
  'No effects must preserve the exact email',
);
assert.equal(engine.effects.length, 8);
for (const word of [
  'workshop',
  'administrative',
  'reception',
  'Camille',
  'intelligence',
  'notebook',
  'Hello',
])
  assert.equal(engine.syllabify(word).join(''), word);
for (const id of ['reversals', 'addition', 'omission', 'swapping']) {
  const first = engine.createModel(source, { [id]: true }, 14321);
  assert.notDeepEqual(plain(first), source, id + ' must change the displayed email');
  assert.deepEqual(
    first,
    engine.createModel(source, { [id]: true }, 14321),
    'Same seed should reproduce a transformation',
  );
}
for (const id of ['spacing', 'levels', 'waves', 'syllables'])
  assert.deepEqual(
    plain(engine.createModel(source, { [id]: true })),
    source,
    id + ' must retain original letters',
  );
const all = Object.fromEntries(engine.effects.map((e) => [e.id, true]));
const combined = engine.createModel(source, all);
assert.ok(combined.syllableCount > 200);
for (const token of combined.paragraphs.flat())
  if (token.kind === 'word')
    for (const ch of token.chars) {
      assert.ok(ch.syllable >= 0 && ch.syllable < combined.syllableCount);
      assert.ok(Number.isFinite(ch.y) && Number.isFinite(ch.scale));
    }
assert.deepEqual(source, originalSnapshot, 'Source content must never mutate');
assert.deepEqual(
  plain(engine.createModel(source, {}, 14321)),
  source,
  'Reset must restore exact text after combinations',
);
console.log(
  'Eight effects checked; deterministic transformations, exact restoration, source preservation and valid syllable indices verified.',
);

// Reduced-motion users must get paused animation controls on initial render.
const fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path');
const fakeWindow = {
  A11Y_DYSLEXIA_CONTENT: window.A11Y_DYSLEXIA_CONTENT,
  A11Y_ALLDYS_ENGINE: engine,
  A11Y_EXPERIENCES: [],
  matchMedia: () => ({ matches: true, addEventListener() {} }),
  addEventListener() {},
};
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../src/shared/dyslexia-simulator/controls.js'), 'utf8'),
  {
    window: fakeWindow,
    document: { addEventListener() {} },
    location: { hash: '#/alldyssim/test' },
    setTimeout,
    clearTimeout,
  },
);
assert.match(fakeWindow.A11Y_ALLDYSSIM.render(), /Animations start paused/);
assert.match(fakeWindow.A11Y_ALLDYSSIM.render(), /Resume animations/);
console.log('Reduced-motion initial state verified.');
