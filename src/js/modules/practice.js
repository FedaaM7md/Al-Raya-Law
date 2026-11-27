/**
 * Keeps the side index in step with the practice area being read.
 */
export function initPracticeNav() {
  const nav = document.querySelector('[data-practice-nav]');
  if (!nav) return;

  const links = [...nav.querySelectorAll('[data-practice-link]')];
  const blocks = [...document.querySelectorAll('[data-area-block]')];
  if (links.length === 0 || blocks.length === 0) return;

  const setCurrent = (id) => {
    for (const link of links) {
      const current = link.getAttribute('data-practice-link') === id;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  if (!('IntersectionObserver' in window)) {
    setCurrent(blocks[0].id);
    return;
  }

  const visible = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
        else visible.delete(entry.target.id);
      }
      if (visible.size === 0) return;
      const [first] = [...visible.entries()].sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]));
      setCurrent(first[0]);
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: 0 }
  );

  for (const block of blocks) observer.observe(block);

  for (const link of links) {
    link.addEventListener('click', () => setCurrent(link.getAttribute('data-practice-link')));
  }

  setCurrent(blocks[0].id);
}
