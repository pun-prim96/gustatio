# Gustatio

**Gustatio** recommends tourist-friendly restaurants, the places locals love that travelers can enjoy easily.

**Live site:** https://pun-prim96.github.io/gustatio/

## How to open it
Download the files and double-click `index.html`. No installation is needed.

## Files
| File | What it does |
|------|--------------|
| `index.html` | The content and structure of the page |
| `style.css` | Colors, fonts and layout |
| `script.js` | Phone menu, settings pop-up, Star Trail filter |
| `i18n.js` | All translations (English, Thai, Chinese, Japanese, Korean) |
| `search.js` | Area search: GPS, place lookup and the map |

## Features
- **Area search**: tap "Use my location" (uses your phone's GPS) or type a place to find real restaurants within 1.5 km, shown on a map with directions. Data comes from OpenStreetMap through free services (Overpass, with Nominatim as backup), drawn with Leaflet. No API key is needed. GPS only works on the live site (https), not when opening the file directly.
- **Star Trail**: shows which featured restaurants food stars have visited, with their quotes. Cards they visited get a ⭐ badge, and a filter shows only those. The stars are fictional.
- **Settings**: the ⚙️ button opens a language menu. The chosen language is remembered on your next visit.

## Assignment checklist
| Requirement | Where to find it |
|-------------|------------------|
| Website name and logo | Header: an SVG fork-and-spoon sun logo next to "Gustatio" |
| Navigation menu | Header links: Home, Restaurants, Why Gustatio, Contact |
| Hero section | Gradient banner with headline and "Find a restaurant" button |
| At least 3 items | 6 restaurant cards in "Featured restaurants" |
| Illustration | Hand-drawn SVG of a steaming bowl, sun and map pin in the hero |
| Font and color | Playfair Display + Poppins; red `#C62828`, orange `#EF6C00`, yellow `#FFC107` |

The restaurants are fictional and were made up for this project.
