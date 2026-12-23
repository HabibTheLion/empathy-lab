/* Pure, seeded text effects. The source email is never changed in place. */
(function (root, factory) {
  const engine = factory();
  if (typeof module === 'object' && module.exports) module.exports = engine;
  if (root) root.A11Y_ALLDYS_ENGINE = engine;
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';
  const effects = [
    { id: 'spacing', label: 'Spacing variations', description: 'Irregular gaps between letters.' },
    {
      id: 'reversals',
      label: 'Letter reversals',
      description: 'Substitutions between b/d, p/q and n/u.',
    },
    { id: 'addition', label: 'Added letters', description: 'Extra letters appear inside words.' },
    {
      id: 'omission',
      label: 'Missing letters',
      description: 'Some letters are omitted inside words.',
    },
    {
      id: 'swapping',
      label: 'Letters swapped within words',
      description: 'Adjacent internal letters exchange places.',
    },
    {
      id: 'levels',
      label: 'Letters at different levels',
      description: 'Letter sizes and vertical positions vary.',
    },
    { id: 'waves', label: 'Wavy lines', description: 'Letters follow a gentle moving wave.' },
    {
      id: 'syllables',
      label: 'Syllable-by-syllable reveal',
      description: 'The text is blurred; one syllable at a time becomes clear.',
    },
  ];
  // Explicit boundaries for this English email; unknown words use an approximate
  // vowel-group fallback. Joining the parts always restores the original word.
  const lexicon = Object.fromEntries(
    [
      'hel|lo',
      'ca|mille',
      'wel|come',
      'pre|pared',
      'lit|tle',
      'ex|plore',
      'of|fice',
      'be|fore',
      'work|shop',
      'col|leagues',
      'sev|er|al',
      'ques|tions',
      'a|bout',
      'ad|min|is|tra|tive',
      'of|fic|es',
      'build|ing',
      'caf|e|te|ri|a',
      'be|hind',
      'af|ter',
      'to|day',
      'gar|den',
      'ca|na|di|an',
      'a|ppears',
      'a|vail|a|ble',
      'ar|rive',
      'ear|ly',
      'man|a|ger',
      'lat|er',
      'morn|ing',
      'note|book',
      'com|pu|ters',
      'doc|u|ments',
      'hand|ed',
      'col|lect',
      're|cep|tion',
      'work|shops',
      'pre|sen|ta|tion',
      'com|put|er',
      'cof|fee',
      'pro|vide',
      'whose',
      'your|self',
      'ex|pe|ri|ence',
    ].map((value) => [value.replaceAll('|', ''), value.split('|')]),
  );
  function syllabify(word) {
    const known = lexicon[word.toLowerCase()];
    if (known) {
      let offset = 0;
      return known.map((part) => {
        const result = word.slice(offset, offset + part.length);
        offset += part.length;
        return result;
      });
    }
    if (word.length < 5) return [word];
    const groups = [...word.toLowerCase().matchAll(/[aeiouy]+/g)].filter(
      (m, i, all) => !(i === all.length - 1 && m[0] === 'e' && m.index === word.length - 1),
    );
    if (groups.length < 2) return [word];
    const parts = [];
    let start = 0;
    for (let i = 0; i < groups.length - 1; i++) {
      const end = groups[i].index + groups[i][0].length;
      const next = groups[i + 1].index;
      const boundary = end + Math.max(0, next - end - 1);
      parts.push(word.slice(start, boundary));
      start = boundary;
    }
    parts.push(word.slice(start));
    return parts.filter(Boolean);
  }
  function random(seed) {
    let x = seed >>> 0;
    return () => {
      x += 0x6d2b79f5;
      let t = x;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function createModel(paragraphs, selected = {}, seed = 14321) {
    const rng = random(seed);
    let syllable = 0,
      letter = 0;
    const reversals = { b: 'd', d: 'b', p: 'q', q: 'p', n: 'u', u: 'n' };
    const result = paragraphs.map((paragraph) => {
      const tokens = paragraph.match(/[\p{L}]+|[^\p{L}]+/gu) || [];
      return tokens.map((token) => {
        if (!/^\p{L}+$/u.test(token)) return { kind: 'text', text: token };
        let chars = syllabify(token).flatMap((part) => {
          const id = syllable++;
          return [...part].map((text) => ({ text, syllable: id }));
        });
        if (selected.swapping && chars.length > 4 && rng() < 0.38) {
          const i = 1 + Math.floor(rng() * (chars.length - 3));
          [chars[i].text, chars[i + 1].text] = [chars[i + 1].text, chars[i].text];
        }
        if (selected.omission && chars.length > 3 && rng() < 0.3)
          chars.splice(1 + Math.floor(rng() * (chars.length - 2)), 1);
        if (selected.addition && chars.length > 2 && rng() < 0.3) {
          const i = 1 + Math.floor(rng() * (chars.length - 1));
          chars.splice(i, 0, {
            text: 'abcdefghijklmnopqrstuvwxyz'[Math.floor(rng() * 26)],
            syllable: chars[i].syllable,
          });
        }
        chars = chars.map((char) => {
          let text = char.text;
          const alternative = reversals[text.toLowerCase()];
          if (selected.reversals && alternative && rng() < 0.55)
            text = text === text.toUpperCase() ? alternative.toUpperCase() : alternative;
          const index = letter++;
          return {
            ...char,
            text,
            gap: selected.spacing ? Math.round(rng() * 28) / 100 : 0,
            scale: selected.levels ? 0.84 + rng() * 0.35 : 1,
            y: selected.levels ? (rng() - 0.5) * 0.5 : 0,
            phase: -(index % 28) / 7,
            wave: selected.waves ? Math.sin(index * 0.65) * 0.22 : 0,
          };
        });
        return { kind: 'word', chars };
      });
    });
    // Omission can remove an entire one-letter syllable: skip empty reveal slots.
    const visible = [
      ...new Set(
        result
          .flat()
          .filter((t) => t.kind === 'word')
          .flatMap((t) => t.chars.map((ch) => ch.syllable)),
      ),
    ];
    const ids = new Map(visible.map((id, i) => [id, i]));
    for (const paragraph of result)
      for (const token of paragraph)
        if (token.kind === 'word')
          for (const char of token.chars) char.syllable = ids.get(char.syllable);
    return { paragraphs: result, syllableCount: visible.length };
  }
  return { effects, syllabify, createModel };
});
