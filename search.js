// =====================================================================
// AREA SEARCH PAGE
// Two data modes, chosen by config.js:
//   Google mode (key given): Google Maps + Places data.
//   OSM mode (no key): Leaflet map + OpenStreetMap data (free).
// Both modes share the same list, details panel and route code.
// The only mode-specific parts are the "map adapter" (MAP) and the
// functions that search for restaurants / load a place's details.
// =====================================================================

const RADIUS = 1500;        // search radius in meters
const BANGKOK = [13.7563, 100.5018];
const HAS_KEY = typeof GOOGLE_MAPS_API_KEY === 'string' && GOOGLE_MAPS_API_KEY.trim() !== '';
let mode = HAS_KEY ? 'google' : 'osm';

// ----- Page elements -----
const $ = id => document.getElementById(id);
const form = $('search-form'), input = $('search-input'), gpsBtn = $('gps-btn');
const statusEl = $('status'), choicesEl = $('choices'), listEl = $('result-list');
const detailEl = $('detail'), areaBtn = $('area-btn');

// ----- Small helpers -----
// Text from outside (OpenStreetMap, Google) could contain anything, so make it safe first.
function esc(text) {
  const div = document.createElement('div');
  div.textContent = text == null ? '' : String(text);
  return div.innerHTML.replace(/"/g, '&quot;');
}
// Only allow web links that start with http:// or https://
function safeUrl(url) {
  url = String(url || '').trim();
  if (/^https?:\/\//i.test(url)) return url;
  if (/^[\w-]+(\.[\w-]+)+(\/|$)/.test(url)) return 'https://' + url;
  return '';
}
function distance(lat1, lon1, lat2, lon2) { // haversine formula, meters
  const rad = d => d * Math.PI / 180;
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(a));
}
function fmtDist(m) { return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`; }
function fmtTime(sec) {
  const min = Math.max(1, Math.round(sec / 60));
  return min < 60 ? t('u.min', { n: min }) : t('u.hour', { h: Math.floor(min / 60), m: min % 60 });
}
function gmapsSearchLink(p) { // link used in OSM mode
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ' ' + p.lat + ',' + p.lon)}`;
}
function langCode() { return currentLang === 'zh' ? 'zh-CN' : currentLang; }

// ----- Status line: remembers its key so it can be re-translated -----
let statusInfo = { key: '', values: {} };
function setStatus(key, values = {}) {
  statusInfo = { key, values };
  statusEl.textContent = key ? t(key, values) : '';
}

// =====================================================================
// MAP ADAPTER: the same small set of functions for Leaflet and Google
// =====================================================================
function pinHtml(kind, emoji) {
  return `<span class="pin pin-${kind}">${emoji || ''}</span>`;
}

const LeafletMap = {
  async init(center, zoom) {
    this.map = L.map('map').setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(this.map);
    this.groups = { picks: L.layerGroup().addTo(this.map), results: L.layerGroup().addTo(this.map) };
    this.routeLayer = null;
  },
  setView(lat, lon, zoom) { this.map.setView([lat, lon], zoom || this.map.getZoom()); },
  panTo(lat, lon) { this.map.setView([lat, lon], Math.max(this.map.getZoom(), 16)); },
  fit(points) { if (points.length) this.map.fitBounds(points, { padding: [40, 40], maxZoom: 16 }); },
  clear(group) { this.groups[group].clearLayers(); },
  add(group, o) { // o = {lat, lon, kind, emoji, title, onClick}
    const size = o.kind === 'pick' ? 36 : 18;
    const icon = L.divIcon({ className: '', html: pinHtml(o.kind, o.emoji), iconSize: [size, size] });
    const m = L.marker([o.lat, o.lon], { icon, title: o.title || '', zIndexOffset: o.kind === 'pick' ? 500 : 0 }).addTo(this.groups[group]);
    if (o.onClick) m.on('click', o.onClick);
  },
  getCenter() { const c = this.map.getCenter(); return { lat: c.lat, lon: c.lng }; },
  drawRoute(coords) { // coords = [[lat, lon], ...]
    this.clearRoute();
    this.routeLayer = L.polyline(coords, { color: '#C62828', weight: 6, opacity: .85 }).addTo(this.map);
    this.map.fitBounds(this.routeLayer.getBounds(), { padding: [40, 40] });
  },
  clearRoute() { if (this.routeLayer) { this.map.removeLayer(this.routeLayer); this.routeLayer = null; } }
};

const GoogleMap = {
  async init(center, zoom) {
    const [{ Map }, { AdvancedMarkerElement }] = await Promise.all([
      google.maps.importLibrary('maps'), google.maps.importLibrary('marker')
    ]);
    this.AdvancedMarkerElement = AdvancedMarkerElement;
    // A mapId is needed for the new "advanced" markers. DEMO_MAP_ID works for testing.
    this.map = new Map($('map'), { center: { lat: center[0], lng: center[1] }, zoom, mapId: 'DEMO_MAP_ID', clickableIcons: false });
    this.groups = { picks: [], results: [] };
    this.routeLine = null;
  },
  setView(lat, lon, zoom) { this.map.setCenter({ lat, lng: lon }); if (zoom) this.map.setZoom(zoom); },
  panTo(lat, lon) { this.map.panTo({ lat, lng: lon }); if (this.map.getZoom() < 16) this.map.setZoom(16); },
  fit(points) {
    if (!points.length) return;
    const b = new google.maps.LatLngBounds();
    points.forEach(p => b.extend({ lat: p[0], lng: p[1] }));
    this.map.fitBounds(b, 40);
  },
  clear(group) { this.groups[group].forEach(m => { m.map = null; }); this.groups[group] = []; },
  add(group, o) {
    const el = document.createElement('div');
    el.innerHTML = pinHtml(o.kind, o.emoji);
    const m = new this.AdvancedMarkerElement({ map: this.map, position: { lat: o.lat, lng: o.lon }, content: el, title: o.title || '' });
    if (o.onClick) { m.gmpClickable = true; m.addEventListener('gmp-click', o.onClick); }
    this.groups[group].push(m);
  },
  getCenter() { const c = this.map.getCenter(); return { lat: c.lat(), lon: c.lng() }; },
  drawRoute(coords) {
    this.clearRoute();
    const path = coords.map(c => ({ lat: c[0], lng: c[1] }));
    this.routeLine = new google.maps.Polyline({ path, strokeColor: '#C62828', strokeWeight: 6, strokeOpacity: .85, map: this.map });
    this.fit(coords);
  },
  clearRoute() { if (this.routeLine) { this.routeLine.setMap(null); this.routeLine = null; } }
};

let MAP = LeafletMap;

let googleReady = false;

// ----- Load Google Maps with the official "dynamic library import" loader -----
function loadGoogleApi() {
  return new Promise((resolve, reject) => {
    // Google calls gm_authFailure for a bad key. This can happen after the map is already on screen.
    window.gm_authFailure = () => {
      if (googleReady) switchToOsm(); else reject(new Error('Google auth failure (bad key?)'));
    };
    setTimeout(() => reject(new Error('Google Maps timed out')), 10000);
    // This is Google's own bootstrap snippet (it defines google.maps.importLibrary)
    (g => { var h, a, k, p = 'The Google Maps JavaScript API', c = 'google', l = 'importLibrary', q = '__ib__', m = document, b = window; b = b[c] || (b[c] = {}); var d = b.maps || (b.maps = {}), r = new Set, e = new URLSearchParams, u = () => h || (h = new Promise(async (f, n) => { await (a = m.createElement('script')); e.set('libraries', [...r] + ''); for (k in g) e.set(k.replace(/[A-Z]/g, t => '_' + t[0].toLowerCase()), g[k]); e.set('callback', c + '.maps.' + q); a.src = `https://maps.${c}apis.com/maps/api/js?` + e; d[q] = f; a.onerror = () => h = n(Error(p + ' could not load.')); a.nonce = m.querySelector('script[nonce]')?.nonce || ''; m.head.append(a); })); d[l] ? console.warn(p + ' only loads once. Ignoring:', g) : d[l] = (f, ...n) => r.add(f) && u().then(() => d[l](f, ...n)); })({ key: GOOGLE_MAPS_API_KEY, v: 'weekly' });
    google.maps.importLibrary('maps').then(() => google.maps.importLibrary('places')).then(() => { googleReady = true; resolve(); }, reject);
  });
}

// =====================================================================
// DATA: finding restaurants
// A "place" looks like { id, src, name, lat, lon, tags, gplace, meters }
// src is 'osm', 'google', 'gustatio' or 'point' (a spot from the URL).
// =====================================================================

// ----- OSM: Overpass first, Nominatim as backup -----
async function fromOverpass(lat, lon) {
  const query = `[out:json][timeout:20];
    (node["amenity"="restaurant"](around:${RADIUS},${lat},${lon});
     way["amenity"="restaurant"](around:${RADIUS},${lat},${lon}););
    out center 100;`;
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST', body: 'data=' + encodeURIComponent(query), signal: AbortSignal.timeout(12000)
  });
  const data = await response.json();
  if (!response.ok || !data.elements) throw new Error('Overpass is busy');
  return data.elements.map(el => ({
    id: 'osm-' + el.type + el.id, src: 'osm', name: (el.tags && el.tags.name) || '', tags: el.tags || {},
    lat: el.lat ?? el.center.lat, lon: el.lon ?? el.center.lon
  }));
}
async function fromNominatimRestaurants(lat, lon) {
  const dLat = RADIUS / 111000, dLon = dLat / Math.cos(lat * Math.PI / 180);
  const box = [lon - dLon, lat + dLat, lon + dLon, lat - dLat].join(',');
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&q=restaurant&bounded=1&limit=40&extratags=1&viewbox=${box}`);
  if (!response.ok) throw new Error('Nominatim error ' + response.status);
  const data = await response.json();
  return data.map(el => ({
    id: 'osm-n' + el.place_id, src: 'osm', name: el.name || '', tags: el.extratags || {},
    lat: parseFloat(el.lat), lon: parseFloat(el.lon)
  }));
}
async function osmRestaurants(lat, lon) {
  try { return await fromOverpass(lat, lon); }
  catch (err) { console.warn('Overpass failed, using Nominatim:', err.message); return await fromNominatimRestaurants(lat, lon); }
}

// ----- Google: new Places API (Place.searchNearby / Place.searchByText) -----
const G_LIST_FIELDS = ['displayName', 'location', 'rating', 'userRatingCount', 'formattedAddress'];
function fromGooglePlace(p) {
  return { id: 'g-' + p.id, src: 'google', name: p.displayName || '', lat: p.location.lat(), lon: p.location.lng(),
    rating: p.rating, ratingCount: p.userRatingCount, address: p.formattedAddress, gplace: p, tags: {} };
}
async function googleNearby(lat, lon) {
  const { Place } = await google.maps.importLibrary('places');
  const { places } = await Place.searchNearby({
    fields: G_LIST_FIELDS, locationRestriction: { center: { lat, lng: lon }, radius: RADIUS },
    includedPrimaryTypes: ['restaurant'], maxResultCount: 20, language: langCode()
  });
  return places.map(fromGooglePlace);
}
async function googleText(text) {
  const { Place } = await google.maps.importLibrary('places');
  const { places } = await Place.searchByText({
    textQuery: 'restaurants near ' + text, fields: G_LIST_FIELDS, includedType: 'restaurant', maxResultCount: 20, language: langCode()
  });
  return places.map(fromGooglePlace);
}

// =====================================================================
// SEARCH STATE + RENDERING THE LIST
// =====================================================================
let area = null;          // { lat, lon, label, places: [...] } = the last search
let userPos = null;       // { lat, lon } from GPS, when known
let current = null;       // the place whose details are open
const picks = GUSTATIO_RESTAURANTS.map(r => ({ id: r.id, src: 'gustatio', name: r.name, lat: r.lat, lon: r.lon, r, tags: {} }));

function picksNear(a) { return picks.filter(p => distance(a.lat, a.lon, p.lat, p.lon) <= RADIUS); }

function drawPickMarkers() {
  MAP.clear('picks');
  picks.forEach(p => MAP.add('picks', { lat: p.lat, lon: p.lon, kind: 'pick', emoji: p.r.emoji, title: p.name, onClick: () => openDetails(p) }));
}

function renderList() {
  listEl.innerHTML = '';
  let items;
  if (!area) {
    items = picks;
    const hint = document.createElement('li');
    hint.className = 'hint-box';
    hint.style.cursor = 'default';
    hint.textContent = t('s.hint');
    listEl.appendChild(hint);
  } else {
    items = picksNear(area).concat(area.places);
  }
  items.forEach(p => {
    const li = document.createElement('li');
    li.tabIndex = 0;
    let meta = '';
    if (p.src === 'gustatio') meta = `${esc(t(p.r.metaKey))} · ★ ${p.r.rating}`;
    else if (p.src === 'google') meta = [p.rating ? '★ ' + p.rating : '', p.address].filter(Boolean).map(esc).join(' · ');
    else meta = esc((p.tags.cuisine || '').replace(/;/g, ', ').replace(/_/g, ' '));
    if (area) meta += (meta ? ' · ' : '') + fmtDist(distance(area.lat, area.lon, p.lat, p.lon));
    li.className = p.src === 'gustatio' ? 'pick' : '';
    li.innerHTML = (p.src === 'gustatio' ? `<span class="pick-tag">${esc(t('s.pick'))}</span>` : '') +
      `<div class="r-name">${p.src === 'gustatio' ? p.r.emoji + ' ' : ''}${esc(p.name || t('s.unnamed'))}</div><div class="r-meta">${meta}</div>`;
    li.addEventListener('click', () => openDetails(p));
    li.addEventListener('keydown', e => { if (e.key === 'Enter') openDetails(p); });
    listEl.appendChild(li);
  });
}

function showAreaStatus() {
  if (!area) return;
  const n = area.places.length + picksNear(area).length;
  if (n === 0) setStatus('s.none');
  else setStatus('s.found', { n, place: area.label || t('s.here') });
}

// Draw the markers + list for the current area
function showArea() {
  MAP.clear('results');
  MAP.add('results', { lat: area.lat, lon: area.lon, kind: 'search', title: t('s.here') });
  if (userPos) MAP.add('results', { lat: userPos.lat, lon: userPos.lon, kind: 'you', title: t('s.you') });
  area.places.forEach(p => MAP.add('results', { lat: p.lat, lon: p.lon, kind: 'rest', title: p.name, onClick: () => openDetails(p) }));
  renderList();
  showAreaStatus();
  const pts = [[area.lat, area.lon]].concat(area.places.map(p => [p.lat, p.lon]), picksNear(area).map(p => [p.lat, p.lon]));
  if (pts.length > 1) MAP.fit(pts); else MAP.setView(area.lat, area.lon, 15);
}

// Search for restaurants around a point
async function searchAround(lat, lon, label) {
  closeDetails();
  choicesEl.hidden = true;
  lastChoices = null;
  setStatus('s.searching');
  try {
    let places = mode === 'google' ? await googleNearby(lat, lon) : await osmRestaurants(lat, lon);
    places = places.map(p => ({ ...p, meters: distance(lat, lon, p.lat, p.lon) }))
      .filter(p => p.meters <= RADIUS * 1.05).sort((a, b) => a.meters - b.meters).slice(0, mode === 'google' ? 20 : 25);
    area = { lat, lon, label, places };
    showArea();
  } catch (err) {
    console.error(err);
    setStatus('s.error');
  }
}

// ----- Typed search -----
let lastChoices = null;
async function typedSearch(text) {
  text = text.trim();
  if (!text) return;
  closeDetails();
  choicesEl.hidden = true;
  lastChoices = null;
  setStatus('s.searching');
  try {
    if (mode === 'google') {
      const places = await googleText(text);
      if (!places.length) { setStatus('s.notfound'); return; }
      const lat = places.reduce((s, p) => s + p.lat, 0) / places.length;
      const lon = places.reduce((s, p) => s + p.lon, 0) / places.length;
      area = { lat, lon, label: text, places };
      showArea();
      return;
    }
    // OSM: ask for up to 5 matches. If there are several, let the user choose.
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Nominatim error ' + response.status);
    const results = await response.json();
    if (!results.length) { setStatus('s.notfound'); return; }
    if (results.length === 1) { pickMatch(results[0]); return; }
    lastChoices = results;
    setStatus('');
    renderChoices();
    MAP.fit(results.map(r => [parseFloat(r.lat), parseFloat(r.lon)]));
  } catch (err) {
    console.error(err);
    setStatus('s.error');
  }
}
function renderChoices() {
  if (!lastChoices) return;
  choicesEl.hidden = false;
  choicesEl.innerHTML = `<h3>${esc(t('s.didyou'))}</h3>`;
  lastChoices.forEach(r => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = r.display_name; // textContent is safe: no HTML is read
    b.addEventListener('click', () => pickMatch(r));
    choicesEl.appendChild(b);
  });
}
function pickMatch(r) {
  const label = r.display_name.split(',').slice(0, 2).join(',');
  searchAround(parseFloat(r.lat), parseFloat(r.lon), label);
}

// ----- GPS -----
function getGps() {
  return new Promise((resolve, reject) => {
    if (userPos) return resolve(userPos);
    if (!navigator.geolocation) return reject(new Error('no geolocation'));
    navigator.geolocation.getCurrentPosition(
      pos => { userPos = { lat: pos.coords.latitude, lon: pos.coords.longitude }; resolve(userPos); },
      reject, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  });
}
async function gpsSearch() {
  if (!navigator.geolocation) { setStatus('s.noGps'); return; }
  setStatus('s.locating');
  try {
    const pos = await getGps();
    searchAround(pos.lat, pos.lon, t('s.yourLocation'));
  } catch (err) { setStatus('s.gpsError'); }
}

// =====================================================================
// DETAILS PANEL
// =====================================================================
function openDetails(p) {
  current = p;
  routeState = { mode: null, data: null, from: null, error: false, busy: false };
  MAP.clearRoute();
  MAP.panTo(p.lat, p.lon);
  renderDetails();
  detailEl.classList.add('open');
  detailEl.scrollTop = 0;
  if (p.src === 'google' && !p.loaded) loadGoogleDetails(p);
}
function closeDetails() {
  current = null;
  detailEl.classList.remove('open');
  MAP.clearRoute();
}

function factRow(label, valueHtml) { return valueHtml ? `<li><b>${esc(label)}:</b> ${valueHtml}</li>` : ''; }
function yesNo(v) { // OSM values like yes / no / limited / only
  const key = { yes: 'v.yes', no: 'v.no', limited: 'v.limited', only: 'v.only' }[v];
  return key ? esc(t(key)) : esc(v);
}
function boolText(v) { return v === true ? esc(t('v.yes')) : v === false ? esc(t('v.no')) : ''; }
function weekdayName(i) { return new Date(2024, 0, 7 + i).toLocaleDateString(langCode(), { weekday: 'long' }); } // i: 0 = Sunday

function renderDetails() {
  const p = current;
  if (!p) return;
  let html = `<button class="back-btn" id="back-btn" type="button" aria-label="${esc(t('d.close'))}">${esc(t('d.back'))}</button>`;
  let gmapsHref = '';

  if (p.src === 'gustatio') {
    const r = p.r, today = new Date().getDay(), open = isOpenNow(r);
    gmapsHref = gmapsSearchLink(p);
    html += `<h2>${r.emoji} ${esc(r.name)}</h2>
      <span class="badge ${open ? 'open' : 'closed'}">${esc(t(open ? 'd.openNow' : 'd.closed'))}</span>
      <span class="badge sample">${esc(t('s.pick'))}</span>
      <p>${esc(t(r.metaKey))} · ★ ${r.rating} · ${esc(priceRange(r))}</p>
      <p>${esc(t(r.descKey))}</p>
      <p class="r-meta">${esc(r.area)}</p>
      <h3>${esc(t('d.menu'))}</h3>
      <ul class="menu-list">${r.menu.map(m => `<li><span>${esc(m[0])}</span><span>฿${esc(m[1])}</span></li>`).join('')}</ul>
      <h3>${esc(t('d.hours'))}</h3>
      <ul class="hours-list">${[1, 2, 3, 4, 5, 6, 0].map(i => `<li class="${i === today ? 'today' : ''}"><span>${esc(weekdayName(i))}</span><span>${r.hours[i] ? esc(r.hours[i][0] + ' – ' + r.hours[i][1]) : esc(t('d.closedDay'))}</span></li>`).join('')}</ul>
      <p class="r-meta" style="margin-top:10px">${esc(t('s.sample'))}</p>`;
  } else if (p.src === 'google') {
    gmapsHref = p.googleMapsURI || gmapsSearchLink(p);
    html += `<h2>${esc(p.name || t('s.unnamed'))}</h2>` + googleDetailsHtml(p);
  } else if (p.src === 'osm') {
    gmapsHref = gmapsSearchLink(p);
    html += `<h2>${esc(p.name || t('s.unnamed'))}</h2>` + osmDetailsHtml(p);
  } else { // 'point' from the URL: name + link + route only
    gmapsHref = gmapsSearchLink(p);
    html += `<h2>${esc(p.name || t('s.selected'))}</h2>`;
  }

  html += `<a class="btn link-btn" href="${esc(gmapsHref)}" target="_blank" rel="noopener">${esc(t('d.gmaps'))}</a>`;
  html += routeBoxHtml();
  detailEl.innerHTML = html;
  $('back-btn').addEventListener('click', closeDetails);
  detailEl.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => showRoute(c.dataset.mode)));
}

function osmDetailsHtml(p) {
  const g = p.tags, rows = [];
  rows.push(factRow(t('d.cuisine'), esc((g.cuisine || '').replace(/;/g, ', ').replace(/_/g, ' '))));
  const addr = [[g['addr:housenumber'], g['addr:street']].filter(Boolean).join(' '), g['addr:suburb'] || g['addr:district'], g['addr:city'], g['addr:postcode']].filter(Boolean).join(', ');
  rows.push(factRow(t('d.address'), esc(addr)));
  const phone = g.phone || g['contact:phone'];
  rows.push(factRow(t('d.phone'), phone ? esc(phone) : ''));
  const web = safeUrl(g.website || g['contact:website']);
  rows.push(factRow(t('d.website'), web ? `<a href="${esc(web)}" target="_blank" rel="noopener">${esc(web)}</a>` : ''));
  rows.push(factRow(t('d.wheelchair'), g.wheelchair ? yesNo(g.wheelchair) : ''));
  rows.push(factRow(t('d.vegetarian'), g['diet:vegetarian'] ? yesNo(g['diet:vegetarian']) : ''));
  rows.push(factRow(t('d.takeaway'), g.takeaway ? yesNo(g.takeaway) : ''));
  rows.push(factRow(t('d.delivery'), g.delivery ? yesNo(g.delivery) : ''));
  const joined = rows.join('');
  let html = joined ? `<ul class="facts">${joined}</ul>` : (g.opening_hours ? '' : `<p>${esc(t('d.noInfo'))}</p>`);
  if (g.opening_hours) { // raw string like "Mo-Fr 10:00-22:00; Sa 11:00-23:00": show one rule per line
    html += `<h3>${esc(t('d.hours'))}</h3><ul class="hours-list">${g.opening_hours.split(';').map(s => s.trim()).filter(Boolean).map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
  }
  return html;
}

