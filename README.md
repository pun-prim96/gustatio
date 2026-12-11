# Gustatio

**Gustatio** recommends tourist-friendly restaurants.

**Live site:** https://pun-prim96.github.io/gustatio/

## How to open it
Download the files and double-click `index.html`. No installation is needed.

## Files
| File | What it does |
|------|--------------|
| `index.html` | The content and structure of the page |
| `style.css` | Colors, fonts and layout |
| `script.js` | Phone menu, settings pop-up, Star Trail filter, restaurant pop-up (all pages) |
| `i18n.js` | Shared translations (English, Thai, Chinese, Japanese, Korean) |
| `restaurants-data.js` | Gustatio's 6 restaurants: Bangkok location, menu, prices, opening hours |
| `config.js` | Your Google Maps API key (empty = free OpenStreetMap mode) |
| `search.html` / `search.js` / `search.css` / `i18n-search.js` | Area search page |
| `stars.html` / `stars.js` / `stars.css` / `i18n-stars.js` | Star Trail page |
| `stars-data.js` | Stars and their restaurant visits (add real ones here) |

## Pages and features
- **Home** (`index.html`): click a restaurant card to open a pop-up with its menu and prices, its opening hours (Open now uses Bangkok time) and buttons for directions and star visits.
- **Area search** (`search.html`): a full-page map. Use your phone's GPS or type a place to find restaurants within 1.5 km. Clicking a restaurant opens its details and a **Route** box (walk, drive or bike) that draws the route, lists turn-by-turn steps and offers "Start navigation in Google Maps". Gustatio's own restaurants show their full menu.
- **Star Trail** (`stars.html`): search a star to see their trail on a map, or search a restaurant to see which stars visited.
- **Settings** (⚙️): language, remembered on your next visit.

## Setting up Google Maps (optional)
Without a key, the Area search page uses free OpenStreetMap data. With a key it uses Google Maps, which adds photos, ratings, price level and better opening hours. Google does not provide menus, so the "View on Google Maps" button links to the restaurant's Google page, where menus often appear.

1. Go to https://console.cloud.google.com, create a project and add a billing account. Google gives a free monthly allowance, which is plenty for a class project.
2. Under **APIs & Services → Library**, enable **Maps JavaScript API** and **Places API (New)**.
3. Under **APIs & Services → Credentials**, click **Create credentials → API key**.
4. **Restrict the key.** This is important, because the key is visible to anyone who views the site:
   - Application restrictions: **Websites**. Add `https://pun-prim96.github.io/*`, plus `http://localhost:*/*` for testing.
   - API restrictions: only the two APIs above.
5. Under **Billing → Budgets & alerts**, set a small budget (for example $1) so you get an email if anything is used.
6. Paste the key into `config.js` between the quotes, then commit and push.

## Adding real Star Trail visits
Open `stars-data.js` and follow the "HOW TO ADD A REAL VISIT" instructions at the top. Every real visit needs a `sourceUrl`, a link to a news article or the star's own post that shows the visit. The current entries are fictional samples (`sample: true`). Delete them once you have real ones.

## Assignment checklist
| Requirement | Where to find it |
|-------------|------------------|
| Website name and logo | Header: an SVG fork-and-spoon sun logo next to "Gustatio" |
| Navigation menu | Header links: Home, Restaurants, Why Gustatio, Contact |
| Hero section | Gradient banner with headline and "Find a restaurant" button |
| At least 3 items | 6 restaurant cards in "Featured restaurants", each with a menu pop-up |
| Illustration | Hand-drawn SVG of a steaming bowl, sun and map pin in the hero |
| Font and color | Playfair Display + Poppins; red `#C62828`, orange `#EF6C00`, yellow `#FFC107` |

Gustatio's 6 restaurants and the sample stars are fictional and were made up for this project. Area search shows real restaurants from OpenStreetMap or Google.
