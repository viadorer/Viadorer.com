/**
 * Příkladová data pro vývoj
 * 
 * V produkci budou tato data v databázi (Prisma)
 * a Google data se budou načítat live z API
 */

export const sampleVibeTags = [
  { id: '1', slug: 'quiet', name: 'Ticho', category: 'ATMOSPHERE' },
  { id: '2', slug: 'romantic', name: 'Romantické', category: 'ATMOSPHERE' },
  { id: '3', slug: 'design', name: 'Design', category: 'ATMOSPHERE' },
  { id: '4', slug: 'lively', name: 'Živé', category: 'ATMOSPHERE' },
  { id: '5', slug: 'bakery', name: 'Pekárna', category: 'FOOD_TYPE' },
  { id: '6', slug: 'wine', name: 'Víno', category: 'FOOD_TYPE' },
  { id: '7', slug: 'coffee', name: 'Káva', category: 'FOOD_TYPE' },
  { id: '8', slug: 'morning', name: 'Ranní', category: 'TIMING' },
  { id: '9', slug: 'evening', name: 'Večerní', category: 'TIMING' },
  { id: '10', slug: 'weekend', name: 'Víkend', category: 'TIMING' },
  { id: '11', slug: 'walking', name: 'Procházky', category: 'ACTIVITY' },
  { id: '12', slug: 'remote-work', name: 'Remote work', category: 'SPECIAL' },
];

export const samplePlaces = [
  {
    id: 'place_1',
    googlePlaceId: 'ChIJi0Q3XAqUC0cRH6brqFJu9gM', // Café Savoy Praha
    cachedName: 'Café Savoy',
    cachedAddress: 'Vítězná 124/5, Praha 5',
    cachedLat: 50.0815,
    cachedLng: 14.4048,
    slug: 'cafe-savoy-praha',
    cityId: 'city_praha',
    neighborhood: 'Malá Strana',
    category: 'GASTRO_SIGNATURE',
    priceLevel: 'COMFORT',
    curatorId: 'curator_1',
    whyItsHere: 'Nejlepší snídaně v Praze. Vysoké stropy, secesní interiér, a croissanty, které křupou. Místní klasika, která nezklame.',
    bestFor: 'Pomalé nedělní ráno. Páry. Lidi, co chtějí atmosféru bez hipster přetvářky.',
    notFor: 'Rychlý kafe na stojáka. Rozpočtové cestovatele.',
    truthNote: 'Fronty o víkendu. Rezervuj nebo přijď před 9:00. Ceny vyšší, ale odpovídají kvalitě.',
    bestTime: 'Všední den ráno 8-10',
    avoidTime: 'Neděle 10-12 (fronty)',
    seasonalNote: null,
    vibeTags: [
      { id: '5', slug: 'bakery', name: 'Pekárna' },
      { id: '8', slug: 'morning', name: 'Ranní' },
      { id: '3', slug: 'design', name: 'Design' },
    ],
    scoreMatch: 9.0,
    scoreVibe: 9.2,
    scoreValue: 7.8,
    scoreReliability: 8.5,
    overallScore: 8.7,
    reviewCount: 47,
    status: 'VERIFIED',
    isActive: true,
  },
  {
    id: 'place_2',
    googlePlaceId: 'ChIJAQAAAJqUC0cRLqpHs8CPBAQ', // Hotel Josef
    cachedName: 'Hotel Josef',
    cachedAddress: 'Rybná 20, Praha 1',
    cachedLat: 50.0897,
    cachedLng: 14.4261,
    slug: 'hotel-josef-praha',
    cityId: 'city_praha',
    neighborhood: 'Staré Město',
    category: 'ACCOMMODATION_SIGNATURE',
    priceLevel: 'COMFORT',
    curatorId: 'curator_1',
    whyItsHere: 'Design bez okázalosti. Ticho uprostřed města. Postel, ve které se fakt vyspíš. Minimalistický, ale teplý.',
    bestFor: 'Business cestovatelé. Páry, co chtějí klid. Design lovers.',
    notFor: 'Rodiny s dětmi. Lidi, co hledají "pražskou atmosféru" (tohle je spíš skandinávský vibe).',
    truthNote: 'Pokoje menší, ale chytře řešené. Snídaně dobrá, ne výjimečná. Lokace perfektní.',
    bestTime: null,
    avoidTime: null,
    seasonalNote: 'V létě klimatizace funguje skvěle',
    vibeTags: [
      { id: '1', slug: 'quiet', name: 'Ticho' },
      { id: '3', slug: 'design', name: 'Design' },
      { id: '12', slug: 'remote-work', name: 'Remote work' },
    ],
    scoreMatch: 8.8,
    scoreVibe: 9.0,
    scoreValue: 8.2,
    scoreReliability: 9.0,
    overallScore: 8.7,
    reviewCount: 32,
    status: 'VERIFIED',
    isActive: true,
  },
  {
    id: 'place_3',
    googlePlaceId: 'ChIJLxl_06WUC0cRbnJpD6TYNXM', // Vinohradský pivovar
    cachedName: 'Vinohradský pivovar',
    cachedAddress: 'Korunní 106, Praha 10',
    cachedLat: 50.0752,
    cachedLng: 14.4521,
    slug: 'vinohradsky-pivovar',
    cityId: 'city_praha',
    neighborhood: 'Vinohrady',
    category: 'GASTRO_DAILY_WIN',
    priceLevel: 'SMART',
    curatorId: 'curator_1',
    whyItsHere: 'Nejlepší tankové pivo v Praze. Jídlo solidní, ale jdeš sem kvůli pivu. Lokální vibe, žádní turisté.',
    bestFor: 'Pivní nadšenci. Lidi, co chtějí zažít "pravou Prahu". Skupiny přátel.',
    notFor: 'Fine dining. Romantická večeře. Vegetariáni (menu omezené).',
    truthNote: 'Obsluha může být pomalá ve špičce. Rezervace doporučena na večer. Zahrádka v létě super.',
    bestTime: 'Odpoledne 15-18 (klid)',
    avoidTime: 'Pátek večer (plno)',
    seasonalNote: 'Zahrádka otevřena květen-září',
    vibeTags: [
      { id: '4', slug: 'lively', name: 'Živé' },
      { id: '9', slug: 'evening', name: 'Večerní' },
    ],
    scoreMatch: 8.5,
    scoreVibe: 8.3,
    scoreValue: 9.2,
    scoreReliability: 8.0,
    overallScore: 8.5,
    reviewCount: 28,
    status: 'VERIFIED',
    isActive: true,
  },
  {
    id: 'place_4',
    googlePlaceId: 'ChIJAQCw2JqUC0cRYNR5Pf8MGxs', // Letná park
    cachedName: 'Letenské sady',
    cachedAddress: 'Letenské sady, Praha 7',
    cachedLat: 50.0967,
    cachedLng: 14.4208,
    slug: 'letenske-sady',
    cityId: 'city_praha',
    neighborhood: 'Letná',
    category: 'EXPERIENCE_LOCAL_RITUAL',
    priceLevel: 'SMART',
    curatorId: 'curator_1',
    whyItsHere: 'Nejlepší výhled na Prahu. Pivo v biergartenu, západ slunce, místní atmosféra. Tohle je Praha, jak ji žijí Pražáci.',
    bestFor: 'Západ slunce. Procházky. Lidi, co chtějí uniknout turistickému centru.',
    notFor: 'Špatné počasí. Lidi s omezenou mobilitou (kopec).',
    truthNote: 'Biergarten má jen základní pivo a párky, ale o to nejde. Jde o výhled a vibe.',
    bestTime: 'Podvečer před západem slunce',
    avoidTime: 'Deštivé dny',
    seasonalNote: 'Nejlepší duben-říjen',
    vibeTags: [
      { id: '11', slug: 'walking', name: 'Procházky' },
      { id: '9', slug: 'evening', name: 'Večerní' },
      { id: '2', slug: 'romantic', name: 'Romantické' },
    ],
    scoreMatch: 9.5,
    scoreVibe: 9.8,
    scoreValue: 9.5,
    scoreReliability: 9.0,
    overallScore: 9.5,
    reviewCount: 64,
    status: 'VERIFIED',
    isActive: true,
  },
];

