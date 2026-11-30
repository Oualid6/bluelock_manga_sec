import type { Chapter, Character } from "./types.ts";

// Generate integer chapters 1-365
const integerChapters: Chapter[] = Array.from({ length: 365 }, (_, i) => {
  const number = i + 1;
  const paddedChapter = String(number).padStart(3, '0');
  return {
    id: String(number),
    number: number,
    title: number === 361 ? 'Blue Lock Chapter 361: Self-Abnegation' :
           number === 362 ? 'Blue Lock Chapter 362: Obsession' :
           number === 363 ? 'Blue Lock Chapter 363: Taboo Game' :
           number === 364 ? 'Blue Lock Chapter 364: One-Point Gamble' :
           number === 365 ? 'Blue Lock Chapter 365: Another View' :
           `Blue Lock Chapter ${number}`,
    releaseDate: new Date().toISOString(), // Mock date, normally would vary
    pages: Array.from({ length: (number === 364 || number === 346) ? 8 : (number >= 351 ? 20 : (number >= 350 ? 23 : (number >= 347 ? 20 : (number === 345 ? 20 : 80)))) }, (_, p) =>
      `https://images.mangafreak.me/mangas/blue_lock/blue_lock_${number}/blue_lock_${number}_${p + 1}.jpg`
    ),
    pagesEs: number >= 346 ? [] : Array.from({ length: number === 345 ? 20 : 80 }, (_, p) => {
      const paddedPage = String(p + 1).padStart(3, '0');
      return `https://cdn.shadowmanga.es/mangas/s/solo-leveling/${paddedChapter}/${paddedPage}.webp`;
    }),
    pagesFr: number > 342 ? [] : Array.from({ length: 20 }, (_, p) => {
      return `https://s22.anime-sama.me/s1/scans/Blue%20Lock/${number}/${p + 1}.${number > 1 ? 'webp' : 'jpg'}`;
    })
  };
});

