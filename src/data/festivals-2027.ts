// Bhutan's tentative festival dates for 2027 (running into January 2028).
// Source: ABTO / Department of Tourism list, "updated as of February 14, 2025". Name, place, date and thongdrel notes
// follow that list; spellings of places are tidied. Descriptions are written for the site. Dates follow the lunar
// calendar and are TENTATIVE. For a new year, replace this list and the PDF the festival page links to.

export type FestivalKind = 'Tshechu' | 'Drubchen & Ritual' | 'Temple Festival' | 'Nature & Community';

export interface Festival {
  name: string;
  place: string;
  district: string;
  /** ISO dates; `end` is left out for one-day events. */
  start: string;
  end?: string;
  /** A second, separate day (not a range). */
  also?: string;
  kind: FestivalKind;
  thongdrel?: boolean;
  about: string;
}

export const festivals: Festival[] = [
  { name: 'Lhamoi Dromchen', place: 'Trongsa Dzong', district: 'Trongsa', start: '2027-02-11', end: '2027-02-13', kind: 'Drubchen & Ritual', about: 'Rites and sacred dance honouring Palden Lhamo, the protector deity, in the courtyards of Trongsa Dzong.' },
  { name: 'Punakha Drubchen', place: 'Punakha Dzong', district: 'Punakha', start: '2027-02-13', end: '2027-02-15', kind: 'Drubchen & Ritual', about: 'A costumed militia re-enacts a 17th-century victory over invading Tibetan forces, a spectacle found only in Punakha.' },
  { name: 'Punakha Tshechu', place: 'Punakha Dzong', district: 'Punakha', start: '2027-02-16', end: '2027-02-18', kind: 'Tshechu', about: 'Masked dances in one of Bhutan’s most beautiful dzongs, where the Pho Chhu and Mo Chhu rivers meet.' },
  { name: 'Tharpaling Thongdrol', place: 'Tharpaling Lhakhang, Chumey', district: 'Bumthang', start: '2027-02-20', kind: 'Temple Festival', thongdrel: true, about: 'A single day built around the unveiling of a great sacred banner at a hillside temple above the Chumey valley.' },
  { name: 'Chorten Kora', place: 'Chorten Kora', district: 'Trashiyangtse', start: '2027-02-20', also: '2027-03-08', kind: 'Temple Festival', about: 'Pilgrims circle a great white stupa. The first day draws the Dakpa people from across the border in Arunachal; the second is the Bhutanese kora.' },
  { name: 'Tangsibi Mani', place: 'Tangsibi Lhakhang, Ura', district: 'Bumthang', start: '2027-02-22', end: '2027-02-24', kind: 'Temple Festival', about: 'An intimate village festival of prayer and dance in the high Ura valley.' },
  { name: 'Gomphu Kora', place: 'Gom Kora Lhakhang', district: 'Trashiyangtse', start: '2027-03-16', end: '2027-03-18', kind: 'Temple Festival', about: 'Pilgrims walk through the night around the temple and its sacred black rock, associated with Guru Rinpoche.' },
  { name: 'Talo Tshechu', place: 'Talo Goenpa', district: 'Punakha', start: '2027-03-16', end: '2027-03-18', kind: 'Tshechu', about: 'A ridge-top monastery festival known for its fine dress and wide views over the Punakha hills.' },
  { name: 'Gasa Tshechu', place: 'Gasa Dzong', district: 'Gasa', start: '2027-03-16', end: '2027-03-18', kind: 'Tshechu', about: 'Dances beneath the snow peaks of the far north, attended by valley farmers and highland families.' },
  { name: 'Zhemgang Tshechu', place: 'Zhemgang Dzong', district: 'Zhemgang', start: '2027-03-16', end: '2027-03-18', kind: 'Tshechu', about: 'A district festival in the little-visited forested south of central Bhutan.' },
  { name: 'Paro Tshechu', place: 'Rinpung Dzong', district: 'Paro', start: '2027-03-18', end: '2027-03-22', kind: 'Tshechu', thongdrel: true, about: 'Among Bhutan’s best-loved festivals: five days of cham, closing with the dawn unveiling of the Guru Rinpoche thongdrel.' },
  { name: 'Rhododendron Week', place: 'Shetemey, Merak', district: 'Trashigang', start: '2027-04-03', end: '2027-04-09', kind: 'Nature & Community', about: 'A week among the spring blooms in the highland home of the Brokpa people of Merak.' },
  { name: 'Domkhar Tshechu', place: 'Domkhar, Chumey', district: 'Bumthang', start: '2027-04-16', end: '2027-04-18', kind: 'Tshechu', about: 'A quiet village tshechu in the Chumey valley, close and unhurried.' },
  { name: 'Ura Yakchoe', place: 'Ura Lhakhang', district: 'Bumthang', start: '2027-04-18', end: '2027-04-22', kind: 'Temple Festival', about: 'Ura village gathers for days of dance, procession and blessing, one of Bumthang’s most distinctive celebrations.' },
  { name: 'Rhododendron Festival', place: 'Lamperi Botanical Park', district: 'Thimphu', start: '2027-04-22', end: '2027-04-23', kind: 'Nature & Community', about: 'Spring flowers, local food and performances in the botanical park near Dochula.' },
  { name: 'Nimalung Tshechu', place: 'Nimalung Dratshang, Chumey', district: 'Bumthang', start: '2027-06-12', end: '2027-06-14', kind: 'Tshechu', about: 'A summer monastery festival marking Guru Rinpoche’s birth anniversary, known for its great Guru thongdrel.' },
  { name: 'Kurjey Tshechu', place: 'Kurjey Lhakhang, Choekhor', district: 'Bumthang', start: '2027-06-14', kind: 'Tshechu', about: 'One day of monastic cham at the temple where Guru Rinpoche meditated and left the imprint of his body.' },
  { name: 'Tour of the Dragon', place: 'Bumthang to Thimphu', district: 'Cross-country', start: '2027-09-05', kind: 'Nature & Community', about: 'A one-day mountain bike race over high passes from central Bhutan to the capital, famous for its difficulty.' },
  { name: 'Thimphu Drubchen', place: 'Tashichho Dzong', district: 'Thimphu', start: '2027-10-05', kind: 'Drubchen & Ritual', about: 'A day of sacred rites and dance devoted to Palden Lhamo, ahead of the Thimphu Tshechu.' },
  { name: 'Wangdue Tshechu', place: 'Wangdue Phodrang', district: 'Wangdue Phodrang', start: '2027-10-08', end: '2027-10-10', kind: 'Tshechu', about: 'A long-standing district festival of cham and folk dance in the Wangdue valley.' },
  { name: 'Tamshing Phala Choepa', place: 'Tamshing Lhakhang', district: 'Bumthang', start: '2027-10-10', end: '2027-10-12', kind: 'Temple Festival', about: 'Held at the temple founded by the treasure revealer Pema Lingpa, with dances linked to him and a closing blessing.' },
  { name: 'Thimphu Tshechu', place: 'Tashichho Dzong', district: 'Thimphu', start: '2027-10-10', end: '2027-10-12', kind: 'Tshechu', about: 'The capital’s great festival: three days of dance, and the easiest tshechu to build a first journey around.' },
  { name: 'Gangtey Tshechu', place: 'Gangtey Goenpa', district: 'Wangdue Phodrang', start: '2027-10-13', end: '2027-10-15', kind: 'Tshechu', thongdrel: true, about: 'Monastery dances above the wide Phobjikha valley, with the thongdrel shown on the last day.' },
  { name: 'Jomolhari Mountain Festival', place: 'Dangochong', district: 'Thimphu', start: '2027-10-14', end: '2027-10-15', kind: 'Nature & Community', about: 'A highland gathering celebrating mountain life, herding culture and the snow leopard’s landscape.' },
  { name: 'Thangbi Mewang', place: 'Thangbi Lhakhang, Choekhor', district: 'Bumthang', start: '2027-10-15', end: '2027-10-16', kind: 'Temple Festival', about: 'A fire blessing: people pass through the flames to be cleansed, alongside masked dances and rituals.' },
  { name: 'Pemagatshel Tshechu', place: 'Pemagatshel Dzong', district: 'Pemagatshel', start: '2027-11-06', end: '2027-11-09', kind: 'Tshechu', thongdrel: true, about: 'An eastern district festival of four days, ending with the thongdrel.' },
  { name: 'Haa Tshechu', place: 'Lhakhang Karpo', district: 'Haa', start: '2027-11-06', end: '2027-11-08', kind: 'Tshechu', about: 'Dances at the White Temple in the secluded Haa valley, west of Paro.' },
  { name: 'Chhukha Tshechu', place: 'Chhukha Dzong', district: 'Chhukha', start: '2027-11-06', end: '2027-11-08', kind: 'Tshechu', about: 'The district’s annual gathering for cham and community, on the road to the southern plains.' },
  { name: 'Jakar Tshechu', place: 'Jakar Dzong, Choekhor', district: 'Bumthang', start: '2027-11-06', end: '2027-11-09', kind: 'Tshechu', about: 'Four days of dance at the dzong that watches over the Choekhor valley.' },
  { name: 'Dechenphu Tshechu', place: 'Dechenphu Lhakhang', district: 'Thimphu', start: '2027-11-08', kind: 'Tshechu', about: 'A single day of dance and prayer at an important protector temple above Thimphu.' },
  { name: 'Black-Necked Crane Festival', place: 'Gangtey Goenpa, Phobjikha', district: 'Wangdue Phodrang', start: '2027-11-11', kind: 'Nature & Community', about: 'Schoolchildren’s crane dances and folk performances welcome the endangered birds back for winter.' },
  { name: 'Jambay Lhakhang Drup', place: 'Jambay Lhakhang, Choekhor', district: 'Bumthang', start: '2027-11-14', end: '2027-11-17', kind: 'Temple Festival', about: 'At one of Bhutan’s oldest temples, famous for its night-time fire blessing and the sacred Tercham dance.' },
  { name: 'Prakhar Duchhoed', place: 'Prakhar Lhakhang, Chumey', district: 'Bumthang', start: '2027-11-15', end: '2027-11-17', kind: 'Temple Festival', about: 'Masked dances honouring Lama Thukse Dawa, a son of the treasure revealer Pema Lingpa.' },
  { name: 'Goenpai Drupchen', place: 'Trongsa Dzong', district: 'Trongsa', start: '2027-12-03', end: '2027-12-05', kind: 'Drubchen & Ritual', about: 'Three days of intensive protector rituals within the great dzong of central Bhutan.' },
  { name: 'Mongar Tshechu', place: 'Mongar Dzong', district: 'Mongar', start: '2027-12-06', end: '2027-12-08', kind: 'Tshechu', about: 'The eastern town gathers at its dzong for cham, song and winter reunion.' },
  { name: 'Phuentsholing Tshechu', place: 'Phuentsholing', district: 'Chhukha', start: '2027-12-06', end: '2027-12-08', kind: 'Tshechu', about: 'A warm-weather tshechu in the border town at the southern gateway to Bhutan.' },
  { name: 'Trashigang Tshechu', place: 'Trashigang Dzong', district: 'Trashigang', start: '2027-12-07', end: '2027-12-09', kind: 'Tshechu', about: 'The far east’s dzong festival, drawing highland and valley communities together.' },
  { name: 'Jambay Lhakhang Singye Cham', place: 'Jambay Lhakhang, Choekhor', district: 'Bumthang', start: '2027-12-13', kind: 'Temple Festival', about: 'One day devoted to the Singye Cham, with rituals and blessings at the ancient temple.' },
  { name: 'Nalakhar Tshechu', place: 'Ngang Lhakhang, Choekhor', district: 'Bumthang', start: '2027-12-13', end: '2027-12-15', kind: 'Tshechu', about: 'A small rural festival at the “Swan Temple”, far from the crowds.' },
  { name: 'Druk Wangyel Tshechu', place: 'Dochula Pass', district: 'Thimphu', start: '2027-12-13', kind: 'Tshechu', about: 'A national commemoration among the 108 chortens of Dochula, with the winter Himalaya as backdrop.' },
  { name: 'Trongsa Tshechu', place: 'Trongsa Dzong', district: 'Trongsa', start: '2028-01-05', end: '2028-01-09', kind: 'Tshechu', thongdrel: true, about: 'Five days in the largest dzong in Bhutan, closing with the thongdrel.' },
  { name: 'Lhuentse Tshechu', place: 'Lhuentse Dzong', district: 'Lhuentse', start: '2028-01-05', end: '2028-01-09', kind: 'Tshechu', thongdrel: true, about: 'A remote north-eastern festival in the ancestral district of the royal family, ending with the thongdrel.' },
  { name: 'Samdrup Jongkhar Tshechu', place: 'Samdrup Jongkhar', district: 'Samdrup Jongkhar', start: '2028-01-10', end: '2028-01-12', kind: 'Tshechu', about: 'Mid-winter dances in the south-eastern border town.' },
  { name: 'Nabji Lhakhang Drup', place: 'Nabji Lhakhang, Nabji', district: 'Trongsa', start: '2028-01-12', end: '2028-01-14', kind: 'Temple Festival', about: 'A village festival at the temple where, tradition says, Guru Rinpoche sealed a peace oath on a stone pillar.' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, month: MONTHS[m - 1], d };
};