// ----- Google details: fetchFields, then render -----
const G_DETAIL_FIELDS = ['displayName', 'formattedAddress', 'location', 'rating', 'userRatingCount', 'priceLevel', 'regularOpeningHours', 'utcOffsetMinutes',
  'nationalPhoneNumber', 'websiteURI', 'googleMapsURI', 'photos', 'reviews', 'dineIn', 'takeout', 'delivery', 'reservable', 'servesVegetarianFood'];
async function loadGoogleDetails(p) {
  try {
    await p.gplace.fetchFields({ fields: G_DETAIL_FIELDS });
    const g = p.gplace;
    p.googleMapsURI = g.googleMapsURI;
    p.priceLevel = g.priceLevel;
    p.phone = g.nationalPhoneNumber; p.website = g.websiteURI; p.address = g.formattedAddress || p.address;
    p.hoursLines = (g.regularOpeningHours && g.regularOpeningHours.weekdayDescriptions) || [];
    try { p.openNow = await g.isOpen(); } catch (e) { p.openNow = undefined; }
    p.photoList = (g.photos || []).slice(0, 3).map(ph => ({
      url: ph.getURI({ maxWidth: 400 }),
      by: (ph.authorAttributions && ph.authorAttributions[0]) || null
    }));
    p.reviewList = (g.reviews || []).slice(0, 2);
    p.flags = { dineIn: g.dineIn, takeout: g.takeout, delivery: g.delivery, reservable: g.reservable, vegetarian: g.servesVegetarianFood };
    p.loaded = true;
  } catch (err) {
    console.error(err);
    p.loaded = 'error';
  }
  if (current === p) renderDetails();
}
const G_PRICE = { FREE: '', INEXPENSIVE: '$', MODERATE: '$$', EXPENSIVE: '$$$', VERY_EXPENSIVE: '$$$$' };
function googleDetailsHtml(p) {
  if (!p.loaded) return `<p>${esc(t('d.loading'))}</p>`;
  if (p.loaded === 'error') return `<p>${esc(t('d.noInfo'))}</p>`;
  let html = '';
  if (p.openNow !== undefined) html += `<span class="badge ${p.openNow ? 'open' : 'closed'}">${esc(t(p.openNow ? 'd.openNow' : 'd.closed'))}</span>`;
  if (p.photoList.length) {
    html += '<div class="photos">' + p.photoList.map(ph => {
      // Google requires showing the photo author
      const name = ph.by ? esc(ph.by.displayName) : '';
      const by = ph.by && ph.by.uri ? `<a href="${esc(ph.by.uri)}" target="_blank" rel="noopener">${name}</a>` : name;
      return `<figure><img src="${esc(ph.url)}" alt="${esc(p.name)}"><figcaption>${by ? esc(t('d.photoBy', { name: '@@' })).replace('@@', by) : ''}</figcaption></figure>`;
    }).join('') + '</div>';
  }
  const f = p.flags, rows = [];
  rows.push(factRow(t('d.rating'), p.rating ? `★ ${esc(p.rating)} (${esc(p.ratingCount || 0)})` : ''));
  rows.push(factRow(t('d.price'), esc(G_PRICE[p.priceLevel] || '')));
  rows.push(factRow(t('d.address'), esc(p.address)));
  rows.push(factRow(t('d.phone'), p.phone ? esc(p.phone) : ''));
  const web = safeUrl(p.website);
  rows.push(factRow(t('d.website'), web ? `<a href="${esc(web)}" target="_blank" rel="noopener">${esc(web)}</a>` : ''));
  rows.push(factRow(t('d.dineIn'), boolText(f.dineIn)), factRow(t('d.takeaway'), boolText(f.takeout)), factRow(t('d.delivery'), boolText(f.delivery)),
    factRow(t('d.reservable'), boolText(f.reservable)), factRow(t('d.vegetarian'), boolText(f.vegetarian)));
  html += `<ul class="facts">${rows.join('')}</ul>`;
  if (p.hoursLines.length) html += `<h3>${esc(t('d.hours'))}</h3><ul class="hours-list">${p.hoursLines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`;
  if (p.reviewList.length) {
    html += `<h3>${esc(t('d.reviews'))}</h3>` + p.reviewList.map(r => {
      const text = r.text && r.text.text ? r.text.text : (typeof r.text === 'string' ? r.text : '');
      const who = r.authorAttribution ? r.authorAttribution.displayName : '';
      return `<div class="review">★ ${esc(r.rating)} · ${esc(who)}<br>${esc(text)}</div>`;
    }).join('');
  }
  return html;
}

