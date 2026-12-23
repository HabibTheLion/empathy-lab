(function () {
  'use strict';
  const plates = window.A11Y_VISION2_PLATES;
  let solved = false,
    unlocked = false,
    filtered = false,
    plateIndex = 0,
    round = 1;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
    );
  const simulate = (hex) => window.A11Y_VISION2.simulateColor(hex);
  // Original educational artwork, not standardized clinical plates.
  // Never pass the challenge artwork through the suitcase simulation.
  const plate = () =>
    `<img class="v2-dot-plate v2-ishihara-plate" src="${plates[plateIndex].src}" width="${plates[plateIndex].size}" height="${plates[plateIndex].size}" alt="Ishihara-style dot puzzle with a hidden two-digit number, shown without a filter.">`;
  const samples = () =>
    ['Blue', 'Yellow', 'Green', 'Pink']
      .map((color) => {
        const p = window.A11Y_VISION2_CONTENT.products.find((p) => p.color === color);
        return `<li><span class="v2-swatch" style="background-color:${filtered ? simulate(p.paint) : p.paint}" aria-hidden="true"></span><strong>${esc(color)}</strong><span>${filtered ? 'With blue-yellow simulation' : 'Original color'}</span></li>`;
      })
      .join('');
  const challenge = () =>
    `<div class="v2-help-challenge"><p class="v2-eyebrow">UNLOCK THE COLOR GUIDE</p><h2 id="v2-help-title" tabindex="-1">Can you read the two-digit number?</h2><p>This original plate is shown without a color filter. Enter both digits you see, then check your answer to unlock the palette. An incorrect answer or Clear displays a new plate. You can return to the test at any time.</p><p class="v2-plate-round">Challenge ${round} · Plate ${plateIndex + 1} of ${plates.length}</p><div class="v2-challenge-layout"><div id="v2-plate-art">${plate()}</div><form id="v2-plate-answer" novalidate><label class="v2-answer-label" for="v2-plate-number">Your answer</label><div class="v2-answer-entry"><input id="v2-plate-number" type="text" autocomplete="off" aria-describedby="v2-answer-hint"><button type="button" class="v2-secondary" data-v2-answer-clear>Clear</button></div><p id="v2-answer-hint">Type your answer freely. It is checked only when you select Check answer.</p><div class="v2-number-pad" role="group" aria-label="Enter the number">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => `<button type="button" class="v2-secondary" data-v2-digit="${n}" aria-label="Digit ${n}">${n}</button>`).join('')}</div><button type="submit" class="v2-secondary v2-check-answer">Check answer</button><p class="v2-help-feedback" role="status" aria-live="polite"></p><div class="v2-challenge-actions"><button type="button" class="v2-primary" data-v2-palette ${solved ? '' : 'disabled'}>Open palette</button><button type="button" class="v2-secondary" data-v2-help-close>Back to test</button></div></form></div><p class="v2-help-caveat">24 original Ishihara-style puzzles with varied color patterns. These educational plates are not a validated clinical test. No color filter is applied to the puzzle; the suitcases keep their blue-yellow simulation.</p><p class="v2-help-caveat">Original Empathy Lab artwork · <a href="https://www.colorblindnesstest.org/fr/test-de-daltonisme-ishihara/" target="_blank" rel="noopener noreferrer">Format inspiration (opens in a new tab)</a>.</p></div>`;
  const palette = () =>
    `<div class="v2-help-palette"><p class="v2-eyebrow">COLOR REFERENCE</p><h2 id="v2-help-title" tabindex="-1">Your suitcase color guide</h2><p>Here are the exact four colors used for this collection. Apply the blue-yellow filter to the samples, then match their appearance to the suitcases.</p><button type="button" class="v2-secondary" data-v2-palette-filter aria-pressed="${filtered}" aria-controls="v2-palette-samples">${filtered ? 'Show original samples' : 'Apply blue-yellow filter'}</button><p class="v2-palette-state" role="status" aria-live="polite">${filtered ? 'Blue-yellow filter applied to the samples.' : 'Original samples displayed. The suitcases keep their current simulation setting.'}</p><ul class="v2-palette-samples" id="v2-palette-samples">${samples()}</ul><p>Each named color has one distinct simulated sample in this collection. Compare both hue and lightness. These correspondences apply to these exact shades, not to every blue, yellow, green or pink.</p><p class="v2-help-caveat">This reference changes only its own samples. Close it to compare with the catalogue, and reopen it whenever you need.</p></div>`;
  const render = () =>
    `<dialog class="v2-help-dialog" id="v2-color-help" data-resizable-window aria-labelledby="v2-help-title"><div class="v2-help-toolbar"><button type="button" class="v2-help-drag" data-dialog-move aria-label="Move color guide. Drag with the mouse or use arrow keys; Home centers the window.">⠿ Move window</button><button type="button" class="v2-secondary v2-help-close" data-v2-help-close aria-label="Close color guide">Close ×</button></div><div id="v2-help-content">${unlocked ? palette() : challenge()}</div><div class="v2-help-resize-row"><button type="button" class="v2-help-resize" data-dialog-resize aria-label="Resize color guide. Drag or use arrow keys; Home restores the default size." title="Drag to resize">◢</button></div></dialog>`;
  function openPalette() {
    if (!solved) return;
    unlocked = true;
    document.querySelector('#v2-help-content').innerHTML = palette();
    document.querySelector('#v2-help-title').focus();
  }
  function lockAnswer() {
    solved = false;
    document.querySelector('[data-v2-palette]').disabled = true;
    document.querySelector('.v2-help-feedback').textContent = '';
  }
  function reset() {
    solved = false;
    unlocked = false;
    filtered = false;
    plateIndex = 0;
    round = 1;
  }
  document.addEventListener(
    'close',
    (event) => {
      if (event.target.id !== 'v2-color-help') return;
      reset();
      document.querySelector('#v2-help-content').innerHTML = challenge();
    },
    true,
  );
  function nextChallenge(message) {
    plateIndex = (plateIndex + 1) % plates.length;
    round++;
    unlocked = false;
    lockAnswer();
    document.querySelector('#v2-plate-art').innerHTML = plate();
    document.querySelector('.v2-plate-round').textContent =
      `Challenge ${round} · Plate ${plateIndex + 1} of ${plates.length}`;
    const input = document.querySelector('#v2-plate-number');
    input.value = '';
    document.querySelector('.v2-help-feedback').textContent = message;
    input.focus();
  }
  document.addEventListener('input', (event) => {
    if (event.target.id === 'v2-plate-number') lockAnswer();
  });
  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'v2-plate-answer') return;
    event.preventDefault();
    const answer = document.querySelector('#v2-plate-number').value.trim();
    if (answer !== plates[plateIndex].answer) {
      nextChallenge('Incorrect answer. A new plate is displayed. Try again or return to the test.');
      return;
    }
    solved = true;
    document.querySelector('.v2-help-feedback').textContent =
      'Correct! The palette is now unlocked.';
    const next = document.querySelector('[data-v2-palette]');
    next.disabled = !solved;
    if (solved) next.focus();
  });
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (target.closest('[data-v2-help]')) {
      reset();
      document.querySelector('#v2-help-content').innerHTML = challenge();
      const dialog = document.querySelector('#v2-color-help');
      window.A11Y_DIALOG_WINDOW.resetSize(dialog);
      window.A11Y_DIALOG_WINDOW.center(dialog);
      dialog.showModal();
      return;
    }
    if (target.closest('[data-v2-help-close]')) {
      document.querySelector('#v2-color-help').close();
      return;
    }
    if (target.closest('[data-v2-palette]')) {
      openPalette();
      return;
    }
    const digit = target.closest('[data-v2-digit]');
    if (digit) {
      const input = document.querySelector('#v2-plate-number');
      input.value += digit.dataset.v2Digit;
      lockAnswer();
      return;
    }
    if (target.closest('[data-v2-answer-clear]')) {
      nextChallenge('Answer cleared. A new plate is displayed.');
      return;
    }
    const toggle = target.closest('[data-v2-palette-filter]');
    if (toggle && unlocked) {
      filtered = !filtered;
      toggle.setAttribute('aria-pressed', String(filtered));
      toggle.textContent = filtered ? 'Show original samples' : 'Apply blue-yellow filter';
      document.querySelector('#v2-palette-samples').innerHTML = samples();
      document.querySelector('.v2-palette-state').textContent = filtered
        ? 'Blue-yellow filter applied to the samples.'
        : 'Original samples displayed. The suitcases keep their current simulation setting.';
    }
  });
  window.A11Y_VISION2_HELP = { render, reset };
})();
