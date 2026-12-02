// A day-by-day itinerary for every festival in festivals-2027.ts. Each is built from: the road legs INTO the festival's
// base, one day to explore it, the festival day(s), and the legs OUT. Calendar dates are worked out from the festival's
// own dates, so changing a date there moves the whole itinerary.
// Drive times, trek stages and elevations are APPROXIMATE (written from general knowledge) and must be checked by
// someone who runs these routes before a trip is sold.
import { festivals, type Festival } from './festivals-2027';

export interface Day {
  title: string;
  /** "Driving 5 to 6 hrs", "Trek 6 to 7 hrs", "Flight" ... */
  travel?: string;
  elevation?: string;
  text: string;
  see?: string[];
  overnight?: string;
}
export interface PlannedDay extends Day {
  number: number;
  date: string; // ISO
  festivalDay: boolean;
}
export interface Plan {
  slug: string;
  festival: Festival;
  days: PlannedDay[];
  nights: number;
  entry: string;
  /** Extra caution shown on the page (visas, altitude, long drives). */
  note?: string;
}

export const festivalSlug = (f: Festival) =>
  'festival-' + f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------------- road legs ---------------- */
const hotel = (town: string) => `Hotel in ${town}`;

const arriveParo: Day = { title: 'Arrive In Paro', travel: 'Flight into Paro', elevation: '2,200 m', text: 'Fly into Paro, where your guide and driver meet you. Settle in and take a gentle walk through the town to adjust to the altitude.', see: ['Paro town', 'Rinpung Dzong from the bridge'], overnight: hotel('Paro') };
const parotoThimphu: Day = { title: 'Arrive In Paro And Drive To Thimphu', travel: 'Driving 1.5 hrs', elevation: '2,320 m', text: 'Meet your guide at Paro airport and follow the river valleys to the capital. The afternoon is kept easy.', see: ['Tachog Lhakhang', 'Buddha Dordenma'], overnight: hotel('Thimphu') };
const toPunakha: Day = { title: 'Thimphu To Punakha Over Dochula', travel: 'Driving 3 hrs', elevation: '1,200 m', text: 'Cross the Dochula pass, with its 108 chortens, and descend into the warm Punakha valley.', see: ['Dochula chortens', 'Chimi Lhakhang'], overnight: hotel('Punakha') };
const toTrongsa: Day = { title: 'Punakha To Trongsa', travel: 'Driving 5 to 6 hrs', elevation: '2,200 m', text: 'A long and beautiful road over the Pele La into central Bhutan.', see: ['Pele La', 'Chendebji Chorten'], overnight: hotel('Trongsa') };
const toBumthang: Day = { title: 'Trongsa To Bumthang', travel: 'Driving 2.5 to 3 hrs', elevation: '2,600 m', text: 'Cross the Yotong La into the broad valleys of Bumthang.', see: ['Trongsa Dzong viewpoint', 'Chumey weaving villages'], overnight: hotel('Bumthang') };

const parotoParoOut: Day = { title: 'Fly Out From Paro', travel: 'Flight from Paro', text: 'Transfer to the airport for your onward flight.' };
const thimphuToParo: Day = { title: 'Thimphu To Paro', travel: 'Driving 1.5 hrs', elevation: '2,200 m', text: 'Return to Paro, with time for the market and a farmhouse evening.', see: ['Kyichu Lhakhang', 'Paro farmhouse'], overnight: hotel('Paro') };
const punakhaToParo: Day = { title: 'Punakha To Paro', travel: 'Driving 4 hrs', elevation: '2,200 m', text: 'Climb back over Dochula and continue to Paro.', see: ['Dochula', 'Kyichu Lhakhang'], overnight: hotel('Paro') };
const bumthangToPunakha: Day = { title: 'Bumthang To Punakha', travel: 'Driving 7 hrs', elevation: '1,200 m', text: 'Retrace the road west through Trongsa and over the Pele La.', see: ['Trongsa Dzong', 'Pele La'], overnight: hotel('Punakha') };
const trongsaToPunakha: Day = { title: 'Trongsa To Punakha', travel: 'Driving 5 to 6 hrs', elevation: '1,200 m', text: 'Drive back west over the Pele La to Punakha.', see: ['Chendebji Chorten', 'Pele La'], overnight: hotel('Punakha') };

