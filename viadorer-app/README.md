# Viadorer

**Když už tam všichni byli** — Kurátorsky ověřená místa pro cestovatele s vkusem.

## O projektu

Viadorer je platforma pro personalizované cestovatelské doporučení. Místo nekonečného scrollování nabízíme **"Your 30"** — 30 ručně vybraných míst pro každé město, sestavených podle tvého vkusu.

### Klíčové koncepty

- **Vibe Pas** — Tvé preference (tempo, jídlo, rozpočet)
- **Your 30** — Personalizovaný výběr míst
- **Kurátorský obsah** — Proč je místo ve výběru, pro koho je, co čekat
- **Kombinace míst** — "Tohle místo jde dobře s..."
- **Itineráře** — "2 hodiny ráno v Dijonu"

## Tech Stack

- **Frontend:** React + Vite + TailwindCSS v4
- **Backend:** Express.js
- **Database:** PostgreSQL + Prisma ORM
- **Maps:** Google Places API (reference-based)

## Instalace

```bash
# Naklonuj repo
git clone https://github.com/viadorer/Viadorer.com.git
cd Viadorer.com/viadorer-app

# Nainstaluj závislosti
npm install

# Nastav databázi
cp .env.example .env
# Uprav DATABASE_URL v .env

# Vytvoř tabulky a naplň data
npm run db:push
npm run db:seed

# Spusť vývojový server
npm run dev

# (V jiném terminálu) Spusť API server
npm run server
```

## Skripty

| Příkaz | Popis |
|--------|-------|
| `npm run dev` | Spustí Vite dev server (frontend) |
| `npm run server` | Spustí Express API server |
| `npm run build` | Build pro produkci |
| `npm run db:push` | Vytvoří/aktualizuje DB tabulky |
| `npm run db:seed` | Naplní DB základními daty |
| `npm run db:studio` | Otevře Prisma Studio (GUI pro DB) |

## Struktura projektu

```
viadorer-app/
├── prisma/
│   ├── schema.prisma    # Databázové schéma
│   └── seed.js          # Seed data
├── server/
│   └── index.js         # Express API
├── src/
│   ├── components/      # React komponenty
│   ├── lib/             # Utility funkce
│   ├── pages/           # Stránky (Admin)
│   ├── App.jsx          # Landing page
│   └── main.jsx         # Entry point
└── MAPS_INTEGRATION.md  # Dokumentace map
```

## API Endpoints

| Endpoint | Metoda | Popis |
|----------|--------|-------|
| `/api/places` | GET | Seznam míst |
| `/api/places/:slug` | GET | Detail místa |
| `/api/places` | POST | Vytvořit místo |
| `/api/curators` | GET | Seznam kurátorů |
| `/api/cities` | GET | Seznam měst |
| `/api/vibe-tags` | GET | Seznam vibe tagů |
| `/api/waitlist` | POST | Přidat email na waitlist |
| `/api/your-30` | POST | Personalizovaný výběr |

## Admin rozhraní

Dostupné na `/admin` — správa míst, kurátorů a měst.

## Databázové modely

- **User** — Uživatelé s membership tiery
- **VibePas** — Preference uživatele
- **Place** — Kurátorsky ověřená místa
- **Curator** — Kurátoři, kteří přidávají místa
- **City** / **Region** — Geografická struktura
- **VibeTag** — Tagy pro matching
- **Itinerary** — Časové itineráře
- **PlaceCombination** — Kombinace míst

## Viadorer Score

4 dimenze hodnocení (1-10):

| Dimenze | Váha | Co měří |
|---------|------|---------|
| Match | 30% | Sedí realita popisu? |
| Vibe | 30% | Atmosféra, pocit |
| Value | 25% | Poměr cena/zážitek |
| Reliability | 15% | Konzistence |

## License

MIT
