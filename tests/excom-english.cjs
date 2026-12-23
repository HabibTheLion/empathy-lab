const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const { data, evaluate, groupInterventions } = require('../src/experiences/excom/content.js');
const engine = require('../src/experiences/excom/audio.js');
const listeners = {};
const context = {
  window: {
    A11Y_EXCOM_DATA: data,
    A11Y_EXCOM_AUDIO: engine,
    A11Y_EXCOM_EVALUATE: evaluate,
    A11Y_EXCOM_INTERVENTIONS: groupInterventions,
    A11Y_EXPERIENCES: [],
    addEventListener() {},
  },
  document: {
    addEventListener(type, handler) {
      (listeners[type] ??= []).push(handler);
    },
  },
  location: { hash: '' },
};
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../src/experiences/excom/scenario.js'), 'utf8'),
  context,
);
const ui = context.window.A11Y_EXCOM;
assert.deepEqual(
  data.speakers.map((s) => s.name),
  ['Jennifer Mitchell', 'David Carter', 'Rachel Brooks', 'Michael Reynolds'],
);
assert.equal(data.persona.name, 'Susan Parker');
assert.equal(data.language, 'en-US');
function english(html) {
  assert.match(html, /lang="en-US"/);
  assert.doesNotMatch(
    html,
    /\b(?:oui|écouter|réunion|votre|transcription|rétablir|Samira|Claire|Nadia)\b/i,
  );
  assert.doesNotMatch(html, /[àâçéèêëîïôùûüœ]/i);
}
for (const html of [ui.intro(), ui.render('test'), ui.render('questions'), ui.render('complete')])
  english(html);
assert.match(ui.render('test'), /American English/);
assert.match(ui.render('questions'), /Submit answers/);
function submit(values) {
  listeners.submit.forEach((fn) =>
    fn({
      preventDefault() {},
      target: {
        id: 'ex-questionnaire',
        reportValidity: () => true,
        elements: { namedItem: (id) => ({ value: values[id] }) },
      },
    }),
  );
}
const answers = Object.fromEntries(data.questions.map((q) => [q.id, q.answer ? 'yes' : 'no']));
submit(answers);
let receipt = ui.render('complete');
english(receipt);
assert.match(receipt, /Quiz completed/);
assert.match(receipt, /10<small> \/ 10/);
submit({ ...answers, price: 'no' });
receipt = ui.render('complete');
english(receipt);
assert.match(receipt, /9<small> \/ 10/);
assert.doesNotMatch(receipt, /Reference:|View the answer key|vote in favor/i);
assert.match(ui.intro(), /430 million/);
assert.doesNotMatch(ui.intro(), /Your role|Susan Parker/);
for (const filename of ['meeting-minutes.md', 'transcript.md', 'questionnaire.md']) {
  const text = fs.readFileSync(path.join(__dirname, './fixtures/excom', filename), 'utf8');
  assert.doesNotMatch(text, /[àâçéèêëîïôùûüœ]/i);
  assert.match(text, /Susan Parker|Jennifer Mitchell/);
}
console.log(
  'US English: American names, all rendered screens and both outcomes, downloaded documents, language attributes and answer labels checked.',
);