// Eastern Bhutan is entered and left overland through Samdrup Jongkhar (from Guwahati in India).
const arriveSJ: Day = { title: 'Guwahati To Samdrup Jongkhar', travel: 'Driving 2.5 to 3 hrs', elevation: '200 m', text: 'Meet your driver in Guwahati, drive to the border and complete entry formalities in Samdrup Jongkhar.', see: ['Samdrup Jongkhar town', 'Zangtopelri temple'], overnight: hotel('Samdrup Jongkhar') };
const sjToTrashigang: Day = { title: 'Samdrup Jongkhar To Trashigang', travel: 'Driving 7 to 8 hrs', elevation: '1,100 m', text: 'Climb from the plains through forest and ridge villages to the far east.', see: ['Deothang', 'Sherubtse College, Kanglung'], overnight: hotel('Trashigang') };
const trashigangToSJ: Day = { title: 'Trashigang To Samdrup Jongkhar', travel: 'Driving 7 to 8 hrs', elevation: '200 m', text: 'The long descent back to the southern border.', see: ['Kanglung', 'Deothang'], overnight: hotel('Samdrup Jongkhar') };
const departSJ: Day = { title: 'Samdrup Jongkhar To Guwahati', travel: 'Driving 2.5 to 3 hrs', text: 'Cross back into India and transfer to Guwahati for your onward flight.' };
const trashigangToMongar: Day = { title: 'Trashigang To Mongar', travel: 'Driving 3.5 to 4 hrs', elevation: '1,600 m', text: 'Follow the river gorges west to Mongar.', see: ['Drametse viewpoint', 'Mongar town'], overnight: hotel('Mongar') };
const mongarToTrashigang: Day = { title: 'Mongar To Trashigang', travel: 'Driving 3.5 to 4 hrs', elevation: '1,100 m', text: 'Drive back east towards Trashigang.', see: ['Gori Dzong ruins', 'Trashigang Dzong'], overnight: hotel('Trashigang') };

const eastIn = [arriveSJ, sjToTrashigang];
const eastOut = [trashigangToSJ, departSJ];
const centralIn = [parotoThimphu, toPunakha, toTrongsa, toBumthang];
const centralOut = [bumthangToPunakha, punakhaToParo, parotoParoOut];

/* ---------------- bases ---------------- */
interface Base {
  town: string;
  elevation: string;
  inbound: Day[];
  explore: Day;
  outbound: Day[];
  /** Where you sleep during the festival days. */
  stay?: string;
  entry?: 'Paro' | 'Samdrup Jongkhar';
  note?: string;
}
const explore = (title: string, text: string, see: string[], town: string, elevation: string, travel?: string): Day => ({ title, text, see, travel, elevation, overnight: hotel(town) });

