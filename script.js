const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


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

  previous.addEventListener('click', () => scrollByFrame(-1));
  next.addEventListener('click', () => scrollByFrame(1));
})();
