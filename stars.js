// =====================================================================
// Star Trail page. Reads STARS and VISITS (stars-data.js) and
// GUSTATIO_RESTAURANTS (restaurants-data.js).
// =====================================================================

const view = document.getElementById('stView');
const input = document.getElementById('stSearch');
const suggestBox = document.getElementById('stSuggest');
let tab = 'stars';          // which tab is selected
let map = null;             // current Leaflet map (so we can remove it)
let suggestions = [];       // current suggestion list
let activeIdx = -1;         // keyboard-highlighted suggestion

// ---------- Helpers ----------
// Escape text so pasted data can never inject HTML
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// Only allow http(s) links for sources
function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }

// Turn every visit into a full "stop" with its place details filled in
const stops = VISITS.map(v => {
  const r = v.restaurant || {};
  const g = r.gustatioId ? GUSTATIO_RESTAURANTS.find(x => x.id === r.gustatioId) : null;
  return {
    star: STARS.find(s => s.id === v.star),
    date: v.date, quote: v.quote, sourceName: v.sourceName, sourceUrl: safeUrl(v.sourceUrl), sample: !!v.sample,
    gid: g ? g.id : '',
    name: g ? g.name : r.name, area: g ? g.area : [r.area, r.city].filter(Boolean).join(', '),
    lat: g ? g.lat : r.lat, lon: g ? g.lon : r.lon, emoji: g ? g.emoji : '🍽️'
  };
}).filter(s => s.star && s.name).sort((a, b) => a.date.localeCompare(b.date));

const stopsOfStar = id => stops.filter(s => s.star.id === id);
const sameRest = (a, b) => (a.gid && a.gid === b.gid) || a.name.toLowerCase() === b.name.toLowerCase();
const stopsOfRest = r => stops.filter(s => sameRest(s, r));

// List of unique restaurants that have at least one visit
function restaurantList() {
  const list = [];
  stops.forEach(s => { if (!list.some(r => sameRest(r, s))) list.push(s); });
  return list.map(r => ({ ...r, visits: stopsOfRest(r) }));
}

function monthText(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(currentLang, { year: 'numeric', month: 'long' }).format(new Date(y, (m || 1) - 1, 1));
}
const countText = n => n === 1 ? t('st.visit1') : t('st.visits', { n });
const sampleBadge = s => s.sample ? ` <span class="st-sampletag">${esc(t('st.sample'))}</span>` : '';
const avatar = (star, size = '') => `<div class="avatar avatar-${esc(star.color)} ${size}">${esc(star.initials)}</div>`;

function directionsUrl(s) {
  return s.gid ? 'search.html?gustatio=' + encodeURIComponent(s.gid)
    : `search.html?lat=${encodeURIComponent(s.lat)}&lon=${encodeURIComponent(s.lon)}&name=${encodeURIComponent(s.name)}`;
}
function linksHtml(s) {
  let h = `<a href="${esc(directionsUrl(s))}">📍 ${esc(t('st.directions'))}</a>`;
  if (s.gid) h += `<a href="index.html?open=${encodeURIComponent(s.gid)}">🍽️ ${esc(t('st.menu'))}</a>`;
  if (s.sourceUrl) h += `<a href="${esc(s.sourceUrl)}" target="_blank" rel="noopener">🔗 ${esc(t('st.source'))}${s.sourceName ? ': ' + esc(s.sourceName) : ''}</a>`;
  return h;
}

// ---------- Views ----------
function destroyMap() { if (map) { map.remove(); map = null; } }

function renderHome() {
  const starsHtml = `<h2 class="st-h2">${esc(t('st.allStars'))}</h2><div class="st-grid">` + STARS.map(s => `
    <button class="st-card" data-star="${esc(s.id)}">
      ${avatar(s)}
      <h3>${esc(s.name)}</h3><p class="handle">${esc(s.handle)}</p>
      <p class="role">${esc(s.role)}</p>
      <p class="st-count">${esc(countText(stopsOfStar(s.id).length))}</p>
      ${s.sample ? `<span class="st-sampletag">${esc(t('st.sample'))}</span>` : ''}
    </button>`).join('') + '</div>';

  const rests = restaurantList().sort((a, b) => b.visits.length - a.visits.length);
  const restHtml = `<h2 class="st-h2">${esc(t('st.most'))}</h2><div class="st-rlist">` + rests.map(r => {
    const people = [];
    r.visits.forEach(v => { if (!people.includes(v.star)) people.push(v.star); });
    return `<button class="st-rrow" data-rest="${esc(r.name)}">
      <span class="sg-emoji">${esc(r.emoji)}</span>
      <span class="rr-main"><strong>${esc(r.name)}</strong><small>${esc(r.area)}</small></span>
      <span class="st-count">${esc(people.length === 1 ? t('st.star1') : t('st.starsCount', { n: people.length }))}</span>
      <span class="st-avatars">${people.map(p => avatar(p, 'sm')).join('')}</span>
    </button>`;
  }).join('') + '</div>';

  // The selected tab decides which block comes first
  view.innerHTML = tab === 'stars' ? starsHtml + restHtml : restHtml + starsHtml;
}

