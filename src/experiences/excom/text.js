(function (root) {
  'use strict';
  const escape = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  function timeline(data, chapters, groups) {
    if (chapters.length !== groups.length)
      throw new Error('Text timing does not match the recording.');
    const introduced = new Set(),
      cues = [];
    groups.forEach((group, index) => {
      const person = data.speakers.find((p) => p.id === group.speaker),
        chapter = chapters[index];
      if (chapter.speakerId !== person.id)
        throw new Error('Text speaker does not match the recording.');
      const first = !introduced.has(person.id);
      introduced.add(person.id);
      const words =
        ((first ? `${person.name}, ${person.role.toLowerCase()}. ` : '') + group.text).match(
          /\S+/g,
        ) || [];
      const chunks = [];
      let chunk = [];
      words.forEach((word) => {
        chunk.push(word);
        if (chunk.length >= 14 || (/[.!?]$/.test(word) && chunk.length >= 5)) {
          chunks.push(chunk);
          chunk = [];
        }
      });
      if (chunk.length) chunks.push(chunk);
      const weights = chunks.map((words) =>
        words.reduce(
          (sum, w) =>
            sum + Math.max(2, w.replace(/[^a-z0-9]/gi, '').length) + (/[,.!?;:]$/.test(w) ? 3 : 0),
          0,
        ),
      );
      const total = weights.reduce((a, b) => a + b, 0);
      let elapsed = 0;
      chunks.forEach((words, i) => {
        const start = chapter.start + ((chapter.end - chapter.start) * elapsed) / total;
        elapsed += weights[i];
        cues.push({
          start,
          end: chapter.start + ((chapter.end - chapter.start) * elapsed) / total,
          speaker: person.name,
          text: words.join(' '),
        });
      });
    });
    return cues;
  }
  function cueAt(cues, time) {
    return cues.findIndex((c) => time >= c.start && time < c.end);
  }
  function blurredText(text, severity) {
    const amount = Math.max(0, Math.min(100, Number(severity) || 0));
    const radius = ((amount / 100) * 3.2).toFixed(2);
    return Array.from(text)
      .map((char, i) => {
        // Illustrative loss of written detail, not a phonetic or clinical model.
        const candidate = /[sftkhpc]/i.test(char),
          rank = (i * 37 + char.charCodeAt(0) * 13) % 100;
        const blur =
          amount > 0 &&
          /[a-z0-9]/i.test(char) &&
          rank < (candidate ? Math.min(100, amount * 1.5) : Math.max(0, (amount - 35) * 0.8));
        return blur
          ? `<span class="ex-soft-letter" style="filter:blur(${radius}px)">${escape(char)}</span>`
          : escape(char);
      })
      .join('');
  }
  const api = { timeline, cueAt, blurredText };
  root.A11Y_EXCOM_TEXT = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window === 'object' ? window : globalThis);
