/** Content extracted from Figma instance overrides, with shortened presentation text where needed.
 * All screens are configured here to prepare later replacement by a scenario editor.
 */
window.A11Y_EXPERIENCES = [
  {
    id: 'motricity',
    label: 'MOTRICITY',
    topic: 'PARKINSON',
    eyebrow: 'USE CASE',
    icon: 'hand',
    summary:
      'Explore how navigation and travel booking can become challenging when precise motor control is difficult.',
    art: 'hand',
    sections: [
      {
        label: 'Symptoms',
        items: ['Neurodegenerative disease', 'Tremors, slowness of movement and muscle stiffness'],
        listStyle: 'bullet',
      },
      {
        label: 'People affected',
        items: ['Average age of diagnosis at 58 years old'],
        listStyle: 'bullet',
      },
      {
        label: 'How much in the world ?',
        items: [
          'More than 10 million people worldwide are living with PD.',
          'The incidence of Parkinson’s disease increases with age, but an estimated four percent of people with PD are diagnosed before age 50.',
        ],
        listStyle: 'bullet',
      },
    ],
    fact: 'Dopamine is a neurotransmitter involved in motor skills. Its deficiency causes movement disorders.',
    button: 'START USER TEST',
    internal: '#/travel',
    frame: '7:704',
  },
  {
    id: 'auditory',
    label: 'AUDITORY',
    topic: 'HARD OF HEARING',
    eyebrow: 'USE CASE',
    icon: 'ear',
    summary: 'Discover how audio-only instructions can make a digital task difficult to complete.',
    sections: [
      {
        label: 'Symptoms',
        value:
          'An invisible disability that can vary depending on different aspects\n(cause, grade, when appears, etc.)\nThe severity varies from slight hearing difficulties to total deafness \n(20db to 90db)\nDeafness can appear: \n---> Pre-lingual: Before the acquisition of language\n---> Post-lingual: After the acquisition of language',
      },
      {
        label: 'People affected',
        value:
          'France: 10% of the population has some kind of hearing impairment \n(among them, 20% has a severe one).\n EU: 8%\nWW: 20% with some kind of hearing loss and 5% \nof world population lived with disabling hearing loss.',
      },
      {
        label: 'How much in the world ?',
        value: 'Currently more than 1.5 billion people.',
      },
    ],
    presentation: {
      displayLabel: 'MOTRICITY',
      symptoms: [
        {
          text: 'An invisible disability that can vary depending on different aspects',
          continuation: '(cause, grade, when appears, etc.)',
        },
        {
          text: 'The severity varies from slight hearing difficulties to total deafness',
          continuation: '(20db to 90db)',
          href: 'https://www.ameli.fr/alpes-maritimes/assure/sante/themes/perte-acuite-auditive/definition-causes',
        },
      ],
      appearanceLabel: 'Deafness can appear:',
      appearance: [
        'Pre-lingual: Before the acquisition of language',
        'Post-lingual: After the acquisition of language',
      ],
      people: [
        {
          label: 'France:',
          text: '10% of the population has some kind of hearing impairment',
          continuation: '(among them, 20% has a severe one).',
          href: 'https://www.ameli.fr/alpes-maritimes/assure/sante/themes/perte-acuite-auditive/definition-causes',
        },
        {
          label: 'EU:',
          text: '8%',
          href: 'https://www.hear-it.org/hearing-loss-in-europe',
        },
        {
          label: 'WW:',
          text: '20% with some kind of hearing loss and 5%',
          continuation: 'of world population lived with disabling hearing loss.',
          href: 'https://www.who.int/fr/news-room/fact-sheets/detail/deafness-and-hearing-loss',
        },
      ],
      instruction: '!! Complete form at the same time',
    },
    fact: 'Figma instruction: “Complete form at the same time.” No working form is provided in the original auditory branch.',
    button: 'START USER TEST',
    external:
      'https://amadeusworkplace.sharepoint.com/sites/EmpathyLabFacilitators/_layouts/15/stream.aspx?id=%2Fsites%2FEmpathyLabFacilitators%2FShared%20Documents%2FGeneral%2FVideo%20for%20Auditory%20use%20case%20%2D%20Grant%20access%20to%20All%2FVideo%20use%20case%2DTutorial%2DEN%2DV3%2D63%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E69eebdd7%2D2cf1%2D4fcb%2Db4bf%2D817df5e073b1',
    frame: '7:843',
  },
  {
    id: 'visual',
    label: 'VISUAL',
    topic: 'COLOR BLINDNESS',
    eyebrow: 'USE CASE',
    icon: 'eye',
    summary:
      'Find your way through a fashion store when color is not a reliable way to tell products apart.',
    sections: [
      {
        label: 'Symptoms',
        value:
          "Difficulty distinguishing certain colors such as red, green or blue. Sometimes\nthey don't see any color.",
      },
      { label: 'People affected', value: 'From the age of 4, it is very often of genetic origin.' },
      { label: 'How much in the world ?', value: '300 million people' },
    ],
    fact: 'Information should not be communicated using color alone. This experience uses the eight original Figma product states.',
    button: 'START USER TEST',
    internal: '#/shop',
    frame: '7:716',
  },
  {
    id: 'challenge',
    label: 'CHALLENGE',
    topic: 'TUNNEL VISION',
    eyebrow: 'USE CASE',
    icon: 'scan',
    summary:
      'Explore an immersive scene while learning about a reduced peripheral field of vision.',
    art: 'challenge',
    sections: [
      {
        label: 'Symptoms',
        value:
          'Loss of peripheral vision with retention of central vision.\nPermanent or Temporary\nModerate to severe cases creating a sensation of seeing through a narrow tube.',
      },
      {
        label: 'People affected',
        items: [
          'Vascular accidents or "eye" lesions following an illness, bite...',
          'Severe cataracts',
          'Glaucoma',
          'Intense migraine (increased pressure around the brain)',
          'Stress, anxiety or fear (strong adrenaline rush)',
          'Intense anger (adrenaline, oxygen)',
          'Exposure to contaminated air (ex: gasoline)',
          'Loss of blood, alcohol, drugs',
        ],
      },
    ],
    fact: 'The original Figma prototype links to an externally hosted Kuula experience.',
    button: 'START USER TEST',
    external: 'https://kuula.co/share/7fSMt?fs=1&vr=0&zoom=1&thumbs=1&inst=fr&info=1&logo=1',
    frame: '7:907',
  },
];
window.A11Y_PRODUCTS = [44, 71, 49, 50, 67, 43, 55, 51].map((image, i) => ({
  number: i + 1,
  image: `assets/asset-${image}.png`,
}));
window.A11Y_CITIES = [
  'Paris',
  'Nantes',
  'Lyon',
  'Nice',
  'Bordeaux',
  'Toulouse',
  'Geneva',
  'Brussels',
  'Marseille',
];
window.A11Y_PRODUCT_PAGE = {
  title: '2022 Autumn Winter Women Long Sleeve Round Neck Knitted Sweater Soft Elastic Cotton Top',
  store: 'TuangBiang Official Store',
  feedback: '98.5%',
  followers: '42260',
  price: '10.94',
  oldPrice: '15.63',
  discount: 30,
  bonus: '2% off bonus',
  coupon: '-€ 4.00 From € 5.00 of purchases',
  available: 472,
  recommendations: [
    { image: 'recommended-1.webp', price: '10.85' },
    { image: 'recommended-2.webp', price: '10.19' },
    { image: 'recommended-3.webp', price: '9.51' },
  ],
};

