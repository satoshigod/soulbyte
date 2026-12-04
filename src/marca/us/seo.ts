import type { Metadata } from 'next';
import { DOMINIO_US, equivalenteCO } from '../regiones';

/**
 * Datos y metadatos de us.soulbyte.app (Soulbyte LLC, Estados Unidos). Los textos van en inglés porque son del sitio
 * de EE. UU.; la empresa que aparece aquí es solo Soulbyte LLC.
 */
export const US = {
  nombre: 'Soulbyte',
  razonSocial: 'Soulbyte LLC',
  lema: 'E-commerce and automation for Latino-owned businesses in the U.S.',
  descripcion: 'Online stores, WhatsApp Business, Instagram, TikTok and Google, plus booking and follow-up automation, for Latino-owned businesses in the U.S. Se habla español.',
  correo: 'hola@soulbyte.app',
  calle: '13499 Biscayne Blvd, Ste M4',
  ciudad: 'North Miami',
  estado: 'FL',
  zip: '33181',
  imagen: '/assets/og-soulbyte-us.jpg',
  logo: '/assets/logo-soulbyte-512.png',
  redes: ['https://www.facebook.com/soulbyteapp', 'https://www.instagram.com/soulbyteapp/'],
};

export const DIRECCION_US = `${US.calle}, ${US.ciudad}, ${US.estado} ${US.zip}`;

/** Dirección completa de una página de us.soulbyte.app, con barra final como el resto del sitio. */
export function urlUS(ruta = '/'): string {
  let r = ruta.startsWith('/') ? ruta : `/${ruta}`;
  if (!r.endsWith('/') && !/\.[a-z]+$/.test(r) && !r.includes('#') && !r.includes('?')) r += '/';
  return `${DOMINIO_US}${r}`;
}

/** Metadatos de una página de EE. UU., con su canónica en us.soulbyte.app y el hreflang a la página de Colombia si existe. */
export function metaUS(o: { titulo: string; descripcion: string; ruta: string; ogTitulo?: string; ogDescripcion?: string; noIndex?: boolean }): Metadata {
  const canonica = urlUS(o.ruta);
  const co = o.noIndex ? null : equivalenteCO(o.ruta);
  const imagen = urlUS(US.imagen);
  const ogTitulo = o.ogTitulo ?? o.titulo;
  const ogDescripcion = o.ogDescripcion ?? o.descripcion;
  return {
    title: o.titulo,
    description: o.descripcion,
    alternates: { canonical: canonica, languages: co ? { 'en-US': canonica, 'es-CO': co } : undefined },
    robots: o.noIndex ? { index: false, follow: false } : undefined,
    openGraph: { type: 'website', locale: 'en_US', alternateLocale: co ? ['es_CO'] : undefined, siteName: US.nombre, title: ogTitulo, description: ogDescripcion, url: canonica, images: [{ url: imagen, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: ogTitulo, description: ogDescripcion, images: [imagen] },
  };
}

export const ID_ORG_US = `${DOMINIO_US}/#organization`;

export function jsonLdOrgUS() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ID_ORG_US,
    name: US.nombre,
    legalName: US.razonSocial,
    alternateName: 'Soulbyte USA',
    url: `${DOMINIO_US}/`,
    logo: { '@type': 'ImageObject', url: urlUS(US.logo), width: 512, height: 512 },
    image: urlUS(US.imagen),
    description: US.descripcion,
    email: US.correo,
    sameAs: US.redes,
    address: { '@type': 'PostalAddress', streetAddress: US.calle, addressLocality: US.ciudad, addressRegion: US.estado, postalCode: US.zip, addressCountry: 'US' },
    areaServed: 'US',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: US.correo, areaServed: 'US', availableLanguage: ['en', 'es'] },
    knowsAbout: ['E-commerce', 'B2B wholesale e-commerce', 'WhatsApp Business Platform', 'Instagram and Facebook automation', 'TikTok for Business', 'Google Merchant Center', 'Meta Conversions API', 'Dropshipping', 'Appointment scheduling', 'Service business automation', 'Product sourcing and export'],
  };
}

export function jsonLdSitioUS() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${DOMINIO_US}/#website`, name: US.nombre, alternateName: ['Soulbyte USA', 'us.soulbyte.app'], url: `${DOMINIO_US}/`, inLanguage: 'en-US', publisher: { '@id': ID_ORG_US } };
}

export function jsonLdMigas(nombre: string, ruta: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMINIO_US}/` },
      { '@type': 'ListItem', position: 2, name: nombre, item: urlUS(ruta) },
    ],
  };
}

export type Pregunta = { p: string; r: string };

export function jsonLdPreguntasUS(preguntas: Pregunta[]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'en-US', mainEntity: preguntas.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })) };
}