const bases = {
  paro: { town: 'Paro', elevation: '2,200 m', inbound: [arriveParo], explore: explore('Hike To Tiger’s Nest', 'Walk up through pine forest to Taktsang, Bhutan’s cliff-side monastery, before the festival crowds arrive.', ['Taktsang Monastery', 'Kyichu Lhakhang'], 'Paro', '3,120 m at Taktsang', 'Hike 4 to 5 hrs'), outbound: [parotoParoOut] },
  thimphu: { town: 'Thimphu', elevation: '2,320 m', inbound: [parotoThimphu], explore: explore('Thimphu In A Day', 'Craft workshops, temples and the weekend market of the capital.', ['National Memorial Chorten', 'Buddha Dordenma', 'Zorig Chusum craft school', 'Changangkha Lhakhang'], 'Thimphu', '2,320 m'), outbound: [thimphuToParo, parotoParoOut] },
  punakha: { town: 'Punakha', elevation: '1,200 m', inbound: [parotoThimphu, toPunakha], explore: explore('Punakha Valley', 'Walk across rice terraces and the long suspension bridge before the festival days.', ['Khamsum Yulley Namgyal Chorten', 'Punakha suspension bridge', 'Chimi Lhakhang'], 'Punakha', '1,200 m'), outbound: [punakhaToParo, parotoParoOut] },
  talo: { town: 'Punakha', elevation: '1,200 m (Talo is higher)', inbound: [parotoThimphu, toPunakha], explore: explore('Punakha Dzong And Valley', 'See the great dzong at the meeting of two rivers.', ['Punakha Dzong', 'Chimi Lhakhang'], 'Punakha', '1,200 m'), outbound: [punakhaToParo, parotoParoOut] },
  gasa: { town: 'Gasa', elevation: '2,850 m', inbound: [parotoThimphu, toPunakha, { title: 'Punakha To Gasa', travel: 'Driving 4 hrs', elevation: '2,850 m', text: 'Follow the Mo Chhu north into the mountains of Jigme Dorji National Park.', see: ['Mo Chhu valley', 'Gasa viewpoint'], overnight: hotel('Gasa') }], explore: explore('Gasa Hot Springs', 'Walk the forest trails and soak at the hot springs below the village.', ['Gasa Tsachu', 'Gasa Dzong'], 'Gasa', '2,850 m'), outbound: [{ title: 'Gasa To Punakha', travel: 'Driving 4 hrs', elevation: '1,200 m', text: 'Return down the valley to Punakha.', see: ['Mo Chhu valley'], overnight: hotel('Punakha') }, punakhaToParo, parotoParoOut] },
  wangdue: { town: 'Punakha', elevation: '1,300 m', inbound: [parotoThimphu, toPunakha], explore: explore('Punakha Before Wangdue', 'A slow day in the neighbouring valley.', ['Punakha Dzong', 'Chimi Lhakhang', 'Rinchengang village'], 'Punakha', '1,200 m'), outbound: [punakhaToParo, parotoParoOut] },
  gangtey: { town: 'Phobjikha', elevation: '2,900 m', inbound: [parotoThimphu, toPunakha, { title: 'Punakha To Phobjikha', travel: 'Driving 3 hrs', elevation: '2,900 m', text: 'Climb into the wide glacial valley of Phobjikha.', see: ['Gangtey Goenpa viewpoint'], overnight: hotel('Phobjikha') }], explore: explore('Phobjikha Nature Trail', 'Walk the valley floor through villages and pine forest.', ['Gangtey Nature Trail', 'Black-Necked Crane Information Centre'], 'Phobjikha', '2,900 m', 'Walk 2 hrs'), outbound: [{ title: 'Phobjikha To Paro', travel: 'Driving 5 to 6 hrs', elevation: '2,200 m', text: 'Drive west over Dochula to Paro.', see: ['Dochula'], overnight: hotel('Paro') }, parotoParoOut] },
  haa: { town: 'Haa', elevation: '2,700 m', inbound: [arriveParo, { title: 'Paro To Haa Over Chele La', travel: 'Driving 2.5 hrs', elevation: '2,700 m', text: 'Cross the Chele La, the highest motorable pass on this route, into the Haa valley.', see: ['Chele La', 'Haa valley villages'], overnight: hotel('Haa') }], explore: explore('The Haa Valley', 'Visit the two old temples and walk between farmhouses.', ['Lhakhang Karpo', 'Lhakhang Nagpo', 'Farmhouse lunch'], 'Haa', '2,700 m'), outbound: [{ title: 'Haa To Paro', travel: 'Driving 2.5 hrs', elevation: '2,200 m', text: 'Return over the Chele La to Paro.', see: ['Chele La'], overnight: hotel('Paro') }, parotoParoOut] },
  trongsa: { town: 'Trongsa', elevation: '2,200 m', inbound: [parotoThimphu, toPunakha, toTrongsa], explore: explore('Trongsa And The Royal Story', 'Learn how the monarchy grew from this valley.', ['Trongsa Dzong', 'Ta Dzong royal museum'], 'Trongsa', '2,200 m'), outbound: [trongsaToPunakha, punakhaToParo, parotoParoOut] },
  nabji: { town: 'Nabji', elevation: '1,300 m', inbound: [parotoThimphu, toPunakha, toTrongsa, { title: 'Trongsa To Nabji', travel: 'Driving 5 hrs, partly on rough farm road', elevation: '1,300 m', text: 'Travel south into warm forested hills to the village of Nabji.', see: ['Jigme Singye Wangchuck National Park'], overnight: 'Village homestay or camp in Nabji' }], explore: { title: 'Nabji Village Life', text: 'Meet village families and see the temple and its oath pillar.', see: ['Nabji Lhakhang', 'Stone pillar of oath'], elevation: '1,300 m', overnight: 'Village homestay or camp in Nabji' }, stay: 'Village homestay or camp in Nabji', outbound: [{ title: 'Nabji To Trongsa', travel: 'Driving 5 hrs', elevation: '2,200 m', text: 'Climb back to Trongsa.', overnight: hotel('Trongsa') }, trongsaToPunakha, punakhaToParo, parotoParoOut], note: 'Nabji is remote, with simple village accommodation. Road access should be confirmed close to travel.' },
  zhemgang: { town: 'Zhemgang', elevation: '1,900 m', inbound: [parotoThimphu, toPunakha, toTrongsa, { title: 'Trongsa To Zhemgang', travel: 'Driving 4 hrs', elevation: '1,900 m', text: 'Head south along ridges thick with subtropical forest.', see: ['Zhemgang forests'], overnight: hotel('Zhemgang') }], explore: explore('Zhemgang Villages And Birdlife', 'This district is known for its forests and birds.', ['Birdwatching walk', 'Zhemgang Dzong'], 'Zhemgang', '1,900 m'), outbound: [{ title: 'Zhemgang To Trongsa', travel: 'Driving 4 hrs', elevation: '2,200 m', text: 'Drive north to Trongsa.', overnight: hotel('Trongsa') }, trongsaToPunakha, punakhaToParo, parotoParoOut] },
  jakar: { town: 'Bumthang', elevation: '2,600 m', inbound: centralIn, explore: explore('Sacred Bumthang', 'Walk between the oldest temples of the Choekhor valley.', ['Jambay Lhakhang', 'Kurjey Lhakhang', 'Tamshing Lhakhang', 'Jakar Dzong'], 'Bumthang', '2,600 m'), outbound: centralOut },
  chumey: { town: 'Bumthang', elevation: '2,600 to 2,800 m', inbound: centralIn, explore: explore('Chumey Valley', 'Weaving villages and quiet monasteries in the first valley of Bumthang.', ['Yathra weaving centre', 'Nimalung monastery', 'Jakar Dzong'], 'Bumthang', '2,750 m'), outbound: centralOut },
  ura: { town: 'Ura', elevation: '3,100 m', inbound: centralIn, explore: explore('Bumthang To Ura', 'Drive over the Shertang La to the stone-paved village of Ura.', ['Ura village', 'Membartsho (Burning Lake)'], 'Ura or Bumthang', '3,100 m', 'Driving 1.5 to 2 hrs'), stay: 'Farm stay in Ura or hotel in Bumthang', outbound: centralOut },
  mongar: { town: 'Mongar', elevation: '1,600 m', entry: 'Samdrup Jongkhar', inbound: [...eastIn, trashigangToMongar], explore: explore('Mongar And Drametse', 'Visit the eastern valley’s best-known temple.', ['Drametse monastery', 'Mongar Dzong'], 'Mongar', '1,600 m'), outbound: [mongarToTrashigang, ...eastOut] },
  lhuentse: { town: 'Lhuentse', elevation: '1,450 m', entry: 'Samdrup Jongkhar', inbound: [...eastIn, trashigangToMongar, { title: 'Mongar To Lhuentse', travel: 'Driving 3 hrs', elevation: '1,450 m', text: 'Follow the Kuri Chhu north to Lhuentse.', see: ['Kuri Chhu gorge'], overnight: hotel('Lhuentse') }], explore: explore('Weavers And The Great Guru Statue', 'Meet the weavers of kishuthara silk and visit Takila.', ['Khoma weaving village', 'Takila Guru Nangsi statue', 'Lhuentse Dzong'], 'Lhuentse', '1,450 m'), outbound: [{ title: 'Lhuentse To Mongar', travel: 'Driving 3 hrs', elevation: '1,600 m', text: 'Return south to Mongar.', overnight: hotel('Mongar') }, mongarToTrashigang, ...eastOut] },
  trashigang: { town: 'Trashigang', elevation: '1,100 m', entry: 'Samdrup Jongkhar', inbound: eastIn, explore: explore('Radhi And Rangjung', 'Visit the silk-weaving villages above Trashigang.', ['Radhi village', 'Rangjung monastery', 'Trashigang Dzong'], 'Trashigang', '1,100 m'), outbound: eastOut },
  gomkora: { town: 'Trashigang', elevation: '1,100 m', entry: 'Samdrup Jongkhar', inbound: eastIn, explore: explore('Trashiyangtse Day', 'A first look at the north-eastern valley and its craftspeople.', ['Chorten Kora', 'Wood-turning and paper workshops'], 'Trashigang', '1,750 m', 'Driving 4 hrs round trip'), outbound: eastOut },
  yangtse: { town: 'Trashiyangtse', elevation: '1,750 m', entry: 'Samdrup Jongkhar', inbound: [...eastIn, { title: 'Trashigang To Trashiyangtse', travel: 'Driving 2 hrs', elevation: '1,750 m', text: 'Drive north past Gom Kora to Trashiyangtse.', see: ['Gom Kora'], overnight: hotel('Trashiyangtse') }], explore: explore('Crafts Of Trashiyangtse', 'The district is known for wooden bowls and handmade paper.', ['Zorig Chusum institute', 'Paper workshop', 'Bumdeling'], 'Trashiyangtse', '1,750 m'), outbound: [{ title: 'Trashiyangtse To Trashigang', travel: 'Driving 2 hrs', elevation: '1,100 m', text: 'Return to Trashigang.', overnight: hotel('Trashigang') }, ...eastOut] },
  merak: { town: 'Merak', elevation: '3,500 m', entry: 'Samdrup Jongkhar', inbound: [...eastIn, { title: 'Trashigang To Merak', travel: 'Driving 4 to 5 hrs', elevation: '3,500 m', text: 'Climb to the highland village of the Brokpa.', see: ['Phongmey valley', 'Merak village'], overnight: 'Homestay or camp in Merak' }], explore: { title: 'Meet The Brokpa', elevation: '3,500 m', text: 'A quiet day to adjust to the height and learn about yak-herding life.', see: ['Merak village walk', 'Brokpa dress and weaving'], overnight: 'Homestay or camp in Merak' }, stay: 'Homestay or camp in Merak', outbound: [{ title: 'Merak To Trashigang', travel: 'Driving 4 to 5 hrs', elevation: '1,100 m', text: 'Descend to Trashigang.', overnight: hotel('Trashigang') }, ...eastOut], note: 'Merak is high and remote, with simple accommodation. The festival runs for a week; this journey attends the first three days.' },
  pemagatshel: { town: 'Pemagatshel', elevation: '1,650 m', entry: 'Samdrup Jongkhar', inbound: [arriveSJ, { title: 'Samdrup Jongkhar To Pemagatshel', travel: 'Driving 5 hrs', elevation: '1,650 m', text: 'Climb into the green hills of Pemagatshel.', see: ['Deothang'], overnight: hotel('Pemagatshel') }], explore: explore('Pemagatshel Villages', 'Walk through villages known for weaving and local crafts.', ['Village walk', 'Pemagatshel Dzong'], 'Pemagatshel', '1,650 m'), outbound: [{ title: 'Pemagatshel To Samdrup Jongkhar', travel: 'Driving 5 hrs', elevation: '200 m', text: 'Return to the border town.', overnight: hotel('Samdrup Jongkhar') }, departSJ] },
  sjongkhar: { town: 'Samdrup Jongkhar', elevation: '200 m', entry: 'Samdrup Jongkhar', inbound: [arriveSJ], explore: explore('Southern Foothills', 'A day between the plains and the first hills.', ['Deothang', 'Zangtopelri temple', 'Local market'], 'Samdrup Jongkhar', '200 to 850 m'), outbound: [departSJ] },
  chhukha: { town: 'Chhukha', elevation: '1,800 m', inbound: [parotoThimphu, { title: 'Thimphu To Chhukha', travel: 'Driving 3 to 4 hrs', elevation: '1,800 m', text: 'Follow the Wang Chhu south from the capital.', see: ['Wang Chhu gorge'], overnight: hotel('Chhukha') }], explore: explore('Chhukha Valley', 'A relaxed day in a district most travellers only pass through.', ['Chhukha Dzong', 'Village walk'], 'Chhukha', '1,800 m'), outbound: [{ title: 'Chhukha To Paro', travel: 'Driving 3.5 to 4 hrs', elevation: '2,200 m', text: 'Drive back north to Paro.', overnight: hotel('Paro') }, parotoParoOut] },
  phuentsholing: { town: 'Phuentsholing', elevation: '300 m', inbound: [parotoThimphu, { title: 'Thimphu To Phuentsholing', travel: 'Driving 5 to 6 hrs', elevation: '300 m', text: 'Descend from the mountains to the southern gateway.', see: ['Kharbandi monastery'], overnight: hotel('Phuentsholing') }], explore: explore('Border Town Day', 'Markets, temples and the warmth of the foothills.', ['Zangtopelri temple', 'Kharbandi monastery', 'Amo Chhu riverside'], 'Phuentsholing', '300 m'), outbound: [{ title: 'Phuentsholing To Paro', travel: 'Driving 5 hrs', elevation: '2,200 m', text: 'Climb back to Paro.', overnight: hotel('Paro') }, parotoParoOut] },
} satisfies Record<string, Base>;

