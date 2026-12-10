import { clinica, seo } from '../content/site';

/** JSON-LD schema.org/Dentist. Sem avaliações (não coletadas) e sem preços. */
export function dentistSchema(siteUrl: string, imageUrl: string) {
  const { rua, bairro, cidade, uf, cep } = clinica.endereco;
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinica.nome,
    description: seo.description,
    url: siteUrl,
    image: imageUrl,
    telephone: clinica.telefone.e164,
    foundingDate: '2002-03-20',
    address: {
      '@type': 'PostalAddress',
      streetAddress: rua,
      addressLocality: `${bairro}, ${cidade}`,
      addressRegion: uf,
      postalCode: cep,
      addressCountry: 'BR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: clinica.horario.abre,
        closes: clinica.horario.fecha,
      },
    ],
    sameAs: [clinica.instagram.url],
    medicalSpecialty: ['Dentistry'],
    availableService: [
      { '@type': 'MedicalProcedure', name: 'Implantes dentários' },
      { '@type': 'MedicalProcedure', name: 'Ortodontia com alinhadores (Invisalign)' },
    ],
  };
}
