const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
const closeMenu = () => {
  nav?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
};
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  closeMenu();
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
document.addEventListener('click', event => {
  if (!toggle?.contains(event.target) && !nav?.contains(event.target)) closeMenu();
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* Reveal content once, when it first enters the viewport. */
const revealTargets = document.querySelectorAll(
  'main > section, .recent-work-head, .recent-work-frame, .tool, ' +
  '.section-heading, .process-step, .about-visual, .about-content, ' +
  '.contact-inner > *, .work-slot, .about-page-back'
);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) {
  revealTargets.forEach(el => el.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  revealTargets.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -5% 0px'
  });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

/* Recent work carousel controls */
(() => {
  const viewport = document.querySelector('[data-work-viewport]');
  const previous = document.querySelector('[data-work-prev]');
  const next = document.querySelector('[data-work-next]');
  if (!viewport || !previous || !next) return;

  const scrollByFrame = direction => {
    const frame = viewport.querySelector('.recent-work-frame');
    if (!frame) return;
    const styles = window.getComputedStyle(viewport.querySelector('.recent-work-track'));
    const gap = parseFloat(styles.columnGap || styles.gap) || 18;
    viewport.scrollBy({
      left: direction * (frame.getBoundingClientRect().width + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };

  const updateControls = () => {
    previous.disabled = viewport.scrollLeft <= 1;
    next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1;
  };
  viewport.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  previous.addEventListener('click', () => scrollByFrame(-1));
  next.addEventListener('click', () => scrollByFrame(1));
  updateControls();
})();