/** "11–13" + "February", or "20 & 8" for two separate days. */
export function dateBlock(f: Festival) {
  const a = parts(f.start);
  if (f.also) {
    const b = parts(f.also);
    return { days: `${a.d} & ${b.d}`, month: `${a.month.slice(0, 3)} & ${b.month.slice(0, 3)}` };
  }
  return { days: f.end ? `${a.d}–${parts(f.end).d}` : String(a.d), month: a.month };
}

/** Full wording for screen readers: "11 to 13 February 2027". */
export function dateLabel(f: Festival) {
  const a = parts(f.start);
  if (f.also) {
    const b = parts(f.also);
    return `${a.d} ${a.month} and ${b.d} ${b.month} ${b.y}`;
  }
  return f.end ? `${a.d} to ${parts(f.end).d} ${a.month} ${a.y}` : `${a.d} ${a.month} ${a.y}`;
}

/** Festivals grouped by the month they start in, in date order. */
export function byMonth() {
  const groups: { id: string; month: string; year: number; items: Festival[] }[] = [];
  for (const f of [...festivals].sort((x, y) => x.start.localeCompare(y.start))) {
    const { month, y } = parts(f.start);
    const id = `${month.toLowerCase()}-${y}`;
    const group = groups.find((g) => g.id === id);
    if (group) group.items.push(f);
    else groups.push({ id, month, year: y, items: [f] });
  }
  return groups;
}

/** Today's date in Bhutan (UTC+6), as YYYY-MM-DD. */
export const bhutanToday = () => new Date(Date.now() + 6 * 3_600_000).toISOString().slice(0, 10);
/** A festival has passed once its last day is over. */
export const hasPassed = (f: Festival, today = bhutanToday()) => (f.also ?? f.end ?? f.start) < today;
