const nav = document.querySelector('#main-nav');
const masthead = nav.closest('.masthead');
const toggle = document.querySelector('.menu-toggle');
const dropdown = nav.querySelector('details');
const scrim = document.querySelector('.nav-scrim');
const compactNav = matchMedia('(max-width:47.5em)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// The hours and directions sit side by side on desktop and stack on mobile.
const arrivalGuide = document.querySelector('.arrival-guide');
if (arrivalGuide && 'ResizeObserver' in window) {
  const heading = arrivalGuide.querySelector('#opening-hours');
  new ResizeObserver(() => {
    const belowHeading = arrivalGuide.getBoundingClientRect().bottom - heading.getBoundingClientRect().top;
    heading.style.setProperty('--guide-below-heading', `${belowHeading}px`);
  }).observe(arrivalGuide);
}

function resetZones() {
  dropdown.open = false;
  nav.scrollTop = 0;
}
function setMenuOpen(open) {
  nav.inert = compactNav.matches && !open;
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (!open && reduceMotion.matches) resetZones();
}
function resetNavigation() {
  const focusToggle = compactNav.matches && nav.contains(document.activeElement);
  masthead.removeAttribute('data-menu-motion');
  setMenuOpen(false);
  resetZones();
  if (focusToggle) toggle.focus({ preventScroll: true });
}
resetNavigation();
compactNav.addEventListener('change', resetNavigation);
reduceMotion.addEventListener('change', () => { if (nav.inert) resetZones(); });
window.addEventListener('pageshow', event => { if (event.persisted) resetNavigation(); });
toggle.addEventListener('click', event => {
  const open = !nav.classList.contains('open');
  masthead.setAttribute('data-menu-motion', '');
  setMenuOpen(open);
  if (open && event.detail === 0) nav.querySelector('.nav-item').focus({ preventScroll: true });
});
scrim.addEventListener('click', () => {
  setMenuOpen(false);
  toggle.focus({ preventScroll: true });
});
// Fold the zone list once the panel is out of sight, including after a rapid reversal.
nav.addEventListener('transitionend', event => {
  if (event.target === nav && event.propertyName === 'opacity' && nav.inert) resetZones();
});
nav.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!event.target.closest('a[href]')) return;
  if (nav.classList.contains('open')) setMenuOpen(false);
  else dropdown.open = false;
});
function dismissOutsideNav(e) {
  if (toggle.contains(e.target) || e.target === scrim) return;
  if (nav.classList.contains('open')) {
    if (nav.contains(e.target)) return;
    setMenuOpen(false);
  } else if (!dropdown.contains(e.target)) {
    dropdown.open = false;
  }
}
document.addEventListener('click', dismissOutsideNav);
document.addEventListener('focusin', dismissOutsideNav);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (dropdown.open && !nav.inert) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus({ preventScroll: true });
  } else if (nav.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus({ preventScroll: true });
  }
});

function pageScrollY() {
  const root = document.documentElement;
  return Math.max(0, Math.min(scrollY, root.scrollHeight - root.clientHeight));
}

// Reverse the same slide when the visitor changes direction mid-animation.
const navSlide = masthead.animate?.(
  [{transform: 'translateY(0)'}, {transform: 'translateY(var(--nav-offscreen))'}],
  {duration: 360, easing: 'cubic-bezier(.38, 0, .65, .86)'}
);
navSlide?.cancel();
reduceMotion.addEventListener('change', event => { if (event.matches) navSlide?.cancel(); });

let navScrollOrigin = pageScrollY();
let followingFragment = Boolean(location.hash);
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
masthead.addEventListener('focusin', event => setNavHidden(false, pageScrollY(), event.target.matches(':focus-visible')));
masthead.addEventListener('click', () => setNavHidden(false, pageScrollY()));

