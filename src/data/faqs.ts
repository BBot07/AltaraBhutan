// The questions and answers shown on /faq and in the home page FAQ section. Both pages render from this file, and the
// FAQPage JSON-LD is generated from it too, so the structured data always matches the visible text.
// Answers may contain <a> links only (they are plain HTML on the page and stripped to text in the schema).

export interface Faq {
  question: string;
  answer: string;
}

export interface FaqCategory {
  eyebrow: string;
  heading: [string, string]; // plain words, then the gold word
  /** Two columns, as laid out on the page. */
  columns: Faq[][];
}

const link = (href: string, text: string) => `<a href="${href}" class="faq-contact-link">${text}</a>`;

const directBooking: Faq = {
  question: "What's the difference between booking directly through Altara Bhutan and going through a travel agent abroad?",
  answer:
    'Booking directly means your itinerary is designed by the people who actually run it on the ground in Bhutan — no markup, no middleman, and a planner who knows every guide and route personally.',
};
const different: Faq = {
  question: 'How is Altara Bhutan different from other Bhutan operators?',
  answer:
    'We only work in Bhutan, only plan private departures, and build every trip around how you want to feel — not a fixed template of sights to check off.',
};
const insurance: Faq = {
  question: 'Would we need travel insurance?',
  answer:
    'Yes — comprehensive travel insurance covering medical evacuation is required for entry into Bhutan, and we can recommend providers suited to the altitudes and regions on your route.',
};
const cancellation: Faq = {
  question: "What's the cancellation policy for travel to Bhutan?",
  answer:
    'Terms scale with how close to departure you cancel and are confirmed in writing before booking, so there are never surprises — ask your planner for the specifics of your itinerary.',
};

/** The /faq page, grouped by topic. */
export const faqCategories: FaqCategory[] = [
  {
    eyebrow: 'Planning Your Trip',
    heading: ['Planning &', 'Booking'],
    columns: [
      [
        directBooking,
        {
          question: 'What does it cost to visit Bhutan?',
          answer: `Every journey is quoted individually based on season, pace, and accommodation, since Bhutan has no fixed daily package rate — on top of that, every visitor pays the government's Sustainable Development Fee directly (USD 100 per adult per night, confirmed until 31 December 2029). See our ${link('/tariff', 'Tariff page')} for the current figures.`,
        },
      ],
      [
        different,
        {
          question: 'When is the best time to travel in Bhutan?',
          answer: `Spring (March–May) and autumn (September–November) bring the clearest skies and the major tshechu festivals, though winter offers rare stillness and near-empty monasteries for those who prefer quiet. More detail on our ${link('/about-bhutan', 'About Bhutan page')}.`,
        },
      ],
    ],
  },
  {
    eyebrow: 'Getting In',
    heading: ['Visa &', 'Entry'],
    columns: [
      [
        {
          question: 'Do I need a visa to visit Bhutan?',
          answer:
            "Most nationalities do, and it's arranged for you through Altara Bhutan once your trip is confirmed — there's no need to deal with an embassy yourself. Travelers from India, Bangladesh and the Maldives don't need a visa, only a permit.",
        },
        {
          question: 'What is the Sustainable Development Fee?',
          answer: `A per-night fee paid directly to the Bhutanese government, funding free healthcare, education and conservation for its citizens. The rate is USD 100 per person per night for adults and children aged 12 and over, USD 50 for children aged 6 to 11, and free for children under 6, confirmed until 31 December 2029. Indian nationals pay Nu. 1,200 per person per night, and separate regional rates apply for Bangladesh and the Maldives. Full current rates are on our ${link('/tariff', 'Tariff page')}.`,
        },
      ],
      [
        {
          question: 'How do I actually fly into Bhutan?',
          answer:
            'Only two airlines land in Bhutan, both into Paro — one of the most technically demanding approaches in the world, flown only in daylight, good weather. We handle your flight arrangements as part of planning your itinerary.',
        },
        {
          question: 'Is Bhutan safe to visit?',
          answer:
            'Bhutan is consistently ranked among the safest countries in Asia for travelers, with very low crime rates. The main things to plan around are altitude and mountain roads, not personal safety.',
        },
      ],
    ],
  },
  {
    eyebrow: 'Before You Pack',
    heading: ['Health &', 'Practical'],
    columns: [
      [
        insurance,
        {
          question: 'Is altitude sickness a concern?',
          answer:
            "Most of Bhutan's towns sit between 1,200m and 2,700m, which is comfortable for almost everyone. It only becomes a real consideration on higher treks like the Snowman or Jomolhari, and we pace those itineraries with acclimatization in mind.",
        },
      ],
      [
        cancellation,
        {
          question: 'What should I pack for Bhutan?',
          answer:
            "Layers, whatever the season — mornings and evenings are cool even in summer. Modest dress is expected at dzongs and monasteries (covered shoulders and knees), and comfortable, broken-in walking shoes matter more than anything technical unless you're trekking.",
        },
      ],
    ],
  },
];

/** The home page FAQ section: six questions in two columns. */
export const homeFaqColumns: Faq[][] = [
  [
    directBooking,
    {
      question: 'What does it cost to visit Bhutan?',
      answer:
        "Every journey is quoted individually based on season, pace, and accommodation, since Bhutan has no fixed daily package rate. Tell us roughly what you have in mind and we'll return a considered proposal.",
    },
    insurance,
  ],
  [
    different,
    {
      question: 'When is the best time to travel in Bhutan?',
      answer:
        'Spring (March–May) and autumn (September–November) bring the clearest skies and the major tshechu festivals, though winter offers rare stillness and near-empty monasteries for those who prefer quiet.',
    },
    cancellation,
  ],
];

const plain = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** FAQPage structured data for a list of questions (answers as plain text, no HTML). */
export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: plain(f.question),
      acceptedAnswer: { '@type': 'Answer', text: plain(f.answer) },
    })),
  };
}
