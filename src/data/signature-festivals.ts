// The six headline festivals: the cards on /festival-tours, which link to the festival's itinerary page. (The old guide pages
// at /festivals/* were removed in Dec 2026 and 301-redirect to the itineraries; the story, highlights and tips below are kept for reuse.)
// Dates are read from festivals-2027.ts (by name). Check the descriptions and photo captions before publishing.
import { dateLabel, festivals, type Festival } from './festivals-2027';

export interface SignatureFestival {
  slug: string;
  title: string;
  /** Names in festivals-2027.ts covered by this page, in date order. */
  events: string[];
  /** The itinerary page this card links to: a festival name in festivals-2027.ts. */
  itinerary: string;
  place: string;
  /** Card and banner photo. */
  image: string;
  imagePosition?: string;
  card: string;
  headline: [string, string]; // plain words, then the gold word(s)
  story: string[];
  highlights: string[];
  tips: { title: string; text: string }[];
  gallery: { image: string; caption: string }[];
}

const img = (file: string) => `/assets/images/image/${file}`;

export const signatureFestivals: SignatureFestival[] = [
  {
    slug: 'punakha-drubchen-tshechu',
    title: 'Punakha Drubchen & Tshechu',
    events: ['Punakha Drubchen', 'Punakha Tshechu'],
    itinerary: 'Punakha Drubchen',
    place: 'Punakha Dzong, Punakha',
    image: img('punakha-tshechu.webp'),
    card: 'A re-enacted 17th-century battle at Punakha Dzong, followed immediately by a classical tshechu.',
    headline: ['A Battle Remembered, Then A Season Of', 'Blessing'],
    story: [
      'Punakha holds two festivals back to back. The first, the Drubchen, remembers a 17th-century victory over invading forces from Tibet, when Zhabdrung Ngawang Namgyal, the unifier of Bhutan, defended the young state. Men dressed as the warriors of that time, the pazaps, gather and march in the dzong, bringing the story back to life.',
      'The Tshechu follows a day later, with masked cham dances in the courtyards. The setting is part of the experience: the dzong stands where the Pho Chhu and Mo Chhu rivers meet, in one of the warmest valleys in the country, which makes it a gentle choice for a winter journey.',
    ],
    highlights: ['The costumed militia of the Drubchen', 'Masked cham dances inside Punakha Dzong', 'The dzong at the meeting of two rivers', 'A mild valley climate in February', 'Easy to combine with Thimphu and Paro'],
    tips: [
      { title: 'How long to stay', text: 'Plan to be in Punakha for both events. They run across about six days with a short pause between them.' },
      { title: 'What to wear', text: 'Dress modestly, with covered shoulders and legs, and shoes you can slip off at temples.' },
      { title: 'Combine with', text: 'Chimi Lhakhang, the Khamsum Yulley Namgyal Chorten and a walk through the rice terraces.' },
    ],
    gallery: [
      { image: img('punakha-dzong.webp'), caption: 'Punakha Dzong' },
      { image: img('punakha-dzong1.webp'), caption: 'The dzong at dusk' },
      { image: img('punakha5.webp'), caption: 'The Punakha valley' },
    ],
  },
  {
    slug: 'paro-tshechu',
    title: 'Paro Tshechu',
    events: ['Paro Tshechu'],
    itinerary: 'Paro Tshechu',
    place: 'Rinpung Dzong, Paro',
    image: img('paro-tshechu.webp'),
    card: 'Five days of cham at Rinpung Dzong, closing with the dawn unveiling of the Guru Rinpoche thongdrel.',
    headline: ['Spring Comes To Paro In Masks And', 'Silk'],
    story: [
      'Paro Tshechu is one of Bhutan’s best-loved festivals. For five days families from across the valley arrive in their finest kira and gho to watch monks and lay dancers perform sacred cham, with stories of Guru Rinpoche told through movement, mask and music.',
      'The final morning is the moment many travel for. Before sunrise a vast appliqué banner of Guru Rinpoche, the thongdrel, is unfurled. Seeing it is believed to bring blessing and merit, and it is rolled away again before direct sunlight reaches it.',
    ],
    highlights: ['The dawn unveiling of the Guru thongdrel', 'Five days of masked cham dances', 'Families in festival dress', 'Tiger’s Nest within easy reach', 'Next to Bhutan’s international airport'],
    tips: [
      { title: 'Book early', text: 'This is a very popular week. Flights and hotels in Paro fill well ahead.' },
      { title: 'The last morning', text: 'Expect a very early start and a cold wait. Bring warm layers.' },
      { title: 'Combine with', text: 'The hike to Tiger’s Nest and a visit to Kyichu Lhakhang.' },
    ],
    gallery: [
      { image: img('taktshang.webp'), caption: 'Tiger’s Nest, Paro' },
      { image: img('paro-attractions-header.webp'), caption: 'Paro' },
      { image: img('masks.webp'), caption: 'Cham dancers' },
    ],
  },
  {
    slug: 'thimphu-tshechu',
    title: 'Thimphu Tshechu',
    events: ['Thimphu Drubchen', 'Thimphu Tshechu'],
    itinerary: 'Thimphu Tshechu',
    place: 'Tashichho Dzong, Thimphu',
    image: img('thimphu-tshechu.webp'),
    card: 'The capital’s great festival, with the Thimphu Drubchen a few days earlier.',
    headline: ['The Capital In Its Finest', 'Colours'],
    story: [
      'Thimphu Tshechu is the capital’s great gathering. Over three days the courtyard of Tashichho Dzong fills with spectators while dancers perform the cham, and atsaras, the masked clowns, move through the crowd keeping everyone laughing.',
      'A few days before it, the Thimphu Drubchen is a quieter day of ritual devoted to Palden Lhamo, a protector deity of Bhutan. Together they give a fuller picture of how devotion and celebration sit side by side.',
    ],
    highlights: ['Cham dances at Tashichho Dzong', 'The atsara clowns', 'The Drubchen rituals a few days earlier', 'Festival dress on display', 'Good hotels and easy access'],
    tips: [
      { title: 'Arrive early', text: 'The best places fill quickly, and security checks take time.' },
      { title: 'Dress code', text: 'Formal, modest clothing is expected inside the dzong. Hats and umbrellas may need to be put away.' },
      { title: 'Combine with', text: 'The Buddha Dordenma, the craft school and the weekend market.' },
    ],
    gallery: [
      { image: img('thimphu-tshechu-by-bassem-nimah97.webp'), caption: 'Thimphu Tshechu' },
      { image: img('thimphu-tshechu-by-bassem-nimah53.webp'), caption: 'Thimphu Tshechu' },
      { image: img('thimphu-tshechu-festival.webp'), caption: 'Tashichho Dzong' },
    ],
  },
  {
    slug: 'jomolhari-mountain-festival',
    title: 'Jomolhari Mountain Festival',
    events: ['Jomolhari Mountain Festival'],
    itinerary: 'Jomolhari Mountain Festival',
    place: 'Dangochong, near Mount Jomolhari',
    image: img('jhomolhari-festival-1.webp'),
    card: 'A highland celebration of mountain life and herding culture, reached on foot beneath Jomolhari.',
    headline: ['A Festival Beneath The', 'Mountain'],
    story: [
      'High below the snows of Mount Jomolhari, herding families gather to celebrate the life of the mountains. This is a community festival and not a monastery tshechu: expect highland dress, yaks, games, songs and local food.',
      'It also shines a light on conservation, since these valleys are home to the snow leopard and the people who share its landscape. Getting there is part of the story, because visitors walk in over several days and camp at altitude.',
    ],
    highlights: ['A multi-day walk up the Paro Chhu valley', 'Views of Mount Jomolhari', 'Highland dress, yaks and games', 'Nights under canvas', 'A small, community atmosphere'],
    tips: [
      { title: 'Fitness', text: 'The festival ground is at about 4,000 m. Walk in gradually and be comfortable with long days.' },
      { title: 'Pack for cold', text: 'Nights are freezing. A warm sleeping bag, layers and sun protection are essential.' },
      { title: 'Combine with', text: 'The October tshechus in Thimphu and Gangtey, which fall in the same week.' },
    ],
    gallery: [
      { image: img('highland-festival-dancers-snow-peaks.webp'), caption: 'Highland gathering' },
      { image: img('highland-festival-yak-parade.webp'), caption: 'Yaks at a highland festival' },
      { image: img('himalayas.webp'), caption: 'Himalayan peaks' },
    ],
  },
  {
    slug: 'black-necked-crane-festival',
    title: 'Black-Necked Crane Festival',
    events: ['Black-Necked Crane Festival'],
    itinerary: 'Black-Necked Crane Festival',
    place: 'Gangtey Goenpa, Phobjikha',
    image: img('blacknecked-crane-fest.webp'),
    card: 'Phobjikha welcomes the cranes back for winter with school dances and folk performances.',
    headline: ['The Day A Valley Welcomes Its', 'Cranes'],
    story: [
      'Each autumn, black-necked cranes fly from the Tibetan plateau to spend the winter on the wetlands of Phobjikha. The valley marks their return on 11 November in the courtyard of Gangtey Goenpa.',
      'Schoolchildren perform a crane dance in black and white costume, alongside folk songs and masked dances. It is a warm, local day that brings together faith, community and the protection of a rare bird.',
    ],
    highlights: ['The children’s crane dance', 'Cranes on the valley floor', 'Gangtey Goenpa above Phobjikha', 'The Gangtey Nature Trail', 'The same date every year'],
    tips: [
      { title: 'Watching the cranes', text: 'Keep your distance and stay quiet. Early morning and late afternoon are the best times.' },
      { title: 'Weather', text: 'Phobjikha is high, with crisp mornings and cold nights in November.' },
      { title: 'Combine with', text: 'Punakha, a few hours below, and the Crane Information Centre in the valley.' },
    ],
    gallery: [
      { image: img('spot-the-endangered-black-necked-crane.webp'), caption: 'Black-necked crane' },
      { image: img('phobjikha3.webp'), caption: 'The Phobjikha valley floor' },
      { image: img('birdwatching5.webp'), caption: 'A black-necked crane' },
    ],
  },
  {
    slug: 'jambay-lhakhang-drup',
    title: 'Jambay Lhakhang Drup',
    events: ['Jambay Lhakhang Drup'],
    itinerary: 'Jambay Lhakhang Drup',
    place: 'Jambay Lhakhang, Bumthang',
    image: img('bumthang-festival.webp'),
    card: 'At one of Bhutan’s oldest temples, famous for its night-time fire blessing and sacred dances.',
    headline: ['Fire And Dance At An Ancient', 'Temple'],
    story: [
      'Jambay Lhakhang is one of the oldest temples in Bhutan, traditionally dated to the 7th century. Its festival brings the Choekhor valley together for days of dance, prayer and reunion.',
      'It is best known for two night-time observances. In the Mewang, a fire blessing, people pass beneath or beside burning gateways of dry brush to be cleansed. The Tercham is a sacred dance performed without clothing, under strict rules, and photography of it is not allowed.',
    ],
    highlights: ['The Mewang fire blessing', 'Masked dances at the temple', 'One of Bhutan’s oldest sacred sites', 'Prakhar Duchhoed nearby in the same week', 'The temples of the Bumthang valley'],
    tips: [
      { title: 'Respect the rules', text: 'Follow your guide’s advice on photography, especially at night.' },
      { title: 'Stay safe', text: 'The fire blessing is crowded. Wear natural fabrics and stand where your guide suggests.' },
      { title: 'Getting there', text: 'Bumthang is a long and scenic drive from Paro, so allow time on both sides.' },
    ],
    gallery: [
      { image: img('bumthang-view.webp'), caption: 'The Bumthang valley' },
      { image: img('jakar.webp'), caption: 'Jakar Dzong' },
      { image: img('bumthangtamzhing.webp'), caption: 'Tamshing, Bumthang' },
    ],
  },
];

/** The calendar entries behind a page. */
export const eventsOf = (s: SignatureFestival): Festival[] => s.events.map((name) => festivals.find((f) => f.name === name)!);
/** The headline event's date, for the card ("Punakha" spans both events). */
export const datesOf = (s: SignatureFestival): string => {
  const list = eventsOf(s);
  if (s.slug === 'punakha-drubchen-tshechu') return '13 to 18 February 2027';
  return dateLabel(list[list.length - 1]);
};