// Chapter 366 — Available (20 pages from MangaFreak, released 2026-10-27)
const chapter366: Chapter = {
  id: '366',
  number: 366,
  title: 'Blue Lock Chapter 366: The Pinnacle',
  releaseDate: '2026-10-27T00:00:00.000Z',
  pages: Array.from({ length: 20 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_366/blue_lock_366_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 367 — Available (20 pages from MangaFreak, released 2026-11-03)
const chapter367: Chapter = {
  id: '367',
  number: 367,
  title: 'Blue Lock Chapter 367',
  releaseDate: '2026-11-03T00:00:00.000Z',
  pages: Array.from({ length: 20 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_367/blue_lock_367_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 368 — Available (20 pages from MangaFreak, released 2026-11-10)
const chapter368: Chapter = {
  id: '368',
  number: 368,
  title: 'Blue Lock Chapter 368',
  releaseDate: '2026-11-10T00:00:00.000Z',
  pages: Array.from({ length: 20 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_368/blue_lock_368_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 369 — Available (18 pages from MangaFreak, released 2026-11-17)
const chapter369: Chapter = {
  id: '369',
  number: 369,
  title: 'Blue Lock Chapter 369: Resonance',
  releaseDate: '2026-11-17T00:00:00.000Z',
  pages: Array.from({ length: 18 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_369/blue_lock_369_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 370 — Available (10 pages from MangaFreak, released 2026-11-20)
const chapter370: Chapter = {
  id: '370',
  number: 370,
  title: 'Blue Lock Chapter 370',
  releaseDate: '2026-11-20T00:00:00.000Z',
  pages: Array.from({ length: 10 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_370/blue_lock_370_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 370B — Available (12 pages from MangaFreak, converted from existing Chapter 371 page)
const chapter371: Chapter = {
  id: '371',
  number: 371,
  displayNumber: '370B',
  title: 'Blue Lock Chapter 370B',
  releaseDate: '2026-11-26T00:00:00.000Z',
  pages: Array.from({ length: 12 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_370b/blue_lock_370b_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: [],
};

// Chapter 372 — Coming Soon (no pages yet)
const chapter372: Chapter = {
  id: '372',
  number: 372,
  title: 'Blue Lock Chapter 372',
  releaseDate: '',
  pages: [],
  pagesEs: [],
  pagesFr: [],
};

// Chapter 346.2 (Part 2) — 12 pages from MangaFreak
const chapter346_2: Chapter = {
  id: '346.2',
  number: 346.2,
  title: 'Blue Lock Chapter 346.2',
  releaseDate: '2026-05-19T00:00:00.000Z',
  pages: Array.from({ length: 12 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_346b/blue_lock_346b_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: []
};

// Chapter 364.2 (Part 2) — 12 pages from MangaFreak
const chapter364_2: Chapter = {
  id: '364.2',
  number: 364.2,
  title: 'Blue Lock Chapter 364.2',
  releaseDate: '2026-10-09T00:00:00.000Z',
  pages: Array.from({ length: 12 }, (_, p) =>
    `https://images.mangafreak.me/mangas/blue_lock/blue_lock_364b/blue_lock_364b_${p + 1}.jpg`
  ),
  pagesEs: [],
  pagesFr: []
};

export const MOCK_CHAPTERS: Chapter[] = [...integerChapters, chapter346_2, chapter364_2, chapter366, chapter367, chapter368, chapter369, chapter370, chapter371, chapter372]
  .sort((a, b) => b.number - a.number); // Latest chapters first

export const CHARACTERS: Character[] = [
  {
    id: "isagi",
    name: "Yoichi Isagi",
    role: "Protagonist",
    grade: "Forward",
    description: "The central striker of Blue Lock. Uses spatial awareness and adaptability to devour rivals and become the ultimate egoist striker.",
    image: "https://picsum.photos/400/600?random=10"
  },
  {
    id: "bachira",
    name: "Meguru Bachira",
    role: "Main Character",
    grade: "Forward",
    description: "An intuitive striker guided by his inner 'monster', known for explosive dribbling and creative playmaking.",
    image: "https://picsum.photos/400/600?random=11"
  },
  {
    id: "kunigami",
    name: "Rensuke Kunigami",
    role: "Rival",
    grade: "Forward",
    description: "A powerhouse forward with an unshakeable moral compass and a deadly left-footed strike.",
    image: "https://picsum.photos/400/600?random=12"
  },
  {
    id: "chigiri",
    name: "Hyoma Chigiri",
    role: "Rival",
    grade: "Forward",
    description: "A prodigious sprinter who broke past his fear of re-injury to unleash unmatched top-speed bursts on the wing.",
    image: "https://picsum.photos/400/600?random=13"
  },
  {
    id: "nagi",
    name: "Seishiro Nagi",
    role: "Rival",
    grade: "Forward",
    description: "An effortlessly talented prodigy whose extraordinary ball-trapping skills awaken his dormant passion for victory.",
    image: "https://picsum.photos/400/600?random=14"
  },
  {
    id: "reo",
    name: "Reo Mikage",
    role: "Rival",
    grade: "Midfielder",
    description: "A versatile midfielder and tactician capable of copying high-level plays to complement his strategic mindset.",
    image: "https://picsum.photos/400/600?random=15"
  },
  {
    id: "barou",
    name: "Shoei Barou",
    role: "Villain",
    grade: "Forward",
    description: "The self-proclaimed 'King' of the pitch who dominates matches with physical dominance and powerful curved shots.",
    image: "https://picsum.photos/400/600?random=16"
  },
  {
    id: "rin",
    name: "Rin Itoshi",
    role: "Rival",
    grade: "Forward",
    description: "The top-ranked striker in Blue Lock who controls the field with cold, calculating precision and ruthless efficiency.",
    image: "https://picsum.photos/400/600?random=17"
  }
];




