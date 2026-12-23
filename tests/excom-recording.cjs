const assert = require('node:assert/strict');
const fs = require('node:fs'),
  path = require('node:path'),
  crypto = require('node:crypto');
const { data, groupInterventions } = require('../src/experiences/excom/content.js');
const manifest = require('../assets/excom/audio-manifest.json');
const groups = groupInterventions();
const speech = groups.map((t, i) => {
  const s = data.speakers.find((s) => s.id === t.speaker);
  const first = i === groups.findIndex((g) => g.speaker === t.speaker);
  const announcement = first ? s.name + ', ' + s.role.toLowerCase() + '.' : '';
  return {
    speaker: s.name,
    speakerId: t.speaker,
    announcement,
    text: announcement ? announcement + ' ' + t.text : t.text,
  };
});
assert.equal(manifest.synthetic, true);
assert.equal(new Set(Object.values(manifest.voices)).size, 4);
assert.equal(manifest.language, 'en-US');
assert.ok(Object.values(manifest.voices).every((voice) => voice.startsWith('en-US-')));
assert.equal(manifest.chapters.length, 14);
assert.equal(groupInterventions().length, 14);
const allCriteria = [];
for (let i = 0; i < speech.length; i++) {
  const turn = speech[i],
    chapter = manifest.chapters[i];
  if (turn.announcement) {
    assert.ok(turn.text.startsWith(turn.announcement + ' '));
    assert.equal(turn.text.split(turn.announcement).length - 1, 1);
  } else assert.equal(turn.text, groups[i].text, 'Later speaking turns contain only the dialogue');
  assert.equal(chapter.announcement, turn.announcement);
  assert.equal(chapter.speaker, turn.speaker);
  assert.ok(chapter.end > chapter.start);
  if (i) assert.ok(chapter.start > manifest.chapters[i - 1].end);
  allCriteria.push(...chapter.criteria);
  // Match Python's JSON serialization without rewriting commas in the dialogue.
  const source = `[${JSON.stringify(turn.text)}, {"voice": ${JSON.stringify(chapter.voice)}, "rate": ${JSON.stringify(chapter.rate)}}]`;
  assert.equal(
    crypto.createHash('sha256').update(source).digest('hex'),
    chapter.sourceHash,
    'Audio generation source must match the current dialogue and assigned voice',
  );
}
assert.deepEqual(allCriteria, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
assert.equal(
  manifest.chapters.filter((c) => c.announcement).length,
  4,
  'Only four spoken introductions in the entire meeting',
);
for (const person of data.speakers) {
  const introductions = manifest.chapters.filter(
    (c) => c.speakerId === person.id && c.announcement,
  );
  assert.equal(introductions.length, 1, 'Each speaker is introduced exactly once');
  assert.equal(
    introductions[0],
    manifest.chapters.find((c) => c.speakerId === person.id),
    'The introduction must be at their first speaking turn',
  );
  assert.equal(
    speech
      .map((t) => t.text)
      .join('\n')
      .split(person.name + ', ' + person.role.toLowerCase() + '.').length - 1,
    1,
  );
}
assert.equal(manifest.chapters.find((c) => c.criteria.includes(2)).criteria.length, 2);
assert.ok(manifest.duration > 180 && manifest.duration < 600);
assert.ok(fs.statSync(path.join(__dirname, '../assets/excom', data.recordingFile)).size > 1000000);
assert.match(data.audio, /meeting-en-us\.mp3/);
console.log(
  'Recording: four US voices, exactly four introductions at first speaking turns only, 14 interventions, all ten facts preserved, source hashes and timing verified.',
);
