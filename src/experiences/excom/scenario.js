(function () {
  'use strict';
  const data = window.A11Y_EXCOM_DATA,
    engine = window.A11Y_EXCOM_AUDIO;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  let answers = {},
    submitted = false,
    intensity = 0,
    original = false,
    volume = 0.55,
    time = 0,
    player = null,
    audioBlobPromise = null,
    objectUrl = null;
  let textCues = [],
    textCue = -2,
    textClear = false,
    textFollow = true,
    textManifestPromise = null;
  function loadAudioBlob() {
    if (!audioBlobPromise)
      audioBlobPromise = fetch(data.audio)
        .then((response) => {
          if (!response.ok) throw new Error('Audio unavailable.');
          return response.blob();
        })
        .catch((error) => {
          audioBlobPromise = null;
          throw error;
        });
    return audioBlobPromise;
  }
  const header = (fromIntro = false) =>
    `<header class="ex-header"><a href="${fromIntro ? '#/' : '#/experience/excom'}">← Auditory #2 · ExCom</a><a href="#/">Exit to experiences</a></header>`;
  const intro = () =>
    `${header(true)}<main id="main" class="ex-wrap" lang="en-US"><article class="ex-intro ex-panel ex-hearing-card"><img src="assets/home/ear.svg" width="140" height="140" alt=""><p class="ex-kicker">USE CASE · AUDITORY #2</p><h1>Hearing loss</h1><p class="ex-lead">Access to spoken information matters.</p><section><h2>What is hearing loss?</h2><p>Hearing loss can affect one or both ears and range from mild to profound. People who are hard of hearing may find spoken conversations difficult to follow, particularly when several people speak or background noise competes with speech.</p></section><section><h2>Facts and figures</h2><p>Worldwide, 430 million people need rehabilitation for disabling hearing loss. WHO projects that more than 700 million people will have disabling hearing loss by 2050.</p><p><a href="https://www.who.int/en/news-room/fact-sheets/detail/deafness-and-hearing-loss" target="_blank" rel="noopener noreferrer">Source: World Health Organization (opens in a new tab)</a></p></section><section><h2>Access to information</h2><p>Captions, transcripts, quieter environments and accessible meeting practices can help people access spoken information. Individual needs and communication preferences vary.</p></section><div class="ex-actions ex-intro-actions"><a href="downloads/Use-Case-Auditory-2-Instructions.pdf" download>Download instructions (PDF)</a><a href="downloads/Use-Case-Auditory-2-Quiz.pdf" download>Download printable quiz (PDF)</a><a href="#/excom/test" class="ex-primary" data-ex-start>START USER TEST</a></div></article></main>`;
  const scrollingText = () =>
    `<details class="ex-panel ex-scrolling-demo" id="ex-scrolling-demo"><summary>Try scrolling text · visual demo</summary><p>Text follows the recording. Letter blur increases with the selected hearing-loss level. This is a visual teaching illustration, not how hearing loss affects vision. Text timing within each speaking turn is approximate.</p><div class="ex-text-options"><label><input type="checkbox" id="ex-text-clear" ${textClear ? 'checked' : ''}> Keep text clear</label><label><input type="checkbox" id="ex-text-follow" ${textFollow ? 'checked' : ''}> Follow audio</label></div><p id="ex-text-status" role="status">Loading text…</p><div id="ex-text-window" class="ex-text-window" tabindex="0" role="region" aria-label="Meeting text. Scroll to read, or enable Follow audio."><ol id="ex-text-lines" class="ex-text-lines"></ol></div></details>`;
  const test = () =>
    `${header()}<main id="main" class="ex-wrap" lang="en-US"><div class="ex-page-heading"><div><p class="ex-kicker">NORTHSTAR GROUP · EXECUTIVE COMMITTEE</p><h1>${data.title}</h1><p class="ex-lead">Acquisition of ${esc(data.target)} · ${data.date}</p></div><span class="ex-tag">EXCOM MEETING</span></div><div class="ex-layout"><section class="ex-panel ex-meeting" aria-labelledby="ex-meeting-title"><div class="ex-meeting-top"><span class="ex-recording">FICTIONAL RECORDING</span><span>4 distinct voices</span></div><h2 id="ex-meeting-title">Acquisition review meeting</h2><p>Project Horizon · Meeting recording</p><ul class="ex-attendees">${data.speakers
      .map(
        (s) =>
          `<li><span class="ex-avatar" aria-hidden="true">${s.name
            .split(' ')
            .map((n) => n[0])
            .join('')}</span><strong>${esc(s.name)}</strong><span>${esc(s.role)}</span></li>`,
      )
      .join(
        '',
      )}</ul><audio id="ex-audio" preload="metadata"></audio><div class="ex-player"><div class="ex-actions"><button type="button" class="ex-primary" data-ex-play>Play meeting</button><button type="button" data-ex-restart>Restart recording</button></div><label for="ex-seek">Recording position</label><input id="ex-seek" type="range" min="0" max="331" step="1" value="${Math.floor(time)}" aria-valuetext="${formatTime(time)}"><p class="ex-time"><span id="ex-clock">${formatTime(time)}</span><span id="ex-duration">--:--</span></p><label for="ex-volume">Playback volume: <output id="ex-volume-value">${Math.round(volume * 100)} %</output></label><input id="ex-volume" type="range" min="0" max="100" step="1" value="${volume * 100}"><p class="ex-muted">4 distinct AI-generated voices · American English · unlimited replay</p><p class="ex-muted">Background noise: 7 seconds every 30 seconds, starting at 00:30. Its RMS amplitude is half the speech level over each interval, before hearing-loss processing.</p><p id="ex-player-status" role="status" aria-live="polite">Ready to listen. Choose your simulation level.</p><p id="ex-player-error" role="alert" hidden></p></div></section><aside class="ex-panel ex-settings" aria-labelledby="ex-settings-title"><p class="ex-kicker">BUILT-IN SIMULATION</p><h2 id="ex-settings-title">Your listening experience</h2><p>Processing applies only to the meeting audio. The controls and questions remain accessible.</p><fieldset class="ex-presets"><legend>Simulation level</legend>${[
      [0, 'No simulation'],
      [25, 'Mild'],
      [55, 'Moderate'],
      [85, 'Severe'],
    ]
      .map(
        ([n, label]) =>
          `<label><input type="radio" name="ex-preset" value="${n}" ${n === intensity ? 'checked' : ''}>${label}</label>`,
      )
      .join(
        '',
      )}</fieldset><label for="ex-intensity">Simulation intensity: <output id="ex-intensity-value">${intensity} / 100</output></label><input id="ex-intensity" type="range" min="0" max="100" step="1" value="${intensity}" aria-describedby="ex-intensity-help"><p id="ex-intensity-help" class="ex-muted">This continuous teaching scale is not medically calibrated. Detail is progressively reduced across several frequency bands. The value does not represent decibels of hearing loss.</p><p class="ex-current" id="ex-current">${engine.settingsForIntensity(intensity).label}</p><button type="button" data-ex-original aria-pressed="${original}">${original ? 'Restore simulation' : 'Compare without simulation'}</button><p class="ex-muted">Comparison bypasses hearing-loss processing. Background noise, playback position and selected intensity remain the same. Keep other simulators turned off.</p></aside></div>${scrollingText()}<div class="ex-actions" style="margin-top:28px"><a class="ex-primary" href="#/">Back to all experiences</a></div></main>`;
  function formatTime(n) {
    const s = Math.max(0, Math.floor(n || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  const questions = () =>
    `${header()}<main id="main" class="ex-wrap ex-question-wrap" lang="en-US"><p class="ex-kicker">PROJECT HORIZON · STEP 2 / 2</p><h1>Your understanding of the meeting</h1><p class="ex-lead">Verify ten facts from the meeting.</p><div class="ex-note"><p>Answer each question using what you heard and understood. Only correct and incorrect answers are counted. No answers are preselected. The facilitator will present the answer key during the workshop.</p><a href="#/excom/test">← Replay the meeting or read the transcript</a></div><form id="ex-questionnaire">${data.questions
      .map(
        (q, i) =>
          `<fieldset class="ex-question ex-panel"><legend><span class="ex-q-number">${i + 1}.</span> ${esc(q.text)} <span class="ex-required">(required)</span></legend><div class="ex-answers">${[
            ['yes', 'Yes'],
            ['no', 'No'],
          ]
            .map(
              ([value, label]) =>
                `<label><input type="radio" name="${q.id}" value="${value}" required ${answers[q.id] === value ? 'checked' : ''}>${label}</label>`,
            )
            .join('')}</div></fieldset>`,
      )
      .join(
        '',
      )}<p id="ex-answered">${Object.keys(answers).length} / 10 questions answered</p><button type="submit" class="ex-primary">Submit answers</button><p class="ex-muted">Prefer paper? <a href="downloads/Use-Case-Auditory-2-Quiz.pdf" download>Download the printable quiz (PDF)</a>.</p></form></main>`;
  const result = () => {
    const r = window.A11Y_EXCOM_EVALUATE(answers);
    if (!submitted || !r.complete)
      return `${header()}<main id="main" class="ex-wrap" lang="en-US"><h1>No answers submitted</h1><p>Answer all ten questions to count correct and incorrect answers.</p><a class="ex-primary" href="#/excom/questions">Open questionnaire</a></main>`;
    return `${header()}<main id="main" class="ex-wrap" lang="en-US"><p class="ex-kicker">PROJECT HORIZON · YOUR ANSWERS</p><h1>Quiz completed</h1><div class="ex-result-grid"><section class="ex-panel"><span class="ex-score">${r.correct}<small> / ${r.total}</small></span><h2>Correct answers</h2></section><section class="ex-panel"><span class="ex-score">${r.incorrect}<small> / ${r.total}</small></span><h2>Incorrect answers</h2></section></div><section class="ex-panel"><h2>Susan's report to the Board</h2><p>Susan will prepare a report for the Board of Directors, the governing body above the ExCom. For each answer, she will explain her reasoning using what she heard and understood, including any facts she misunderstood. A misunderstanding can therefore become an incorrect argument in her report.</p><p>The facilitator will present the reference answers and supporting facts in the workshop PowerPoint. Keep your answers for the group discussion.</p></section><p>This exercise explores access to information, without judging Susan's abilities.</p><div class="ex-actions"><a class="ex-primary" href="#/excom/questions">Review my answers</a><a href="#/excom/test" data-ex-new>Start a new attempt</a><a href="#/">Exit the experience</a></div></main>`;
  };
  function renderText() {
    const lines = document.querySelector('#ex-text-lines');
    if (!lines || !textCues.length) return;
    const severity = original || textClear ? 0 : intensity;
    lines.innerHTML = textCues
      .map(
        (cue, i) =>
          `<li data-cue="${i}" aria-label="${esc(cue.speaker + ': ' + cue.text)}"><span class="ex-text-speaker" aria-hidden="true">${esc(cue.speaker)}</span><span aria-hidden="true">${window.A11Y_EXCOM_TEXT.blurredText(cue.text, severity)}</span></li>`,
      )
      .join('');
    textCue = -2;
    syncText();
  }
  function syncText() {
    const panel = document.querySelector('#ex-scrolling-demo');
    if (!panel?.open || !textCues.length) return;
    const index = window.A11Y_EXCOM_TEXT.cueAt(textCues, time);
    if (index === textCue) return;
    document.querySelector('#ex-text-lines [aria-current]')?.removeAttribute('aria-current');
    textCue = index;
    const current = document.querySelector(`#ex-text-lines [data-cue="${index}"]`);
    if (!current) return;
    current.setAttribute('aria-current', 'true');
    if (textFollow) {
      const viewport = document.querySelector('#ex-text-window');
      const y =
        current.getBoundingClientRect().top -
        viewport.getBoundingClientRect().top +
        viewport.scrollTop -
        viewport.clientHeight / 3;
      viewport.scrollTo({
        top: Math.max(0, y),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }
  function announce(text) {
    const el = document.querySelector('#ex-player-status');
    if (el) el.textContent = text;
  }
  function syncSettings() {
    document.querySelector('#ex-intensity-value').textContent = intensity + ' / 100';
    document.querySelector('#ex-intensity').value = intensity;
    for (const el of document.querySelectorAll('[name="ex-preset"]'))
      el.checked = Number(el.value) === intensity;
    document.querySelector('#ex-current').textContent = original
      ? 'Comparison: no simulation'
      : engine.settingsForIntensity(intensity).label;
    const b = document.querySelector('[data-ex-original]');
    b.setAttribute('aria-pressed', String(original));
    b.textContent = original ? 'Restore simulation' : 'Compare without simulation';
    renderText();
  }
  function dispose() {
    player?.dispose();
    player = null;
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
  }
  function reset() {
    dispose();
    answers = {};
    submitted = false;
    intensity = 0;
    original = false;
    volume = 0.55;
    time = 0;
    textClear = false;
    textFollow = true;
  }
  function mount() {
    const audio = document.querySelector('#ex-audio');
    if (!audio) return;
    const savedTime = time;
    player = engine.createPlayer(audio, {
      onUpdate(s) {
        time = s.time;
        syncText();
        const button = document.querySelector('[data-ex-play]');
        if (!button) return;
        button.textContent = s.paused ? 'Play meeting' : 'Pause recording';
        const seek = document.querySelector('#ex-seek');
        seek.max = s.duration || 331;
        if (document.activeElement !== seek) seek.value = Math.floor(time);
        seek.setAttribute('aria-valuetext', formatTime(time) + ' of ' + formatTime(s.duration));
        document.querySelector('#ex-clock').textContent = formatTime(time);
        if (s.duration) document.querySelector('#ex-duration').textContent = formatTime(s.duration);
      },
      onError(message) {
        const el = document.querySelector('#ex-player-error');
        if (el) {
          el.hidden = false;
          el.textContent = message;
        }
      },
    });
    player.setIntensity(intensity);
    player.setOriginal(original);
    player.setVolume(volume);
    const mountedPlayer = player,
      playButton = document.querySelector('[data-ex-play]'),
      seek = document.querySelector('#ex-seek');
    playButton.disabled = true;
    seek.disabled = true;
    playButton.textContent = 'Loading audio…';
    announce('Loading the recording.');
    // Blob URLs support seeking even on the workshop's Python server, which
    // does not serve byte ranges. Cache the source Blob, never the audio graph.
    loadAudioBlob()
      .then((blob) => {
        if (player !== mountedPlayer) return;
        objectUrl = URL.createObjectURL(blob);
        audio.addEventListener(
          'loadedmetadata',
          () => {
            if (player !== mountedPlayer) return;
            if (savedTime) player.seek(savedTime);
            playButton.disabled = false;
            seek.disabled = false;
            playButton.textContent = 'Play meeting';
            announce('Recording ready. Playback starts only when you choose to play.');
          },
          { once: true },
        );
        audio.src = objectUrl;
        audio.load();
      })
      .catch(() => {
        if (player !== mountedPlayer) return;
        const el = document.querySelector('#ex-player-error');
        el.hidden = false;
        el.textContent = 'Unable to load the audio. Reload the page or use the full transcript.';
        playButton.textContent = 'Audio unavailable';
      });
    const panel = document.querySelector('#ex-scrolling-demo');
    panel.addEventListener('toggle', () => {
      if (panel.open) {
        textCue = -2;
        syncText();
      }
    });
    const thisPanel = panel;
    if (!textManifestPromise)
      textManifestPromise = fetch('assets/excom/audio-manifest.json?v=20261021-background-noise-1')
        .then((r) => {
          if (!r.ok) throw new Error('Text unavailable.');
          return r.json();
        })
        .catch((e) => {
          textManifestPromise = null;
          throw e;
        });
    textManifestPromise
      .then((manifest) => {
        if (document.querySelector('#ex-scrolling-demo') !== thisPanel) return;
        textCues = window.A11Y_EXCOM_TEXT.timeline(
          data,
          manifest.chapters,
          window.A11Y_EXCOM_INTERVENTIONS(),
        );
        renderText();
        document.querySelector('#ex-text-status').textContent =
          'Ready. Open this demo and play the recording to follow the text.';
      })
      .catch(() => {
        if (document.querySelector('#ex-scrolling-demo') === thisPanel)
          document.querySelector('#ex-text-status').textContent =
            'Text unavailable. Reload the page to try again.';
      });
    syncSettings();
  }
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-ex-start],[data-ex-new]')) reset();
    if (event.target.closest('[data-ex-play]')) {
      const error = document.querySelector('#ex-player-error');
      error.hidden = true;
      player?.toggle();
    }
    if (event.target.closest('[data-ex-restart]')) {
      player?.restart();
      announce('Recording returned to the beginning.');
    }
    if (event.target.closest('[data-ex-original]')) {
      original = !original;
      player?.setOriginal(original);
      syncSettings();
      announce(
        original ? 'Listening without simulation. Your setting is saved.' : 'Simulation restored.',
      );
    }
  });
  document.addEventListener('change', (event) => {
    const t = event.target;
    if (t.id === 'ex-text-clear') {
      textClear = t.checked;
      renderText();
    }
    if (t.id === 'ex-text-follow') {
      textFollow = t.checked;
      textCue = -2;
      syncText();
    }
    if (t.name === 'ex-preset') {
      intensity = Number(t.value);
      original = false;
      player?.setIntensity(intensity);
      syncSettings();
      announce('Simulation: ' + engine.settingsForIntensity(intensity).label + '.');
    }
    if (t.closest('#ex-questionnaire') && data.questions.some((q) => q.id === t.name)) {
      answers[t.name] = t.value;
      submitted = false;
      document.querySelector('#ex-answered').textContent =
        Object.keys(answers).length + ' / 10 questions answered';
    }
  });
  document.addEventListener('input', (event) => {
    const t = event.target;
    if (t.id === 'ex-intensity') {
      intensity = Number(t.value);
      original = false;
      player?.setIntensity(intensity);
      syncSettings();
    }
    if (t.id === 'ex-volume') {
      volume = Number(t.value) / 100;
      player?.setVolume(volume);
      document.querySelector('#ex-volume-value').textContent = t.value + ' %';
    }
    if (t.id === 'ex-seek') player?.seek(t.value);
  });
  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'ex-questionnaire') return;
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    for (const q of data.questions) answers[q.id] = form.elements.namedItem(q.id).value;
    submitted = true;
    location.hash = '/excom/complete';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) player?.pause();
  });
  window.addEventListener('hashchange', dispose);
  window.A11Y_EXCOM = {
    intro,
    render: (stage) =>
      stage === 'questions' ? questions() : stage === 'complete' ? result() : test(),
    mount,
  };
  window.A11Y_EXPERIENCES.push({
    id: 'excom',
    label: 'AUDITORY #2',
    topic: 'HEARING LOSS',
    icon: 'ear',
    internal: '#/excom/test',
  });
})();
