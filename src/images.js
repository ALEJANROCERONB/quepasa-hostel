// ─────────────────────────────────────────────────────────────
//  All site photos in one place.
//
//  1. Put the photo in  public/images/   (e.g. public/images/hero.jpg)
//  2. Write its path here               (e.g. hero: '/images/hero.jpg')
//
//  While a value is '' the section shows its colored placeholder.
//  Tip: use .jpg/.webp around 1600px wide (hero) or 1000px (the rest).
// ─────────────────────────────────────────────────────────────

export const images = {
  // Full-screen background of the first section. It gets a dark blue
  // filter automatically so it never competes with the logo colors.
  hero: '',

  // Hostelworld "Customer Ratings" award shown as a sticker in the hero.
  hostelworldBadge: '/images/hostelworld-badge-2026.png',

  // Photo inside the pink speech bubble behind "¿Qué Pasa?" (shown as is, no filter).
  logoBubble: '',

  // Big picture next to "About us".
  about: '',

  // Room cards.
  rooms: {
    mixedDorm: '/images/photoshoot/mixed.jpg',
    femaleDorm: '/images/photoshoot/girls.jpg',
  },

  // "Life at ¿Qué Pasa?" cards (photo on top of each card).
  vibe: {
    communalDinners: '',
    outdoorAdventures: '',
    gameNights: '',
    sunsetBeach: '',
    movieNights: '',
    pubCrawl: '',
  },

  // Gallery carousel, in order.
  gallery: {
    commonArea: '',
    rooftop: '',
    dormitory: '',
    pool: '',
    pubCrawl: '',
    sunsetBeach: '',
  },
}
