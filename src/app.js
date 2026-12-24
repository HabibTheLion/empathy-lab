(function () {
  'use strict';
  const app = document.querySelector('#app');
  const experiences = window.A11Y_EXPERIENCES;
  const products = window.A11Y_PRODUCTS;
  const state = {
    optionsDurationChosen: false,
    optionsParticipantsOpen: false,
    departureMonth: '2027-06',
    departureDate: null,
    travelMotionPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    themeOpen: false,
    city: 'Paris',
    duration: 7,
    adults: 2,
    children: 0,
    babies: 0,
    error: 'This choice is not available in this prototype.',
    selectedColor: 1,
    productQuantity: 1,
    offer: 'MALDIVES — Atoll Meemu',
  };
  const icon = (name, cls = '') => {
    const paths = {
      hand: '<path d="M7 13V6a1.5 1.5 0 0 1 3 0v5-6a1.5 1.5 0 0 1 3 0v6-5a1.5 1.5 0 0 1 3 0v5-3a1.5 1.5 0 0 1 3 0v7c0 5-3.2 8-7.7 8H10c-2 0-3.7-.8-5-2.4L2 16a1.8 1.8 0 0 1 2.9-2.1L7 16"/>',
      ear: '<path d="M9 19a3 3 0 0 0 6 0c0-4.5 5-4.2 5-10a8 8 0 1 0-16 0"/><path d="M10 10a3 3 0 0 1 6 0c0 2.7-3 3.3-3 5.5"/>',
      eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.5"/>',
      scan: '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
      arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
      left: '<path d="m14 6-6 6 6 6"/>',
      right: '<path d="m10 6 6 6-6 6"/>',
      back: '<path d="m12 19-7-7 7-7M5 12h14"/>',
      plane: '<path d="m2 16 20-9-9 20-3-10-8-1Z"/>',
      bag: '<path d="M4 8h16l-1 13H5L4 8Zm5 0V6a3 3 0 0 1 6 0v2"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M20 14v6H4V4h6"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 7v5l3 2"/>',
      headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4v-6Zm13 0h3v6h-3v-6Z"/>',
      heart:
        '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
      home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3V10Z"/>',
    };
    return `<svg class="icon ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.info}</svg>`;
  };
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const go = (path) => {
    window.location.hash = path;
  };
  const labHeader = (dark = false) =>
    `<header class="lab-header ${dark ? 'lab-header--dark' : ''}"><a href="#/" class="brand" aria-label="A11y Empathy Lab, home"><span class="brand-icon" aria-hidden="true">a11y<span>.</span></span><span class="brand-text">Empathy <strong>Lab</strong></span></a><nav class="lab-nav" aria-label="Main navigation"><a href="#/">Experiences</a><a href="#/about">About the lab</a></nav><span class="edition-pill">FIGMA PROTOTYPE · WEB EDITION</span></header>`;
  const back = (href = '#/') =>
    `<a class="backlink" href="${href}">${icon('back')} Back ${href === '#/' ? 'to experiences' : 'to previous step'}</a>`;
  const notice = (txt) =>
    `<aside class="inline-notice" role="note">${icon('info')}<span>${txt}</span></aside>`;
  const foot = () =>
    `<footer class="site-footer"><span>A11y Empathy Lab</span><span>Web recreation of the original Figma prototype · Demonstration only</span></footer>`;
  // Match the prototype's reading order without changing the experience registry.
  const home = () => {
    const cards = [
      'motricity',
      'visual',
      'auditory',
      'challenge',
      'dyslexia',
      'vision2',
      'dyslexia-v2',
      'excom',
    ].map((id) => experiences.find((e) => e.id === id));
    return `<div class="home-shell"><main id="main" class="home-screen">
      <h1 class="home-sr-only">A11y Empathy Lab — choose an experience</h1>
      <div class="home-extension-row"><a class="home-extension" href="https://chromewebstore.google.com/detail/web-disability-simulator/olioanlbgbpmdlgjnnampnnlohigkjla?hl=en" target="_blank" rel="noopener noreferrer">Install Chrome Extension<span class="home-sr-only"> (opens in a new tab)</span></a></div>
      <nav class="home-grid" aria-label="Choose an experience">${cards
        .map(
          (
            e,
          ) => `<a class="home-card ${e.id === 'dyslexia' ? 'home-card--dyslexia' : e.id === 'alldyssim' ? 'home-card--alldyssim' : ''}" href="#/experience/${e.id}" aria-label="${esc(e.label)} — ${esc(e.topic)}">
        <img class="home-card-art" src="assets/home/${e.id === 'challenge' ? 'challenge' : e.icon}.svg" width="228" height="228" alt="">
        <span class="home-card-copy"><span class="home-card-eyebrow">USE CASE</span><span class="home-card-label">${esc(e.label)}</span></span>
      </a>`,
        )
        .join('')}</nav>
    </main></div>`;
  };
  // Shared large-card layout for the Visual and Challenge introduction frames.
  const largeIntro = (
    e,
  ) => `<div class="visual-shell"><main id="main" class="visual-screen ${e.id !== 'visual' ? `${e.id}-screen` : ''}" aria-labelledby="${e.id}-title">
    <a class="visual-back" href="#/" aria-label="Back to experiences"><img src="assets/home/back.svg?v=2" width="56" height="66" alt=""></a>
    <header class="visual-heading"><span>${esc(e.label)}</span><h1 id="${e.id}-title">${esc(e.topic)}</h1></header>
    <img class="visual-eye" src="assets/home/${e.art || 'eye'}.svg" width="228" height="228" alt="">
    <div class="visual-content">${e.sections.map((s) => `<section class="visual-section"><h2>${esc(s.label)}</h2>${s.items ? `<ul class="${s.listStyle === 'bullet' ? 'intro-bullet-list' : 'intro-dash-list'}">${s.items.map((text) => `<li>${esc(text)}</li>`).join('')}</ul>` : `<p>${esc(s.value)}</p>`}</section>`).join('')}</div>
    ${e.id === 'motricity' ? `<aside class="motricity-fact">${esc(e.fact)}</aside>` : ''}
    <a class="visual-start" href="${esc(e.internal || e.external)}"${e.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(e.button)}${e.external ? '<span class="home-sr-only"> (opens in a new tab)</span>' : ''}</a>
  </main></div>`;
  const auditoryIntro = (e) => {
    const p = e.presentation;
    const continuation = (item) =>
      item.continuation
        ? `<span class="auditory-continuation">${item.href ? `<a href="${esc(item.href)}">${esc(item.continuation)}</a>` : esc(item.continuation)}</span>`
        : '';
    return `<div class="visual-shell"><main id="main" class="visual-screen auditory-screen" aria-labelledby="auditory-title">
      <a class="visual-back" href="#/" aria-label="Back to experiences"><img src="assets/home/back.svg?v=2" width="56" height="66" alt=""></a>
      <header class="visual-heading"><span>${esc(p.displayLabel)}</span><h1 id="auditory-title">${esc(e.topic)}</h1></header>
      <img class="visual-eye" src="assets/home/ear.svg" width="228" height="228" alt="">
      <div class="auditory-content">
        <section class="auditory-section"><h2>${esc(e.sections[0].label)}</h2><ul class="auditory-list">${p.symptoms.map((item) => `<li><span class="auditory-bullet">${esc(item.text)}</span>${continuation(item)}</li>`).join('')}</ul>
          <p><strong>${esc(p.appearanceLabel)}</strong></p><ul class="auditory-appearance">${p.appearance.map((text) => `<li><span aria-hidden="true">⟶ </span>${esc(text)}</li>`).join('')}</ul>
        </section>
        <section class="auditory-section"><h2>${esc(e.sections[1].label)}</h2><ul class="auditory-list">${p.people.map((item) => `<li><span class="auditory-bullet"><a href="${esc(item.href)}">${esc(item.label)}</a> ${esc(item.text)}</span>${item.continuation ? `<span class="auditory-continuation">${esc(item.continuation)}</span>` : ''}</li>`).join('')}</ul></section>
        <section class="auditory-section"><h2>${esc(e.sections[2].label)}</h2><p>${esc(e.sections[2].value)}</p></section>
      </div>
      <a class="visual-start auditory-start" href="${esc(e.external)}" target="_blank" rel="noopener noreferrer" aria-describedby="auditory-instruction">${esc(e.button)}<span class="home-sr-only"> (opens in a new tab)</span></a>
      <p class="auditory-instruction" id="auditory-instruction">${esc(p.instruction)}</p>
    </main></div>`;
  };
  const intro = (e) =>
    `${labHeader(true)}<main id="main" class="intro-wrap">${back()}<section class="intro-panel"><div class="intro-heading"><span>USE CASE / ${e.label}</span><h1>${e.topic}</h1><p>${e.summary}</p></div><div class="intro-content"><div class="intro-sections">${e.sections.map((s) => `<section class="intro-section"><h2>${esc(s.label)}</h2><p>${esc(s.value)}</p></section>`).join('')}</div><aside class="intro-aside"><div class="intro-icon">${icon(e.icon)}</div><p>${esc(e.fact)}</p><small>Original Figma frame ${e.frame}</small></aside></div><div class="intro-action">${e.internal ? `<a class="primary-white" href="${e.internal}">${e.button} ${icon('arrow')}</a>` : `<a class="primary-white" href="${esc(e.external)}" target="_blank" rel="noopener noreferrer">${e.button} ${icon('external')}</a>`}<span>${e.external ? 'Opens an external experience; access may be restricted.' : 'Interactive website demo · You can exit at any time.'}</span></div></section>${e.id === 'auditory' ? notice('The original auditory scenario is a SharePoint-hosted video. The planned form is not included in this Figma file.') : e.id === 'challenge' ? notice('The immersive experience is hosted on Kuula. It may require an internet connection.') : ''}</main>${foot()}`;
  const travelHeader = (current = '') =>
    `<div class="travel-shell"><div class="travel-experience-strip"><a href="#/experience/motricity">${icon('back')} Exit simulation</a><span>PARKINSON · TRAVEL BOOKING DEMO</span></div><header class="travel-header"><a class="travel-logo" href="#/travel">FLY<span>EVASION</span><small>le voyage autrement</small></a><nav class="travel-nav" aria-label="Travel navigation"><a href="#/travel">All offers</a><a href="#/travel/romantic" ${current === 'romantic' ? 'aria-current="page"' : ''}>Romantic</a><a href="#/travel/flexible">100% flexible</a></nav><a class="travel-help" href="#/travel/error">Need help?</a></header>`;
  const travelEnd = '</div>';
  const travelFoot = () =>
    `<div class="travel-footer"><b>FLYEVASION</b><span>Concept travel storefront reconstructed from Figma · No actual bookings or payments</span></div>`;
  const travelBanner = () =>
    `<a class="th-banner" href="#/travel/error" data-action="travel-cruise" aria-label="Promotional offer"><img class="th-banner-image" src="${state.travelMotionPaused ? 'assets/travel/banner.png' : 'assets/travel/banner.gif'}" width="900" height="120" alt="Pom Discounter — commandez vos articles sur le site et payez en plusieurs fois."></a>`;
  const travelSiteHeader = (backHref = '', backLabel = 'Back to offers') =>
    `<header class="th-header ${backHref ? 'th-header--back' : ''}">${backHref ? `<a class="th-back" href="${esc(backHref)}" aria-label="${esc(backLabel)}">${icon('left')}</a>` : ''}<a href="#/travel" class="th-logo" aria-label="FLYEVASION home"><img src="assets/travel/logo.svg" width="229" height="32" alt=""></a><img class="th-avatar" src="assets/travel/avatar.png" width="64" height="64" alt=""><a class="th-exit" href="#/experience/motricity" aria-label="Exit simulation">${icon('close')}</a></header>`;
  const travelSiteFooter =
    () => `<footer class="th-footer"><div class="th-footer-inner"><div class="th-benefits">${['Exceptional trips', 'Exquisite discounts', 'Experts at your service', '100% secure payment'].map((text, i) => `<div><img src="assets/travel/benefit-${i + 1}.webp" width="84" height="81" alt=""><p>${text}</p>${i === 3 ? '<img class="th-payments" src="assets/travel/payments.webp" width="385" height="60" alt="Visa, Mastercard, American Express, payment in two or four instalments">' : ''}</div>`).join('')}</div>
      <div class="th-footer-columns"><div class="th-social"><h2>FOLLOW US</h2><span aria-label="Facebook and Instagram">f&nbsp; ◎</span></div><div class="th-legal"><p>AIR FRANCE</p><p>AIR FRANCE COLLECTION REVIEW</p><p>GTC</p><p>LEGAL NOTICE</p><p>PRIVACY POLICY</p><p>CONFIGURE COOKIES</p><img src="assets/travel/certifications.webp" width="195" height="93" alt="Atout France certification"></div><div class="th-help"><p>HELP AND CONTACT</p><p>OUR ENGAGEMENTS</p><p>BEST PRICE GUARANTEE</p></div><div class="th-contact"><h2>CONTACT US</h2><strong>01 70 99 99 52</strong><p>Monday to Friday from 10 a.m. to 8 p.m.<br>and Saturday, Sunday from 10 a.m. to 6 p.m.<br>(Price of a local call)</p><hr><p>From abroad and DROM-COM</p><strong>+33 1 70 99 99 52</strong><p>(Price of an international call)</p></div></div></div></footer>`;
  const travelFilters = (
    active = false,
  ) => `<div class="th-filters"><form class="th-search" id="travel-search" role="search"><label class="home-sr-only" for="travel-query">Search trips</label><input id="travel-query" name="query" type="search" required autocomplete="off"><button type="submit" aria-label="Search trips"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"></circle><path d="m15 15 7 7"></path></svg></button></form>
        <div class="th-filter-row"><button type="button" class="th-filter" data-action="travel-unavailable">DESTINATION<span aria-hidden="true">⌄</span></button>${active ? `<a class="th-filter tr-active-theme" href="#/travel" aria-label="Remove Romantic theme">ROMANTIC<span aria-hidden="true">×</span></a>` : `<div class="th-theme"><button type="button" class="th-filter" id="theme-toggle" aria-expanded="${state.themeOpen}" aria-controls="theme-options" data-action="toggle-theme">THEME<span aria-hidden="true">⌄</span></button><nav class="th-themes" id="theme-options" aria-label="Travel themes" ${state.themeOpen ? '' : 'hidden'}>${window.A11Y_TRAVEL_THEMES.map((t) => (t.href ? `<a href="${t.href}"><span>${esc(t.label)}</span><span>(${t.count})</span></a>` : `<button type="button" data-action="error-theme"><span>${esc(t.label)}</span><span>(${t.count})</span></button>`)).join('')}</nav></div>`}<button type="button" class="th-filter" data-action="travel-unavailable">CALENDAR<span aria-hidden="true">⌄</span></button></div>
      </div>`;
  const travelHome = () => `<div class="th-page">
    ${travelSiteHeader()}
    <main id="main" class="th-main"><h1 class="home-sr-only">FLYEVASION — find your next trip</h1>
      ${travelBanner()}
      ${travelFilters()}
      <img class="th-globe" src="assets/travel/globe.png" width="296" height="296" alt="Globe with an airplane">
      <div class="th-bottom-banner">${travelBanner()}<button type="button" class="th-motion" data-action="travel-motion" aria-pressed="${state.travelMotionPaused}">${state.travelMotionPaused ? 'Play banners' : 'Pause banners'}</button></div>
    </main>
    ${travelSiteFooter()}
  </div>`;
  const travelRomantic = () => `<div class="th-page tr-page">${travelSiteHeader()}
    <main id="main" class="th-main tr-main"><h1 class="home-sr-only">Romantic — FLYEVASION travel offers</h1>
      <div class="tr-promos">${travelBanner()}<p lang="fr">2 ventes en cours</p>${travelBanner()}</div>
      ${travelFilters(true)}
      <div class="tr-offers">${window.A11Y_TRAVEL_OFFERS.map(
        (
          o,
          i,
        ) => `<article class="tr-card">${i === 0 ? '<div class="tr-offer-media">' : `<a href="#/travel/error" aria-label="${esc(o.country + ' - ' + o.place)} — offer image and price">`}
        <div class="tr-photo"><img src="assets/${o.image}" width="905" height="432" alt="${esc(o.alt)}"><span class="tr-time" lang="fr"><span aria-hidden="true">ϟ</span><strong>2h</strong> restants</span></div>
        <div class="tr-pricing" id="tr-offer-${i}-price"><p><span lang="fr">Dès</span> <strong>${esc(o.price)} €</strong><b>/pers</b></p><p>For 5 nights hotel<br>Optional flight</p></div>
        ${i === 0 ? '</div>' : '</a>'}<div class="tr-description">${i === 0 ? '<div class="tr-offer-copy">' : `<a class="tr-offer-copy" href="#/travel/error" aria-labelledby="tr-offer-${i}-title" aria-describedby="tr-offer-${i}-hotel tr-offer-${i}-features">`}<h2 id="tr-offer-${i}-title"><strong>${esc(o.country)}</strong> - ${esc(o.place)}</h2><p id="tr-offer-${i}-hotel">${esc(o.hotel)}</p><ul id="tr-offer-${i}-features" aria-label="Offer features">${o.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${i === 0 ? '</div>' : '</a>'}${i === 0 ? `<a class="tr-card-arrow" href="#/travel/choose" data-action="choose-offer" data-offer="${esc(o.country + ' — ' + o.place)}" aria-label="Choose the Maldives stay">${icon('right')}</a>` : ''}</div>
      </article>`,
      ).join('')}</div>
      <button type="button" class="th-motion tr-motion" data-action="travel-motion" aria-pressed="${state.travelMotionPaused}">${state.travelMotionPaused ? 'Play banners' : 'Pause banners'}</button>
    </main>${travelSiteFooter()}</div>`;
  const travelDeparturePanel =
    () => `<aside class="tc-sidebar" aria-label="Choose your departure"><div class="tc-booking" lang="fr"><div class="tc-transport"><span aria-hidden="true">›</span><strong>Avec transport</strong>${icon('plane')}<span class="tc-flying-blue">FLYING<br>BLUE<br>FOR ME</span><span class="tc-modifier">modifier</span></div>
        <section class="tc-departure"><h2><span aria-hidden="true">⌄</span> Ville de départ</h2><nav class="tc-city-list" aria-label="Villes de départ">${window.A11Y_TRAVEL_DEPARTURES.map((c) => `<a href="${c.city === 'Paris' ? '#/travel/options' : '#/travel/error'}" data-action="departure" data-city="${esc(c.city)}">${esc(c.label)}</a>`).join('')}</nav><a class="tc-ad" href="#/travel/error" data-action="travel-unavailable" aria-label="Offre publicitaire"><img src="${state.travelMotionPaused ? 'assets/travel/choose-ad.png' : 'assets/travel/choose-ad.gif'}" data-motion-src="assets/travel/choose-ad.gif" data-motion-still="assets/travel/choose-ad.png" width="990" height="250" alt="Découvrez nos bons plans"></a><button class="tc-more" type="button" data-action="travel-unavailable">Voir plus de villes de départ <span aria-hidden="true">⌄</span></button></section>
        <button class="tc-pending" type="button" disabled><span aria-hidden="true">›</span> Durée et date de départ</button><button class="tc-pending" type="button" disabled><span aria-hidden="true">›</span> Participants</button><div class="tc-quote"><button type="button" disabled>CALCULER LE DEVIS</button></div>
      </div></aside>`;
  const travelCalendar = () => `<section class="to-calendar" aria-label="Choose departure date">
    <nav class="to-month-nav" aria-label="Departure months"><button type="button" class="to-month-arrow" data-action="departure-month-step" data-step="-1" aria-label="Previous month" ${state.departureMonth === '2027-04' ? 'disabled' : ''}>‹</button><div class="to-months">${window.A11Y_TRAVEL_MONTHS.map((m) => `<button type="button" data-action="departure-month" data-month="${m.id}" aria-pressed="${state.departureMonth === m.id}" aria-label="${m.label} ${m.year}"><strong>${m.label}</strong><span>${m.year}</span></button>`).join('')}</div><button type="button" class="to-month-arrow" data-action="departure-month-step" data-step="1" aria-label="Next month" ${state.departureMonth === '2027-08' ? 'disabled' : ''}>›</button></nav>
    <div class="to-dates" role="group" aria-label="Available departures" tabindex="0">${state.departureMonth === '2027-06' ? window.A11Y_TRAVEL_DATES.map((d) => `<button type="button" class="to-date ${state.departureDate === d.id ? 'is-selected' : ''}" data-action="departure-date" data-date="${d.id}" aria-pressed="${state.departureDate === d.id}" aria-label="${d.weekday} ${d.day} June 2027, ${d.price} euros per person, return ${d.returnDate}${d.best ? ', best rate' : ''}"><span class="to-date-day"><span>${d.weekday.toUpperCase()}</span><strong>${d.day}</strong><span>JUNE</span></span><span class="to-date-detail"><strong>${d.price.toLocaleString('fr-FR')} € <small>/pers</small></strong><span>Return on <b>${d.returnDate}</b></span></span>${d.best ? '<span class="to-best">Best rate</span>' : ''}</button>`).join('') : '<p class="to-no-dates" role="status">No departures are listed for this month in the prototype.</p>'}</div><p class="to-price-note"><span aria-hidden="true">ⓘ</span> Price offered in All Inclusive formula</p>
  </section>`;
  const travelDurationPanel = (
    showCalendar = true,
  ) => `<aside class="tc-sidebar to-sidebar" aria-label="Configure your stay"><div class="tc-booking">
    <div class="tc-transport"><span aria-hidden="true">›</span><strong>With transportation</strong>${icon('plane')}<span class="tc-flying-blue">FLYING<br>BLUE<br>FOR ME</span><span class="tc-modifier">edit</span></div>
    <div class="to-departure"><span aria-hidden="true">›</span><strong>From ${esc(state.city)}</strong><a href="#/travel/choose">edit<span class="home-sr-only"> departure city</span></a></div>
    ${state.departureDate ? `<div class="to-duration-summary"><span aria-hidden="true">›</span><strong>${state.duration} nights</strong><button type="button" data-action="edit-stay-duration" aria-label="Edit duration and departure date">edit</button></div>` : `    <section class="to-durations" aria-labelledby="to-duration-title"><h2 id="to-duration-title"><span aria-hidden="true">⌄</span> Duration and departure date</h2><div class="to-night-grid" role="group" aria-label="Choose stay duration">${window.A11Y_TRAVEL_DURATIONS.map((o) => `<button type="button" class="to-night ${showCalendar && state.optionsDurationChosen && state.duration === o.nights ? 'is-selected' : ''}" data-action="nights" data-nights="${o.nights}" aria-pressed="${showCalendar && state.optionsDurationChosen && state.duration === o.nights}"><strong>${o.nights} nights</strong><span lang="fr">Dès</span><span class="to-night-price">${o.price.toLocaleString('fr-FR')} €<small>/pers</small></span></button>`).join('')}</div>${showCalendar ? travelCalendar() : ''}${showCalendar ? `<details class="to-extra"><summary>More durations</summary><button type="button" data-action="nights" data-nights="15" aria-pressed="${state.duration === 15}">15 nights</button></details>` : ''}</section>`}
    <section class="to-participants ${state.departureDate ? 'to-participants-ready' : ''}"><h2><button type="button" class="tc-pending to-participants-toggle" data-action="toggle-participants" aria-expanded="${showCalendar && state.optionsParticipantsOpen}" aria-controls="to-travellers" ${showCalendar && state.departureDate ? '' : 'disabled'}><span aria-hidden="true">${showCalendar && state.optionsParticipantsOpen ? '⌄' : '›'}</span> Participants</button></h2>
      <div class="to-travellers" id="to-travellers" ${showCalendar && state.optionsParticipantsOpen ? '' : 'hidden'}>${[
        ['adults', 'Adults', '18 years and over on the date of return', 'adult', 1],
        ['children', 'Children', 'from 2 to 17 years old on the date of return', 'child', 0],
        ['babies', 'Babies', 'Under 2 years on the date of return', 'baby', 0],
      ]
        .map(
          ([key, label, age, singular, minimum]) =>
            `<div class="to-counter"><div><strong>${label}:</strong><small>(${age})</small></div><button type="button" data-action="decrease-${key}" aria-label="Remove ${singular}" ${state[key] === minimum ? 'disabled' : ''}>−</button><output aria-live="polite" aria-label="${label}">${state[key]}</output><button type="button" data-action="increase-${key}" aria-label="Add ${singular}" ${state[key] === 9 ? 'disabled' : ''}>+</button></div>`,
        )
        .join('')}
      </div>
    </section>${state.departureDate ? '<div class="to-estimate"><p><strong>€4,399</strong> /person *</p><small>* Estimated price based on 2 adults in a double room</small></div>' : ''}<div class="tc-quote to-quote"><button type="button" data-nav="#/travel/review" ${showCalendar && state.departureDate ? '' : 'disabled'}>${state.departureDate ? 'PROCEED TO ORDER' : 'CALCULATE THE QUOTE'}</button></div>
    <a class="tc-ad to-ad" href="#/travel/error" data-action="travel-unavailable" aria-label="Promotional offer"><img src="${state.travelMotionPaused ? 'assets/travel/choose-ad.png' : 'assets/travel/choose-ad.gif'}" data-motion-src="assets/travel/choose-ad.gif" data-motion-still="assets/travel/choose-ad.png" width="990" height="250" alt="Découvrez nos bons plans"></a>
  </div></aside>`;
  const travelStay = (
    stage = 'departure',
  ) => `<div class="th-page tc-page ${stage !== 'departure' ? 'to-page' : ''} ${stage === 'choice' ? 'to-choice-page' : ''}">${travelSiteHeader(stage !== 'departure' ? '#/travel/choose' : '#/travel/romantic', stage !== 'departure' ? 'Back to departure' : 'Back to offers')}
    <main id="main" class="tc-main">
      <div class="tc-hero"><img class="tc-hero-photo" src="assets/asset-77.png" width="2608" height="834" alt="Overwater bungalows at Cinnamon Hakuraa Huraa in the Maldives"><div class="tc-photo-actions"><button type="button" data-action="stay-gallery" aria-label="In images, in pictures" title="In images, in pictures"><span aria-hidden="true">▧</span> In images, in pictures</button><button type="button" data-action="stay-share"><span aria-hidden="true">↗</span> To share</button></div><p class="tc-countdown" lang="fr"><span aria-hidden="true">ϟ</span> <strong>2h</strong> restants</p></div>
      <div class="tc-layout"><div class="tc-details"><header class="tc-stay-heading"><h1><strong>MALDIVES</strong> - Atoll Meemu</h1><p>Cinnamon Hakuraa Huraa 4*</p><p class="tc-reviews"><img src="assets/travel/review-owl.webp" width="42" height="30" alt=""><span role="img" aria-label="Rated four and a half out of five">●●●●◐</span><span>2340 reviews</span></p><ul class="tc-tags" aria-label="Offer features"><li>ALL INCLUSIVE</li><li>WHITE SAND BEACH</li></ul></header>
        <section class="tc-inclusions"><h2>The offer negotiated for you</h2><ul>${window.A11Y_TRAVEL_INCLUSIONS.map(([type, text]) => `<li><span class="tc-benefit-icon" aria-hidden="true">${type === 'plus' ? '+' : `<img src="assets/travel/inclusion-${type}.webp" width="46" height="44" alt="">`}</span><span>${esc(text)}</span></li>`).join('')}</ul><p class="tc-customization"><span aria-hidden="true">♧</span> Customization possible in the Options step.</p></section>
        <a class="tc-cruise" href="#/travel/error" data-action="travel-cruise"><div><img src="${state.travelMotionPaused ? 'assets/travel/cruise.png' : 'assets/travel/cruise.gif'}" data-motion-src="assets/travel/cruise.gif" data-motion-still="assets/travel/cruise.png" width="350" height="350" alt="" loading="lazy"></div><span lang="fr">Envie d’une croisière ?</span></a>
        ${stage === 'duration' && !state.departureDate ? '<p class="to-workshop-stop" lang="fr">ARRET ICI</p>' : ''}
      </div>
      ${stage === 'departure' ? travelDeparturePanel() : travelDurationPanel(stage === 'duration')}</div>
      <button type="button" class="th-motion tc-motion" data-action="travel-motion" data-motion-label="animations" aria-pressed="${state.travelMotionPaused}">${state.travelMotionPaused ? 'Play animations' : 'Pause animations'}</button>
      <p class="tc-status" role="status" aria-live="polite"></p>
      <dialog class="tc-gallery" aria-labelledby="tc-gallery-title"><h2 id="tc-gallery-title">Cinnamon Hakuraa Huraa — pictures</h2><button type="button" class="tc-gallery-close" data-action="stay-gallery-close" aria-label="Close pictures">×</button><img src="assets/asset-77.png" width="2608" height="834" alt="Panoramic view of the overwater bungalows"></dialog>
    </main>${travelSiteFooter()}</div>`;
  const travelChoose = () => travelStay();
  const travelDeparture = () => travelStay();
  const travelOptions = () => travelStay(state.optionsDurationChosen ? 'duration' : 'choice');
  const travelReview = () =>
    `<main id="main" class="tv-confirmation" lang="en" aria-labelledby="tv-confirmation-title"><div class="tv-celebration" aria-hidden="true"><img src="assets/travel/confetti.svg" alt=""><img src="assets/travel/confetti.svg" alt=""></div><img class="tv-window" src="assets/travel/confirmation-window.png" width="446" height="612" alt="View of an aircraft wing through a window"><h1 id="tv-confirmation-title">Your booking is confirmed.</h1><p>Mr. Masquelier, we wish you and your wife a wonderful stay in the Maldives.</p><a class="tv-exit" href="#/">EXIT THE TEST</a><span class="home-sr-only">End of the learning simulation. No real booking has been made.</span></main>`;
  const travelSuccess = () =>
    `${travelHeader()}<main id="main" class="completion"><div class="completion-icon">${icon('check')}</div><span class="eyebrow">END OF USER TEST</span><h1>Experience complete!</h1><p>You've reached the end of the travel booking simulation.</p><div class="completion-detail"><b>${esc(state.offer)}</b><span>${state.duration} nights · from ${state.city}</span><small>This is not a real booking confirmation.</small></div><div class="button-row button-row--center"><a class="button-outline" href="#/travel">Restart simulation</a><a class="travel-red as-link" href="#/">All experiences ${icon('arrow')}</a></div></main>${travelFoot()}${travelEnd}`;
  const travelError = () =>
    `<main id="main" class="te-error" lang="en" aria-labelledby="te-title"><img src="assets/travel/error-mario.png" width="394" height="244" alt="" class="te-mario"><h1 id="te-title">Oops...<br>Wrong page :)</h1><a class="te-return" href="#/travel">BACK TO THE TEST</a></main>`;
  const travelFlexible = () =>
    `${travelHeader()}<main id="main" class="completion"><span class="eyebrow">PLAN WITH FREEDOM</span><h1>100% flexible</h1><p>The original Figma includes a secondary page about flexible travel dates.</p><a href="#/travel" class="travel-red as-link">Back to offers ${icon('arrow')}</a></main>${travelFoot()}${travelEnd}`;
  const shopHeader = () =>
    `<div class="shop-shell"><div class="shop-experience-strip"><a href="#/experience/visual">${icon('back')} Exit simulation</a><span>COLOR BLINDNESS · SHOPPING DEMO</span></div><header class="shop-header"><a href="#/shop" class="shop-logo">Dalti<span>Shop</span></a><nav aria-label="Shop navigation"><a href="#/shop">Discover</a><a href="#/shop">Women</a><a href="#/shop">Clothing</a><a href="#/shop">Accessories</a></nav><span class="shop-mini">Figma e-commerce prototype</span></header>`;
  const shopEnd = '</div>';
  const catalogCard = (p) => {
    const [major, minor] = p.price.split(',');
    const content = `<img class="dalti-product-photo" src="${p.image || `assets/catalog/product-${String(p.id).padStart(2, '0')}.webp`}" width="220" height="220" alt="${esc(p.alt)}">
      <div class="dalti-product-info"><h2 title="${esc(p.title)}">${p.sale ? '<span class="dalti-sale">SALE</span> ' : ''}${esc(p.title)}</h2>
      <p class="dalti-price"><strong>${major}</strong><span>, ${minor} €</span></p>
      ${p.oldPrice ? `<p class="dalti-discount"><s>€${p.oldPrice}</s> - ${p.discount} %</p>` : ''}
      ${p.welcome ? '<p class="dalti-offer">Welcome offer</p>' : ''}
      <p class="dalti-offer">€ 2 offered from € 25 of purchase</p>
      <p class="dalti-rating">${p.sold} sold <span aria-label="Rated ${p.rating} out of 5"><span class="dalti-star" aria-hidden="true">★</span>${p.rating}</span></p>
      <p>Free delivery${p.returns ? '<br>Free return' : ''}</p>
      <span class="dalti-store">${esc(p.store)}</span></div>`;
    return `<article class="dalti-product">${p.href ? `<a class="dalti-product-link" href="${p.href}" aria-label="View product: ${esc(p.title)}">${content}</a>` : content}</article>`;
  };
  const shop = () => `<div class="dalti-page"><header class="dalti-header">
    <a class="dalti-brand" href="#/shop" aria-label="DaltiShop catalogue"><img src="assets/catalog/logo.svg" width="190" height="69" alt="DaltiShop"></a>
    <span class="dalti-menu" aria-hidden="true">${icon('menu')}<span>⌄</span></span>
    <div class="dalti-search"><span>Sweater Women</span><span class="dalti-search-art" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/></svg></span></div>
    <span class="dalti-basket" role="img" aria-label="Basket: 0 items"><svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 6 5 1 4 18h16l5-14H10"/><circle cx="15" cy="31" r="2"/><circle cx="27" cy="31" r="2"/></svg><span>0</span></span>
    <a class="dalti-exit" href="#/" aria-label="Exit simulation and return to experiences">${icon('close')}</a>
    </header><main id="main" class="dalti-body"><h1 class="home-sr-only">DaltiShop — Women's sweater catalogue</h1>
    <div class="dalti-listing"><p class="dalti-category">All categories › <strong>"Green Knitted Sweater"</strong></p>
      <div class="dalti-filters" aria-label="Filter settings shown in the prototype"><span>Price :</span><span class="dalti-price-field">min</span><span>-</span><span class="dalti-price-field">max</span><span class="dalti-delivery-field">Delivery from <span aria-hidden="true">⌄</span></span>
      ${['SALE', 'Order & Save', 'MORE', 'Free delivery'].map((label) => `<span class="dalti-filter"><span class="dalti-checkbox" aria-hidden="true"></span>${esc(label)}</span>`).join('')}
      <span class="dalti-filter"><span class="dalti-checkbox" aria-hidden="true"></span><span class="dalti-stars" aria-label="4 stars">★★★★<span aria-hidden="true">★</span></span> or more</span></div>
      <div class="dalti-sort-row"><span>Sort by:</span><span class="dalti-sort"><strong>Relevance</strong><span>Orders</span><span>Price ↕</span></span><span class="dalti-ad-note"><span aria-hidden="true">ⓘ</span> Ads can influence sorting, see how we organize your searches here.</span><span class="dalti-view" aria-hidden="true">ⓘSee : <span>▦</span> ☰</span></div>
      <section class="dalti-grid" aria-label="Sweater catalogue">${window.A11Y_CATALOG.map(catalogCard).join('')}</section>
      <div class="dalti-previews" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<img src="assets/catalog/preview-${n}.webp" width="220" height="137" alt="">`).join('')}</div>
    </div><img class="dalti-side-rail" src="assets/catalog/side-rail.webp" width="41" height="892" alt="" aria-hidden="true">
    </main></div>`;
  const shopProduct = (n) => {
    n = Math.min(8, Math.max(1, Number(n) || 1));
    const p = window.A11Y_PRODUCT_PAGE;
    return `<div class="pp-page"><header class="pp-header">
      <a class="pp-brand" href="#/shop" aria-label="DaltiShop catalogue"><img src="assets/catalog/logo.svg" width="190" height="69" alt="DaltiShop"></a>
      <div class="pp-vendor"><strong>${esc(p.store)} <span aria-hidden="true">⌄</span></strong><span><b>${p.feedback}</b> Positive Feedback</span></div>
      <div class="pp-follow"><span>+ Follow</span><span><b>${p.followers}</b> Followers</span></div>
      <div class="pp-search"><span>I look for…</span><span>on DaltiShop</span><span>In this store</span></div>
      <a class="pp-exit" href="#/" aria-label="Exit simulation and return to experiences">${icon('close')}</a>
    </header><nav class="pp-store-nav" aria-label="Store navigation"><a href="#/shop">Home page</a><span>Categories <span aria-hidden="true">⌄</span></span><span>Promo from 11.11</span><span>Bestsellers</span><span>News</span><span>Seller Rating</span></nav>
    <main id="main" class="pp-main">
      <section class="pp-photos" aria-label="Product photographs"><img class="pp-main-photo" src="assets/product/variant-${n}.webp" width="900" height="900" alt="Woman wearing the selected knitted sweater, variant ${n}">
      <div class="pp-gallery" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((i) => `<img src="assets/product/gallery-${i}.webp" width="108" height="108" alt="">`).join('')}</div></section>
      <section class="pp-info" aria-labelledby="pp-title"><h1 id="pp-title">${esc(p.title)}</h1>
        <p class="pp-bonus"><span aria-hidden="true">✦</span> ${p.bonus}</p><p class="pp-orders">3 Commands</p>
        <div class="pp-pricing"><p class="pp-price"><strong>€ ${p.price}</strong><s>€ ${p.oldPrice}</s><span>-${p.discount}%</span></p>
        <p class="pp-tax">All taxes included price</p><p class="pp-coupon"><span>${p.coupon}</span> <span>Get coupons</span></p></div>
        <nav class="pp-variants" aria-label="Choose a product variant">${products.map((v) => `<a href="#/shop/pull/${v.number}" aria-label="View product variant ${v.number}" ${v.number === n ? 'aria-current="page"' : ''}><img src="assets/product/variant-${v.number}.webp" width="900" height="900" alt=""></a>`).join('')}</nav>
        <div class="pp-size"><p>Size : <span>One size</span></p><div><span class="pp-size-option">Unique size</span><span class="pp-guide"><span aria-hidden="true">▥</span> Size guide</span></div></div>
        <div class="pp-quantity"><p id="pp-quantity-label">Quantity :</p><div class="pp-quantity-row"><div class="pp-counter" role="group" aria-labelledby="pp-quantity-label"><button type="button" data-action="product-decrease" aria-label="Decrease quantity" ${state.productQuantity === 1 ? 'disabled' : ''}>−</button><output id="pp-quantity" aria-live="polite" aria-atomic="true">${state.productQuantity}</output><button type="button" data-action="product-increase" aria-label="Increase quantity" ${state.productQuantity === p.available ? 'disabled' : ''}>+</button></div><span class="pp-stock">Additional Take advantage of an additional -2% from 2 units purchased<br>${p.available} units available</span></div></div>
        <p class="pp-delivery">Delivered to <span aria-hidden="true">⌖</span> <span>France</span></p>
      </section>
      <aside class="pp-recommendations" aria-label="Recommended products"><h2>recommended for<br>you</h2>${p.recommendations.map((r, i) => `<figure><img src="assets/product/${r.image}" width="268" height="268" alt="Recommended sweater ${i + 1}"><figcaption>€${r.price}</figcaption></figure>`).join('')}</aside>
    </main>
    <details class="pp-session"><summary>Continue the experience</summary><nav aria-label="Experience controls"><a href="#/shop">Back to catalogue</a><a href="#/shop/pull/${n === 1 ? 8 : n - 1}">${icon('left')} Previous</a><a href="#/shop/pull/${n === 8 ? 1 : n + 1}">Next ${icon('right')}</a><button type="button" data-action="product-finish">Finish experience</button></nav></details></div>`;
  };
  const shopComplete = () =>
    `${shopHeader()}<main id="main" class="completion shop-completion"><div class="completion-icon">${icon('check')}</div><span class="eyebrow">END OF USER TEST</span><h1>You've explored the product variants.</h1><p>Notice how difficult it can be to distinguish products when interfaces rely on color alone. Text labels, shape and clear selection states can help.</p><div class="button-row button-row--center"><a class="button-outline" href="#/shop/pull/1">Explore again</a><a class="shop-primary as-link" href="#/">All experiences ${icon('arrow')}</a></div></main>${shopEnd}`;
  const about = () =>
    `${labHeader()}<main id="main" class="about-wrap">${back()}<p class="eyebrow">ABOUT THE PROJECT</p><h1>Empathy is a starting point.<br><span>Accessibility is the goal.</span></h1><p>A11y Empathy Lab is a collection of guided experiences about digital barriers. This website reproduces the main flows of the original Figma design: a travel booking scenario, a product catalog, an auditory video link and an immersive visual challenge.</p><div class="about-grid"><article><h2>From Figma to web</h2><p>Original layouts, wording, image assets and navigation informed this implementation. Some interactive states were rebuilt as semantic HTML controls.</p></article><article><h2>What's not included</h2><p>There is no real booking or payment backend, no live disability simulation engine, and no authoring Studio. External experiences still open on their original platforms.</p></article><article><h2>A note on simulation</h2><p>These activities cannot reproduce the diversity of disabled people's actual experiences. They should be accompanied by lived-experience perspectives and accessible alternatives.</p></article></div></main>${foot()}`;
  const notFound = () =>
    `${labHeader()}<main id="main" class="completion"><h1>Page not found</h1><p>This route isn't part of the original experience.</p><a class="button-outline" href="#/">Return to experiences</a></main>${foot()}`;
  function render() {
    const raw = decodeURI(window.location.hash.slice(1) || '/');
    const parts = raw.split('/').filter(Boolean);
    let html;
    if (!parts.length) html = home();
    else if (parts[0] === 'experience') {
      const e = experiences.find((x) => x.id === parts[1]);
      html = e
        ? window.A11Y_VIDEO_INTROS?.[e.id]
          ? window.A11Y_VIDEO_INTROS[e.id]()
          : e.id === 'excom'
            ? window.A11Y_EXCOM.intro()
            : e.id === 'dyslexia-v2'
              ? window.A11Y_DYSLEXIAV2.intro()
              : e.id === 'alldyssim'
                ? window.A11Y_ALLDYSSIM.intro()
                : e.id === 'vision2'
                  ? window.A11Y_VISION2.intro()
                  : e.id === 'dyslexia'
                    ? window.A11Y_DYSLEXIA.intro()
                    : ['visual', 'challenge', 'motricity'].includes(e.id)
                      ? largeIntro(e)
                      : e.id === 'auditory'
                        ? auditoryIntro(e)
                        : intro(e)
        : notFound();
    } else if (parts[0] === 'auditory') {
      html = parts[1] === 'test' ? window.A11Y_AUDITORY.render() : notFound();
    } else if (parts[0] === 'excom') {
      html = ['test', 'questions', 'complete'].includes(parts[1])
        ? window.A11Y_EXCOM.render(parts[1])
        : notFound();
    } else if (parts[0] === 'dyslexia-v2') {
      html = ['test', 'complete'].includes(parts[1])
        ? window.A11Y_DYSLEXIAV2.render(parts[1])
        : notFound();
    } else if (parts[0] === 'alldyssim') {
      html = parts[1] === 'test' ? window.A11Y_ALLDYSSIM.render() : notFound();
    } else if (parts[0] === 'vision2') {
      html = ['test', 'cart', 'complete'].includes(parts[1])
        ? window.A11Y_VISION2.render(parts[1])
        : notFound();
    } else if (parts[0] === 'dyslexia') {
      html = ['test', 'complete', 'debrief'].includes(parts[1])
        ? window.A11Y_DYSLEXIA.render(parts[1])
        : notFound();
    } else if (parts[0] === 'travel') {
      html = (
        {
          undefined: travelHome,
          romantic: travelRomantic,
          choose: travelChoose,
          departure: travelDeparture,
          options: travelOptions,
          review: travelReview,
          success: travelSuccess,
          error: travelError,
          flexible: travelFlexible,
        }[String(parts[1])] || notFound
      )();
    } else if (parts[0] === 'shop') {
      html = !parts[1]
        ? shop()
        : parts[1] === 'pull'
          ? shopProduct(parts[2])
          : parts[1] === 'complete'
            ? shopComplete()
            : notFound();
    } else if (parts[0] === 'about') html = about();
    else html = notFound();
    app.innerHTML = html;
    const isExCom = parts[0] === 'excom' || (parts[0] === 'experience' && parts[1] === 'excom');
    const isDyslexiaV2 =
      parts[0] === 'dyslexia-v2' || (parts[0] === 'experience' && parts[1] === 'dyslexia-v2');
    const isDyslexia =
      parts[0] === 'dyslexia' || (parts[0] === 'experience' && parts[1] === 'dyslexia');
    const isAllDysSim =
      parts[0] === 'alldyssim' || (parts[0] === 'experience' && parts[1] === 'alldyssim');
    const isVision2 =
      parts[0] === 'vision2' || (parts[0] === 'experience' && parts[1] === 'vision2');
    const isVisualIntro = parts[0] === 'experience' && parts[1] === 'visual';
    const isTravelError = parts[0] === 'travel' && parts[1] === 'error';
    const isTravelReview = parts[0] === 'travel' && parts[1] === 'review';
    const isTravelOptions = parts[0] === 'travel' && parts[1] === 'options';
    const isTravelChoose = parts[0] === 'travel' && parts[1] === 'choose';
    const isTravelDeparture = parts[0] === 'travel' && parts[1] === 'departure';
    const isTravelRomantic = parts[0] === 'travel' && parts[1] === 'romantic';
    if (isTravelRomantic)
      app
        .querySelectorAll('a:not(.tr-card-arrow)')
        .forEach((link) => link.setAttribute('href', '#/travel/error'));
    const isTravelHome = parts[0] === 'travel' && !parts[1];
    const isMotricityIntro = parts[0] === 'experience' && parts[1] === 'motricity';
    const isChallengeIntro = parts[0] === 'experience' && parts[1] === 'challenge';
    const isAuditoryIntro = parts[0] === 'experience' && parts[1] === 'auditory';
    const isShopCatalog = parts[0] === 'shop' && !parts[1];
    const isProduct = parts[0] === 'shop' && parts[1] === 'pull';
    document.documentElement.lang = 'en';
    if (isExCom) document.documentElement.lang = 'en-US';
    document.querySelector('.skip-link').textContent = 'Skip to main content';
    document.title = isDyslexiaV2
      ? 'Dyslexia V2 — A11y Empathy Lab'
      : isAllDysSim
        ? 'AllDysSim — A11y Empathy Lab'
        : isVision2
          ? 'Vision #2 — A11y Empathy Lab'
          : isDyslexia
            ? 'Dyslexia — A11y Empathy Lab'
            : isTravelError
              ? 'Oops… Wrong page | A11y Empathy Lab'
              : isTravelReview
                ? 'End of test — FLYEVASION'
                : isTravelOptions
                  ? 'Maldives — stay options | FLYEVASION'
                  : isTravelChoose
                    ? 'Maldives — choose departure | FLYEVASION'
                    : isTravelDeparture
                      ? 'Maldives — choose departure | FLYEVASION'
                      : isTravelRomantic
                        ? 'Romantic | FLYEVASION'
                        : isTravelHome
                          ? 'FLYEVASION | A11y Empathy Lab'
                          : isMotricityIntro
                            ? 'Parkinson | A11y Empathy Lab'
                            : isChallengeIntro
                              ? 'Tunnel Vision | A11y Empathy Lab'
                              : isAuditoryIntro
                                ? 'Hard of Hearing | A11y Empathy Lab'
                                : isProduct
                                  ? `Knitted sweater — variant ${Math.min(8, Math.max(1, Number(parts[2]) || 1))} | DaltiShop`
                                  : isShopCatalog
                                    ? 'DaltiShop catalogue | A11y Empathy Lab'
                                    : isVisualIntro
                                      ? 'Color Blindness | A11y Empathy Lab'
                                      : (parts[0] || 'Home').replace(/^./, (x) => x.toUpperCase()) +
                                        ' | A11y Empathy Lab';
    document.body.className = !parts.length
      ? 'home-mode'
      : isDyslexiaV2
        ? 'dyslexia-mode dyslexia-v2-mode'
        : isAllDysSim
          ? 'dyslexia-mode alldyssim-mode'
          : isVision2
            ? 'vision2-mode'
            : isDyslexia
              ? 'dyslexia-mode'
              : isTravelError
                ? 'travel-error-mode'
                : isTravelReview
                  ? 'travel-review-mode'
                  : isTravelOptions
                    ? 'travel-home-mode travel-options-mode'
                    : isTravelChoose
                      ? 'travel-home-mode travel-choose-mode'
                      : isTravelDeparture
                        ? 'travel-home-mode travel-choose-mode'
                        : isTravelRomantic
                          ? 'travel-home-mode travel-romantic-mode'
                          : isTravelHome
                            ? 'travel-home-mode'
                            : isMotricityIntro
                              ? 'visual-intro-mode motricity-intro-mode'
                              : isChallengeIntro
                                ? 'visual-intro-mode challenge-intro-mode'
                                : isAuditoryIntro
                                  ? 'visual-intro-mode auditory-intro-mode'
                                  : isVisualIntro
                                    ? 'visual-intro-mode'
                                    : isShopCatalog
                                      ? 'catalog-mode'
                                      : isProduct
                                        ? 'product-mode'
                                        : parts[0] === 'travel'
                                          ? 'travel-mode'
                                          : parts[0] === 'shop'
                                            ? 'shop-mode'
                                            : 'lab-mode';
    if (['alldyssim', 'dyslexia-v2'].includes(parts[0]) && parts[1] === 'test')
      window.A11Y_ALLDYSSIM.mount();
    if (isExCom) {
      document.body.className = 'excom-mode';
      document.title = 'ExCom · Project Horizon — A11y Empathy Lab';
      if (parts[0] === 'excom' && parts[1] === 'test') window.A11Y_EXCOM.mount();
    }
    if (parts[0] === 'experience' && window.A11Y_VIDEO_INTROS?.[parts[1]]) {
      document.body.className = 'dyslexia-mode experience-video-mode';
      document.documentElement.lang = 'en-US';
    }
    if (parts[0] === 'auditory' && parts[1] === 'test') {
      document.body.className = 'dyslexia-mode experience-video-mode';
      document.title = 'Auditory tutorial — A11y Empathy Lab';
      window.A11Y_AUDITORY.mount();
    }
    const heading = app.querySelector('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
    }
  }
  function routeChange() {
    state.themeOpen = false;
    render();
    window.scrollTo(0, 0);
    const heading = app.querySelector('main h1');
    if (heading) heading.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', routeChange);
  // Anchor hashes are also routes; bypass routing for the skip-to-content link.
  document.querySelector('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    const main = app.querySelector('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus();
    }
  });
  const closeTravelThemes = () => {
    state.themeOpen = false;
    const menu = app.querySelector('#theme-options');
    if (menu) menu.hidden = true;
    app.querySelector('#theme-toggle')?.setAttribute('aria-expanded', 'false');
  };
  app.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.themeOpen) {
      closeTravelThemes();
      app.querySelector('#theme-toggle')?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (state.themeOpen && !event.target.closest('.th-theme')) closeTravelThemes();
  });
  app.addEventListener('submit', (event) => {
    if (event.target.id !== 'travel-search') return;
    event.preventDefault();
    const query = event.target.elements.query.value.trim();
    if (location.hash !== '#/travel/romantic' && /romantic/i.test(query)) go('#/travel/romantic');
    else {
      state.error =
        'Search results for this term are not available in this prototype. Choose the Romantic theme to continue the experience.';
      go('#/travel/error');
    }
  });
  app.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action], [data-nav]');
    if (!el) return;
    if (el.dataset.nav) {
      go(el.dataset.nav);
      return;
    }
    const action = el.dataset.action;
    if (action === 'toggle-theme') {
      state.themeOpen = !state.themeOpen;
      app.querySelector('#theme-options').hidden = !state.themeOpen;
      el.setAttribute('aria-expanded', String(state.themeOpen));
    }
    if (action === 'travel-motion') {
      state.travelMotionPaused = !state.travelMotionPaused;
      app.querySelectorAll('.th-banner-image,[data-motion-src]').forEach((img) => {
        img.src = state.travelMotionPaused
          ? img.dataset.motionStill || 'assets/travel/banner.png'
          : img.dataset.motionSrc || 'assets/travel/banner.gif';
      });
      el.setAttribute('aria-pressed', String(state.travelMotionPaused));
      el.textContent = `${state.travelMotionPaused ? 'Play' : 'Pause'} ${el.dataset.motionLabel || 'banners'}`;
    }
    if (action === 'departure') {
      event.preventDefault();
      const requestedCity = el.dataset.city;
      if (requestedCity === 'Paris') {
        state.city = requestedCity;
        state.optionsDurationChosen = false;
        state.optionsParticipantsOpen = false;
        state.departureDate = null;
        go('#/travel/options');
      } else {
        state.error = `The departure from ${requestedCity} is not available in this prototype. Only Paris follows the completed path.`;
        go('#/travel/error');
      }
    }
    if (action === 'stay-gallery') app.querySelector('.tc-gallery')?.showModal();
    if (action === 'stay-gallery-close') app.querySelector('.tc-gallery')?.close();
    if (action === 'stay-share') {
      const status = app.querySelector('.tc-status');
      if (navigator.clipboard?.writeText)
        navigator.clipboard
          .writeText(location.href)
          .then(() => {
            if (status?.isConnected) status.textContent = 'Link copied.';
          })
          .catch(() => {
            if (status?.isConnected)
              status.textContent = 'Copy the page address from your browser to share this stay.';
          });
      else if (status)
        status.textContent = 'Copy the page address from your browser to share this stay.';
    }
    if (action === 'travel-unavailable') {
      state.error = 'This filter is not available in this prototype.';
      go('#/travel/error');
    }
    if (action === 'travel-cruise') {
      event.preventDefault();
      state.error = 'This cruise offer leads to the error page in the Figma prototype.';
      go('#/travel/error');
    }
    if (action === 'error-theme') {
      state.error = 'This category was not connected to a complete path in the Figma prototype.';
      go('#/travel/error');
    }
    if (action === 'choose-offer') {
      state.offer = el.dataset.offer;
      go('#/travel/choose');
    }
    if (action === 'city') {
      state.city = el.dataset.city;
      render();
    }
    if (action === 'proceed-city') {
      if (state.city !== 'Paris') {
        state.error = `The departure from ${state.city} is not available in this prototype. Only Paris follows the completed path.`;
        go('#/travel/error');
      } else go('#/travel/options');
    }
    if (action === 'nights') {
      state.duration = Number(el.dataset.nights);
      state.optionsDurationChosen = true;
      state.optionsParticipantsOpen = false;
      state.departureDate = null;
      if (location.hash === '#/travel/choose') {
        state.departureMonth = '2027-06';
        go('#/travel/options');
        return;
      }
      render();
      const selected = app.querySelector(`[data-nights="${state.duration}"]`);
      (selected?.offsetParent
        ? selected
        : app.querySelector(`[data-month="${state.departureMonth}"]`)
      )?.focus({ preventScroll: true });
    }
    if (action === 'departure-month' || action === 'departure-month-step') {
      const months = window.A11Y_TRAVEL_MONTHS;
      state.departureMonth =
        action === 'departure-month'
          ? el.dataset.month
          : months[
              Math.max(
                0,
                Math.min(
                  months.length - 1,
                  months.findIndex((m) => m.id === state.departureMonth) + Number(el.dataset.step),
                ),
              )
            ].id;
      state.departureDate = null;
      state.optionsParticipantsOpen = false;
      render();
      app.querySelector(`[data-month="${state.departureMonth}"]`)?.focus({ preventScroll: true });
    }
    if (action === 'departure-date') {
      state.departureDate = el.dataset.date;
      state.optionsParticipantsOpen = true;
      render();
      app.querySelector('.to-participants-toggle')?.focus({ preventScroll: true });
    }
    if (action === 'edit-stay-duration') {
      state.departureDate = null;
      state.optionsParticipantsOpen = false;
      render();
      app.querySelector(`[data-nights="${state.duration}"]`)?.focus({ preventScroll: true });
    }
    if (action === 'toggle-participants') {
      state.optionsParticipantsOpen = !state.optionsParticipantsOpen;
      app.querySelector('#to-travellers').hidden = !state.optionsParticipantsOpen;
      el.setAttribute('aria-expanded', String(state.optionsParticipantsOpen));
      el.querySelector('span').textContent = state.optionsParticipantsOpen ? '⌄' : '›';
    }
    if (
      [
        'increase-adults',
        'decrease-adults',
        'increase-children',
        'decrease-children',
        'increase-babies',
        'decrease-babies',
      ].includes(action)
    ) {
      const key = action.endsWith('adults')
          ? 'adults'
          : action.endsWith('children')
            ? 'children'
            : 'babies',
        minimum = key === 'adults' ? 1 : 0;
      state[key] = Math.min(
        9,
        Math.max(minimum, state[key] + (action.startsWith('increase') ? 1 : -1)),
      );
      const counter = el.closest('.to-counter'),
        buttons = counter.querySelectorAll('button');
      counter.querySelector('output').textContent = state[key];
      buttons[0].disabled = state[key] === minimum;
      buttons[1].disabled = state[key] === 9;
      if (el.disabled) (action.startsWith('increase') ? buttons[0] : buttons[1]).focus();
    }
    if (action === 'product-increase' || action === 'product-decrease') {
      const limit = window.A11Y_PRODUCT_PAGE.available;
      state.productQuantity = Math.min(
        limit,
        Math.max(1, state.productQuantity + (action === 'product-increase' ? 1 : -1)),
      );
      app.querySelector('#pp-quantity').textContent = state.productQuantity;
      const decrease = app.querySelector('[data-action="product-decrease"]');
      const increase = app.querySelector('[data-action="product-increase"]');
      decrease.disabled = state.productQuantity === 1;
      increase.disabled = state.productQuantity === limit;
      if (el.disabled) (action === 'product-decrease' ? increase : decrease).focus();
    }
    if (action === 'product-finish') {
      state.selectedColor = Number(location.hash.split('/').pop());
      go('#/shop/complete');
    }
  });
  render();
})();
