const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path');
const root = path.resolve(__dirname, '..');
const context = { window: { addEventListener() {} }, document: { addEventListener() {} } };
for (const file of [
  'src/content/experiences.js',
  'src/shared/video-intro.js',
  'src/content/video-introductions.js',
])
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
const expected = [
  ['motricity', 'Ava', '#/travel'],
  ['visual', 'Andrew', '#/shop'],
  ['auditory', 'Emma', '#/auditory/test'],
  ['challenge', 'Brian', null],
  ['dyslexia', 'Ava', '#/dyslexia/test'],
  ['vision2', 'Andrew', '#/vision2/test'],
  ['dyslexia-v2', 'Ava', '#/dyslexia-v2/test'],
  ['excom', 'Brian', '#/excom/test'],
];
const configs = context.window.A11Y_VIDEO_CONFIGS;
assert.deepEqual(
  Object.keys(configs),
  expected.map((e) => e[0]),
);
const files = new Set();
for (const [id, voice, destination] of expected) {
  const c = configs[id],
    html = context.window.A11Y_VIDEO_INTROS[id]();
  assert.match(html, /<video controls playsinline preload="metadata"/);
  assert.doesNotMatch(html, /<video[^>]*\bautoplay\b/);
  assert.match(html, /Read the video transcript/);
  assert.match(html, /Sources and video downloads/);
  assert.equal(c.duration, 45);
  assert.equal(c.transcript.length, 6);
  assert.ok(c.sources.length >= 2);
  for (const asset of [c.src, c.poster, c.captions, c.pdf, c.quizPdf].filter(Boolean))
    assert.ok(fs.existsSync(path.join(root, asset.split('?')[0])), asset);
  const media = c.src.split('?')[0];
  files.add(media);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(root, path.dirname(media), 'manifest.json'), 'utf8'),
  );
  assert.equal(manifest.duration, 45);
  assert.equal(manifest.width, 1920);
  assert.equal(manifest.height, 1080);
  assert.equal(manifest.fps, 30);
  assert.equal(manifest.voice, `en-US-${voice}MultilingualNeural`);
  assert.equal(manifest.burnedCaptions, true);
  assert.equal(
    c.startHref,
    destination || context.window.A11Y_EXPERIENCES.find((e) => e.id === id).external,
  );
  if (!destination) assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  if (['dyslexia', 'dyslexia-v2'].includes(id))
    assert.ok(html.includes(`data-dyslexia-start="${id}"`));
  if (id === 'vision2') assert.match(html, /data-v2-start=/);
  if (id === 'excom') assert.match(html, /data-ex-start=/);
  assert.ok(fs.readFileSync(path.join(root, c.captions), 'utf8').startsWith('WEBVTT'));
}
assert.equal(files.size, 7);
const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8'),
  index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(app.includes('window.A11Y_VIDEO_INTROS[e.id]()'));
assert.ok(
  index.indexOf('src/content/video-introductions.js') >
    index.indexOf('src/experiences/excom/scenario.js'),
);
assert.ok(index.indexOf('src/content/video-introductions.js') < index.indexOf('./src/app.js'));
console.log(
  'All eight introductions: alternating voices, 45s 1080p media, captions, transcripts, sources, downloads, original destinations and reset actions verified.',
);
