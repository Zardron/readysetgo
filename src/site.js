const nav = document.querySelector('#main-nav');
const toggle = document.querySelector('.menu-toggle');
const dropdown = nav.querySelector('details');
function closeNav() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  dropdown.open = false;
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('click', e => {
  if (!dropdown.contains(e.target)) dropdown.open = false;
  if (!nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  } else if (nav.classList.contains('open')) {
    closeNav();
    toggle.focus();
  }
});
matchMedia('(min-width:761px)').addEventListener('change', closeNav);
const photo = document.querySelector('#hero-photo');
if (photo) {
  const slides = [
    ['jump','Trampoline park','A child jumping with arms outstretched in the trampoline park'],
    ['soft-play','Jungle soft play','Bridges and green slides on the jungle play floor'],
    ['birthday','Tropical party room','A long birthday table set in the tropical party room']
  ];
  const firstSources = photo.srcset;
  let index = 0;
  function show(step) {
    index = (index + step + slides.length) % slides.length;
    const [file, caption, alt] = slides[index];
    if (index === 0) photo.srcset = firstSources;
    else photo.removeAttribute('srcset');
    photo.src = '/assets/' + file + '.webp';
    photo.alt = alt;
    document.querySelector('#photo-caption').textContent = caption;
    document.querySelector('#photo-count').textContent = String(index + 1).padStart(2, '0') + ' / 03';
    photo.classList.remove('change');
    requestAnimationFrame(() => photo.classList.add('change'));
  }
  document.querySelector('#prev').addEventListener('click', () => show(-1));
  document.querySelector('#next').addEventListener('click', () => show(1));
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('enter');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold:.08});
  document.querySelectorAll('.zone-card,.gallery-grid figure,.feature-copy,.notes article').forEach(el => observer.observe(el));
}
const film = document.querySelector('#park-film');
const filmLink = document.querySelector('[data-film]');
if (film && typeof film.showModal === 'function') {
  const player = film.querySelector('video');
  filmLink.addEventListener('click', event => {
    event.preventDefault();
    film.showModal();
    player.play().catch(() => {});
  });
  film.querySelector('.film-close').addEventListener('click', () => film.close());
  film.addEventListener('close', () => {
    player.pause();
    filmLink.focus();
  });
}
const amount = new Intl.NumberFormat('en-AE', {maximumFractionDigits: 0});
for (const form of document.querySelectorAll('[data-estimator]')) {
  form.hidden = false;
  function calculate() {
    const output = form.querySelector('output');
    if (!form.checkValidity()) {
      output.value = 'Enter whole child counts';
      return;
    }
    const values = new FormData(form);
    let total;
    if (form.dataset.estimator === 'tickets') {
      total = 80 * Number(values.get('short')) + 169 * Number(values.get('tall'));
    } else {
      const prices = values.get('package').split(',').map(Number);
      total = prices[Number(values.get('day'))] * Number(values.get('guests'));
    }
    output.value = Number.isSafeInteger(total) ? 'AED ' + amount.format(total) : 'Contact the park';
  }
  form.addEventListener('input', calculate);
  form.addEventListener('submit', e => { e.preventDefault(); calculate(); });
  calculate();
}