function renderStar(id) {
  const star = STARS.find(s => s.id === id);
  if (!star) return renderNotFound();
  const list = stopsOfStar(id);
  view.innerHTML = `
    <button class="st-backlink" data-home>${esc(t('st.back'))}</button>
    <div class="st-profile">${avatar(star, 'lg')}<div>
      <h2>${esc(star.name)}</h2><p class="handle">${esc(star.handle)}</p>
      <p>${esc(star.role)}</p>
      <p class="st-count">${esc(countText(list.length))}${sampleBadge(star)}</p></div></div>
    <div class="st-layout">
      <div class="st-timeline">${list.map((s, i) => `
        <div class="st-stop"><div class="st-num">${i + 1}</div><div class="st-info">
          <h3><a href="?restaurant=${encodeURIComponent(s.name)}" data-rest="${esc(s.name)}">${esc(s.name)}</a></h3>
          <p class="meta">${esc(s.area)} · ${esc(monthText(s.date))}${sampleBadge(s)}</p>
          <blockquote>"${esc(s.quote)}"</blockquote>
          <div class="st-links">${linksHtml(s)}</div>
        </div></div>`).join('')}</div>
      <div class="st-map" id="stMap"></div>
    </div>`;
  drawMap('stMap', list, true);
}

function renderRest(name) {
  const r = restaurantList().find(x => x.name.toLowerCase() === name.toLowerCase() || x.gid === name);
  if (!r) return renderNotFound();
  view.innerHTML = `
    <button class="st-backlink" data-home>${esc(t('st.back'))}</button>
    <h2 class="st-h2" style="font-size:2rem;margin-bottom:4px">${esc(r.emoji)} ${esc(r.name)}</h2>
    <p class="meta" style="margin-bottom:16px">${esc(r.area)}</p>
    <div class="st-map small" id="stMap"></div>
    <h3 class="st-h2" style="font-size:1.3rem">${esc(t('st.visitedBy'))}</h3>
    <div class="st-vcards">${r.visits.map(v => `
      <div class="st-vcard">
        <button class="st-vhead" data-star="${esc(v.star.id)}">${avatar(v.star, 'sm')}
          <span><strong>${esc(v.star.name)}</strong><small>${esc(v.star.handle)} · ${esc(monthText(v.date))}</small>${sampleBadge(v)}</span></button>
        <blockquote>"${esc(v.quote)}"</blockquote>
        <div class="st-links">${linksHtml(v)}</div>
      </div>`).join('')}</div>`;
  drawMap('stMap', [r], false);
}

function renderNotFound() {
  view.innerHTML = `<p style="text-align:center">${esc(t('st.notFound'))}</p><p style="text-align:center"><button class="st-backlink" data-home>${esc(t('st.back'))}</button></p>`;
}

