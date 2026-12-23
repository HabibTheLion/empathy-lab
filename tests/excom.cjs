const assert = require('node:assert/strict');
const { data, evaluate, groupInterventions } = require('../src/experiences/excom/content.js');
const { settingsForIntensity, createPlayer } = require('../src/experiences/excom/audio.js');
const reference = Object.fromEntries(data.questions.map((q) => [q.id, q.answer ? 'yes' : 'no']));
assert.equal(data.questions.length, 10);
assert.equal(new Set(data.questions.map((q) => q.id)).size, 10);
assert.deepEqual(
  data.turns.filter((t) => t.criterion).map((t) => t.criterion),
  Array.from({ length: 10 }, (_, i) => i + 1),
);
assert.deepEqual(evaluate(reference), { complete: true, correct: 10, incorrect: 0, total: 10 });
assert.deepEqual(
  evaluate(Object.fromEntries(data.questions.map((q) => [q.id, q.answer ? 'no' : 'yes']))),
  { complete: true, correct: 0, incorrect: 10, total: 10 },
);
assert.equal(evaluate({}).complete, false);
assert.equal(evaluate({ ...reference, approval: 'perhaps' }).complete, false);
for (let mask = 0; mask < 1024; mask++) {
  const a = Object.fromEntries(
    data.questions.map((q, i) => [q.id, (mask >> i) & 1 ? 'yes' : 'no']),
  );
  const r = evaluate(a);
  assert.equal(r.correct + r.incorrect, 10);
  assert.equal(r.correct, data.questions.filter((q) => (a[q.id] === 'yes') === q.answer).length);
  assert.equal('favourable' in r, false);
  assert.equal('yes' in r, false);
}
assert.equal(settingsForIntensity(-50).intensity, 0);
assert.equal(settingsForIntensity(150).intensity, 100);
for (let i = 1; i <= 100; i++)
  assert.ok(settingsForIntensity(i).baseDb <= settingsForIntensity(i - 1).baseDb);
assert.equal(groupInterventions().length, 14);
assert.deepEqual(groupInterventions().find((t) => t.criteria.includes(2)).criteria, [2, 3]);
assert.equal(groupInterventions().filter((t) => t.speaker === 'finance').length, 4);
assert.equal(data.turns.length, 15, 'Grouping must not mutate the original fact-bearing turns');
assert.equal(settingsForIntensity(0).label, 'No simulation');
const nodes = [];
let closed = false,
  resumed = 0,
  played = 0;
const param = () => ({
  value: 0,
  setTargetAtTime(v) {
    this.value = v;
  },
});
const node = () => {
  const n = { gain: param(), frequency: param(), Q: param(), connect() {}, disconnect() {} };
  nodes.push(n);
  return n;
};
class Context {
  constructor() {
    this.currentTime = 0;
    this.sampleRate = 48000;
    this.state = 'suspended';
    this.destination = {};
  }
  createMediaElementSource() {
    return node();
  }
  createBiquadFilter() {
    return node();
  }
  createGain() {
    return node();
  }
  async resume() {
    resumed++;
    this.state = 'running';
  }
  async close() {
    closed = true;
  }
}
const listeners = {};
const audio = {
  paused: true,
  currentTime: 0,
  duration: 380,
  ended: false,
  addEventListener(t, f) {
    listeners[t] = f;
  },
  removeEventListener(t) {
    delete listeners[t];
  },
  async play() {
    played++;
    this.paused = false;
  },
  pause() {
    this.paused = true;
  },
  removeAttribute() {},
  load() {},
};
(async () => {
  const player = createPlayer(audio, { AudioContextClass: Context });
  player.setIntensity(85);
  await player.toggle();
  assert.equal(played, 1);
  assert.equal(resumed, 1);
  const filters = nodes.filter((n) => n.type === 'highshelf');
  assert.equal(filters.length, 6);
  assert.deepEqual(
    filters.map((n) => n.frequency.value),
    [300, 500, 1000, 2500, 5000, 8000],
  );
  assert.deepEqual(
    filters.map((n) => n.gain.value),
    settingsForIntensity(85).bands.map((b) => b.gainDb),
  );
  player.seek(42);
  player.setOriginal(true);
  assert.equal(audio.currentTime, 42);
  assert.ok(filters.every((n) => n.gain.value === 0));
  player.setOriginal(false);
  assert.deepEqual(
    filters.map((n) => n.gain.value),
    settingsForIntensity(85).bands.map((b) => b.gainDb),
  );
  player.setIntensity(25);
  assert.deepEqual(
    filters.map((n) => n.gain.value),
    settingsForIntensity(25).bands.map((b) => b.gainDb),
  );
  assert.equal(played, 1, 'Live intensity changes must not restart audio');
  await player.toggle();
  assert.equal(audio.paused, true);
  player.seek(9999);
  assert.equal(audio.currentTime, 380);
  player.restart();
  assert.equal(audio.currentTime, 0);
  player.dispose();
  assert.equal(closed, true);
  assert.equal(Object.keys(listeners).length, 0);
  let error = '';
  const unsupported = createPlayer(audio, { AudioContextClass: null, onError: (e) => (error = e) });
  await unsupported.toggle();
  assert.match(error, /transcript/);
  assert.equal(played, 1);
  console.log(
    'ExCom: ten evidence-linked facts; correct/incorrect scoring for all 1,024 combinations; continuous filtering, bypass, pause, seek and lifecycle verified.',
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