let navScrollFrame = 0;
function updateScrollNav() {
  navScrollFrame = 0;
  const y = pageScrollY();
  const focused = document.activeElement;
  const keyboardFocus = masthead.contains(focused) && focused.matches(':focus-visible');
  const menuOpen = compactNav.matches ? nav.classList.contains('open') : dropdown.open;
  if (y === 0 || followingFragment || menuOpen || keyboardFocus) {
    setNavHidden(false, y, keyboardFocus);
    return;
  }

  // Accumulate small steps from the last turning point and ignore scroll jitter.
  if (masthead.classList.contains('nav-hidden')) {
    navScrollOrigin = Math.max(navScrollOrigin, y);
    if (navScrollOrigin - y >= 6) setNavHidden(false, y);
  } else {
    navScrollOrigin = Math.min(navScrollOrigin, y);
    if (y - navScrollOrigin >= 14) setNavHidden(true, y);
  }
}
window.addEventListener('scroll', () => {
  if (!navScrollFrame) navScrollFrame = requestAnimationFrame(updateScrollNav);
}, {passive:true});
window.addEventListener('pageshow', () => { navScrollOrigin = pageScrollY(); });

// Keep the navbar visible during same-page navigation, including the opening-hours shortcut.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href]');
  if (!link?.hash || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
  followingFragment = true;
  setNavHidden(false, pageScrollY());
  document.documentElement.classList.add('scroll-to-section');
  requestAnimationFrame(() => document.documentElement.classList.remove('scroll-to-section'));
});
window.addEventListener('scrollend', () => {
  if (followingFragment) navScrollOrigin = pageScrollY();
  followingFragment = false;
});
for (const event of ['wheel', 'pointerdown', 'keydown']) {
  window.addEventListener(event, () => { followingFragment = false; }, {passive:true, capture:true});
}

const footerGroups = document.querySelectorAll('.footer-nav details');
const wideFooter = matchMedia('(min-width:48em)');
function setFooterColumns() {
  for (const group of footerGroups) {
    group.open = wideFooter.matches || group.contains(document.activeElement);
  }
}
setFooterColumns();
wideFooter.addEventListener('change', setFooterColumns);

function revealFooterLinks(group) {
  const panel = group.querySelector('.footer-links');
  const align = behavior => group.scrollIntoView({block: 'nearest', inline: 'nearest', behavior});
  if (reduceMotion.matches || !panel?.animate) {
    align(reduceMotion.matches ? 'instant' : 'smooth');
    return;
  }

  const unfold = panel.animate({
    gridTemplateRows: ['minmax(0, 0fr)', 'minmax(0, 1fr)'],
    overflow: ['clip', 'clip'],
    opacity: [0.65, 1]
  }, {duration: 250, easing: 'ease'});

  // Follow the growing panel on the same frames, yielding to the visitor's next gesture.
  const following = new AbortController();
  const options = {passive: true, capture: true, signal: following.signal};
  function finish() {
    unfold.finish();
    following.abort();
  }
  for (const event of ['pointerdown', 'wheel']) {
    window.addEventListener(event, () => following.abort(), options);
  }
  for (const event of ['keydown', 'click', 'pagehide']) {
    window.addEventListener(event, finish, options);
  }
  wideFooter.addEventListener('change', finish, options);
  reduceMotion.addEventListener('change', () => unfold.finish(), options);

  function followPanel() {
    if (following.signal.aborted) return;
    if (group.open) align('instant');
    if (group.open && unfold.playState === 'running') requestAnimationFrame(followPanel);
    else following.abort();
  }
  followPanel();
}

