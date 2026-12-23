const assert = require('node:assert/strict');
const { settingsForIntensity } = require('../src/experiences/excom/audio.js');
const reference = require('./fixtures/excom/starkey-frequency-comparison.json');
// RBJ high-shelf response for Web Audio's fixed shelf slope; no audio or
// copyrighted reference recording is embedded in this test or the website.
function response(settings, hz) {
  const w = (2 * Math.PI * hz) / 48000,
    cz = Math.cos(w),
    sz = -Math.sin(w),
    c2 = Math.cos(2 * w),
    s2 = -Math.sin(2 * w);
  let db = settings.baseDb;
  for (const b of settings.bands) {
    const A = 10 ** (b.gainDb / 40),
      f = (2 * Math.PI * b.frequency) / 48000,
      c = Math.cos(f),
      beta = Math.sqrt(2 * A) * Math.sin(f);
    const b0 = A * (A + 1 + (A - 1) * c + beta),
      b1 = -2 * A * (A - 1 + (A + 1) * c),
      b2 = A * (A + 1 + (A - 1) * c - beta);
    const a0 = A + 1 - (A - 1) * c + beta,
      a1 = 2 * (A - 1 - (A + 1) * c),
      a2 = A + 1 - (A - 1) * c - beta;
    const num = Math.hypot(b0 + b1 * cz + b2 * c2, b1 * sz + b2 * s2),
      den = Math.hypot(a0 + a1 * cz + a2 * c2, a1 * sz + a2 * s2);
    db += 20 * Math.log10(num / den);
  }
  return db;
}
for (const [at, level] of [
  [25, 'mild'],
  [55, 'moderate'],
  [85, 'severe'],
]) {
  const measured = reference.levels[level].measuredDb;
  const fitted = reference.centersHz.map((f) => response(settingsForIntensity(at), f));
  const rmse = Math.sqrt(
    fitted.reduce((s, v, i) => s + (v - measured[i]) ** 2, 0) / measured.length,
  );
  assert.ok(
    rmse < 1.6,
    `${level} differs from the measured reference spectrum: ${rmse.toFixed(3)} dB RMS`,
  );
  console.log(
    `${level}: ${rmse.toFixed(3)} dB RMS spectral difference over eight measured frequency bands.`,
  );
}
let maxGain = -Infinity,
  maxIncrease = -Infinity;
for (let i = 1; i <= 100; i++)
  for (let n = 0; n < 180; n++) {
    const frequency = 40 * (12000 / 40) ** (n / 179),
      current = response(settingsForIntensity(i), frequency),
      previous = response(settingsForIntensity(i - 1), frequency);
    maxGain = Math.max(maxGain, current);
    maxIncrease = Math.max(maxIncrease, current - previous);
    assert.ok(Number.isFinite(current));
  }
assert.ok(maxGain < 0.05, `Unintended amplification: ${maxGain} dB`);
assert.ok(
  maxIncrease < 0.08,
  `Intensity should progressively reduce audibility: ${maxIncrease} dB`,
);
console.log(
  'All 101 intensity settings checked for finite response, progressive attenuation and no source amplification.',
);