export const sampleItinerary = {
  id: 'itinerary_1',
  name: 'Ráno v Praze pro foodies',
  slug: 'rano-v-praze-foodies',
  description: 'Perfektní 3 hodiny pro milovníky dobrého jídla a kávy. Začni snídaní, pokračuj procházkou a skonči s výhledem.',
  cityId: 'city_praha',
  durationMinutes: 180,
  durationLabel: '3 hodiny',
  type: 'HALF_DAY',
  curatorId: 'curator_1',
  vibeTags: [
    { id: '5', slug: 'bakery', name: 'Pekárna' },
    { id: '8', slug: 'morning', name: 'Ranní' },
    { id: '11', slug: 'walking', name: 'Procházky' },
  ],
  stops: [
    {
      id: 'stop_1',
      order: 1,
      placeId: 'place_1',
      suggestedTime: '8:30',
      durationMinutes: 60,
      note: 'Začni tady. Dej si croissant a vajíčka Benedict. Rezervuj předem nebo přijď přesně v 8:30.',
    },
    {
      id: 'stop_2',
      order: 2,
      placeId: 'place_4',
      suggestedTime: '10:00',
      durationMinutes: 45,
      note: 'Procházka přes Petřín na Letnou. Cestou si dej kávu v některé z kaváren na Újezdě.',
    },
  ],
  isPublic: true,
  isFeatured: true,
};

export const sampleCombinations = [
  {
    id: 'combo_1',
    placeAId: 'place_1',
    placeBId: 'place_4',
    reason: 'Po snídani v Café Savoy je procházka na Letnou perfektní. 25 minut pěšky přes Petřín, krásné výhledy cestou.',
    walkingMinutes: 25,
    suggestedOrder: 'Café Savoy → Letná',
    type: 'SEQUENCE',
  },
  {
    id: 'combo_2',
    placeAId: 'place_2',
    placeBId: 'place_1',
    reason: 'Z Hotelu Josef je to 15 minut pěšky do Café Savoy. Ideální pro ranní start.',
    walkingMinutes: 15,
    suggestedOrder: 'Hotel Josef → Café Savoy',
    type: 'SEQUENCE',
  },
];

/**
 * Pomocná funkce pro získání místa podle ID
 */
export function getPlaceById(id) {
  return samplePlaces.find(p => p.id === id);
}

/**
 * Pomocná funkce pro získání kombinací pro místo
 */
export function getCombinationsForPlace(placeId) {
  return sampleCombinations.filter(
    c => c.placeAId === placeId || c.placeBId === placeId
  );
}

/**
 * Pomocná funkce pro filtrování míst podle vibe tagů
 */
export function filterPlacesByTags(tagSlugs) {
  if (!tagSlugs || tagSlugs.length === 0) return samplePlaces;
  
  return samplePlaces.filter(place =>
    place.vibeTags.some(tag => tagSlugs.includes(tag.slug))
  );
}
