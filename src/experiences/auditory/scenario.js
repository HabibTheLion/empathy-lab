(function () {
  'use strict';
  function render() {
    return `<header class="dy-header"><a href="#/experience/auditory">← Back to introduction</a><span class="ev-edition">A11y Empathy Lab</span></header>
      <main id="main" class="ev-intro" lang="en">
        <p class="dy-eyebrow">USE CASE · AUDITORY #1</p>
        <h1>Original video tutorial</h1>
        <p class="ev-lead">Watch the workshop tutorial, then discuss which information was difficult to follow.</p>
        <div class="ev-player"><video id="auditory-tutorial" controls playsinline autoplay preload="metadata" aria-label="Auditory workshop: original video tutorial"><source src="assets/video/auditory/tutorial.mp4" type="video/mp4">Your browser cannot play this video. Use the download link below.</video></div>
        <p id="auditory-playback-status" role="status">Use the video controls to pause, replay, adjust the volume or enter full screen.</p>
        <div class="ev-actions"><a class="ev-pdf" href="assets/video/auditory/tutorial.mp4" download>Download the tutorial (MP4)</a><a class="ev-start" href="#/experience/auditory">Back to introduction</a></div>
      </main>`;
  }
  function mount() {
    const video = document.querySelector('#auditory-tutorial');
    const status = document.querySelector('#auditory-playback-status');
    if (!video) return;
    // Browsers may block audible autoplay, even after navigation from a user click.
    video.play()?.catch(() => {
      if (video.isConnected && status)
        status.textContent = 'Select Play in the video controls to start the tutorial.';
    });
    video.addEventListener('error', () => {
      if (status)
        status.textContent = 'The video could not load. Reload this page or try the download link.';
    });
  }
  window.A11Y_AUDITORY = { render, mount };
})();
