/* Workshop content is kept separate from the scenario renderer. */
window.A11Y_DYSLEXIA_CONTENT = {
  introduction: {
    sections: [
      {
        title: 'Symptoms',
        items: [
          'A specific learning difficulty that mainly affects accurate, fluent reading and spelling.',
          'Reading and writing may take more time and effort. Dyslexia does not affect intelligence.',
        ],
      },
      {
        title: 'People affected',
        items: [
          'Dyslexia affects children and adults across genders, ethnicities and social groups.',
          'It is lifelong. Its impact varies from person to person and can range from mild to severe.',
        ],
      },
      {
        title: 'Facts and figures — France',
        items: [
          'GoStudent reports the FFDys estimate that 4–5% of pupils in a given age group in France have dyslexia.',
          'All dys conditions combined affect an estimated 6–8% of children — close to one million children in France, according to the article. This broader figure is not for dyslexia alone.',
          'In the 2025 FFDys/Poppins survey (1,084 respondents), the average first diagnosis was at 7.4 years for children, compared with 8.5 years for adults diagnosed in childhood. These results concern dys conditions among survey participants, not the whole French population.',
          'Among surveyed children who had to wait for care, 51% waited more than a year after diagnosis.',
        ],
      },
    ],
    sources: [
      {
        label: 'GoStudent — Dyslexia statistics in France (1 October 2026)',
        url: 'https://www.gostudent.org/fr-fr/blog/statistiques-sur-la-dyslexie-en-france',
      },
      {
        label: 'Fédération Française des DYS — French prevalence estimates',
        url: 'https://www.ffdys.com/troubles-dys/',
      },
      {
        label: 'FFDys/Poppins — 2025 survey and methodology',
        url: 'https://www.poppins.io/blog/le-parcours-de-sante-des-enfants-dys-en-2025-enquete-realisee-par-la-ffdys-et-poppins',
      },
      {
        label: 'NHS — Signs of dyslexia',
        url: 'https://www.nhs.uk/conditions/dyslexia-in-children/',
      },
    ],
  },
  title: 'Find your first-day meeting',
  persona:
    'You are Camille, 29, a new employee who has dyslexia. You want to find your welcome workshop without having to ask a colleague for directions again.',
  mission:
    'Read the email, use the room choices in the attendance form and confirm the room, start time and item to bring. You can return to the message as often as you like.',
  subject: 'A little clue for your first morning',
  sender: 'Alex Morgan · People team',
  message: [
    'Hello Camille,',
    'Welcome to the team! We have prepared a little trail to help you explore the office before your welcome workshop. You will meet colleagues from several teams and have a chance to ask questions about your first week.',
    'The administrative offices are in the main building. The cafeteria is just behind them. We can have lunch there after the workshop, so there is no need to bring a packed lunch today.',
    'Your workshop is in the garden building. To find the right room, here is a clue: its name is the tree whose leaf appears on the Canadian flag.',
    'The workshop starts at half past nine. Welcome coffee is available from nine, but you do not need to arrive that early. Your manager will join us later in the morning.',
    'Please bring your notebook. We will provide computers and all the documents you need. Your badge will be handed to you in the room, so you do not need to collect it at reception first.',
    'See you soon!',
  ],
  rooms: [
    { id: 'maple', name: 'Maple', building: 'Garden building' },
    { id: 'olive', name: 'Olive', building: 'Main building' },
    { id: 'linden', name: 'Linden', building: 'Garden building' },
    { id: 'cedar', name: 'Cedar', building: 'Main building' },
  ],
  fields: [
    {
      id: 'room',
      label: 'Room',
      options: [
        ['maple', 'Maple · Garden building'],
        ['olive', 'Olive · Main building'],
        ['linden', 'Linden · Garden building'],
        ['cedar', 'Cedar · Main building'],
      ],
      answer: 'maple',
      error: 'Check the building and the tree clue in the message.',
    },
    {
      id: 'time',
      label: 'Workshop start time',
      options: [
        ['09:00', '9:00 a.m.'],
        ['09:30', '9:30 a.m.'],
        ['10:00', '10:00 a.m.'],
      ],
      answer: '09:30',
      error: 'Check when the workshop starts, rather than when coffee is available.',
    },
    {
      id: 'item',
      label: 'What will you bring?',
      options: [
        ['notebook', 'Notebook'],
        ['computer', 'Computer'],
        ['badge', 'Badge'],
        ['lunch', 'Packed lunch'],
      ],
      answer: 'notebook',
      error: 'Check what you need to bring and what the team will provide.',
    },
  ],
  questions: [
    'Which part did you read more than once?',
    'Did the riddle help you, or add an unnecessary step?',
    'Which details should have been visible immediately?',
    'How would a short summary at the start change the task?',
  ],
  extension:
    'https://chromewebstore.google.com/detail/web-disability-simulator/olioanlbgbpmdlgjnnampnnlohigkjla',
  guide: 'https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace',
};

window.A11Y_EXPERIENCES.push({
  id: 'dyslexia',
  label: 'DYSLEXIA',
  topic: 'READING',
  eyebrow: 'USE CASE',
  icon: 'reading',
  summary: 'Find the essential information in a first-day welcome message.',
  button: 'START USER TEST',
  internal: '#/dyslexia/test',
});
