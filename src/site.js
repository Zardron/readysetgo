const nav = document.querySelector('#main-nav');
const masthead = nav.closest('.masthead');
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
  if (open) nav.querySelector('.nav-item').focus({ preventScroll: true });
});
function dismissOutsideNav(e) {
  if (!dropdown.contains(e.target)) dropdown.open = false;
  if (!nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
}
document.addEventListener('click', dismissOutsideNav);
document.addEventListener('focusin', e => {
  // Keep mobile links in place between pointer-down focus and the ensuing click.
  if (nav.classList.contains('open') && nav.contains(e.target)) return;
  dismissOutsideNav(e);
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
matchMedia('(max-width:47.5em)').addEventListener('change', closeNav);

const footerGroups = document.querySelectorAll('.footer-nav details');
const wideFooter = matchMedia('(min-width:48em)');
function setFooterColumns() {
  for (const group of footerGroups) {
    group.open = wideFooter.matches || group.contains(document.activeElement);
  }
}
setFooterColumns();
wideFooter.addEventListener('change', setFooterColumns);

const pageContents = document.querySelector('.page-contents');
if (pageContents) {
  pageContents.addEventListener('click', event => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) pageContents.open = false;
  });
  pageContents.addEventListener('keydown', event => {
    if (event.key === 'Escape' && pageContents.open) {
      pageContents.open = false;
      pageContents.querySelector('summary').focus();
    }
  });
}

const cafeMenu = document.querySelector('.cafe-menu');
if (cafeMenu) {
  const list = cafeMenu.querySelector('.cafe-index details');
  const categories = [...list.querySelectorAll('a')];
  const compact = matchMedia('(width < 54em)');
  const indexHash = '#menu-categories';
  function markCategory() {
    const target = document.getElementById(location.hash.slice(1));
    const page = target?.closest('.cafe-menu-page');
    const activeHash = page ? '#' + page.id : categories[0].hash;
    for (const link of categories) {
      if (link.hash === activeHash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (location.hash === indexHash) list.open = true;
  }
  function sizeIndex() {
    list.open = !compact.matches || location.hash === indexHash || categories.includes(document.activeElement);
  }
  cafeMenu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!compact.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    list.open = link.hash === indexHash;
  });
  sizeIndex();
  markCategory();
  compact.addEventListener('change', sizeIndex);
  window.addEventListener('hashchange', markCategory);
}

function pageScrollY() {
  const root = document.documentElement;
  return Math.max(0, Math.min(window.scrollY, root.scrollHeight - root.clientHeight));
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navHideDistance = 14;
// Play one transform animation in either direction, preserving its position on a reversal.
const navSlide = masthead.animate?.(
  [{ transform: 'translateY(0)' }, { transform: 'translateY(var(--nav-offscreen))' }],
  { duration: 360, easing: 'cubic-bezier(.38, 0, .65, .86)' }
);
navSlide?.cancel();
reduceMotion.addEventListener('change', () => navSlide?.cancel());

let navScrollOrigin = pageScrollY();
function setNavHidden(hidden, y, immediate = false) {
  navScrollOrigin = y;
  const changed = masthead.classList.contains('nav-hidden') !== hidden;
  masthead.classList.toggle('nav-hidden', hidden);
  if (immediate || reduceMotion.matches) {
    navSlide?.cancel();
  } else if (changed && navSlide) {
    navSlide.updatePlaybackRate(hidden ? 1 : -1);
    navSlide.play();
  }
}
masthead.addEventListener('focusin', event => {
  setNavHidden(false, pageScrollY(), event.target.matches(':focus-visible'));
});
masthead.addEventListener('click', () => setNavHidden(false, pageScrollY()));
let navScrollFrame = 0;
function updateNavOnScroll() {
  navScrollFrame = 0;
  const y = pageScrollY();
  const focused = document.activeElement;
  const keyboardFocus = masthead.contains(focused) && focused.matches(':focus-visible');
  if (y === 0 || dropdown.open || nav.classList.contains('open') || keyboardFocus) {
    setNavHidden(false, y, keyboardFocus);
    return;
  }

  // Measure from the last high or low point so even slow, small scrolls accumulate.
  const hidden = masthead.classList.contains('nav-hidden');
  navScrollOrigin = hidden ? Math.max(navScrollOrigin, y) : Math.min(navScrollOrigin, y);
  const shouldSwitch = hidden ? navScrollOrigin - y >= 6 : y - navScrollOrigin >= navHideDistance;
  if (shouldSwitch) setNavHidden(!hidden, y);
}
function scheduleNavUpdate() {
  if (!navScrollFrame) navScrollFrame = requestAnimationFrame(updateNavOnScroll);
}
function startNavTracking(y = pageScrollY()) {
  const inUse = dropdown.open || nav.classList.contains('open') || masthead.querySelector(':focus-visible');
  setNavHidden(y >= navHideDistance && !inUse, y, true);
  delete document.documentElement.dataset.navRestore;
  window.addEventListener('scroll', scheduleNavUpdate, {passive:true});
}
if (document.documentElement.hasAttribute('data-nav-restore')) {
  const pending = new AbortController();
  const resume = y => {
    if (pending.signal.aborted) return;
    pending.abort();
    startNavTracking(y);
    scheduleNavUpdate();
  };
  // A wheel event can reach JavaScript after its scroll has already reached the compositor.
  window.addEventListener('scroll', () => { navScrollOrigin = pageScrollY(); }, {passive:true, signal:pending.signal});
  const onInput = () => resume(navScrollOrigin);
  for (const type of ['wheel', 'pointerdown', 'keydown']) {
    window.addEventListener(type, onInput, {capture:true, passive:true, signal:pending.signal});
  }
  // Some browsers restore the viewport immediately after pageshow.
  window.addEventListener('pageshow', () => requestAnimationFrame(() => resume(pageScrollY())), {once:true, signal:pending.signal});
} else {
  startNavTracking();
}
window.addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem('rsg-scrolled-page', pageScrollY() >= navHideDistance ? location.href : '');
  } catch { /* The restored scroll position also works when tab storage is unavailable. */ }
});
window.addEventListener('pageshow', event => {
  if (event.persisted) requestAnimationFrame(() => startNavTracking());
});