// =====================================================================
// ROUTE (free OSRM servers from openstreetmap.de)
// =====================================================================
const ROUTE_API = {
  walk: { url: 'routed-foot/route/v1/foot', google: 'walking' },
  drive: { url: 'routed-car/route/v1/driving', google: 'driving' },
  bike: { url: 'routed-bike/route/v1/bike', google: 'bicycling' }
};
let routeState = { mode: null, data: null, from: null, error: false, busy: false };

function routeBoxHtml() {
  const s = routeState;
  let html = `<div class="route-box"><h3>${esc(t('r.title'))}</h3><div class="chips">` +
    ['walk', 'drive', 'bike'].map(m => `<button type="button" class="chip ${s.mode === m ? 'active' : ''}" data-mode="${m}">${esc(t('r.' + m))}</button>`).join('') + '</div>';
  if (s.busy) html += `<p class="route-sum">${esc(t('r.calc'))}</p>`;
  else if (s.error) html += `<p class="route-sum">${esc(t('r.err'))}</p>`;
  else if (s.data) {
    const rt = s.data;
    html += `<p class="route-from">${esc(t(s.from.source === 'gps' ? 'r.fromGps' : 'r.fromSearch'))}</p>
      <p class="route-sum">${esc(fmtDist(rt.distance))} · ${esc(fmtTime(rt.duration))}</p>
      <a class="btn link-btn" href="${esc(googleDirLink(s.from, s.mode))}" target="_blank" rel="noopener">${esc(t('r.start'))}</a>
      <ol class="steps">${rt.steps.map(st => `<li>${esc(stepText(st))} <span>(${esc(fmtDist(st.distance))})</span></li>`).join('')}</ol>`;
  } else html += `<p class="route-from">${esc(t('r.pick'))}</p>`;
  return html + '</div>';
}
function googleDirLink(from, m) {
  return `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lon}&destination=${current.lat},${current.lon}&travelmode=${ROUTE_API[m].google}`;
}