const baseFor: Record<string, keyof typeof bases> = {
  'Lhamoi Dromchen': 'trongsa', 'Punakha Drubchen': 'punakha', 'Punakha Tshechu': 'punakha', 'Tharpaling Thongdrol': 'chumey',
  'Chorten Kora': 'yangtse', 'Tangsibi Mani': 'ura', 'Gomphu Kora': 'gomkora', 'Talo Tshechu': 'talo', 'Gasa Tshechu': 'gasa',
  'Zhemgang Tshechu': 'zhemgang', 'Paro Tshechu': 'paro', 'Rhododendron Week': 'merak', 'Domkhar Tshechu': 'chumey',
  'Ura Yakchoe': 'ura', 'Rhododendron Festival': 'thimphu', 'Nimalung Tshechu': 'chumey', 'Kurjey Tshechu': 'jakar',
  'Thimphu Drubchen': 'thimphu', 'Wangdue Tshechu': 'wangdue', 'Tamshing Phala Choepa': 'jakar', 'Thimphu Tshechu': 'thimphu',
  'Gangtey Tshechu': 'gangtey', 'Thangbi Mewang': 'jakar', 'Pemagatshel Tshechu': 'pemagatshel', 'Haa Tshechu': 'haa',
  'Chhukha Tshechu': 'chhukha', 'Jakar Tshechu': 'jakar', 'Dechenphu Tshechu': 'thimphu', 'Black-Necked Crane Festival': 'gangtey',
  'Jambay Lhakhang Drup': 'jakar', 'Prakhar Duchhoed': 'chumey', 'Goenpai Drupchen': 'trongsa', 'Mongar Tshechu': 'mongar',
  'Phuentsholing Tshechu': 'phuentsholing', 'Trashigang Tshechu': 'trashigang', 'Jambay Lhakhang Singye Cham': 'jakar',
  'Nalakhar Tshechu': 'jakar', 'Druk Wangyel Tshechu': 'thimphu', 'Trongsa Tshechu': 'trongsa', 'Lhuentse Tshechu': 'lhuentse',
  'Samdrup Jongkhar Tshechu': 'sjongkhar', 'Nabji Lhakhang Drup': 'nabji',
};