const story = document.querySelector('[data-story]');
if (story) {
  const picker = story.querySelector('.chapter-picker');
  const choices = Array.from(picker.querySelectorAll('button'));
  let current = story.querySelector('.chapter-panel');
  const panels = new Map([[current.dataset.chapter, current]]);
  for (const template of story.querySelectorAll('[data-chapter-template]')) {
    panels.set(template.dataset.chapterTemplate, template);
  }

  function selectChapter(choice) {
    const name = choice.dataset.choice;
    if (name === current.dataset.chapter) return;
    let panel = panels.get(name);
    if (panel instanceof HTMLTemplateElement) {
      panel = panel.content.firstElementChild.cloneNode(true);
      panels.set(name, panel);
    }
    current.replaceWith(panel);
    current = panel;
    choices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
    story.querySelector('#chapter-status').textContent = 'Showing ' + choice.textContent.trim();
  }

  choices.forEach(button => button.addEventListener('click', () => selectChapter(button)));
  picker.hidden = false;

  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width:761px)');
  let scheduled = 0;
  let x = 0;
  let y = 0;
  function paintPosition() {
    story.style.setProperty('--pan-x', x.toFixed(1) + 'px');
    story.style.setProperty('--pan-y', y.toFixed(1) + 'px');
    scheduled = 0;
  }
  story.addEventListener('pointermove', event => {
    if (!mouse.matches || reduceMotion.matches) return;
    const bounds = story.getBoundingClientRect();
    x = ((event.clientX - bounds.left) / bounds.width - .5) * 9;
    y = ((event.clientY - bounds.top) / bounds.height - .5) * 6;
    if (!scheduled) scheduled = requestAnimationFrame(paintPosition);
  }, {passive:true});
  story.addEventListener('pointerleave', () => {
    x = 0;
    y = 0;
    if (!scheduled) scheduled = requestAnimationFrame(paintPosition);
  });
}
if ('IntersectionObserver' in window) {
  const motion = matchMedia('screen and (prefers-reduced-motion: no-preference)');
  const remaining = new Set(document.querySelectorAll('[data-reveal], [data-reveal-group] > *'));
  let restoringBelowTop = document.documentElement.dataset.navRestore === 'hidden';
  let initialView = true;

  const observer = new IntersectionObserver(entries => {
    const rows = new Map();
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      remaining.delete(target);
      if (initialView || !motion.matches || target.matches(':focus-within') || target.closest('section:target')) continue;

      // Only cards entering in the same row wait for one another.
      const group = target.parentElement;
      const top = Math.round(boundingClientRect.top);
      const previous = rows.get(group);
      const index = previous?.top === top ? previous.index + 1 : 0;
      rows.set(group, {top, index});
      if (index) target.style.setProperty('--reveal-delay', Math.min(index, 3) * 65 + 'ms');
      target.classList.add('is-revealing');
    }
    initialView = false;
  }, {rootMargin: '8px 0px'});

  function startReveals() {
    if (!motion.matches) return;
    // WebKit can restore a scrolled page after pageshow and the first animation frame.
    if (restoringBelowTop && pageScrollY() === 0) {
      window.addEventListener('scroll', startReveals, {once:true, passive:true});
      return;
    }
    restoringBelowTop = false;
    initialView = true;
    remaining.forEach(target => observer.observe(target));
  }
  function clearReveal(target) {
    target.classList.remove('is-revealing');
    target.style.removeProperty('--reveal-delay');
  }
  function stopReveals() {
    window.removeEventListener('scroll', startReveals);
    observer.disconnect();
    document.querySelectorAll('.is-revealing').forEach(clearReveal);
  }
  function finishReveal(event) {
    if (event.animationName === 'scroll-reveal') clearReveal(event.target);
  }
  document.addEventListener('animationend', finishReveal);
  document.addEventListener('animationcancel', finishReveal);
  motion.addEventListener('change', () => motion.matches ? startReveals() : stopReveals());
  window.addEventListener('pageshow', () => requestAnimationFrame(startReveals));
  window.addEventListener('pagehide', () => {
    restoringBelowTop = pageScrollY() > 0;
    stopReveals();
  });
}
const stage = document.querySelector('.stage-recordings');
if (stage) {
  const choices = stage.querySelectorAll('.stage-films a');
  const caption = stage.querySelector('figcaption');
  const poster = stage.querySelector('.stage-poster');
  const play = stage.querySelector('.stage-play');
  let player = stage.querySelector('iframe');

  function selectRecording(choice) {
    const name = choice.querySelector('span').textContent;
    for (const link of choices) {
      if (link === choice) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    player.title = name + ' at Ready Set Go';
    caption.querySelector('strong').textContent = name;
    caption.querySelector('a').href = choice.dataset.watchUrl;
  }
  function playRecording(choice) {
    // Replace the browsing context so switching shows stops playback and adds no iframe history entries.
    const next = player.cloneNode(false);
    next.hidden = false;
    next.src = choice.href;
    player.replaceWith(next);
    player = next;
    poster.hidden = true;
    play.hidden = true;
    selectRecording(choice);
    player.focus({preventScroll: true});
    const bounds = player.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      player.scrollIntoView({block: 'center', behavior: reduceMotion.matches ? 'instant' : 'smooth'});
    }
  }
  selectRecording(choices[0]);
  player.hidden = true;
  play.hidden = false;
  caption.hidden = false;
  play.addEventListener('click', () => playRecording(choices[0]));
  stage.querySelector('.stage-films').addEventListener('click', event => {
    const choice = event.target.closest('a');
    if (!choice || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playRecording(choice);
  });
}
const film = document.querySelector('#park-film');
if (film && typeof film.showModal === 'function') {
  const player = film.querySelector('video');
  const filmPanel = film.querySelector('#tour-player');
  const gallery = film.querySelector('#park-photos');
  const loadError = film.querySelector('.tour-error');
  const photos = Array.from(gallery.querySelectorAll('[data-park-photo]'));
  let currentPhoto = 0;
  let opener;

  function setView(view) {
    const showFilm = view === 'film';
    filmPanel.hidden = !showFilm;
    gallery.hidden = showFilm;
    film.setAttribute('aria-labelledby', showFilm ? 'film-title' : 'tour-gallery-title');
    if (showFilm) {
      if (player.error) player.load();
      player.play().catch(() => {});
    } else {
      player.pause();
    }
  }
  function advancePhoto(direction) {
    photos[currentPhoto].hidden = true;
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    photos[currentPhoto].hidden = false;
    gallery.querySelector('#photo-count').textContent = String(currentPhoto + 1).padStart(2, '0') +
      ' / ' + String(photos.length).padStart(2, '0');
  }
  gallery.querySelector('#prev').addEventListener('click', () => advancePhoto(-1));
  gallery.querySelector('#next').addEventListener('click', () => advancePhoto(1));
  film.querySelectorAll('[data-media]').forEach(button => button.addEventListener('click', () => {
    const view = button.dataset.media;
    setView(view);
    const panel = view === 'film' ? filmPanel : gallery;
    panel.querySelector('[data-media]').focus({preventScroll:true});
  }));
  player.addEventListener('error', () => { loadError.hidden = false; });
  player.addEventListener('loadstart', () => { loadError.hidden = true; });

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-film]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    if (!player.hasAttribute('src')) {
      player.poster = player.dataset.poster;
      player.src = link.href;
    }
    film.showModal();
    setView('film');
  });
  function closeTour() {
    player.pause();
    film.close();
  }
  film.querySelector('.film-close').addEventListener('click', closeTour);
  film.addEventListener('cancel', () => player.pause());
  film.addEventListener('click', event => {
    if (event.target === film) closeTour();
  });
  film.addEventListener('close', () => {
    // A queued close event can arrive after a quick reopen with the keyboard.
    if (film.open) return;
    player.pause();
    opener?.focus({preventScroll:true});
  });
}
const amount = new Intl.NumberFormat('en-AE', {maximumFractionDigits: 0});
function childCount(input) {
  const minimum = Number(input.min);
  const value = input.valueAsNumber;
  return Number.isFinite(value) ? Math.max(minimum, Math.trunc(value)) : minimum;
}

