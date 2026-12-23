(function () {
  'use strict';
  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  function create(content) {
    const href = content.startHref || `#/${content.id}/test`;
    const attribute = content.startAttribute || 'data-dyslexia-start';
    if (!/^data-[a-z][a-z0-9-]*$/.test(attribute)) throw new Error('Invalid start action.');
    const start = `${attribute}="${esc(content.startValue ?? content.id)}"`;
    return () =>
      `<header class="dy-header"><a href="#/">← Back to experiences</a><span class="ev-edition">A11y Empathy Lab</span></header><main id="main" class="ev-intro" lang="en-US"><p class="dy-eyebrow">USE CASE · ${esc(content.label)}</p><h1>${esc(content.title)}</h1><p class="ev-lead">${esc(content.description || `A ${content.duration}-second introduction to the signs of dyslexia, research estimates and ways to reduce barriers.`)}</p><div class="ev-player"><video controls playsinline preload="metadata" poster="${esc(content.poster)}" aria-label="${esc(content.title)} - English educational video"><source src="${esc(content.src)}" type="video/mp4">Your browser cannot play this video. Read the transcript below or download the MP4.</video></div><p class="ev-caption-note">${content.duration} seconds · English narration and captions · AI-generated voice · No autoplay</p><div class="ev-actions">${content.pdf ? `<a class="ev-pdf" href="${esc(content.pdf)}" download>Download workshop instructions (PDF)</a>` : ''}${content.quizPdf ? `<a class="ev-pdf" href="${esc(content.quizPdf)}" download>Download printable quiz (PDF)</a>` : ''}<a class="ev-start" href="${esc(href)}" ${start} ${content.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>START USER TEST${content.external ? '<span class="home-sr-only"> (opens in a new tab)</span>' : ''}</a></div><p class="ev-skip-note">You can start the test at any time. Watching the whole video is optional.</p><details class="ev-details"><summary>Read the video transcript</summary>${content.transcript.map((section) => `<section><h2>${esc(section.title)}</h2><p>${esc(section.text)}</p></section>`).join('')}${content.caveat ? `<p>${esc(content.caveat)}</p>` : ''}</details><details class="ev-details"><summary>Sources and video downloads</summary><p>Estimates depend on the population, condition, definitions and assessment. Dates, projections and subtypes are identified in the video.</p><ul>${content.sources.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)} (opens in a new tab)</a></li>`).join('')}</ul><p><a href="${esc(content.src)}" download>Download the ${content.duration}-second video (MP4)</a> · <a href="${esc(content.captions)}" download>Download English captions (VTT)</a></p></details></main>`;
  }
  // Pause the previous screen's media before the router replaces its markup.
  window.addEventListener('hashchange', () => {
    for (const video of document.querySelectorAll('.ev-player video')) video.pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden)
      for (const video of document.querySelectorAll('.ev-player video')) video.pause();
  });
  window.A11Y_VIDEO_INTRO = { create };
})();
