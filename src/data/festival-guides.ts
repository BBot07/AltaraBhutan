// Extra guide text for itinerary pages that people already find on Google. Add an entry keyed by festival name.
// Rhododendron Festival facts: Royal Botanical Park article on Wikipedia and Bhutan tour operators (read Dec 2026).
// Check the programme and park details with the organisers before each season.
export interface FestivalGuide {
  /** Page title and meta description that replace the automatic ones. */
  seoTitle: string;
  seoDescription: string;
  heading: [string, string]; // plain words, then the gold word(s)
  blocks: { title: string; text?: string; list?: string[] }[];
  related?: { label: string; href: string }[];
}

export const festivalGuides: Record<string, FestivalGuide> = {
  'Rhododendron Festival': {
    seoTitle: 'Rhododendron Festival Bhutan 2027: Dates & Tour | Altara',
    seoDescription:
      'Rhododendron Festival Bhutan 2027, 22–23 April at the Royal Botanical Park, Lamperi: what to see, walking trails, how to get there and a private tour.',
    heading: ['The Rhododendron Festival In', 'Bhutan'],
    blocks: [
      {
        title: 'When and where is it?',
        text: 'The 2027 festival is listed for 22 to 23 April at the Royal Botanical Park in Lamperi, about 30 km from Thimphu on the road towards Punakha, near the Dochula Pass. The date is tentative and we reconfirm it before you book.',
      },
      {
        title: 'The botanical park',
        text: 'Opened in 2008 as Bhutan’s first botanical park, Lamperi rises from about 2,100 m to 3,750 m. Its garden holds 46 species of rhododendron, 18 of them native to the park, among oak, magnolia, birch and more than a hundred kinds of fern. Different species flower from about mid-March to early August, so late April is well inside the season.',
      },
      {
        title: 'What happens at the festival',
        text: 'It is a relaxed community celebration of spring, quite unlike a monastery tshechu. In past years visitors have found folk songs and masked dances, local food, archery and guided walks among the blooms. The programme is set each year, so your guide confirms it closer to the date.',
      },
      {
        title: 'Walking trails',
        list: ['Rhododendron Walk: about 1 km', 'Serchu Nature Trail: about 1 km', 'Dochula Nature Trail: about 1.5 km', 'Lumitsawa Ancient Trail: about 4.7 km'],
      },
      {
        title: 'What to wear and bring',
        text: 'The park is high, so mornings can be cold even in April. Bring layers, a light rain jacket, sturdy shoes, sun protection and a camera. Stay on the paths and leave the flowers on the plants.',
      },
      {
        title: 'Combine it with',
        text: 'The 108 chortens of Dochula Pass are just up the road, and the Punakha valley lies beyond. In the same month you can also add the highland Rhododendron Week at Merak in eastern Bhutan or the Ura Yakchoe in Bumthang.',
      },
    ],
    related: [
      { label: 'Rhododendron Week, Merak', href: '/festival-tours/festival-rhododendron-week' },
      { label: 'Ura Yakchoe', href: '/festival-tours/festival-ura-yakchoe' },
      { label: 'All 2027 festival dates', href: '/festival-calendar' },
    ],
  },
  'Rhododendron Week': {
    seoTitle: 'Rhododendron Week Merak 2027: Dates & Tour | Altara',
    seoDescription:
      'Rhododendron Week at Merak, Trashigang, 3–9 April 2027: spring blooms in the Brokpa highlands of eastern Bhutan, with a private day-by-day tour.',
    heading: ['Spring In The Highlands Of', 'Merak'],
    blocks: [
      {
        title: 'Which rhododendron event?',
        text: 'Rhododendron Week is held in the eastern highlands of Merak. It is a different event from the two-day Rhododendron Festival at the Royal Botanical Park near Thimphu later in April, which is far easier to reach.',
      },
    ],
    related: [{ label: 'Rhododendron Festival, Lamperi', href: '/festival-tours/festival-rhododendron-festival' }],
  },
};
