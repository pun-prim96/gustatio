// =====================================================================
// AREA SEARCH
// 1. Get a location: from the phone's GPS, or by looking up a typed place
//    with Nominatim (OpenStreetMap's free place search).
// 2. Ask the Overpass API (OpenStreetMap's free data search) for
//    restaurants within 1.5 km of that spot.
// 3. Show them on a Leaflet map and in a list, nearest first.
// No account or API key is needed for any of these services.
// =====================================================================

const RADIUS_METERS = 1500;
const MAX_RESULTS = 25;

// Two free OpenStreetMap services can find restaurants. The first (Overpass)
// gives more detail but is sometimes busy, so if it fails we use the second
// (Nominatim). Both return a list of { name, cuisine, lat, lon }.

async function fromOverpass(lat, lon) {
  const query = `[out:json][timeout:20];
    (node["amenity"="restaurant"](around:${RADIUS_METERS},${lat},${lon});
     way["amenity"="restaurant"](around:${RADIUS_METERS},${lat},${lon}););
    out center 100;`;
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST', body: 'data=' + encodeURIComponent(query),
    signal: AbortSignal.timeout(10000) // give up after 10 seconds
  });
  const data = await response.json();
  if (!response.ok || !data.elements) throw new Error('Overpass is busy');
  return data.elements.map(el => ({
    name: el.tags.name || '',
    cuisine: el.tags.cuisine || '',
    lat: el.lat ?? el.center.lat,
    lon: el.lon ?? el.center.lon
  }));
}

async function fromNominatim(lat, lon) {
  // A box about 1.5 km in each direction around the point
  const dLat = RADIUS_METERS / 111000;
  const dLon = dLat / Math.cos(lat * Math.PI / 180);
  const box = [lon - dLon, lat + dLat, lon + dLon, lat - dLat].join(',');
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=restaurant&bounded=1&limit=40&extratags=1&viewbox=${box}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Nominatim error ' + response.status);
  const data = await response.json();
  return data.map(el => ({
    name: el.name || '',
    cuisine: (el.extratags && el.extratags.cuisine) || '',
    lat: parseFloat(el.lat),
    lon: parseFloat(el.lon)
  }));
}

async function getRestaurants(lat, lon) {
  try {
    return await fromOverpass(lat, lon);
  } catch (err) {
    console.warn('Overpass failed, using Nominatim instead:', err.message);
    return await fromNominatim(lat, lon);
  }
}

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const gpsButton = document.getElementById('gps-btn');
const statusText = document.getElementById('search-status');
const resultList = document.getElementById('result-list');

// The status line remembers its message key so it can be re-translated.
let statusKey = '';
let statusValues = {};
let placeLabel = ''; // the place being searched around, shown after the status
function showStatus(key, values = {}) {
  statusKey = key;
  statusValues = values;
  statusText.textContent = key ? t(key, values) : '';
}

// ----- The map: starts zoomed out on the whole world -----
const map = L.map('map').setView([20, 0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);
const markers = L.layerGroup().addTo(map);

// A round orange marker for restaurants, and a red one for "you are here"
function dot(color) {
  return L.divIcon({ className: '', html: `<span class="map-dot" style="background:${color}"></span>`, iconSize: [18, 18] });
}

// ----- Distance between two points on Earth, in meters (the "haversine" formula) -----
function distance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = deg => deg * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function formatDistance(m) {
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`;
}

// Text from OpenStreetMap could contain anything, so make it safe before showing it
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ----- Step 2 + 3: find restaurants around a point and show them -----
let lastResults = null; // kept so the list can be redrawn when the language changes

async function findRestaurants(lat, lon) {
  showStatus('search.searching');
  resultList.innerHTML = '';
  markers.clearLayers();

  try {
    const found = await getRestaurants(lat, lon);

    // Add the distance to each place, keep the ones inside the circle, nearest first
    const places = found.map(p => ({
      ...p,
      cuisine: p.cuisine.replace(/;/g, ', ').replace(/_/g, ' '),
      meters: distance(lat, lon, p.lat, p.lon)
    })).filter(p => p.meters <= RADIUS_METERS)
      .sort((a, b) => a.meters - b.meters).slice(0, MAX_RESULTS);

    lastResults = { lat, lon, places };
    drawResults();
  } catch (err) {
    console.error(err);
    showStatus('search.error');
  }
}

function drawResults() {
  if (!lastResults) return;
  const { lat, lon, places } = lastResults;
  markers.clearLayers();
  resultList.innerHTML = '';

  L.marker([lat, lon], { icon: dot('#C62828') }).addTo(markers).bindPopup(t('search.here'));

  if (places.length === 0) {
    showStatus('search.none');
    map.setView([lat, lon], 15);
    return;
  }
  showStatus('search.found', { n: places.length });
  // Show which place we searched around, so a wrong match is easy to spot
  statusText.textContent += ' 📍 ' + (placeLabel || t('search.here'));

  const bounds = L.latLngBounds([[lat, lon]]);
  places.forEach((place, i) => {
    const name = escapeHtml(place.name || t('search.unnamed'));
    const cuisine = escapeHtml(place.cuisine);
    const directions = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}`;

    const marker = L.marker([place.lat, place.lon], { icon: dot('#EF6C00') })
      .addTo(markers)
      .bindPopup(`<strong>${name}</strong><br>${cuisine}`);
    bounds.extend([place.lat, place.lon]);

    const li = document.createElement('li');
    li.innerHTML = `
      <div class="r-name">${i + 1}. ${name}</div>
      <div class="r-meta">${cuisine ? cuisine + ' · ' : ''}${formatDistance(place.meters)}</div>
      <a href="${directions}" target="_blank" rel="noopener">${t('search.directions')} →</a>`;
    // Clicking a result moves the map to it
    li.addEventListener('click', () => {
      map.setView([place.lat, place.lon], 17);
      marker.openPopup();
    });
    resultList.appendChild(li);
  });
  map.fitBounds(bounds, { padding: [30, 30] });
}

// ----- Step 1a: typed place -> coordinates -----
form.addEventListener('submit', async event => {
  event.preventDefault(); // stop the page from reloading
  const place = input.value.trim();
  if (!place) return;
  showStatus('search.searching');
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`;
    const response = await fetch(url);
    const results = await response.json();
    if (results.length === 0) {
      showStatus('search.notfound');
      return;
    }
    // Keep only the first parts of the long address, e.g. "Times Square, Manhattan"
    placeLabel = results[0].display_name.split(',').slice(0, 3).join(',');
    findRestaurants(parseFloat(results[0].lat), parseFloat(results[0].lon));
  } catch (err) {
    console.error(err);
    showStatus('search.error');
  }
});

// ----- Step 1b: phone/computer GPS -> coordinates -----
gpsButton.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showStatus('search.noGps');
    return;
  }
  showStatus('search.locating');
  placeLabel = '';
  navigator.geolocation.getCurrentPosition(
    pos => findRestaurants(pos.coords.latitude, pos.coords.longitude),
    () => showStatus('search.gpsError'),
    { enableHighAccuracy: true, timeout: 15000 }
  );
});

// When the language changes, re-translate the status line and the result list
document.addEventListener('languagechange', () => {
  if (lastResults) drawResults();
  else showStatus(statusKey, statusValues);
});