// Visible catalogue content from frame 66:1920. Only the exercise item has a route.
window.A11Y_CATALOG = [
  {
    id: 1,
    title: '2022 Autumn Winter Thick Knitted Sweater',
    alt: 'Woman wearing a chunky dark knitted sweater',
    price: '22,85',
    sale: true,
    sold: 380,
    rating: '4.8',
    returns: true,
    store: 'OLONY Store',
  },
  {
    id: 2,
    title: '2022 Winter Women Turtleneck Sweater',
    alt: 'Woman wearing a light zip-neck sweater with a shoulder bag',
    price: '18,34',
    sale: true,
    oldPrice: '38.45',
    discount: 52,
    welcome: true,
    sold: 1272,
    rating: '4.8',
    store: 'shzxssfy Official Store',
  },
  {
    id: 3,
    title: 'Women Long Sleeve Round Neck',
    alt: 'Woman wearing a dark round-neck sweater and carrying a shoulder bag',
    price: '18,94',
    sale: true,
    oldPrice: '37.01',
    discount: 48,
    welcome: true,
    sold: 646,
    rating: '4.9',
    returns: true,
    store: 'Saythen Official Store',
    image: 'assets/asset-06.png',
    href: '#/shop/pull/1',
  },
  {
    id: 4,
    title: 'Fashion O-Neck Knitted Spliced Sweater',
    alt: 'Woman wearing a two-tone V-pattern sweater',
    price: '18,44',
    sale: true,
    sold: 135,
    rating: '4.8',
    returns: true,
    store: 'HuaClothes Store',
  },
  {
    id: 5,
    title: '2022 New Autumn Winter Knitted Sweaters',
    alt: 'A selection of ribbed sweaters in several colours',
    price: '5,34',
    sale: true,
    oldPrice: '17.13',
    discount: 68,
    welcome: true,
    sold: 686,
    rating: '4.8',
    returns: true,
    store: 'AOSSVIA Official Store',
  },
  {
    id: 6,
    title: "Women's Turtleneck Oversized Sweater",
    alt: 'Woman wearing a light chunky zip-neck sweater with folded arms',
    price: '24,49',
    sale: true,
    sold: 1175,
    rating: '4.7',
    store: 'shzxssfy Official Store',
  },
  {
    id: 7,
    title: "Vintage Korean Style Women's Short Cardigan",
    alt: 'Woman wearing a blue buttoned cardigan',
    price: '19,47',
    sold: 168,
    rating: '4.5',
    store: 'Shop910321379 Store',
  },
  {
    id: 8,
    title: 'Aproms – Tie Dye Green Knitted Sweater',
    alt: 'Woman wearing a patterned knitted sweater',
    price: '17,16',
    sale: true,
    sold: 197,
    rating: '4.8',
    store: 'APROMS Girl Store',
  },
  {
    id: 9,
    title: "Deeptown Women's Long Sleeve Knitwear",
    alt: 'Light sweater with an illustrated rabbit design',
    price: '21,76',
    sold: 331,
    rating: '4.8',
    store: 'ZONGHAN Store',
  },
  {
    id: 10,
    title: "2022 Autumn New Women's Lantern Sleeve Cardigan",
    alt: 'Woman wearing a buttoned cardigan',
    price: '18,03',
    sold: 97,
    rating: '4.3',
    returns: true,
    store: 'Shop1102158217 Store',
  },
];