/* ---------------- festivals that need their own plan ---------------- */
interface Custom {
  before: Day[];
  during: Day[];
  after: Day[];
  note: string;
}
const camp = (name: string) => `Camp at ${name}`;
const custom: Record<string, Custom> = {
  'Jomolhari Mountain Festival': {
    before: [
      arriveParo,
      { title: 'Acclimatise In Paro', travel: 'Hike 4 to 5 hrs', elevation: '3,120 m at Taktsang', text: 'Walk to Tiger’s Nest as preparation for the trek.', see: ['Taktsang Monastery', 'Drukgyel Dzong'], overnight: hotel('Paro') },
      { title: 'Trek To Thangthangkha', travel: 'Short drive, then trek 7 to 8 hrs', elevation: '3,600 m', text: 'Drive to the road head and walk up the Paro Chhu valley.', see: ['Forest and river trail'], overnight: camp('Thangthangkha') },
      { title: 'Trek To Jangothang', travel: 'Trek 6 to 7 hrs', elevation: '4,080 m', text: 'Pass the villages of Soe to the base of Mount Jomolhari.', see: ['Soe villages', 'Jomolhari views'], overnight: camp('Jangothang') },
    ],
    during: [
      { title: 'Jomolhari Mountain Festival, Day One', elevation: 'About 4,000 m', text: 'Highland communities gather near Dangochong beneath the mountain.', see: ['Herders’ performances', 'Local food'], overnight: camp('Jangothang') },
      { title: 'Jomolhari Mountain Festival, Day Two', elevation: 'About 4,000 m', text: 'The second day of games, dances and mountain culture.', see: ['Festival ground', 'Short walk towards the base of Jomolhari'], overnight: camp('Jangothang') },
    ],
    after: [
      { title: 'Trek Down To Thangthangkha', travel: 'Trek 5 to 6 hrs', elevation: '3,600 m', text: 'Retrace the valley downhill.', overnight: camp('Thangthangkha') },
      { title: 'Trek Out And Drive To Paro', travel: 'Trek 6 to 7 hrs, then short drive', elevation: '2,200 m', text: 'Finish the walk and return to a hot bath in Paro.', overnight: hotel('Paro') },
      parotoParoOut,
    ],
    note: 'This is a high-altitude camping trek to about 4,000 m. You need to be fit, and trek stages and the festival site must be confirmed before booking.',
  },
  'Tour of the Dragon': {
    before: [...centralIn, { title: 'Bumthang And Race Eve', elevation: '2,600 m', text: 'Explore the valley and watch the riders prepare.', see: ['Jakar Dzong', 'Jambay Lhakhang', 'Chamkar town'], overnight: hotel('Bumthang') }],
    during: [{ title: 'Race Day: Bumthang To Thimphu', travel: 'Driving 10 hrs or more, following the route', elevation: '1,200 to 3,400 m', text: 'Set off early and follow the race over the high passes to the finish in the capital.', see: ['Start line at Bumthang', 'Pass-side cheering points', 'Finish in Thimphu'], overnight: hotel('Thimphu') }],
    after: [thimphuToParo, parotoParoOut],
    note: 'This journey is for spectators and supporters. Riding in the race needs separate registration with the organisers and serious high-altitude fitness.',
  },
};