// Draw a Leaflet map with numbered markers; "trail" joins them with a dashed line
function drawMap(elId, list, trail) {
  destroyMap();
  if (typeof L === 'undefined') return;   // Leaflet did not load (offline)
  map = L.map(elId, { scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' }).addTo(map);
  const pts = [];
  list.forEach((s, i) => {
    const p = [Number(s.lat), Number(s.lon)];
    pts.push(p);
    const icon = L.divIcon({ className: '', html: `<div class="numpin" style="width:30px;height:30px">${trail ? i + 1 : '🍽️'}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
    L.marker(p, { icon }).addTo(map).bindPopup(esc(s.name));
  });
  if (trail && pts.length > 1) L.polyline(pts, { color: '#C62828', weight: 3, dashArray: '8 8' }).addTo(map);
  if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { padding: [40, 40] });
  else map.setView(pts[0], 15);
}

// ---------- Routing (shareable URLs + Back button) ----------
function render() {
  const q = new URLSearchParams(location.search);
  if (q.get('star')) renderStar(q.get('star'));
  else if (q.get('restaurant')) renderRest(q.get('restaurant'));
  else { destroyMap(); renderHome(); }
}
function go(url) { history.pushState(null, '', url); input.value = ''; closeSuggest(); render(); window.scrollTo(0, 0); }
const goStar = id => go('stars.html?star=' + encodeURIComponent(id));
const goRest = name => go('stars.html?restaurant=' + encodeURIComponent(name));
window.addEventListener('popstate', render);

// Clicks inside the main view
view.addEventListener('click', e => {
  const a = e.target.closest('[data-star],[data-rest],[data-home]');
  if (!a) return;
  e.preventDefault();
  if (a.dataset.star) goStar(a.dataset.star);
  else if (a.dataset.rest) goRest(a.dataset.rest);
  else go('stars.html');
});

// ---------- Search + suggestions ----------
function findSuggestions(text) {
  const q = text.trim().toLowerCase();
  if (!q) return [];
  const has = (...f) => f.some(x => String(x || '').toLowerCase().includes(q));
  const st = STARS.filter(s => has(s.name, s.handle)).map(s => ({ kind: 'star', id: s.id, star: s, label: s.name, sub: s.handle + ' · ' + s.role }));
  const rs = restaurantList().filter(r => has(r.name, r.area)).map(r => ({ kind: 'rest', id: r.name, r, label: r.name, sub: r.area }));
  return tab === 'stars' ? st.concat(rs) : rs.concat(st);
}
function showSuggest() {
  suggestions = findSuggestions(input.value);
  activeIdx = -1;
  if (!input.value.trim()) return closeSuggest();
  suggestBox.innerHTML = suggestions.length ? suggestions.map((s, i) => `
    <li role="option" data-i="${i}">
      ${s.kind === 'star' ? avatar(s.star, 'sm') : `<span class="sg-emoji">${esc(s.r.emoji)}</span>`}
      <span class="sg-text"><strong>${esc(s.label)}</strong><span class="sg-sub">${esc(s.sub)}</span></span>
    </li>`).join('') : `<li class="sg-none">${esc(t('st.noMatch'))}</li>`;
  suggestBox.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
function closeSuggest() { suggestBox.hidden = true; suggestBox.innerHTML = ''; suggestions = []; activeIdx = -1; input.setAttribute('aria-expanded', 'false'); }
function choose(i) {
  const s = suggestions[i];
  if (!s) return;
  if (s.kind === 'star') goStar(s.id); else goRest(s.id);
}
function highlight() {
  [...suggestBox.children].forEach((li, i) => li.classList.toggle('active', i === activeIdx));
}

input.addEventListener('input', () => {
  showSuggest();
  // Emptying the box brings back the default view
  if (!input.value.trim() && location.search) go('stars.html');
});
input.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' && suggestions.length) { e.preventDefault(); activeIdx = (activeIdx + 1) % suggestions.length; highlight(); }
  else if (e.key === 'ArrowUp' && suggestions.length) { e.preventDefault(); activeIdx = (activeIdx - 1 + suggestions.length) % suggestions.length; highlight(); }
  else if (e.key === 'Enter') { e.preventDefault(); choose(activeIdx >= 0 ? activeIdx : 0); }
  else if (e.key === 'Escape') closeSuggest();
});
suggestBox.addEventListener('mousedown', e => {   // mousedown so it happens before the input loses focus
  const li = e.target.closest('li[data-i]');
  if (li) { e.preventDefault(); choose(Number(li.dataset.i)); }
});
document.addEventListener('click', e => { if (!e.target.closest('.st-searchbox')) closeSuggest(); });

// Tabs
document.querySelectorAll('.st-tab').forEach(b => b.addEventListener('click', () => {
  tab = b.dataset.tab;
  document.querySelectorAll('.st-tab').forEach(x => x.classList.toggle('active', x === b));
  showSuggest();
  if (!location.search) renderHome();
}));

// Redraw when the language changes (dates, counts, labels)
document.addEventListener('languagechange', () => { render(); if (input.value.trim()) showSuggest(); });

render();
