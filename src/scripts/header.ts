/** Header: ganha fundo sólido após 80 px de rolagem. */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const sentinela = document.createElement('div');
  sentinela.style.cssText = 'position:absolute;top:80px;height:1px;width:1px;pointer-events:none';
  sentinela.setAttribute('aria-hidden', 'true');
  document.body.prepend(sentinela);
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-solid', !entry?.isIntersecting);
  }).observe(sentinela);
}