// Visible theme choices from the Figma overlay 43:441 (clipped image in the prototype).
window.A11Y_TRAVEL_THEMES = [
  ['Circuit', 19],
  ['City break', 115],
  ['Short trip', 87],
  ['Cruise', 8],
  ['Discovery', 143],
  ['Family', 48],
  ['sea and sun', 96],
  ['Swimming pool', 16],
  ['Premium', 32],
  ['Romantic', 35],
  ['Safari', 2],
  ['Upgrade', 11],
  ['All inclusive', 47],
  ['New arrivals', 85],
  ['More than 48H', 74],
].map(([label, count]) => ({
  label,
  count,
  href: label === 'Romantic' ? '#/travel/romantic' : null,
}));

// Offer text from frame 43:445; both cards retain the shared booking route.
window.A11Y_TRAVEL_OFFERS = [
  {
    country: 'MALDIVES',
    place: 'Atoll Meemu',
    hotel: 'Cinnamon Hakuraa Huraa 4*',
    price: '2 139',
    image: 'maldives-card.png',
    alt: 'Overwater bungalows surrounded by turquoise water in the Maldives',
    tags: ['ALL INCLUSIVE', 'WHITE SAND BEACH'],
  },
  {
    country: 'THAILAND',
    place: 'Phuket',
    hotel: 'Dusit Thani Laguna Phuket 5*',
    price: '265',
    image: 'thailand-card.png',
    alt: 'Pool and palm trees at a beachfront resort in Phuket',
    tags: ['SPA', 'GOLF'],
  },
];

window.A11Y_TRAVEL_DEPARTURES = [
  ['Marseille', 'Marseille'],
  ['Nantes', 'Nantes'],
  ['Paris', 'Paris'],
  ['Lyon', 'Lyon'],
  ['Nice', 'Nice'],
  ['Bordeaux', 'Bordeaux'],
  ['Toulouse', 'Toulouse'],
  ['Genève', 'Geneva'],
  ['Bruxelles', 'Brussels'],
].map(([label, city]) => ({ label, city }));
window.A11Y_TRAVEL_INCLUSIONS = [
  ['bed', 'The stay in a Garden View Room'],
  ['meal', 'All inclusive'],
  ['plane', 'Flights departing from the city of your choice (in the formula With transport)'],
  ['transfer', 'Round-trip airport/hotel transfer by seaplane'],
  ['plus', 'Local taxes of 23% included.'],
  ['plus', 'Reception and assistance at the airport'],
  ['plus', 'Environmental taxes included.'],
];

// Visible overlay 70:6381 in frame 43:706 overrides the background panel prices.
window.A11Y_TRAVEL_DURATIONS = [
  [5, 3159],
  [6, 3639],
  [7, 3719],
  [8, 4259],
  [9, 4359],
  [10, 4869],
  [11, 4999],
  [12, 5479],
  [13, 5789],
  [14, 6089],
].map(([nights, price]) => ({ nights, price }));

// Workshop calendar updated to 2027; prices and return-day offsets retain frame 43:767.
window.A11Y_TRAVEL_MONTHS = [
  ['2027-04', 'APR.'],
  ['2027-05', 'MAY'],
  ['2027-06', 'JUNE'],
  ['2027-07', 'JUL.'],
  ['2027-08', 'AUG.'],
].map(([id, label]) => ({ id, label, year: 2027 }));
window.A11Y_TRAVEL_DATES = [
  ['2027-06-19', 'Sat', 5689, '03/07/2027'],
  ['2027-06-20', 'Sun', 5719, '04/07/2027'],
  ['2027-06-21', 'Mon', 5719, '05/07/2027'],
  ['2027-06-22', 'Tue', 5719, '06/07/2027'],
  ['2027-06-23', 'Wed', 5949, '07/07/2027'],
  ['2027-06-24', 'Thu', 5949, '08/07/2027'],
  ['2027-06-25', 'Fri', 6009, '09/07/2027'],
].map(([id, weekday, price, returnDate], i) => ({
  id,
  weekday,
  day: 19 + i,
  price,
  returnDate,
  best: i === 0,
}));
