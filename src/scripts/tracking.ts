/**
 * Rastreamento de conversão. Cada CTA tem data-track="<evento>" e data-location="<seção>".
 * Envia para window.dataLayer (GTM) e para gtag (GA4), se existirem. Sem IDs no código:
 * GTM/GA4 só carregam quando PUBLIC_GTM_ID / PUBLIC_GA4_ID são definidos no build.
 */
type Evento =
  | 'schedule_click_hero'
  | 'schedule_click_section'
  | 'whatsapp_float_click'
  | 'phone_click'
  | 'map_open';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(evento: Evento, params: Record<string, string> = {}): void {
  const payload = { event: evento, ...params };
  (window.dataLayer ??= []).push(payload);
  window.gtag?.('event', evento, params);
  if (import.meta.env.DEV) console.info('[track]', payload);
}

document.addEventListener('click', (e) => {
  const alvo = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
  if (!alvo) return;
  const { track: evento, location = 'unknown', channel, action } = alvo.dataset;
  const params: Record<string, string> = { location };
  if (channel) params['channel'] = channel;
  if (action) params['action'] = action;
  track(evento as Evento, params);
});
