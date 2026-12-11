# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Gustatio is a student assignment: a restaurant-recommendation website for foreign tourists in Bangkok. See PRODUCT.md for users, positioning and brand commitments.
- The owner is a beginner, so keep the code plain and add short, friendly comments.
- It is static HTML, CSS and vanilla JS with no framework, build step, package.json or tests.
- It is hosted on GitHub Pages from the `main` branch (https://pun-prim96.github.io/gustatio/), so pushing to `main` deploys.

## Running locally

```
python -m http.server 8000
```
Then open http://localhost:8000/. Use a server rather than file://: GPS and some external API calls fail on file://.

There is no test suite. Verify changes in a real browser:
- Check both a desktop width (1280px) and a phone width (390px).
- Check at least one non-English language.

The impeccable design checker is installed under `.claude/skills/impeccable/`. Run `.claude/skills/impeccable/scripts/impeccable detect --json <url>`, adding `--viewport 390x844` for phones.

## Architecture

There are three pages. Each is a standalone HTML file that carries its own copy of the header, the settings `<dialog id="settings">` and (except search.html) the footer. When you change shared chrome, update all three copies.

| Page | Own files |
|---|---|
| index.html (home: cards, pop-up, Star Trail preview) | uses shared files only |
| search.html (full-page map search) | search.js, search.css, i18n-search.js |
| stars.html (Star Trail search) | stars.js, stars.css, stars-data.js, i18n-stars.js |

Shared files, loaded on every page:
- **style.css:** the brand tokens (`--red --orange --yellow --cream --brown`) and shared components.
- **i18n.js:**
  - Holds the base translations for 5 languages: en, th, zh, ja, ko.
  - Exposes `t(key, values)`, `setLanguage`, `addTranslations` and `currentLang`.
  - Translates elements with `data-i18n` / `data-i18n-placeholder` / `data-i18n-aria` on DOMContentLoaded.
  - Fires a `languagechange` event that pages use to redraw dynamic content.
  - The choice is saved in localStorage.
- **script.js:** the phone menu, the settings dialog, the Star Trail filter, the home-page restaurant pop-up, and card rendering (`renderCards`). Load it last.
- **restaurants-data.js:**
  - `GUSTATIO_RESTAURANTS`: 6 fictional restaurants placed in real Bangkok areas, each with menu (฿), weekly hours (index 0 = Sunday), facts and i18n keys.
  - Helpers that all use Bangkok time: `bangkokNow`, `isOpenNow`, `openStatus` and `priceRange`.

Script order matters (globals, no modules): external libraries, i18n.js, restaurants-data.js, the page's i18n/data files, config.js (search page only), the page script, then script.js.

### Translations

- Every visible string needs all 5 languages. Never hard-code UI text.
- Page-specific strings go in the page's own i18n file. i18n-search.js uses `'key': [en, th, zh, ja, ko]` arrays.
- Restaurant and menu-item names stay in English.

### Area search (search.js)

- **Google mode:** used when `GOOGLE_MAPS_API_KEY` in config.js is set. It uses the Google Maps JS API and the Places API (New) `Place` class. It has never been tested with a real key, and it falls back to OSM mode if Google fails to load.
- **OSM mode:** Leaflet with Nominatim (place lookup) and Overpass (restaurants), with Nominatim as backup because Overpass is often busy.
- **Routing:** both modes use routing.openstreetmap.de, an OSRM server, plus a Google Maps hand-off link.
- **URL parameters:** `?q=`, `?lat=&lon=&name=` and `?gustatio=<id>`.
- **Cross-page links:** stars.html links to `search.html?gustatio=…` and to `index.html?open=<id>`, which opens the home pop-up.

### Star Trail data

stars-data.js holds `STARS` and `VISITS`.
- Current entries are fictional, marked `sample: true`.
- Real celebrity visits must come with a `sourceUrl`. Never invent visits or quotes for real people.
- Escape all data before putting it in innerHTML.

## Constraints

- Keep the logo, the noodle-bowl SVG illustration and all 5 languages (PRODUCT.md).
- Keep the exact brand red, orange and yellow. Use `--red` or brown for small text, because orange text on white fails contrast. Keep orange and yellow for fills.
- Restaurants, menus, ratings and stars are fictional samples. Don't present them as real.

## Releases

Every new version gets its own GitHub Release, so progress can be tracked. After pushing a change to `main`:

```
gh release create vX.Y.Z --title "vX.Y.Z: short summary" --notes "what changed, in plain words"
```

Number from the latest release (`gh release list`): bump Y for a new feature, Z for a fix or small change, X for a redesign.
