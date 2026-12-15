// Small, dependency-free motion layer: scroll reveals, number count-ups, mobile nav.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal on scroll
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// Count up numbers: <span data-count="80" data-prefix="$" data-suffix="M+">
const countEls = document.querySelectorAll('[data-count]');
const format = (el, value) => {
  const decimals = Number(el.dataset.decimals || 0);
  const n = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  el.textContent = `${el.dataset.prefix || ''}${n}${el.dataset.suffix || ''}`;
};

const runCount = (el) => {
  const target = Number(el.dataset.count);
  if (reduce) return format(el, target);
  const start = performance.now();
  const duration = 1600;
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    format(el, target * eased);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  countEls.forEach((el) => cio.observe(el));
}

// Mobile nav
const toggle = document.querySelector('[data-nav-toggle]');
const menu = document.querySelector('[data-nav-menu]');
// The class goes on <html> so the page behind the menu can't scroll (iOS ignores it on <body> alone).
const setOpen = (open) => {
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', String(open));
  document.documentElement.classList.toggle('nav-open', open);
};
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  // Close it if the screen gets wide enough for the desktop nav, so the page doesn't stay locked.
  window.matchMedia('(min-width: 821px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
  // Coming back with the browser's back button can restore an open menu from cache.
  window.addEventListener('pageshow', () => setOpen(false));
}

// Header gets a solid background once you scroll
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Spotlight that follows the pointer on cards with [data-spotlight]
document.querySelectorAll('[data-spotlight]').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Booking pop-up. Links with [data-book] point at the Google booking page, so they still work without
// JavaScript. With it, they open the site's own pop-up and load the calendar inside it on first open.
const bookDialog = document.querySelector('[data-book-dialog]');
if (bookDialog && typeof bookDialog.showModal === 'function') {
  const frame = bookDialog.querySelector('iframe');
  frame?.addEventListener('load', () => frame.parentElement.classList.add('is-loaded'));
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-book]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    if (frame && !frame.src) frame.src = frame.dataset.src;
    bookDialog.showModal();
    document.documentElement.classList.add('book-open');
    (window.dataLayer = window.dataLayer || []).push({ event: 'book_call_open' });
  });
  bookDialog.querySelector('[data-book-close]')?.addEventListener('click', () => bookDialog.close());
  // A click on the dimmed area outside the panel closes it.
  bookDialog.addEventListener('click', (e) => {
    if (e.target === bookDialog) bookDialog.close();
  });
  bookDialog.addEventListener('close', () => document.documentElement.classList.remove('book-open'));
}
