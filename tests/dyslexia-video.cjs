const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path');
const context = {
  window: { A11Y_EXPERIENCES: [], addEventListener() {} },
  document: { addEventListener() {} },
  location: { hash: '' },
};
for (const file of [
  'src/experiences/dyslexia/content.js',
  'src/experiences/dyslexia/scenario.js',
  'src/shared/video-intro.js',
])
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
context.window.A11Y_ALLDYSSIM = { controls: () => '', reset() {} };
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../src/experiences/dyslexia-v2/scenario.js'), 'utf8'),
  context,
);
const v2 = context.window.A11Y_DYSLEXIAV2.intro(),
  original = context.window.A11Y_DYSLEXIA.intro();
assert.match(v2, /<video controls playsinline preload="metadata"/);
assert.doesNotMatch(v2, /autoplay(?:\s|=|>)/);
assert.match(v2, /Read the video transcript/);
assert.match(v2, /Sources and video downloads/);
assert.match(v2, /data-dyslexia-start="dyslexia-v2"/);
assert.match(v2, /href="#\/dyslexia-v2\/test"/);
assert.doesNotMatch(original, /<video/);
assert.match(original, /Symptoms/);
for (const src of [...v2.matchAll(/(?:src|poster|href)="(assets\/video\/[^"?]+)/g)])
  assert.ok(fs.existsSync(path.join(__dirname, '..', src[1])), src[1]);
const folder = path.join(__dirname, '../assets/video/dyslexia-v2');
const m = JSON.parse(fs.readFileSync(path.join(folder, 'manifest.json'), 'utf8'));
assert.equal(m.duration, 45);
assert.equal(m.width, 1920);
assert.equal(m.height, 1080);
assert.equal(m.voice, require('../assets/excom/audio-manifest.json').voices.chair);
assert.equal(m.cloudServices, true);
const vtt = fs.readFileSync(path.join(folder, 'captions.en.vtt'), 'utf8');
assert.ok(vtt.startsWith('WEBVTT'));
assert.match(vtt, /2022/);
assert.match(vtt, /FFDys/);
assert.match(v2, /not adult male and female rates/);
assert.match(v2, /about seven percent of primary-school children/);
assert.ok(fs.statSync(path.join(folder, 'introduction.en.mp4')).size > 500000);
console.log(
  'Video introduction: local MP4/poster/captions exist, 45s 1080p manifest, no autoplay, English transcript/sources, preserved V2 test and original introduction.',
);
