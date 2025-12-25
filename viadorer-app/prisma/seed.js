/**
 * Seed databáze základními daty
 * 
 * Spuštění: npx prisma db seed
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ============================================
  // VIBE TAGS
  // ============================================
  
  const vibeTags = [
    { name: 'Ticho', slug: 'quiet', category: 'ATMOSPHERE' },
    { name: 'Romantické', slug: 'romantic', category: 'ATMOSPHERE' },
    { name: 'Design', slug: 'design', category: 'ATMOSPHERE' },
    { name: 'Živé', slug: 'lively', category: 'ATMOSPHERE' },
    { name: 'Útulné', slug: 'cozy', category: 'ATMOSPHERE' },
    { name: 'Pekárna', slug: 'bakery', category: 'FOOD_TYPE' },
    { name: 'Víno', slug: 'wine', category: 'FOOD_TYPE' },
    { name: 'Káva', slug: 'coffee', category: 'FOOD_TYPE' },
    { name: 'Seafood', slug: 'seafood', category: 'FOOD_TYPE' },
    { name: 'Vegetariánské', slug: 'vegetarian', category: 'FOOD_TYPE' },
    { name: 'Ranní', slug: 'morning', category: 'TIMING' },
    { name: 'Večerní', slug: 'evening', category: 'TIMING' },
    { name: 'Víkend', slug: 'weekend', category: 'TIMING' },
    { name: 'Procházky', slug: 'walking', category: 'ACTIVITY' },
    { name: 'Fotografie', slug: 'photography', category: 'ACTIVITY' },
    { name: 'Výhled', slug: 'view', category: 'ACTIVITY' },
    { name: 'Remote work', slug: 'remote-work', category: 'SPECIAL' },
    { name: 'Pet-friendly', slug: 'pet-friendly', category: 'SPECIAL' },
    { name: 'Rodiny', slug: 'family', category: 'SPECIAL' },
  ];

  for (const tag of vibeTags) {
    await prisma.vibeTag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: tag,
    });
  }
  console.log('✅ Vibe tags created');

  // ============================================
  // REGIONS & CITIES
  // ============================================

  const regions = [
    { name: 'Střední Čechy', slug: 'stredni-cechy', country: 'Česko' },
    { name: 'Jižní Morava', slug: 'jizni-morava', country: 'Česko' },
    { name: 'Burgundsko', slug: 'burgundsko', country: 'Francie' },
  ];

  for (const region of regions) {
    await prisma.region.upsert({
      where: { slug: region.slug },
      update: {},
      create: region,
    });
  }

  const stredniCechy = await prisma.region.findUnique({ where: { slug: 'stredni-cechy' } });
  const jizniMorava = await prisma.region.findUnique({ where: { slug: 'jizni-morava' } });
  const burgundsko = await prisma.region.findUnique({ where: { slug: 'burgundsko' } });

  const cities = [
    { name: 'Praha', slug: 'praha', country: 'Česko', countryCode: 'CZ', regionId: stredniCechy.id, isActive: true },
    { name: 'Brno', slug: 'brno', country: 'Česko', countryCode: 'CZ', regionId: jizniMorava.id, isActive: true },
    { name: 'Dijon', slug: 'dijon', country: 'Francie', countryCode: 'FR', regionId: burgundsko.id, isActive: true },
  ];

  for (const city of cities) {
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {},
      create: city,
    });
  }
  console.log('✅ Regions & cities created');

  // ============================================
  // CURATORS
  // ============================================

  const praha = await prisma.city.findUnique({ where: { slug: 'praha' } });
  const dijon = await prisma.city.findUnique({ where: { slug: 'dijon' } });

  const curators = [
    {
      name: 'Viadorer',
      slug: 'viadorer',
      bio: 'Hlavní kurátor Viadorer. Sbírám místa, kam se chci vracet.',
      cityId: praha.id,
      isVerified: true,
    },
    {
      name: 'Local Praha',
      slug: 'local-praha',
      bio: 'Pražák, který zná město zevnitř. Pekárny, kavárny, tiché uličky.',
      cityId: praha.id,
      isVerified: true,
    },
  ];

  for (const curator of curators) {
    await prisma.curator.upsert({
      where: { slug: curator.slug },
      update: {},
      create: curator,
    });
  }
  console.log('✅ Curators created');

  // ============================================
  // SAMPLE PLACES
  // ============================================

  const viadorerCurator = await prisma.curator.findUnique({ where: { slug: 'viadorer' } });
  const quietTag = await prisma.vibeTag.findUnique({ where: { slug: 'quiet' } });
  const designTag = await prisma.vibeTag.findUnique({ where: { slug: 'design' } });
  const bakeryTag = await prisma.vibeTag.findUnique({ where: { slug: 'bakery' } });
  const morningTag = await prisma.vibeTag.findUnique({ where: { slug: 'morning' } });
  const coffeeTag = await prisma.vibeTag.findUnique({ where: { slug: 'coffee' } });
  const wineTag = await prisma.vibeTag.findUnique({ where: { slug: 'wine' } });
  const viewTag = await prisma.vibeTag.findUnique({ where: { slug: 'view' } });
  const walkingTag = await prisma.vibeTag.findUnique({ where: { slug: 'walking' } });
  const romanticTag = await prisma.vibeTag.findUnique({ where: { slug: 'romantic' } });
  const eveningTag = await prisma.vibeTag.findUnique({ where: { slug: 'evening' } });

  const places = [
    {
      googlePlaceId: 'ChIJi0Q3XAqUC0cRH6brqFJu9gM',
      slug: 'cafe-savoy-praha',
      cachedName: 'Café Savoy',
      cachedAddress: 'Vítězná 124/5, Praha 5',
      cachedLat: 50.0815,
      cachedLng: 14.4048,
      cityId: praha.id,
      neighborhood: 'Malá Strana',
      category: 'GASTRO_SIGNATURE',
      priceLevel: 'COMFORT',
      curatorId: viadorerCurator.id,
      whyItsHere: 'Nejlepší snídaně v Praze. Vysoké stropy, secesní interiér, a croissanty, které křupou. Místní klasika, která nezklame.',
      bestFor: 'Pomalé nedělní ráno. Páry. Lidi, co chtějí atmosféru bez hipster přetvářky.',
      notFor: 'Rychlý kafe na stojáka. Rozpočtové cestovatele.',
      truthNote: 'Fronty o víkendu. Rezervuj nebo přijď před 9:00. Ceny vyšší, ale odpovídají kvalitě.',
      bestTime: 'Všední den ráno 8-10',
      avoidTime: 'Neděle 10-12 (fronty)',
      scoreMatch: 9.0,
      scoreVibe: 9.2,
      scoreValue: 7.8,
      scoreReliability: 8.5,
      overallScore: 8.7,
      status: 'VERIFIED',
      vibeTags: {
        connect: [{ id: bakeryTag.id }, { id: morningTag.id }, { id: designTag.id }],
      },
    },
    {
      googlePlaceId: 'ChIJAQAAAJqUC0cRLqpHs8CPBAQ',
      slug: 'hotel-josef-praha',
      cachedName: 'Hotel Josef',
      cachedAddress: 'Rybná 20, Praha 1',
      cachedLat: 50.0897,
      cachedLng: 14.4261,
      cityId: praha.id,
      neighborhood: 'Staré Město',
      category: 'ACCOMMODATION_SIGNATURE',
      priceLevel: 'COMFORT',
      curatorId: viadorerCurator.id,
      whyItsHere: 'Design bez okázalosti. Ticho uprostřed města. Postel, ve které se fakt vyspíš. Minimalistický, ale teplý.',
      bestFor: 'Business cestovatelé. Páry, co chtějí klid. Design lovers.',
      notFor: 'Rodiny s dětmi. Lidi, co hledají "pražskou atmosféru".',
      truthNote: 'Pokoje menší, ale chytře řešené. Snídaně dobrá, ne výjimečná. Lokace perfektní.',
      scoreMatch: 8.8,
      scoreVibe: 9.0,
      scoreValue: 8.2,
      scoreReliability: 9.0,
      overallScore: 8.7,
      status: 'VERIFIED',
      vibeTags: {
        connect: [{ id: quietTag.id }, { id: designTag.id }],
      },
    },
    {
      googlePlaceId: 'ChIJAQCw2JqUC0cRYNR5Pf8MGxs',
      slug: 'letenske-sady',
      cachedName: 'Letenské sady',
      cachedAddress: 'Letenské sady, Praha 7',
      cachedLat: 50.0967,
      cachedLng: 14.4208,
      cityId: praha.id,
      neighborhood: 'Letná',
      category: 'EXPERIENCE_LOCAL_RITUAL',
      priceLevel: 'SMART',
      curatorId: viadorerCurator.id,
      whyItsHere: 'Nejlepší výhled na Prahu. Pivo v biergartenu, západ slunce, místní atmosféra. Tohle je Praha, jak ji žijí Pražáci.',
      bestFor: 'Západ slunce. Procházky. Lidi, co chtějí uniknout turistickému centru.',
      notFor: 'Špatné počasí. Lidi s omezenou mobilitou (kopec).',
      truthNote: 'Biergarten má jen základní pivo a párky, ale o to nejde. Jde o výhled a vibe.',
      bestTime: 'Podvečer před západem slunce',
      avoidTime: 'Deštivé dny',
      seasonalNote: 'Nejlepší duben-říjen',
      scoreMatch: 9.5,
      scoreVibe: 9.8,
      scoreValue: 9.5,
      scoreReliability: 9.0,
      overallScore: 9.5,
      status: 'VERIFIED',
      vibeTags: {
        connect: [{ id: walkingTag.id }, { id: eveningTag.id }, { id: romanticTag.id }, { id: viewTag.id }],
      },
    },
  ];

  for (const place of places) {
    await prisma.place.upsert({
      where: { slug: place.slug },
      update: {},
      create: place,
    });
  }
  console.log('✅ Sample places created');

  // ============================================
  // SAMPLE ITINERARY
  // ============================================

  const cafeSavoy = await prisma.place.findUnique({ where: { slug: 'cafe-savoy-praha' } });
  const letna = await prisma.place.findUnique({ where: { slug: 'letenske-sady' } });

  await prisma.itinerary.upsert({
    where: { slug: 'rano-v-praze-foodies' },
    update: {},
    create: {
      name: 'Ráno v Praze pro foodies',
      slug: 'rano-v-praze-foodies',
      description: 'Perfektní 3 hodiny pro milovníky dobrého jídla a kávy. Začni snídaní, pokračuj procházkou a skonči s výhledem.',
      cityId: praha.id,
      durationMinutes: 180,
      durationLabel: '3 hodiny',
      type: 'HALF_DAY',
      curatorId: viadorerCurator.id,
      isPublic: true,
      isFeatured: true,
      vibeTags: {
        connect: [{ id: bakeryTag.id }, { id: morningTag.id }, { id: walkingTag.id }],
      },
      stops: {
        create: [
          {
            placeId: cafeSavoy.id,
            order: 1,
            suggestedTime: '8:30',
            durationMinutes: 60,
            note: 'Začni tady. Dej si croissant a vajíčka Benedict. Rezervuj předem nebo přijď přesně v 8:30.',
          },
          {
            placeId: letna.id,
            order: 2,
            suggestedTime: '10:00',
            durationMinutes: 45,
            note: 'Procházka přes Petřín na Letnou. Cestou si dej kávu v některé z kaváren na Újezdě.',
          },
        ],
      },
    },
  });
  console.log('✅ Sample itinerary created');

  // ============================================
  // PLACE COMBINATION
  // ============================================

  await prisma.placeCombination.upsert({
    where: {
      placeAId_placeBId: {
        placeAId: cafeSavoy.id,
        placeBId: letna.id,
      },
    },
    update: {},
    create: {
      placeAId: cafeSavoy.id,
      placeBId: letna.id,
      reason: 'Po snídani v Café Savoy je procházka na Letnou perfektní. 25 minut pěšky přes Petřín, krásné výhledy cestou.',
      walkingMinutes: 25,
      suggestedOrder: 'Café Savoy → Letná',
      type: 'SEQUENCE',
    },
  });
  console.log('✅ Place combination created');

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
