# Viadorer - Integrace s mapami

## Architektura: Reference, ne duplikace

Viadorer neukládá data z Google Maps. Místo toho:

1. **Ukládáme jen `google_place_id`** jako klíč pro propojení
2. **Načítáme data live** z Google Places API při zobrazení
3. **Přidáváme vlastní hodnotu** — kurátorský kontext, bodování, kombinace

```
┌─────────────────────────────────────────────────────────────┐
│                    GOOGLE PLACES API                        │
│  (název, adresa, GPS, hodnocení, fotky, otevírací doby)    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   VIADORER VALUE LAYER                      │
│                                                             │
│  • google_place_id (klíč)                                  │
│  • Kurátorský popis (proč je to tady)                      │
│  • Vibe tagy (quiet, romantic, bakery-morning...)          │
│  • Best for / Not for / Truth note                         │
│  • Timing tipy (kdy přijít, kdy ne)                        │
│  • Viadorer Score (4 dimenze)                              │
│  • Kombinace s jinými místy                                │
│  • Itineráře                                               │
└─────────────────────────────────────────────────────────────┘
```

## Jak získat Google Place ID

### 1. Z Google Maps URL

```javascript
import { extractPlaceId } from './src/lib/googlePlaces';

// Podporované formáty:
extractPlaceId('ChIJN1t_tDeuEmsRUsoyG83frY4'); // Přímé ID
extractPlaceId('https://maps.google.com/?place_id=ChIJ...'); // URL s place_id
```

### 2. Vyhledáním

```javascript
import { searchPlaces } from './src/lib/googlePlaces';

const results = await searchPlaces('Café Savoy Praha');
// Vrátí pole s place_id pro každý výsledek
```

### 3. Z Google Maps ručně

1. Otevři místo na Google Maps
2. Klikni na "Share" → "Embed a map"
3. V embed kódu najdi `place_id=...`

Nebo použij: https://developers.google.com/maps/documentation/places/web-service/place-id

## Viadorer Score

### 4 dimenze (1-10)

| Dimenze | Váha | Co měří |
|---------|------|---------|
| **Match** | 30% | Sedí realita popisu? |
| **Vibe** | 30% | Atmosféra, pocit |
| **Value** | 25% | Poměr cena/zážitek |
| **Reliability** | 15% | Konzistence, spolehlivost |

### Výpočet

```javascript
import { calculateOverallScore } from './src/lib/viadorerScore';

const overall = calculateOverallScore({
  match: 9.0,
  vibe: 8.5,
  value: 8.0,
  reliability: 8.5,
});
// = 8.575
```

### Standardy pro Top 30

- Celkové skóre min. **8.2**
- Žádná dimenze pod **7.5**

```javascript
import { meetsTop30Standards } from './src/lib/viadorerScore';

const result = meetsTop30Standards({ match: 9, vibe: 8.5, value: 8, reliability: 8.5 });
// { passes: true, overall: 8.575, minScore: 8, issues: [] }
```

## Kombinace míst

Místa lze propojovat do kombinací:

```prisma
model PlaceCombination {
  placeAId    String
  placeBId    String
  reason      String    // "Snídaně v pekárně, pak procházka sem"
  walkingMinutes  Int   // Vzdálenost pěšky
  type        CombinationType
}

enum CombinationType {
  SEQUENCE      // A pak B
  ALTERNATIVE   // A nebo B
  NEARBY        // Blízko sebe
  CONTRAST      // Zajímavý kontrast
}
```

## Itineráře

Kombinace míst do časových bloků:

```prisma
model Itinerary {
  name            String    // "2 hodiny ráno v Dijonu"
  durationMinutes Int       // 120
  type            ItineraryType
  stops           ItineraryStop[]
}

enum ItineraryType {
  QUICK_HIT     // 1-2 hodiny
  HALF_DAY      // 3-5 hodin
  FULL_DAY      // 6-10 hodin
  WEEKEND       // 24-48 hodin
}
```

## Setup Google Places API

### 1. Vytvoř projekt v Google Cloud Console

https://console.cloud.google.com/

### 2. Povol Places API

- APIs & Services → Enable APIs → Places API

### 3. Vytvoř API key

- APIs & Services → Credentials → Create Credentials → API Key

### 4. Omez API key

- Application restrictions: HTTP referrers
- Přidej svou doménu: `https://viadorer.com/*`
- API restrictions: Places API only

### 5. Přidej do .env

```env
VITE_GOOGLE_PLACES_API_KEY=AIza...
```

## Ceny Google Places API

| Operace | Cena za 1000 volání |
|---------|---------------------|
| Place Details | $17 |
| Place Search | $32 |
| Place Photos | $7 |

**Tip:** Cachuj data na backendu, ne na frontendu. Refreshuj 1× denně.

## Alternativy k Google Maps

### Mapbox
- Levnější pro zobrazení map
- Places API omezené

### OpenStreetMap + Nominatim
- Zdarma
- Méně dat o businessech

### Foursquare Places
- Dobrá data o restauracích
- Jiné place_id systém

## Příklad: Přidání nového místa

```javascript
// 1. Kurátor najde místo
const searchResults = await searchPlaces('Café Savoy Praha');
const googlePlaceId = searchResults[0].placeId;

// 2. Systém načte základní data pro cache
const details = await fetchPlaceDetails(googlePlaceId);

// 3. Kurátor přidá hodnotu
const newPlace = {
  googlePlaceId,
  cachedName: details.name,
  cachedAddress: details.address,
  cachedLat: details.location.lat,
  cachedLng: details.location.lng,
  
  // Viadorer value layer
  slug: 'cafe-savoy-praha',
  whyItsHere: 'Nejlepší snídaně v Praze...',
  bestFor: 'Pomalé nedělní ráno...',
  truthNote: 'Fronty o víkendu...',
  bestTime: 'Všední den ráno 8-10',
  vibeTags: ['bakery', 'morning', 'design'],
  
  // Initial scores (kurátor)
  scoreMatch: 9.0,
  scoreVibe: 9.2,
  scoreValue: 7.8,
  scoreReliability: 8.5,
};

// 4. Uložit do databáze
await prisma.place.create({ data: newPlace });
```

## Příklad: Zobrazení místa

```jsx
import { PlaceCard } from './components';
import { fetchPlaceDetails } from './lib/googlePlaces';
import { samplePlaces } from './lib/sampleData';

function PlaceDetail({ placeId }) {
  const place = samplePlaces.find(p => p.id === placeId);
  const [googleData, setGoogleData] = useState(null);
  
  useEffect(() => {
    fetchPlaceDetails(place.googlePlaceId).then(setGoogleData);
  }, [place.googlePlaceId]);
  
  return (
    <PlaceCard 
      place={place}           // Naše data (kurátorský kontext)
      googleData={googleData} // Live data z Google (název, hodiny...)
    />
  );
}
```