for (const form of document.querySelectorAll('[data-estimator]')) {
  const fields = form.elements;
  const output = form.querySelector('output');
  const breakdown = form.querySelector('[data-party-breakdown]');
  const removeGuest = form.querySelector('[data-guest-step="-1"]');
  function calculate() {
    let total;
    if (form.dataset.estimator === 'tickets') {
      // Older cached pages predate the price attributes and use the original day rates.
      const shortRate = Number(fields.short.dataset.price ?? 80);
      const tallRate = Number(fields.tall.dataset.price ?? 169);
      total = shortRate * childCount(fields.short) + tallRate * childCount(fields.tall);
    } else {
      const prices = fields.package.value.split(',').map(Number);
      const day = Number(fields.day.value);
      const rate = prices[day];
      const guests = childCount(fields.guests);
      total = rate * guests;
      if (breakdown) {
        form.classList.toggle('weekend-prices', day === 1);
        breakdown.textContent = Number.isSafeInteger(total)
          ? amount.format(guests) + (guests === 1 ? ' child' : ' children') + ' × AED ' + amount.format(rate)
          : 'AED ' + amount.format(rate) + ' per child';
        removeGuest.disabled = guests <= Number(fields.guests.min);
      }
    }
    const estimate = Number.isSafeInteger(total) ? 'AED ' + amount.format(total) : 'Contact the park';
    if (output.value !== estimate) output.value = estimate;
  }

  for (const button of form.querySelectorAll('[data-guest-step]')) {
    button.addEventListener('click', () => {
      const input = fields.guests;
      input.value = String(Math.max(Number(input.min), childCount(input) + Number(button.dataset.guestStep)));
      calculate();
    });
  }
  form.addEventListener('input', calculate);
  form.addEventListener('change', ({target}) => {
    // An empty field stays editable until the visitor commits the new count.
    if (target.type === 'number') target.value = String(childCount(target));
    calculate();
  });
  form.addEventListener('submit', e => { e.preventDefault(); calculate(); });
  // History navigation can restore the form values after the page script has run.
  window.addEventListener('pageshow', () => requestAnimationFrame(calculate));
  calculate();
  form.hidden = false;
}
