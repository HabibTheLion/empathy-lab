(function () {
  'use strict';
  const c = window.A11Y_VISION2_CONTENT;
  // Brettel 1997 tritanopia, linear-light sRGB. Parameters adapted from
  // Nicolas Burrus / libDaltonLens (public domain):
  // https://github.com/DaltonLens/libDaltonLens/blob/master/libDaltonLens.c
  // Transform before constructing SVG markup; originals require explicit comparison.
  const tritanopia = (hex) => {
    const rgb = hex
      .slice(1)
      .match(/../g)
      .map((channel) => {
        const value = parseInt(channel, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
    const dot = rgb[0] * 0.03901 - rgb[1] * 0.02788 - rgb[2] * 0.01113;
    const matrix =
      dot >= 0
        ? [
            [1.01277, 0.13548, -0.14826],
            [-0.01243, 0.86812, 0.14431],
            [0.07589, 0.805, 0.11911],
          ]
        : [
            [0.93678, 0.18979, -0.12657],
            [0.06154, 0.81526, 0.1232],
            [-0.37562, 1.12767, 0.24796],
          ];
    return (
      '#' +
      matrix
        .map((row) => {
          const linear = Math.min(
            1,
            Math.max(
              0,
              row.reduce((sum, k, i) => sum + k * rgb[i], 0),
            ),
          );
          const srgb = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055;
          return Math.round(srgb * 255)
            .toString(16)
            .padStart(2, '0');
        })
        .join('')
    );
  };
  const order = new Set();
  const assignments = Object.fromEntries(c.tasks.map((t) => [t.id, '']));
  let submitted = false,
    showColors = false;
  const reset = () => {
    order.clear();
    for (const task of c.tasks) assignments[task.id] = '';
    submitted = false;
    showColors = false;
    window.A11Y_VISION2_HELP?.reset();
  };
  const isCorrect = () =>
    submitted &&
    c.tasks.every(
      (task) =>
        c.products.find((product) => product.id === assignments[task.id])?.color === task.color,
    );
  let previousRoute = location.hash;
  // Catalogue/cart navigation belongs to one attempt. Leaving the experience or
  // returning after success begins a fresh attempt; an incorrect retry keeps its draft.
  window.addEventListener('hashchange', () => {
    const nextRoute = location.hash;
    if (
      !/^#\/vision2\/(test|cart|complete)$/.test(nextRoute) ||
      (previousRoute === '#/vision2/complete' && nextRoute === '#/vision2/test' && isCorrect())
    )
      reset();
    previousRoute = nextRoute;
  });
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
    );
  const header = () =>
    `<header class="v2-header"><a href="#/experience/vision2">← Vision #2</a><a href="#/">Exit to experiences</a></header>`;
  const intro = () =>
    `${header()}<main id="main" class="v2-intro"><img src="assets/home/eye.svg" width="140" height="140" alt=""><p class="v2-eyebrow">USE CASE · VISION #2</p><h1>BLUE-YELLOW COLOR BLINDNESS</h1><section><h2>Symptoms</h2><p>Color vision deficiency can make certain colors difficult to tell apart. This experience focuses on tritanopia, a blue-yellow color vision difference that can make blue/green and yellow/pink difficult to distinguish.</p></section><section><h2>People affected</h2><p>Color vision differences can be inherited or acquired. People do not all experience the same difficulties or see the same colors.</p></section><section><h2>Facts and everyday barriers</h2><p>Color-coded products, maps and status indicators can be difficult to interpret when labels or other cues are missing. Most people with color vision deficiency can still see colors.</p></section><p class="v2-source">Source: <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency" target="_blank" rel="noopener noreferrer">National Eye Institute — Types of color vision deficiency (opens in a new tab)</a></p><a class="v2-start" href="#/vision2/test" data-v2-start>START USER TEST</a></main>`;
  const suitcase = (p) =>
    `<svg class="v2-case" role="img" aria-label="${esc(p.id)} suitcase: ${p.shell.toLowerCase()} shell, ${p.wheels} wheels${showColors ? ', ' + p.color.toLowerCase() : ''}" viewBox="0 0 240 240"><rect x="95" y="18" width="50" height="36" rx="8" fill="none" stroke="#233746" stroke-width="7"/><rect x="52" y="48" width="136" height="164" rx="${p.shell === 'Rigid' ? 22 : 12}" fill="${tritanopia(p.paint)}" stroke="#233746" stroke-width="4"/>${p.shell === 'Rigid' ? '<path d="M80 72v112m27-112v112m27-112v112m27-112v112" stroke="#152c37" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>' : '<rect x="70" y="104" width="100" height="83" rx="9" fill="none" stroke="#24333a" stroke-opacity=".55" stroke-width="3"/><path d="M82 118h76" stroke="#24333a" stroke-width="3"/>'}<path d="M188 94h9v40h-9" fill="none" stroke="#233746" stroke-width="5"/>${(p.wheels === 4 ? [66, 97, 143, 174] : [72, 168]).map((x) => `<rect x="${x - 5}" y="210" width="10" height="17" rx="4" fill="#233746"/>`).join('')}</svg>`;
  const product = (p) =>
    `<article class="v2-product" aria-labelledby="v2-${p.id}"><div class="v2-product-art">${suitcase(p)}<span class="v2-color-badge" data-v2-color ${showColors ? '' : 'hidden'}>${p.color}</span></div><div class="v2-product-content"><h3 id="v2-${p.id}">${p.id}</h3><dl><div><dt>Shell</dt><dd>${p.shell}</dd></div><div><dt>Wheels</dt><dd>${p.wheels}</dd></div><div data-v2-color ${showColors ? '' : 'hidden'}><dt>Color</dt><dd>${p.color}</dd></div></dl><button type="button" data-v2-add="${p.id}" ${order.has(p.id) ? 'disabled' : ''}>${order.has(p.id) ? 'Added to basket' : 'Add ' + p.id + ' to basket'}</button></div></article>`;
  const basket = () =>
    `<div id="v2-basket-content">${order.size ? `<ul>${[...order].map((id) => `<li><strong>${id}</strong><button type="button" data-v2-remove="${id}" aria-label="Remove ${id} from basket">Remove</button></li>`).join('')}</ul>` : '<p>Your basket is empty. Add two different suitcases from the catalogue.</p>'}<p class="v2-basket-count">${order.size} of 2 suitcases selected</p><a class="v2-primary" href="#/vision2/cart">Review basket</a></div>`;
  const labelToggle = () =>
    `<button type="button" class="v2-secondary" data-v2-help aria-haspopup="dialog" aria-controls="v2-color-help">Color guide · number challenge</button>`;
  const simulationNote = () => 'Blue-yellow simulation active · No extension needed';
  const test = () =>
    `${header()}<main id="main" class="v2-workspace"><div class="v2-page-heading"><div><p class="v2-eyebrow">NORTHWOOD TRAVEL · VISION #2</p><h1>${c.title}</h1></div><a href="#/vision2/cart" class="v2-secondary">Basket (<span data-v2-count>${order.size}</span>/2)</a></div><details class="v2-setup"><summary>Persona, task and built-in simulation</summary><p>${c.persona}</p><p>The built-in tritanopia / blue-yellow simulation is already applied to the suitcases before they appear. No extension is needed. Turn off Web Disability Simulator and other color filters to avoid applying the effect twice.</p><p>This exercise illustrates a design barrier; it cannot reproduce every person's experience. You can stop at any time. Solve the number challenge to unlock the color guide. There is no countdown.</p></details><section class="v2-request" aria-labelledby="v2-request-title"><h2 id="v2-request-title">Your colleague's order</h2><p>${c.request}</p></section><div class="v2-layout"><div><section aria-labelledby="v2-catalogue-title"><div class="v2-catalogue-heading"><div><h2 id="v2-catalogue-title">Cabin collection</h2><p class="v2-simulation-note">${simulationNote()}</p><p>Four models. Four colors. The supplier's color names are missing from the product cards.</p></div><div class="v2-catalogue-controls">${labelToggle()}</div></div><p id="v2-color-key" class="v2-color-key" ${showColors ? '' : 'hidden'}>Color labels: ${c.products.map((p) => `<span><strong>${p.id}</strong> — ${p.color}</span>`).join(' · ')}</p><div id="v2-products" class="v2-products">${c.products.map(product).join('')}</div></section><section class="v2-evidence" aria-labelledby="v2-evidence-title"><h2 id="v2-evidence-title">Collection notes</h2><ul>${c.collectionClues.map((clue) => `<li>${clue}</li>`).join('')}</ul></section><section class="v2-evidence" aria-labelledby="v2-supplier-title"><p class="v2-eyebrow">MESSAGE FROM THE SUPPLIER</p><h2 id="v2-supplier-title">A detail about our references</h2><p>${c.supplierMessage}</p></section><details class="v2-hint"><summary>Need a logical starting point?</summary><p>${c.hint}</p></details></div><aside class="v2-basket" aria-labelledby="v2-basket-title"><h2 id="v2-basket-title">Your basket</h2>${basket()}<p id="v2-status" class="v2-status" role="status" aria-live="polite" aria-atomic="true"></p></aside></div></main>`;
  const cart = () =>
    `${header()}<main id="main" class="v2-workspace v2-narrow"><p class="v2-eyebrow">NORTHWOOD TRAVEL · YOUR BASKET</p><h1>Assign your suitcases</h1><p>${c.request}</p><section class="v2-evidence" aria-labelledby="v2-cart-title"><h2 id="v2-cart-title">Selected references</h2>${
      [...order]
        .map((id) => {
          const p = c.products.find((p) => p.id === id);
          return `<p><strong>${id}</strong> · ${p.shell} shell · ${p.wheels} wheels${showColors ? ' · ' + p.color : ''}</p>`;
        })
        .join('') || '<p>Your basket is empty.</p>'
    }</section>${order.size === 2 ? `<form id="v2-order">${c.tasks.map((t) => `<div class="v2-field"><label for="v2-${t.id}">${t.label} — ${t.color.toLowerCase()} suitcase (required)</label><select id="v2-${t.id}" name="${t.id}" required><option value="">Choose a reference</option>${[...order].map((id) => `<option value="${id}" ${assignments[t.id] === id ? 'selected' : ''}>${id}</option>`).join('')}</select></div>`).join('')}<p>Assign a different suitcase to each purpose. This is a workshop exercise; no purchase or payment is made.</p><button class="v2-primary" type="submit">Confirm order</button></form>` : '<p>Add exactly two different suitcases before assigning their purposes.</p>'}<a class="v2-back" href="#/vision2/test">← Return to catalogue and clues</a></main>`;
  const complete = () => {
    const success = isCorrect();
    return `${header()}<main id="main" class="v2-workspace v2-narrow"><p class="v2-eyebrow">VISION #2 · ORDER RESULT</p><div class="v2-result ${submitted ? (success ? 'v2-success' : 'v2-incorrect') : ''}"><h1>${!submitted ? 'No order submitted yet' : success ? 'The right suitcases, for the right purposes!' : 'This order does not match the request'}</h1><p>${!submitted ? 'Return to the catalogue to prepare your order.' : success ? 'Both references and their assigned purposes are correct.' : 'At least one reference or assigned purpose is incorrect. Review the collection notes and the supplier message, then try again.'}</p></div>${submitted ? `<h2>Your order</h2><dl class="v2-order-summary">${c.tasks.map((t) => `<div><dt>${t.label}</dt><dd>${esc(assignments[t.id])}</dd></div>`).join('')}</dl>` : ''}<p>Return to the facilitator when you finish. The built-in simulation is limited to the suitcase images in this exercise.</p><div class="v2-actions"><a class="v2-primary" href="#/vision2/test">${success ? 'Start a new test' : submitted ? 'Try again' : 'Return to catalogue'}</a><a href="#/">EXIT THE TEST</a></div></main>`;
  };
  window.A11Y_VISION2 = {
    intro,
    simulateColor: tritanopia,
    render: (stage) =>
      stage === 'cart'
        ? cart()
        : stage === 'complete'
          ? complete()
          : test() + (window.A11Y_VISION2_HELP?.render() || ''),
  };
  const status = (message) => {
    const el = document.querySelector('#v2-status');
    if (el) el.textContent = message;
  };
  const updateBasket = () => {
    document.querySelector('#v2-basket-content').outerHTML = basket();
    document.querySelector('[data-v2-count]').textContent = order.size;
    document.querySelector('#v2-products').innerHTML = c.products.map(product).join('');
  };
  document.addEventListener('click', (event) => {
    const start = event.target.closest('[data-v2-start]');
    if (start) {
      reset();
      return;
    }
    const add = event.target.closest('[data-v2-add]');
    if (add) {
      const id = add.dataset.v2Add;
      if (!c.products.some((p) => p.id === id)) return;
      if (order.size === 2) {
        status('Your basket already contains two suitcases. Remove one before adding another.');
        return;
      }
      order.add(id);
      submitted = false;
      updateBasket();
      // The clicked control is rebuilt; keep keyboard focus on the next useful control.
      document.querySelector(`[data-v2-remove="${id}"]`).focus();
      status(`${id} added. ${order.size} of 2 suitcases selected.`);
      return;
    }
    const remove = event.target.closest('[data-v2-remove]');
    if (remove) {
      const id = remove.dataset.v2Remove;
      order.delete(id);
      for (const t of c.tasks) if (assignments[t.id] === id) assignments[t.id] = '';
      submitted = false;
      updateBasket();
      document.querySelector(`[data-v2-add="${id}"]`).focus();
      status(`${id} removed. ${order.size} of 2 suitcases selected.`);
      return;
    }
    const toggle = event.target.closest('[data-v2-labels]');
    if (toggle) {
      showColors = !showColors;
      toggle.setAttribute('aria-pressed', String(showColors));
      toggle.textContent = (showColors ? 'Hide' : 'Show') + ' color labels';
      document.querySelector('#v2-color-key').hidden = !showColors;
      document.querySelectorAll('[data-v2-color]').forEach((el) => {
        el.hidden = !showColors;
      });
      for (const p of c.products) {
        document
          .querySelector(`#v2-${p.id}`)
          .closest('article')
          .querySelector('svg')
          .setAttribute(
            'aria-label',
            `${p.id} suitcase: ${p.shell.toLowerCase()} shell, ${p.wheels} wheels${showColors ? ', ' + p.color.toLowerCase() : ''}`,
          );
      }
      status(
        showColors
          ? 'Color labels are now visible above the catalogue and on each suitcase.'
          : 'Color labels are hidden.',
      );
    }
  });
  document.addEventListener('change', (event) => {
    if (!event.target.closest('#v2-order')) return;
    if (Object.hasOwn(assignments, event.target.name)) {
      assignments[event.target.name] = event.target.value;
      submitted = false;
    }
    document.querySelector('#v2-documents').setCustomValidity('');
  });
  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'v2-order') return;
    event.preventDefault();
    const form = event.target;
    for (const t of c.tasks) assignments[t.id] = form.elements.namedItem(t.id).value;
    if (order.size !== 2 || c.tasks.some((t) => !order.has(assignments[t.id]))) return;
    if (new Set(Object.values(assignments)).size !== c.tasks.length) {
      const el = form.elements.namedItem('documents');
      el.setCustomValidity('Choose a different suitcase for each purpose.');
      el.reportValidity();
      return;
    }
    submitted = true;
    location.hash = '/vision2/complete';
  });
})();
