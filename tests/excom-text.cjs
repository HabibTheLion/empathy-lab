const assert = require('node:assert/strict');
const { data, groupInterventions } = require('../src/experiences/excom/content.js');
const manifest = require('../assets/excom/audio-manifest.json');
const { timeline, cueAt, blurredText } = require('../src/experiences/excom/text.js');
const groups = groupInterventions(),
  cues = timeline(data, manifest.chapters, groups);
assert.ok(cues.length > 50);
for (let i = 0; i < cues.length; i++) {
  const c = cues[i];
  assert.ok(c.end > c.start);
  if (i) assert.ok(c.start >= cues[i - 1].end - 1e-9);
  assert.equal(cueAt(cues, (c.start + c.end) / 2), i);
}
for (let i = 0; i < groups.length; i++) {
  const chapter = manifest.chapters[i],
    cs = cues.filter((c) => c.start >= chapter.start - 1e-8 && c.end <= chapter.end + 1e-8);
  assert.ok(cs.length);
  assert.equal(cs[0].start, chapter.start);
  assert.ok(Math.abs(cs.at(-1).end - chapter.end) < 1e-7);
  assert.equal(
    cs.map((c) => c.text).join(' '),
    (chapter.announcement ? chapter.announcement + ' ' : '') + groups[i].text.replace(/\s+/g, ' '),
  );
}
assert.equal(cueAt(cues, -1), -1);
assert.equal(cueAt(cues, manifest.duration + 1), -1);
const text = 'Speech should stay clear when simulation is off.';
assert.equal(blurredText(text, 0), text);
assert.equal(blurredText('<script>', 0), '&lt;script&gt;');
let previous = 0;
for (let n = 0; n <= 100; n++) {
  const count = (blurredText(text, n).match(/ex-soft-letter/g) || []).length;
  assert.ok(count >= previous);
  previous = count;
}
assert.throws(() => timeline(data, [], groups), /timing/);
console.log(
  'Scrolling-text demo: all dialogue retained; chapter bounds, seek/cue lookup, monotonic blur and HTML escaping verified.',
);
