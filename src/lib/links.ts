import { clinica, mensagens } from '../content/site';

export type ContextoWhatsApp = keyof typeof mensagens;

export function whatsapp(contexto: ContextoWhatsApp = 'geral'): string {
  return `https://wa.me/${clinica.whatsapp.numero}?text=${encodeURIComponent(mensagens[contexto])}`;
}

export const tel = `tel:${clinica.telefone.e164}`;

const { rua, bairro, cidade, uf, cep } = clinica.endereco;
export const enderecoCompleto = `${rua}, ${bairro}, ${cidade} - ${uf}, ${cep}`;

export const rotaMaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(enderecoCompleto)}`;

export const mapaEmbed = `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto)}&output=embed`;
