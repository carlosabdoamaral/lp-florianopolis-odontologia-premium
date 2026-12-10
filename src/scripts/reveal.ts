/** Revela elementos [data-reveal] uma vez, ao entrarem na tela. */
const elementos = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduzir || !('IntersectionObserver' in window)) {
  elementos.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );
  elementos.forEach((el) => io.observe(el));
}
