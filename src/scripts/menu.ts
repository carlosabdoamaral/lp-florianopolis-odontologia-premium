/** Menu mobile em tela cheia: aria-expanded, foco preso, Esc fecha, rolagem travada. */
const botao = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const painel = document.querySelector<HTMLElement>('[data-menu-panel]');

if (botao && painel) {
  const focaveis = () =>
    [...painel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => el.offsetParent !== null,
    );

  const abrir = (aberto: boolean) => {
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    painel.dataset['open'] = String(aberto);
    painel.inert = !aberto;
    document.documentElement.classList.toggle('menu-open', aberto);
    if (aberto) focaveis()[0]?.focus();
  };

  painel.inert = true;
  botao.addEventListener('click', () => abrir(botao.getAttribute('aria-expanded') !== 'true'));
  painel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) abrir(false);
  });
  document.addEventListener('keydown', (e) => {
    if (botao.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') {
      abrir(false);
      botao.focus();
      return;
    }
    if (e.key !== 'Tab') return;
    const lista = [botao, ...focaveis()];
    const primeiro = lista[0]!;
    const ultimo = lista[lista.length - 1]!;
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  });
  matchMedia('(min-width: 900px)').addEventListener('change', (m) => m.matches && abrir(false));
}
