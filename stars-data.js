// =====================================================================
// STAR TRAIL DATA  (used by stars.html)
//
// HOW TO ADD A REAL VISIT
// -----------------------
// Only add a visit that really happened AND that you can prove with a
// source: a news article, or the star's own post (Instagram, YouTube...).
// Never invent visits for real people.
//
//  1. Is the star already in STARS? If not, add them (see TEMPLATE A).
//  2. Add the visit to VISITS (see TEMPLATE B).
//       - star:      the star's id from STARS
//       - restaurant: if it is one of Gustatio's restaurants, write only
//                     gustatioId (e.g. 'golden-lantern'); the name, area and
//                     map position come from restaurants-data.js.
//                     Otherwise write name, area, city, lat and lon.
//       - date:      'YYYY-MM' (year and month)
//       - quote:     what the star said, copied word for word
//       - sourceName / sourceUrl: where you found it (the link is shown
//                     as "Source" on the page)
//  3. Do NOT write "sample: true" on real entries. Delete the fictional
//     sample entries below when you no longer want them.
//
// TEMPLATE A (copy into STARS):
//   { id: 'star-id', name: 'Full Name', handle: '@handle', role: 'Food vlogger · 1M followers',
//     initials: 'FN', color: 'red' },        // color: 'red', 'orange' or 'yellow'
//
// TEMPLATE B (copy into VISITS), a Gustatio restaurant:
//   { star: 'star-id', restaurant: { gustatioId: 'golden-lantern' },
//     date: '2026-05', quote: 'Exact words from the source.',
//     sourceName: 'Newspaper name', sourceUrl: 'https://example.com/article' },
//
// TEMPLATE C (copy into VISITS), any other restaurant:
//   { star: 'star-id',
//     restaurant: { name: 'Restaurant Name', area: 'Area', city: 'Bangkok', lat: 13.75, lon: 100.50 },
//     date: '2026-05', quote: 'Exact words from the source.',
//     sourceName: 'Newspaper name', sourceUrl: 'https://example.com/article' },
// =====================================================================

const STARS = [
  { id: 'nina-spoons', name: 'Nina Spoons', handle: '@ninaspoons', role: 'Food vlogger · 2.1M followers', initials: 'NS', color: 'red', sample: true },
  { id: 'chef-marco-vale', name: 'Chef Marco Vale', handle: '@chefmarcovale', role: 'TV chef · Coastal Kitchens', initials: 'MV', color: 'orange', sample: true },
  { id: 'kai-backpacks', name: 'Kai Backpacks', handle: '@kaibackpacks', role: 'Travel YouTuber · 850K subscribers', initials: 'KB', color: 'yellow', sample: true }
];

const VISITS = [
  { star: 'nina-spoons', restaurant: { gustatioId: 'golden-lantern' }, date: '2026-03',
    quote: 'The chili broth made me cry happy tears. Go before 7pm or the line wraps around the block!',
    sourceName: '', sourceUrl: '', sample: true },
  { star: 'chef-marco-vale', restaurant: { gustatioId: 'saffron-harbor' }, date: '2026-06',
    quote: "The freshest prawns I've had all year, and that sunset is free.",
    sourceName: '', sourceUrl: '', sample: true },
  { star: 'kai-backpacks', restaurant: { gustatioId: 'ember-spice' }, date: '2026-08',
    quote: "I tried spice level 5 so you don't have to. Level 3 is perfect.",
    sourceName: '', sourceUrl: '', sample: true },
  { star: 'nina-spoons', restaurant: { gustatioId: 'sunrise-sweet' }, date: '2026-10',
    quote: 'Best mango sticky rice of my whole trip. I came back the next morning.',
    sourceName: '', sourceUrl: '', sample: true },
  // Extra fictional samples so some restaurants have 2 stars and trails have 3+ stops
  { star: 'kai-backpacks', restaurant: { gustatioId: 'golden-lantern' }, date: '2026-05',
    quote: 'Street noodles at midnight, the best kind of travel memory.',
    sourceName: '', sourceUrl: '', sample: true },
  { star: 'chef-marco-vale', restaurant: { gustatioId: 'ember-spice' }, date: '2026-09',
    quote: 'Layered spices, patient cooking. Order the massaman.',
    sourceName: '', sourceUrl: '', sample: true },
  { star: 'nina-spoons', restaurant: { gustatioId: 'saffron-harbor' }, date: '2026-07',
    quote: 'Dinner on the river deck, with prawns bigger than my hand.',
    sourceName: '', sourceUrl: '', sample: true }
];
