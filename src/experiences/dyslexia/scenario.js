(function () {
  'use strict';
  function createExperience(config = {}) {
    const {
      id: experienceId = 'dyslexia',
      name: displayName = 'Dyslexia',
      label = 'DYSLEXIA',
      prefix = 'dy',
      simulator = null,
      pdf = 'downloads/Use-Case-Dyslexia-Instructions.pdf',
    } = config;
    const content = window.A11Y_DYSLEXIA_CONTENT;
    const draft = { room: '', time: '', item: '' };
    let submitted = false;
    const esc = (s) =>
      String(s).replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
      );
    const chrome = () =>
      `<header class="dy-header"><a href="#/experience/${experienceId}">← ${esc(displayName)} experience</a><a href="#/" class="dy-exit">Exit to experiences</a></header>`;
    const intro = () =>
      `<div class="dy-intro-shell"><main id="main" class="dy-intro" aria-labelledby="dy-title"><a href="#/" class="dy-back" aria-label="Back to experiences">←</a><img src="assets/home/reading.svg" alt="" width="140" height="140"><p class="dy-eyebrow">USE CASE · READING</p><h1 id="dy-title">${esc(label)}</h1><div class="dy-intro-sections">${content.introduction.sections.map((section) => `<section><h2>${esc(section.title)}</h2><ul>${section.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></section>`).join('')}</div><p class="dy-sources">Sources: ${content.introduction.sources.map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}<span class="home-sr-only"> (opens in a new tab)</span></a>`).join(' · ')}. Checked 20 October 2026.</p><div class="dy-actions"><a class="dy-pdf" href="${pdf}" download>Download workshop instructions (PDF)</a><a class="dy-start" href="#/${experienceId}/test" data-dyslexia-start="${experienceId}">START USER TEST</a></div></main></div>`;
    const paragraphs = () => content.message.map((p) => `<p>${esc(p)}</p>`).join('');
    const signature = '<p class="dy-signature">Alex Morgan<br>People team · Northwood</p>';
    const message = () =>
      `<article class="dy-message" aria-labelledby="dy-message-title"><div class="dy-mail-toolbar"><span>Inbox</span><span>1 of 1</span></div><h1 id="dy-message-title">${esc(content.subject)}</h1><div class="dy-sender"><span class="dy-avatar" aria-hidden="true">AM</span><div><strong>Alex Morgan</strong><br><span>People team &lt;alex@northwood.example&gt;</span><br><span>To: Camille</span></div><span class="dy-received">8:40 a.m.</span></div>${simulator ? `<div class="home-sr-only" aria-label="Original email">${paragraphs()}</div><div id="ad-preview" class="dy-message-body" aria-hidden="true">${paragraphs()}</div>${signature}` : `<div class="dy-message-body">${paragraphs()}${signature}</div>`}</article>`;
    const test = () =>
      `${chrome()}<main id="main" class="dy-workspace dy-webmail ${simulator ? 'dv2-workspace' : ''}"><div class="dy-mail-brand"><span aria-hidden="true">✉</span> Northwood Mail</div>${simulator ? '<p class="dv2-toolbar"><strong>Dyslexia V2 · Built-in simulator</strong><a href="#ad-options-title" data-ad-options-link>Jump to simulation options</a></p>' : ''}<div class="dy-layout"><section class="dy-mail-shell" aria-label="Webmail"><div class="dy-folders"><span class="dy-folder-current">Inbox <b>1</b></span><span>Sent</span><span>Drafts</span></div>${message()}</section>${simulator ? '<div class="dv2-tools-stack">' + simulator.controls() : ''}<form id="${prefix}-booking"><h2>Confirm attendance</h2>${content.fields.map((f) => `<div class="dy-field"><label for="${prefix}-${f.id}">${esc(f.label)} <span>(required)</span></label><select id="${prefix}-${f.id}" name="${f.id}" required><option value="">Choose an answer</option>${f.options.map(([value, label]) => `<option value="${value}" ${draft[f.id] === value ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select></div>`).join('')}<button type="submit" class="dy-primary">Confirm attendance</button></form>${simulator ? '</div>' : ''}</div></main>`;
    const receipt = () => {
      const correct =
        submitted && content.fields.every((field) => draft[field.id] === field.answer);
      const status = !submitted ? 'pending' : correct ? 'success' : 'incorrect';
      const title = !submitted
        ? 'No response recorded yet'
        : correct
          ? 'You found the right details!'
          : 'Some details are incorrect';
      const description = !submitted
        ? 'Return to the message to complete the attendance form.'
        : correct
          ? 'Your room, workshop start time and item to bring are all correct.'
          : 'One or more of your choices do not match the email. Return to the message and try again.';
      return `${chrome()}<main id="main" class="dy-workspace dy-receipt"><p class="dy-eyebrow">NORTHWOOD MAIL</p><div class="dy-result dy-result--${status}"><h1>${title}</h1><p>${description}</p></div><div class="dy-actions"><a href="#/${experienceId}/test" class="dy-primary">${submitted && !correct ? 'Try again' : 'Return to message'}</a><a href="#/">EXIT THE TEST</a></div></main>`;
    };
    const api = {
      intro,
      render: (stage) => (stage === 'complete' || stage === 'debrief' ? receipt() : test()),
    };
    document.addEventListener('click', (event) => {
      if (event.target.closest(`[data-dyslexia-start="${experienceId}"]`)) {
        for (const key of Object.keys(draft)) draft[key] = '';
        submitted = false;
        simulator?.reset();
      }
    });
    document.addEventListener('change', (event) => {
      if (event.target.closest(`#${prefix}-booking`) && Object.hasOwn(draft, event.target.name)) {
        draft[event.target.name] = event.target.value;
        submitted = false;
      }
    });
    document.addEventListener('submit', (event) => {
      if (event.target.id !== `${prefix}-booking`) return;
      event.preventDefault();
      for (const field of content.fields)
        draft[field.id] = event.target.elements.namedItem(field.id).value;
      submitted = true;
      location.hash = `/${experienceId}/complete`;
    });
    return api;
  }
  window.A11Y_CREATE_DYSLEXIA_EXPERIENCE = createExperience;
  window.A11Y_DYSLEXIA = createExperience();
})();
