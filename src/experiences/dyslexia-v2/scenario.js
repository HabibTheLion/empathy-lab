/* The same persona, email, form and validation, with the shared built-in simulator. */
window.A11Y_DYSLEXIAV2 = window.A11Y_CREATE_DYSLEXIA_EXPERIENCE({
  id: 'dyslexia-v2',
  name: 'Dyslexia V2',
  label: 'DYSLEXIA V2',
  prefix: 'dv2',
  simulator: window.A11Y_ALLDYSSIM,
  pdf: 'downloads/Use-Case-Dyslexia-V2-Instructions.pdf',
});
window.A11Y_EXPERIENCES.push({
  id: 'dyslexia-v2',
  label: 'DYSLEXIA V2',
  topic: 'READING · BUILT-IN SIMULATOR',
  icon: 'reading',
  internal: '#/dyslexia-v2/test',
});

// Replace only V2's factual introduction. The email scenario is unchanged.
window.A11Y_DYSLEXIAV2.intro = window.A11Y_VIDEO_INTRO.create({
  id: 'dyslexia-v2',
  label: 'DYSLEXIA V2',
  title: 'Understanding dyslexia',
  duration: 45,
  src: 'assets/video/dyslexia-v2/introduction.en.mp4?v=20261021-ava-2',
  poster: 'assets/video/dyslexia-v2/poster.jpg',
  captions: 'assets/video/dyslexia-v2/captions.en.vtt',
  pdf: 'downloads/Use-Case-Dyslexia-V2-Instructions.pdf',
  sources: [
    {
      label: 'NHS - Dyslexia in children',
      url: 'https://www.nhs.uk/conditions/dyslexia-in-children/',
    },
    {
      label: 'NHS - Dyslexia in adults',
      url: 'https://www.nhs.uk/conditions/dyslexia-in-adults/',
    },
    {
      label: 'Yang et al. (2022) - prevalence in primary-school children',
      url: 'https://doi.org/10.3390/brainsci12020240',
    },
    {
      label: 'FFDys - French estimates',
      url: 'https://www.ffdys.com/troubles-dys/',
    },
  ],
  transcript: [
    {
      title: 'Understanding dyslexia',
      text: 'Dyslexia is a lifelong learning difference affecting accurate, fluent reading and spelling.',
    },
    {
      title: 'Signs and everyday impact',
      text: 'Reading may be slower and require more effort. Dyslexia does not reflect intelligence.',
    },
    {
      title: 'Across the world',
      text: 'A 2022 review estimated dyslexia in about seven percent of primary-school children worldwide.',
    },
    {
      title: 'Boys and girls',
      text: 'In studies reporting sex, estimates were nine percent for boys and five percent for girls. These are childhood figures, not adult male and female rates.',
    },
    {
      title: 'A French perspective',
      text: 'In France, FFDys estimates four to five percent of pupils have dyslexia. Estimates vary.',
    },
    {
      title: 'Making information accessible',
      text: 'Clear language, readable layouts, audio options and enough time can reduce barriers. Ask each person what helps.',
    },
  ],
});
