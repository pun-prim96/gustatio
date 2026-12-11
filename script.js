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