/* ---------------- assembly ---------------- */
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const spanDays = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000) + 1;
const ORDINALS = ['One', 'Two', 'Three', 'Four', 'Five'];

function festivalDays(f: Festival, base: Base): Day[] {
  const total = f.end ? spanDays(f.start, f.end) : 1;
  const count = f.name === 'Rhododendron Week' ? 3 : total;
  const stay = base.stay ?? hotel(base.town);
  return Array.from({ length: count }, (_, i) => {
    const last = i === count - 1 && count === total;
    const unveil = f.thongdrel && last;
    let text = i === 0 ? f.about : `Return to ${f.place} with your guide, who explains the programme as it unfolds.`;
    if (unveil) text = `Rise before dawn for the unveiling of the thongdrel, then stay on for the closing day of the festival. ${i === 0 ? f.about : ''}`.trim();
    else if (last && i > 0) text = `The closing day at ${f.place}, often the fullest, with blessings and farewells.`;
    return {
      title: count === 1 ? f.name : `${f.name}, Day ${ORDINALS[i] ?? i + 1}`,
      elevation: base.elevation,
      text,
      see: unveil ? ['Thongdrel unveiling', f.place] : [f.place],
      overnight: stay,
    };
  });
}

function build(f: Festival): Plan {
  const own = custom[f.name];
  let before: Day[], during: Day[], after: Day[], entry = 'Paro', note: string | undefined;
  if (own) {
    ({ before, during, after, note } = own);
  } else {
    const key = baseFor[f.name];
    if (!key) throw new Error(`No itinerary base for festival "${f.name}" (see festival-itineraries.ts)`);
    const base: Base = bases[key];
    before = [...base.inbound, base.explore];
    during = festivalDays(f, base);
    after = base.outbound;
    entry = base.entry ?? 'Paro';
    note = base.note;
    if (entry === 'Samdrup Jongkhar') {
      note = [note, 'This journey enters and leaves overland through Guwahati in India. Most nationalities need an Indian visa for this; check yours before booking.'].filter(Boolean).join(' ');
    }
    if (f.also) note = [note, 'The second kora day falls later (see the festival dates); we can time your journey to either one.'].filter(Boolean).join(' ');
  }
  const all = [...before, ...during, ...after];
  const days = all.map((d, i) => {
    const festivalDay = i >= before.length && i < before.length + during.length;
    // No hotel night after the day you leave.
    return { ...d, number: i + 1, date: addDays(f.start, i - before.length), festivalDay, overnight: i === all.length - 1 ? undefined : d.overnight };
  });
  return { slug: festivalSlug(f), festival: f, days, nights: days.length - 1, entry, note };
}

export const plans: Plan[] = [...festivals].sort((a, b) => a.start.localeCompare(b.start)).map(build);
export const planFor = (f: Festival) => plans.find((p) => p.festival.name === f.name)!;

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const shortDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return { day: d.getUTCDate(), month: SHORT[d.getUTCMonth()], year: d.getUTCFullYear(), weekday: WEEK[d.getUTCDay()] };
};
/** "9 Feb – 16 Feb 2027" */
export const tripDates = (p: Plan) => {
  const a = shortDate(p.days[0].date);
  const b = shortDate(p.days[p.days.length - 1].date);
  return `${a.day} ${a.month}${a.year !== b.year ? ` ${a.year}` : ''} – ${b.day} ${b.month} ${b.year}`;
};
