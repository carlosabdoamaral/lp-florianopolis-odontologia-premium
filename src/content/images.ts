/**
 * Manifesto de imagens. Para trocar uma foto: substitua o arquivo em
 * src/assets/fotos/ (mesmo nome) ou aponte o slot para outro import.
 * `origem` controla a legenda: 'acervo' = foto da clínica; 'ilustrativa' = banco de imagens.
 */
import type { ImageMetadata } from 'astro';
import salaEsperaHero from '../assets/fotos/sala-espera-hero.jpg';
import salaEsperaSofa from '../assets/fotos/sala-espera-sofa.jpg';
import salaEsperaLustre from '../assets/fotos/sala-espera-lustre.jpg';
import centroCirurgico from '../assets/fotos/centro-cirurgico.jpg';
import centroCirurgico2 from '../assets/fotos/centro-cirurgico-2.jpg';
import consultorioInvisalign from '../assets/fotos/consultorio-invisalign.jpg';
import consultorioEstetica from '../assets/fotos/consultorio-estetica.jpg';
import fachada from '../assets/fotos/fachada.jpg';
import drFernando from '../assets/fotos/dr-fernando.jpg';

export type Origem = 'acervo' | 'ilustrativa';

export interface Foto {
  src: ImageMetadata;
  alt: string;
  legenda: string;
  origem: Origem;
  /** Ano da foto, quando conhecido. */
  ano?: number;
}

export const fotos = {
  hero: {
    src: salaEsperaHero,
    alt: 'Sala de espera da clínica com sofá azul-marinho, poltronas e lustre de cristal',
    legenda: 'Sala de espera',
    origem: 'acervo',
    ano: 2023,
  },
  implantes: {
    src: centroCirurgico,
    alt: 'Centro cirúrgico da clínica, com cadeira, refletor e bancada',
    legenda: 'Centro cirúrgico',
    origem: 'acervo',
    ano: 2021,
  },
  invisalign: {
    src: consultorioInvisalign,
    alt: 'Consultório de estética dental e Invisalign, com cadeira odontológica e bancada de madeira clara',
    legenda: 'Consultório de estética dental e Invisalign',
    origem: 'acervo',
    ano: 2021,
  },
  salaEspera: {
    src: salaEsperaSofa,
    alt: 'Sala de espera com sofá chesterfield azul, quadro em moldura dourada e orquídeas',
    legenda: 'Sala de espera',
    origem: 'acervo',
    ano: 2023,
  },
  lustre: {
    src: salaEsperaLustre,
    alt: 'Detalhe da sala de espera com lustre de cristal e quadros',
    legenda: 'Sala de espera',
    origem: 'acervo',
    ano: 2023,
  },
  centroCirurgico: {
    src: centroCirurgico2,
    alt: 'Outra vista do centro cirúrgico, com equipamentos e bancada',
    legenda: 'Centro cirúrgico',
    origem: 'acervo',
    ano: 2021,
  },
  consultorio: {
    src: consultorioEstetica,
    alt: 'Consultório odontológico com cadeira, monitores e bancada',
    legenda: 'Consultório',
    origem: 'acervo',
    ano: 2021,
  },
  fachada: {
    src: fachada,
    alt: 'Fachada da clínica em Santa Mônica, com estacionamento próprio e vaga para pessoas com deficiência',
    legenda: 'Fachada e estacionamento',
    origem: 'acervo',
    ano: 2021,
  },
  rt: {
    src: drFernando,
    alt: 'Retrato do Dr. Fernando J. dos Santos, de terno escuro e braços cruzados',
    legenda: 'Dr. Fernando J. dos Santos',
    origem: 'acervo',
  },
} satisfies Record<string, Foto>;
