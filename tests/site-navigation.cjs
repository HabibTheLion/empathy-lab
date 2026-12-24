const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^" ]*)?"><\/script>/g)].map(
  (match) => match[1],
);
const listeners = new Map();
const app = {
  innerHTML: '',
  addEventListener() {},
  querySelector: () => null,
  querySelectorAll: () => [],
};
const skip = { textContent: '', addEventListener() {} };
const location = { hash: '#/', href: 'https://example.test/empathy-lab/#/' };
const window = {
  location,
  matchMedia: () => ({ matches: true, addEventListener() {} }),
  addEventListener(type, callback) {
    if (!listeners.has(type)) listeners.set(type, []);
    listeners.get(type).push(callback);
  },
  scrollTo() {},
};
const context = vm.createContext({
  window,
  location,
  document: {
    querySelector: (selector) =>
      selector === '#app' ? app : selector === '.skip-link' ? skip : null,
    querySelectorAll: () => [],
    documentElement: {},
    body: {},
    addEventListener() {},
  },
  setTimeout,
  clearTimeout,
  console,
});

// Load the exact browser entry order. Media mounting requires a real browser;
// rendering remains real here, while individual suites test its engines.
for (const script of scripts) {
  if (script.endsWith('/app.js')) {
    window.A11Y_ALLDYSSIM.mount = () => {};
    window.A11Y_EXCOM.mount = () => {};
  }
  vm.runInContext(fs.readFileSync(path.join(root, script), 'utf8'), context, { filename: script });
}
const route = listeners.get('hashchange').at(-1);
const ids = [
  'motricity',
  'visual',
  'auditory',
  'challenge',
  'dyslexia',
  'vision2',
  'dyslexia-v2',
  'excom',
];
for (const id of ids)
  assert.ok(app.innerHTML.includes(`href="#/experience/${id}"`), `Home card: ${id}`);
const routes = [
  ...ids.map((id) => `/experience/${id}`),
  '/auditory/test',
  '/travel',
  '/travel/romantic',
  '/travel/choose',
  '/travel/departure',
  '/travel/options',
  '/travel/review',
  '/travel/success',
  '/travel/error',
  '/shop',
  ...Array.from({ length: 8 }, (_, i) => `/shop/pull/${i + 1}`),
  '/shop/complete',
  '/dyslexia/test',
  '/dyslexia/complete',
  '/dyslexia/debrief',
  '/dyslexia-v2/test',
  '/dyslexia-v2/complete',
  '/vision2/test',
  '/vision2/cart',
  '/vision2/complete',
  '/excom/test',
  '/excom/questions',
  '/excom/complete',
  '/about',
];
for (const routePath of routes) {
  location.hash = `#${routePath}`;
  route();
  assert.match(app.innerHTML, /<main\b/, routePath);
  assert.doesNotMatch(app.innerHTML, /Page not found|\bundefined\b/, routePath);
  for (const match of app.innerHTML.matchAll(
    /\b(?:src|poster|href)="((?:assets|downloads)\/[^"?]+)(?:\?[^" ]*)?"/g,
  )) {
    assert.ok(fs.existsSync(path.join(root, match[1])), `${routePath}: ${match[1]}`);
    const url = new URL(match[1], location.href);
    assert.ok(url.pathname.startsWith('/empathy-lab/'), `Project prefix lost: ${url}`);
  }
}
location.hash = '#/experience/auditory';
route();
assert.match(app.innerHTML, /href="#\/auditory\/test"/);
assert.doesNotMatch(
  app.innerHTML,
  /sharepoint|target="_blank" rel="noopener noreferrer">START USER TEST/,
);
location.hash = '#/auditory/test';
route();
assert.match(app.innerHTML, /<video[^>]*controls[^>]*autoplay/);
assert.match(app.innerHTML, /assets\/video\/auditory\/tutorial\.mp4/);
assert.match(app.innerHTML, /Back to introduction/);
location.hash = '#/not-a-route';
route();
assert.match(app.innerHTML, /Page not found/);
console.log(
  `Browser entry order, 8 home cards, ${routes.length} rendered routes, dynamic resources and project URL prefix verified. Media mounting is covered separately.`,
);
