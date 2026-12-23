(function () {
  'use strict';
  const content = window.A11Y_DYSLEXIA_CONTENT;
  const engine = window.A11Y_ALLDYS_ENGINE;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const state = {
    options: {},
    paused: reduced.matches,
    original: false,
    speed: 1100,
    seed: 14321,
    cursor: 0,
  };
  let timer = null,
    model = null,
    highlighted = [];
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
    );
  const active = () => /^#\/(alldyssim|dyslexia-v2)\/test\/?$/.test(location.hash);
  const stopTimer = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };
  const reset = () => {
    stopTimer();
    state.options = {};
    state.paused = reduced.matches;
    state.original = false;
    state.cursor = 0;
    state.speed = 1100;
  };
  const header = () =>
    `<header class="dy-header"><a href="#/experience/alldyssim">← AllDysSim</a><a href="#/">Exit to experiences</a></header>`;
  const intro = () =>
    `<div class="dy-intro-shell"><main id="main" class="dy-intro" aria-labelledby="ad-intro-title"><a href="#/" class="dy-back" aria-label="Back to experiences">←</a><img src="assets/home/reading.svg" width="140" height="140" alt=""><p class="dy-eyebrow">READING SIMULATION PLAYGROUND</p><h1 id="ad-intro-title">AllDysSim</h1><section><h2>One email, eight effects</h2><p>Explore the original Northwood welcome email with the eight reading effects shown in the workshop reference video. Switch effects on individually or combine them.</p></section><section><h2>You control the experience</h2><p>Pause animations, change the reveal speed or return to the original email at any time. These built-in effects do not need a browser extension.</p></section><p>This exercise illustrates reading barriers. It does not reproduce every person's experience of dyslexia or provide a diagnostic test.</p><div class="dy-actions"><a class="dy-start" href="#/alldyssim/test" data-ad-start>START USER TEST</a></div></main></div>`;
  const animated = () => !!(state.options.waves || state.options.syllables);
  const controls = () =>
    `<aside class="ad-options" aria-labelledby="ad-options-title"><h2 id="ad-options-title">Simulation options</h2><p>Effects apply only to the email body. Keep other simulators off while using these controls.</p><fieldset><legend class="home-sr-only">Reading effects</legend>${engine.effects.map((effect) => `<label class="ad-option"><input type="checkbox" data-ad-effect="${effect.id}" ${state.options[effect.id] ? 'checked' : ''}><span><strong>${effect.label}</strong><small>${effect.description}</small></span></label>`).join('')}</fieldset><div id="ad-speed-controls" ${state.options.syllables ? '' : 'hidden'}><label for="ad-speed">Reveal speed: <output id="ad-speed-value" for="ad-speed">${state.speed} ms per syllable</output></label><input id="ad-speed" type="range" min="300" max="2000" step="100" value="${state.speed}"><p class="ad-help">Syllable boundaries are approximate. The reveal repeats after the last syllable.</p></div><div class="ad-control-actions"><button type="button" data-ad-pause ${animated() ? '' : 'disabled'}>${state.paused ? 'Resume' : 'Pause'} animations</button><button type="button" data-ad-restart ${state.options.syllables ? '' : 'disabled'}>Restart reveal</button><button type="button" data-ad-original aria-pressed="${state.original}">${state.original ? 'Return to effects' : 'Show original email'}</button><button type="button" data-ad-reset>Reset all effects</button></div><p id="ad-status" role="status" aria-live="polite" aria-atomic="true">${reduced.matches ? 'Animations start paused to respect your reduced-motion preference.' : 'Choose an effect to begin.'}</p></aside>`;
  const test = () =>
    `${header()}<main id="main" class="dy-workspace ad-workspace"><div class="ad-heading"><div><p class="dy-eyebrow">NORTHWOOD MAIL · READING LAB</p><h1>AllDysSim</h1></div><a href="#ad-options-title" data-ad-options-link>Jump to simulation options</a></div><div class="ad-layout"><section class="dy-mail-shell" aria-label="Webmail"><div class="dy-folders"><span class="dy-folder-current">Inbox <b>1</b></span><span>Sent</span><span>Drafts</span></div><article class="dy-message" aria-labelledby="ad-subject"><div class="dy-mail-toolbar"><span>Inbox</span><span>1 of 1</span></div><h2 id="ad-subject">${esc(content.subject)}</h2><div class="dy-sender"><span class="dy-avatar" aria-hidden="true">AM</span><div><strong>Alex Morgan</strong><br><span>People team &lt;alex@northwood.example&gt;</span><br><span>To: Camille</span></div><span class="dy-received">8:40 a.m.</span></div><div class="home-sr-only" aria-label="Original email">${content.message.map((p) => `<p>${esc(p)}</p>`).join('')}</div><div id="ad-preview" class="dy-message-body" aria-hidden="true">${content.message.map((p) => `<p>${esc(p)}</p>`).join('')}</div><p class="dy-signature">Alex Morgan<br>People team · Northwood</p></article></section>${controls()}</div></main>`;
  function paint() {
    const preview = document.querySelector('#ad-preview');
    if (!preview) return;
    stopTimer();
    highlighted = [];
    const selected = state.original ? {} : state.options;
    model = engine.createModel(content.message, selected, state.seed);
    preview.className =
      'dy-message-body ad-preview' +
      (selected.waves ? ' ad-waves' : '') +
      (selected.syllables ? ' ad-reveal' : '');
    preview.style.animationPlayState = state.paused ? 'paused' : 'running';
    preview.classList.toggle('ad-paused', state.paused);
    preview.innerHTML = model.paragraphs
      .map(
        (tokens) =>
          `<p>${tokens.map((token) => (token.kind === 'text' ? `<span class="ad-separator">${esc(token.text)}</span>` : `<span class="ad-word">${token.chars.map((ch) => `<span class="ad-letter" data-ad-syllable="${ch.syllable}" style="--ad-gap:${ch.gap}em;--ad-scale:${ch.scale.toFixed(3)};--ad-y:${ch.y.toFixed(3)}em;--ad-wave:${ch.wave.toFixed(3)}em;--ad-phase:${ch.phase.toFixed(3)}s">${esc(ch.text)}</span>`).join('')}</span>`)).join('')}</p>`,
      )
      .join('');
    if (state.cursor >= model.syllableCount) state.cursor = 0;
    highlight();
    schedule();
    syncControls();
  }
  function highlight() {
    for (const node of highlighted) node.classList.remove('ad-clear');
    highlighted = [
      ...document.querySelectorAll(`#ad-preview [data-ad-syllable="${state.cursor}"]`),
    ];
    for (const node of highlighted) node.classList.add('ad-clear');
  }
  function schedule() {
    stopTimer();
    if (
      !active() ||
      document.hidden ||
      !state.options.syllables ||
      state.original ||
      state.paused ||
      !model?.syllableCount
    )
      return;
    timer = setTimeout(() => {
      state.cursor = (state.cursor + 1) % model.syllableCount;
      highlight();
      schedule();
    }, state.speed);
  }
  function syncControls() {
    const pause = document.querySelector('[data-ad-pause]');
    if (!pause) return;
    pause.textContent = (state.paused ? 'Resume' : 'Pause') + ' animations';
    pause.disabled = !animated() || state.original;
    const original = document.querySelector('[data-ad-original]');
    original.textContent = state.original ? 'Return to effects' : 'Show original email';
    original.setAttribute('aria-pressed', String(state.original));
    document.querySelector('[data-ad-restart]').disabled =
      !state.options.syllables || state.original;
    document.querySelector('#ad-speed-controls').hidden = !state.options.syllables;
    document.querySelector('#ad-speed').value = state.speed;
    document.querySelector('#ad-speed-value').textContent = state.speed + ' ms per syllable';
    for (const checkbox of document.querySelectorAll('[data-ad-effect]'))
      checkbox.checked = !!state.options[checkbox.dataset.adEffect];
  }
  const announce = (message) => {
    const el = document.querySelector('#ad-status');
    if (el) el.textContent = message;
  };
  document.addEventListener('change', (event) => {
    const id = event.target.dataset.adEffect;
    if (id && engine.effects.some((effect) => effect.id === id)) {
      state.options[id] = event.target.checked;
      state.original = false;
      state.cursor = 0;
      paint();
      announce(
        `${engine.effects.find((effect) => effect.id === id).label} ${event.target.checked ? 'enabled' : 'disabled'}.`,
      );
    }
  });
  document.addEventListener('input', (event) => {
    if (event.target.id !== 'ad-speed') return;
    state.speed = Number(event.target.value);
    syncControls();
    schedule();
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-ad-start]')) {
      reset();
      return;
    }
    if (event.target.closest('[data-ad-options-link]')) {
      event.preventDefault();
      const title = document.querySelector('#ad-options-title');
      title.setAttribute('tabindex', '-1');
      title.focus();
      title.scrollIntoView({ block: 'start' });
      return;
    }
    if (event.target.closest('[data-ad-pause]')) {
      state.paused = !state.paused;
      paint();
      announce(state.paused ? 'Animations paused.' : 'Animations resumed.');
    }
    if (event.target.closest('[data-ad-restart]')) {
      state.cursor = 0;
      highlight();
      schedule();
      announce('Reveal restarted at the beginning of the email.');
    }
    if (event.target.closest('[data-ad-original]')) {
      state.original = !state.original;
      paint();
      announce(
        state.original
          ? 'Original email shown. Effects are temporarily bypassed.'
          : 'Selected effects restored.',
      );
    }
    if (event.target.closest('[data-ad-reset]')) {
      reset();
      paint();
      announce('All effects reset. The original email is shown.');
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else schedule();
  });
  reduced.addEventListener('change', (event) => {
    if (event.matches) {
      state.paused = true;
      if (active()) paint();
    }
  });
  let lastNamespace = location.hash.split('/')[1];
  window.addEventListener('hashchange', () => {
    const namespace = location.hash.split('/')[1];
    if (namespace !== lastNamespace || !['alldyssim', 'dyslexia-v2'].includes(namespace)) reset();
    else if (!active()) stopTimer();
    lastNamespace = namespace;
  });
  window.A11Y_ALLDYSSIM = { intro, render: test, mount: paint, controls, reset };
  window.A11Y_EXPERIENCES.push({
    id: 'alldyssim',
    label: 'AllDysSim',
    topic: 'EIGHT READING SIMULATIONS',
    icon: 'reading',
    internal: '#/alldyssim/test',
  });
})();
