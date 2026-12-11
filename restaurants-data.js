// =====================================================================
// GUSTATIO'S OWN RESTAURANTS (fictional, placed in real Bangkok areas)
// Used by the home page pop-ups, the Area search page and the Star Trail page.
// hours: index 0 = Sunday ... 6 = Saturday. null means closed that day.
// Prices are in Thai baht (฿).
// facts: keys of short tourist facts shown as chips on the cards (text in i18n.js, 'fact.<key>').
// =====================================================================

const GUSTATIO_RESTAURANTS = [
  {
    id: 'golden-lantern', facts: ['english', 'nightMarket'], name: 'Golden Lantern Noodle House', emoji: '🍜', art: 'art-red',
    metaKey: 'r1.meta', descKey: 'r1.desc', price: '$', rating: 4.8,
    area: 'Phra Nakhon (Old Town), Bangkok', lat: 13.7563, lon: 100.4990,
    hours: [['17:00', '23:30'], ['17:00', '23:30'], ['17:00', '23:30'], ['17:00', '23:30'], ['17:00', '23:30'], ['17:00', '00:30'], ['17:00', '00:30']],
    menu: [
      ['Chili Broth Hand-Pulled Noodles', 80], ['Braised Pork Noodles', 90], ['Shrimp Wonton Soup', 70],
      ['Crispy Pork Belly Rice', 100], ['Thai Iced Tea', 40]
    ]
  },
  {
    id: 'saffron-harbor', facts: ['english', 'sunset'], name: 'Saffron Harbor', emoji: '🍤', art: 'art-orange',
    metaKey: 'r2.meta', descKey: 'r2.desc', price: '$$$', rating: 4.7,
    area: 'Charoen Krung Riverside, Bangkok', lat: 13.7236, lon: 100.5140,
    hours: [['11:30', '22:00'], null, ['11:30', '22:00'], ['11:30', '22:00'], ['11:30', '22:00'], ['11:30', '23:00'], ['11:30', '23:00']],
    menu: [
      ['Grilled River Prawns', 650], ['Steamed Lime Sea Bass (catch of the day)', 550], ['Crab Fried Rice', 320],
      ['Tom Yum Seafood', 380], ['Coconut Ice Cream', 120]
    ]
  },
  {
    id: 'ember-spice', facts: ['english', 'spice'], name: 'Ember & Spice', emoji: '🥘', art: 'art-yellow',
    metaKey: 'r3.meta', descKey: 'r3.desc', price: '$$', rating: 4.6,
    area: 'Pratunam Market, Bangkok', lat: 13.7510, lon: 100.5410,
    hours: [['11:00', '21:30'], ['11:00', '21:30'], ['11:00', '21:30'], ['11:00', '21:30'], ['11:00', '21:30'], ['11:00', '22:00'], ['11:00', '22:00']],
    menu: [
      ['Green Curry with Chicken', 160], ['Massaman Beef Curry', 220], ['Panang Pork Curry', 170],
      ['Jungle Curry (spice level 5)', 180], ['Roti', 50], ['Mango Lassi', 90]
    ]
  },
  {
    id: 'sunrise-sweet', facts: ['english', 'breakfast'], name: 'Sunrise Sweet Café', emoji: '🥭', art: 'art-orange',
    metaKey: 'r4.meta', descKey: 'r4.desc', price: '$', rating: 4.9,
    area: 'Tha Tien (near Wat Pho), Bangkok', lat: 13.7450, lon: 100.4925,
    hours: [['07:30', '17:00'], ['07:30', '17:00'], ['07:30', '17:00'], null, ['07:30', '17:00'], ['07:30', '17:00'], ['07:30', '17:00']],
    menu: [
      ['Mango Sticky Rice', 120], ['Coconut Pancakes (Khanom Krok)', 60], ['Thai Iced Tea', 55],
      ['Butterfly Pea Lemonade', 70], ['Toast with Pandan Custard', 85]
    ]
  },
  {
    id: 'clay-oven', facts: ['english', 'groups'], name: 'The Clay Oven', emoji: '🍗', art: 'art-yellow',
    metaKey: 'r5.meta', descKey: 'r5.desc', price: '$$', rating: 4.5,
    area: 'Siam Square, Bangkok', lat: 13.7445, lon: 100.5330,
    hours: [['16:00', '23:00'], ['16:00', '23:00'], ['16:00', '23:00'], ['16:00', '23:00'], ['16:00', '23:00'], ['16:00', '23:59'], ['16:00', '23:59']],
    menu: [
      ['Charcoal-Grilled Chicken (half)', 180], ['Sticky Rice', 20], ['Green Papaya Salad', 90],
      ['Grilled Pork Neck', 150], ['Spicy Minced Pork Salad (Larb)', 120]
    ]
  },
  {
    id: 'garden-table', facts: ['english', 'allergy'], name: 'Garden Table', emoji: '🥗', art: 'art-red',
    metaKey: 'r6.meta', descKey: 'r6.desc', price: '$$', rating: 4.7,
    area: 'Ari, Bangkok', lat: 13.7797, lon: 100.5446,
    hours: [['10:00', '21:00'], ['10:00', '21:00'], null, ['10:00', '21:00'], ['10:00', '21:00'], ['10:00', '21:00'], ['10:00', '21:00']],
    menu: [
      ['Tofu Green Curry', 160], ['Mushroom Larb', 140], ['Vegan Pad Thai', 150],
      ['Garden Spring Rolls', 110], ['Coconut Smoothie Bowl', 160]
    ]
  }
];

// The current date and time in Bangkok, wherever the visitor is
function bangkokNow() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Bangkok' }));
}

// Is the restaurant open right now? (uses Bangkok time)
function isOpenNow(restaurant, now = bangkokNow()) {
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = restaurant.hours[now.getDay()];
  const yesterday = restaurant.hours[(now.getDay() + 6) % 7];
  if (today) {
    const open = toMin(today[0]), close = toMin(today[1]);
    if (close > open ? minutes >= open && minutes < close : minutes >= open) return true;
  }
  // Late-night hours that run past midnight from yesterday
  if (yesterday) {
    const open = toMin(yesterday[0]), close = toMin(yesterday[1]);
    if (close < open && minutes < close) return true;
  }
  return false;
}

// When does the restaurant close (if open) or next open (if closed)?
// Returns { open: true, time: '23:30' } or { open: false, time: '17:00', daysAhead: 0|1|2... }
function openStatus(restaurant, now = bangkokNow()) {
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const minutes = now.getHours() * 60 + now.getMinutes();
  const day = now.getDay();
  if (isOpenNow(restaurant, now)) {
    const today = restaurant.hours[day];
    const yesterday = restaurant.hours[(day + 6) % 7];
    // Still in last night's late hours? Then it closes at yesterday's closing time.
    const lateNight = yesterday && toMin(yesterday[1]) < toMin(yesterday[0]) && minutes < toMin(yesterday[1]);
    return { open: true, time: lateNight ? yesterday[1] : today[1] };
  }
  for (let ahead = 0; ahead < 7; ahead++) {
    const h = restaurant.hours[(day + ahead) % 7];
    if (h && (ahead > 0 || minutes < toMin(h[0]))) return { open: false, time: h[0], daysAhead: ahead };
  }
  return { open: false, time: '', daysAhead: -1 };
}

// Cheapest and most expensive menu item, e.g. "฿40–100"
function priceRange(restaurant) {
  const prices = restaurant.menu.map(item => item[1]);
  return `฿${Math.min(...prices)}–${Math.max(...prices)}`;
}
