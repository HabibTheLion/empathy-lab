(function (root) {
  'use strict';
  // Our six-shelf approximation of measured spectral differences in Starkey's
  // public Meeting clips. Not their processing algorithm or a clinical model.
  // Parameter provenance/error estimates: doc/excom/starkey-frequency-comparison.json.
  const frequencies = [300, 500, 1000, 2500, 5000, 8000];
  // Each row: base level followed by the six shelf gains (all in dB).
  const profiles = [
    { at: 0, db: [0, 0, 0, 0, 0, 0, 0] },
    { at: 25, db: [0, 3.4695, -18.5876, -1.0494, 6.2882, -14.0945, -5.1576] },
    { at: 55, db: [-5.3064, -10.4883, -20.4927, 0.4068, 6.0984, -13.4431, -5.7516] },
    { at: 85, db: [-15.3097, -10.3968, -20.6217, -8.1814, -3.2727, -9.5843, 11.8478] },
    {
      at: 100,
      db: [-15.3097, -10.3968, -20.6217, -8.1814, -3.2727, -9.5843, 11.8478].map((v) => v * 1.2),
    },
  ];
  function settingsForIntensity(value) {
    const intensity = Math.max(0, Math.min(100, Number(value) || 0));
    const upper = profiles.findIndex((p) => p.at >= intensity),
      b = profiles[upper],
      a = profiles[Math.max(0, upper - 1)];
    const t = a === b ? 0 : (intensity - a.at) / (b.at - a.at);
    const params = a.db.map((v, i) => v + (b.db[i] - v) * t);
    return {
      intensity,
      baseDb: params[0],
      bands: frequencies.map((frequency, i) => ({ frequency, gainDb: params[i + 1] })),
      label:
        intensity === 0
          ? 'No simulation'
          : intensity < 35
            ? 'Mild'
            : intensity < 70
              ? 'Moderate'
              : 'Severe',
    };
  }
  function createPlayer(
    audio,
    {
      onUpdate = () => {},
      onError = () => {},
      AudioContextClass = root.AudioContext || root.webkitAudioContext,
    } = {},
  ) {
    let ctx = null,
      source = null,
      base = null,
      filters = [],
      dry = null,
      wet = null,
      output = null,
      disposed = false;
    let intensity = 0,
      original = false,
      volume = 0.55;
    function apply() {
      if (!ctx) return;
      const p = settingsForIntensity(original ? 0 : intensity),
        now = ctx.currentTime;
      base.gain.setTargetAtTime(Math.pow(10, p.baseDb / 20), now, 0.06);
      filters.forEach((filter, i) => filter.gain.setTargetAtTime(p.bands[i].gainDb, now, 0.06));
      dry.gain.setTargetAtTime(p.intensity === 0 ? 1 : 0, now, 0.04);
      wet.gain.setTargetAtTime(p.intensity === 0 ? 0 : 1, now, 0.04);
      output.gain.setTargetAtTime(volume, now, 0.04);
    }
    async function prepare() {
      if (disposed) throw new Error('Player closed.');
      if (!AudioContextClass)
        throw new Error(
          'This browser does not support the audio simulation. The transcript is still available.',
        );
      if (!ctx) {
        ctx = new AudioContextClass();
        source = ctx.createMediaElementSource(audio);
        const p = settingsForIntensity(original ? 0 : intensity);
        base = ctx.createGain();
        base.gain.value = Math.pow(10, p.baseDb / 20);
        filters = p.bands.map((band) => {
          const filter = ctx.createBiquadFilter();
          filter.type = 'highshelf';
          filter.frequency.value = band.frequency;
          filter.gain.value = band.gainDb;
          return filter;
        });
        output = ctx.createGain();
        output.gain.value = volume;
        dry = ctx.createGain();
        wet = ctx.createGain();
        dry.gain.value = original || intensity === 0 ? 1 : 0;
        wet.gain.value = original || intensity === 0 ? 0 : 1;
        source.connect(dry);
        dry.connect(output);
        source.connect(base);
        let previous = base;
        for (const filter of filters) {
          previous.connect(filter);
          previous = filter;
        }
        previous.connect(wet);
        wet.connect(output);
        output.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') await ctx.resume();
    }
    const update = () => {
      if (!disposed)
        onUpdate({
          paused: audio.paused,
          time: audio.currentTime || 0,
          duration: Number.isFinite(audio.duration) ? audio.duration : 0,
          ended: audio.ended,
        });
    };
    const fail = () => {
      if (!disposed) onError('Unable to load the audio. Try again or use the full transcript.');
    };
    for (const type of ['loadedmetadata', 'timeupdate', 'play', 'pause', 'ended', 'seeking'])
      audio.addEventListener(type, update);
    audio.addEventListener('error', fail);
    return {
      async toggle() {
        if (!audio.paused) {
          audio.pause();
          return;
        }
        try {
          await prepare();
          if (disposed) return;
          if (audio.ended) audio.currentTime = 0;
          await audio.play();
        } catch (error) {
          if (!disposed) {
            audio.pause();
            onError(error.message || 'Playback unavailable. Use the transcript.');
          }
        }
      },
      setIntensity(value) {
        intensity = settingsForIntensity(value).intensity;
        original = false;
        apply();
      },
      setOriginal(value) {
        original = !!value;
        apply();
      },
      setVolume(value) {
        volume = Math.max(0, Math.min(1, Number(value) || 0));
        apply();
      },
      seek(value) {
        if (Number.isFinite(audio.duration))
          audio.currentTime = Math.max(0, Math.min(audio.duration, Number(value) || 0));
        update();
      },
      restart() {
        audio.currentTime = 0;
        update();
      },
      pause() {
        audio.pause();
      },
      dispose() {
        disposed = true;
        audio.pause();
        for (const type of ['loadedmetadata', 'timeupdate', 'play', 'pause', 'ended', 'seeking'])
          audio.removeEventListener(type, update);
        audio.removeEventListener('error', fail);
        source?.disconnect();
        base?.disconnect();
        for (const filter of filters) filter.disconnect();
        dry?.disconnect();
        wet?.disconnect();
        output?.disconnect();
        audio.removeAttribute('src');
        audio.load();
        if (ctx) ctx.close().catch(() => {});
      },
    };
  }
  root.A11Y_EXCOM_AUDIO = { settingsForIntensity, createPlayer };
  if (typeof module === 'object' && module.exports)
    module.exports = { settingsForIntensity, createPlayer };
})(typeof window === 'object' ? window : globalThis);