let footerRevealFrame;
for (const group of footerGroups) {
  group.querySelector('summary').addEventListener('click', () => {
    cancelAnimationFrame(footerRevealFrame);
    if (group.open) return;
    // The native click opens the disclosure after this handler returns.
    footerRevealFrame = requestAnimationFrame(() => {
      if (group.open) revealFooterLinks(group);
    });
  });
}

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
  const summary = list.querySelector('summary');
  const categories = [...list.querySelectorAll('a')];
  const indexHash = '#menu-categories';
  cafeMenu.classList.add('with-menu-picker');
  function markCategory() {
    const target = document.getElementById(location.hash.slice(1));
    const page = target?.closest('.cafe-menu-page');
    const activeHash = page ? '#' + page.id : categories[0].hash;
    for (const link of categories) {
      if (link.hash === activeHash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    list.open = location.hash === indexHash;
  }
  summary.addEventListener('click', () => {
    if (list.open) return;
    requestAnimationFrame(() => {
      if (list.open) list.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    });
  });
  cafeMenu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.hash === indexHash) {
      event.preventDefault();
      list.open = true;
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    } else if (list.contains(link)) {
      list.open = false;
    }
  });
  list.addEventListener('keydown', event => {
    if (event.key === 'Escape' && list.open) {
      list.open = false;
      summary.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', event => {
    if (!list.contains(event.target) && !event.target.closest('.menu-index-return')) list.open = false;
  });
  list.addEventListener('focusout', event => {
    if (event.relatedTarget && !list.contains(event.relatedTarget)) list.open = false;
  });
  markCategory();
  window.addEventListener('hashchange', markCategory);
}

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

const positionKey = 'rsg-reveal:' + location.pathname + location.search;
const navigationType = performance.getEntriesByType('navigation')[0]?.type ?? window.navigation?.activation?.navigationType;
let savedReadingPosition;
let restoringBelowTop = false;
if (navigationType === 'reload' || navigationType === 'back_forward' || navigationType === 'traverse') {
  try {
    const value = sessionStorage.getItem(positionKey);
    // Older pages recorded only whether the visitor was below the top.
    if (value === 'scrolled') restoringBelowTop = true;
    else {
      savedReadingPosition = JSON.parse(value);
      restoringBelowTop = savedReadingPosition?.top > 0;
    }
  } catch {}
}
window.addEventListener('pagehide', () => {
  document.documentElement.classList.remove('scroll-to-section');
  try {
    const footer = {wide: wideFooter.matches, open: Array.from(footerGroups, group => group.open)};
    const navHidden = masthead.classList.contains('nav-hidden');
    sessionStorage.setItem(positionKey, JSON.stringify({hash: location.hash, top: Math.max(0, scrollY), footer, navHidden}));
  } catch {}
});

// WebKit can miss a recent scroll or reapply a URL fragment during reload.
// Hold the saved offset through the first paints, yielding immediately to input.
if (navigationType === 'reload' && savedReadingPosition?.hash === location.hash && Number.isFinite(savedReadingPosition.top)) {
  followingFragment = false;
  // An offset inside an expanded footer can exceed the height of the collapsed page.
  const footer = savedReadingPosition.footer;
  if (footer?.wide === wideFooter.matches && Array.isArray(footer.open)) {
    footerGroups.forEach((group, index) => { group.open = footer.open[index] ?? group.open; });
  }
  const restoring = new AbortController();
  const options = {passive: true, signal: restoring.signal};
  const finish = () => restoring.abort();
  const restore = () => {
    if (Math.abs(scrollY - savedReadingPosition.top) > 0.5) {
      window.scrollTo({top: savedReadingPosition.top, behavior: 'instant'});
    }
    const y = pageScrollY();
    setNavHidden(y > 0 && savedReadingPosition.navHidden === true, y, true);
  };
  for (const event of ['pointerdown', 'wheel', 'keydown', 'click', 'hashchange', 'pagehide']) {
    window.addEventListener(event, finish, {...options, capture: true});
  }
  window.addEventListener('pagereveal', restore, options);
  window.addEventListener('scroll', restore, options);
  window.addEventListener('pageshow', () => {
    restore();
    requestAnimationFrame(() => requestAnimationFrame(finish));
  }, options);
  restore();
}

if ('IntersectionObserver' in window) {
  const motion = matchMedia('screen and (prefers-reduced-motion: no-preference)');
  const remaining = new Set(document.querySelectorAll('[data-reveal], [data-reveal-group] > *'));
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
    if (restoringBelowTop && window.scrollY <= 0) {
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
    restoringBelowTop = window.scrollY > 0;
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
