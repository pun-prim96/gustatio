// ===== PHONE MENU: opens and closes when the hamburger button is clicked =====
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu after a link is clicked.
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

// ===== SETTINGS MENU: the gear button opens the language pop-up =====
const settings = document.getElementById('settings');
document.querySelector('.settings-btn').addEventListener('click', () => {
  // Tick the language that is currently in use
  settings.querySelector(`input[value="${currentLang}"]`).checked = true;
  settings.showModal();
});
settings.querySelector('.settings-close').addEventListener('click', () => settings.close());

// Change language as soon as a different option is picked
settings.querySelectorAll('input[name="lang"]').forEach(radio => {
  radio.addEventListener('change', () => setLanguage(radio.value));
});

// ===== STAR TRAIL FILTER: show all cards, or only the ones a star visited =====
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const onlyStars = button.dataset.filter === 'star';
    document.querySelectorAll('.card').forEach(card => {
      card.classList.toggle('hidden', onlyStars && card.dataset.star !== 'yes');
    });
  });
});

// ===== RESTAURANT DETAILS POP-UP (home page only) =====
// Clicking a card opens a pop-up with the menu, opening hours and links.
const detail = document.getElementById('detail');

function escapeText(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function openDetail(id) {
  const r = GUSTATIO_RESTAURANTS.find(item => item.id === id);
  if (!r || !detail) return;
  detail.dataset.id = id; // remembered so the pop-up can be redrawn in another language

  const open = isOpenNow(r);
  const today = bangkokNow().getDay(); // the restaurants are in Bangkok, so use Bangkok's day
  // Day names in the chosen language, e.g. "Monday" or "วันจันทร์"
  const dayName = d => new Intl.DateTimeFormat(currentLang, { weekday: 'long' }).format(new Date(2026, 1, 1 + d)); // 1 Feb 2026 is a Sunday

  const hoursText = h => h ? `${h[0]} – ${h[1]}` : t('detail.closedDay');
  const hoursRows = r.hours.map((h, d) => `
    <tr class="${d === today ? 'today' : ''}">
      <td>${dayName(d)}</td>
      <td>${hoursText(h)}</td>
    </tr>`).join('');

  const menuRows = r.menu.map(([item, price]) => `
    <li><span>${escapeText(item)}</span><span class="dots"></span><strong>฿${price}</strong></li>`).join('');

  detail.innerHTML = `
    <div class="detail-art ${r.art}">${r.emoji}
      <button class="detail-close" aria-label="${t('detail.close')}">✕</button>
    </div>
    <div class="detail-body">
      <span class="open-badge ${open ? 'is-open' : 'is-closed'}">${open ? t('detail.open') : t('detail.closed')}</span>
      <h2 id="detail-name">${escapeText(r.name)}</h2>
      <p class="meta">${t(r.metaKey)} · ${priceRange(r)} · ★ ${r.rating}</p>
      <p>${t(r.descKey)}</p>
      <p class="detail-area">📍 ${escapeText(r.area)}</p>

      <h3>${t('detail.menu')}</h3>
      <ul class="menu-list">${menuRows}</ul>

      <h3>${t('detail.hours')}</h3>
      <p class="hours-today"><strong>${t('detail.today')}</strong> · ${dayName(today)} · ${hoursText(r.hours[today])}</p>
      <details class="hours-week">
        <summary>${t('detail.allHours')}</summary>
        <table class="hours">${hoursRows}</table>
      </details>
      <p class="detail-note">${t('detail.sample')}</p>
    </div>
    <div class="detail-actions">
      <a class="btn" href="search.html?gustatio=${r.id}">${t('detail.route')}</a>
      <a class="btn btn-light" href="stars.html?restaurant=${encodeURIComponent(r.name)}">${t('detail.stars')}</a>
    </div>`;

  detail.querySelector('.detail-close').addEventListener('click', () => detail.close());
  if (!detail.open) detail.showModal();
}

if (detail) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', event => {
      if (event.target.closest('.star-badge')) return; // the Star Trail badge has its own link
      openDetail(card.dataset.id);
    });
  });
  // Clicking the dark area outside the pop-up closes it
  detail.addEventListener('click', event => { if (event.target === detail) detail.close(); });
  // Redraw in the new language if it changes while open
  document.addEventListener('languagechange', () => { if (detail.open) openDetail(detail.dataset.id); });
  // Other pages can link here with index.html?open=<restaurant id>
  const openId = new URLSearchParams(location.search).get('open');
  if (openId) document.addEventListener('DOMContentLoaded', () => setTimeout(() => openDetail(openId), 50));
}

// ===== RESTAURANT CARDS: baht prices, open status and tourist facts from restaurants-data.js =====
function renderCards() {
  document.querySelectorAll('.card[data-id]').forEach(card => {
    const r = GUSTATIO_RESTAURANTS.find(item => item.id === card.dataset.id);
    if (!r) return;
    const body = card.querySelector('.card-body');

    // Price: "฿40–100 per dish" instead of "$"
    card.querySelector('.price').textContent = t('card.perDish', { range: priceRange(r) });

    // Tourist facts as small chips under the area line
    let facts = body.querySelector('.card-facts');
    if (!facts) {
      facts = document.createElement('ul');
      facts.className = 'card-facts';
      body.querySelector('.meta').after(facts);
    }
    facts.innerHTML = r.facts.map(key => `<li>${t('fact.' + key)}</li>`).join('');

    // Open now / closed, in Bangkok time
    let status = body.querySelector('.card-open');
    if (!status) {
      status = document.createElement('p');
      body.querySelector('.card-foot').before(status);
    }
    const s = openStatus(r);
    let text;
    if (s.open) text = t('card.openUntil', { time: s.time });
    else if (s.daysAhead === 0) text = t('card.opensAt', { time: s.time });
    else if (s.daysAhead === 1) text = t('card.opensTomorrow', { time: s.time });
    else {
      const day = new Intl.DateTimeFormat(currentLang, { weekday: 'long' }).format(new Date(2026, 1, 1 + (bangkokNow().getDay() + s.daysAhead) % 7));
      text = t('card.opensDay', { day, time: s.time });
    }
    status.className = 'card-open ' + (s.open ? 'is-open' : 'is-closed');
    status.textContent = '● ' + text;
  });
}
if (document.querySelector('.card[data-id]')) document.addEventListener('languagechange', renderCards);