// Turn an OSRM step into a translated sentence
function stepText(st) {
  const type = st.maneuver.type, mod = st.maneuver.modifier;
  const dir = mod ? t('dir.' + mod) : '';
  let text;
  if (type === 'depart') text = t('st.depart');
  else if (type === 'arrive') text = t('st.arrive');
  else if (type === 'turn' && mod && mod !== 'straight') text = t('st.turn', { dir });
  else if (type === 'roundabout' || type === 'rotary' || type === 'roundabout turn') text = t('st.roundabout');
  else if (type === 'fork' && mod) text = t('st.fork', { dir });
  else if (type === 'merge' && mod) text = t('st.merge', { dir });
  else if (type === 'on ramp' || type === 'off ramp') text = t('st.ramp');
  else if (type === 'end of road' && mod) text = t('st.end', { dir });
  else text = t('st.continue');
  return st.name && type !== 'arrive' ? `${text} — ${st.name}` : text;
}

async function showRoute(m) {
  const p = current;
  routeState = { mode: m, data: null, from: null, error: false, busy: true };
  MAP.clearRoute();
  renderDetails();
  // Start point: the GPS position if we can get it, else the searched point
  let from;
  try { const pos = await getGps(); from = { lat: pos.lat, lon: pos.lon, source: 'gps' }; }
  catch (e) {
    const c = area ? { lat: area.lat, lon: area.lon } : MAP.getCenter();
    from = { lat: c.lat, lon: c.lon, source: 'search' };
  }
  if (current !== p || routeState.mode !== m) return;
  try {
    const url = `https://routing.openstreetmap.de/${ROUTE_API[m].url}/${from.lon},${from.lat};${p.lon},${p.lat}?overview=full&geometries=geojson&steps=true`;
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    const data = await response.json();
    if (!data.routes || !data.routes.length) throw new Error('No route');
    const rt = data.routes[0];
    if (current !== p || routeState.mode !== m) return;
    routeState = { mode: m, busy: false, error: false, from, data: { distance: rt.distance, duration: rt.duration, steps: rt.legs.flatMap(l => l.steps) } };
    MAP.drawRoute(rt.geometry.coordinates.map(c => [c[1], c[0]]));
  } catch (err) {
    console.warn('Route failed:', err.message);
    if (current !== p || routeState.mode !== m) return;
    routeState = { mode: m, busy: false, error: true, from, data: null };
  }
  renderDetails();
}

// =====================================================================
// START UP
// =====================================================================
form.addEventListener('submit', e => { e.preventDefault(); typedSearch(input.value); });
gpsBtn.addEventListener('click', gpsSearch);
areaBtn.addEventListener('click', () => { const c = MAP.getCenter(); searchAround(c.lat, c.lon, t('s.mapCenter')); });

// When the language changes, redraw everything that has text in it
document.addEventListener('languagechange', () => {
  if (!MAP.map) return; // the map is not ready yet
  if (statusInfo.key === 's.found') showAreaStatus(); else setStatus(statusInfo.key, statusInfo.values);
  renderList();
  renderChoices();
  if (current) renderDetails();
});

// Leave Google mode and use the free OpenStreetMap map instead
async function switchToOsm() {
  const wasGoogle = mode === 'google';
  mode = 'osm';
  MAP = LeafletMap;
  $('map').innerHTML = ''; // remove anything Google left behind
  $('map').removeAttribute('style');
  await MAP.init(BANGKOK, 12);
  area = null; current = null; detailEl.classList.remove('open');
  drawPickMarkers();
  renderList();
  if (wasGoogle) setStatus('s.googleFail');
}

async function start() {
  if (mode === 'google') {
    try {
      await loadGoogleApi();
      MAP = GoogleMap;
      await MAP.init(BANGKOK, 12);
    } catch (err) {
      console.warn('Google Maps failed, using OpenStreetMap:', err.message);
      await switchToOsm();
    }
  } else {
    await MAP.init(BANGKOK, 12);
  }
  drawPickMarkers();
  renderList();

  // URL parameters: ?q=...   ?lat=..&lon=..&name=..   ?gustatio=id
  const params = new URLSearchParams(location.search);
  const lat = parseFloat(params.get('lat')), lon = parseFloat(params.get('lon'));
  if (params.get('gustatio')) {
    const p = picks.find(x => x.id === params.get('gustatio'));
    if (p) { MAP.setView(p.lat, p.lon, 15); openDetails(p); }
  } else if (!isNaN(lat) && !isNaN(lon)) {
    const name = (params.get('name') || '').slice(0, 120);
    await searchAround(lat, lon, name);
    openDetails({ id: 'point', src: 'point', name, lat, lon, tags: {} });
  } else if (params.get('q')) {
    input.value = params.get('q');
    typedSearch(input.value);
  }
}
start();
