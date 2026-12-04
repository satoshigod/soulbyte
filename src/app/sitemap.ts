import type { MetadataRoute } from 'next';
import { region } from '@/marca/region';
import { equivalenteCO, equivalenteUS } from '@/marca/regiones';
import { urlUS } from '@/marca/us/seo';
import { negocio, paginas } from '@/plataforma/negocio';
import { url } from '@/plataforma/seo';

// Se arma en cada petición con lo que la plataforma tenga publicado.
export const dynamic = 'force-dynamic';

type Fila = [string, MetadataRoute.Sitemap[number]['changeFrequency'], number];

/** Páginas propias de soulbyte.app (conectar/tiktok queda fuera: es noindex hasta que se habilite). */
const PROPIAS: Fila[] = [
  ['/', 'weekly', 1],
  ['/whatsapp-business-api/', 'monthly', 0.8],
  ['/facebook-e-instagram/', 'monthly', 0.8],
  ['/ecommerce-b2b-mayoristas/', 'monthly', 0.8],
  ['/google-merchant-center/', 'monthly', 0.8],
  ['/mercadolibre/', 'monthly', 0.8],
  ['/importacion-y-logistica/', 'monthly', 0.8],
  ['/vender-en-colombia/', 'monthly', 0.8],
  ['/automatizacion-empresas-de-servicios/', 'monthly', 0.8],
  ['/conectar/', 'monthly', 0.7],
  ['/crear-cuenta/', 'monthly', 0.6],
  ['/privacidad/', 'yearly', 0.2],
];

/** Páginas de us.soulbyte.app (src/app/us/). */
const PROPIAS_US: Fila[] = [
  ['/', 'weekly', 1],
  ['/whatsapp-business-api/', 'monthly', 0.8],
  ['/facebook-instagram-tiktok/', 'monthly', 0.8],
  ['/google-merchant-center/', 'monthly', 0.8],
  ['/b2b-wholesale-ecommerce/', 'monthly', 0.8],
  ['/service-business-automation/', 'monthly', 0.8],
  ['/sourcing-and-export/', 'monthly', 0.8],
  ['/get-started/', 'monthly', 0.6],
  ['/privacy/', 'yearly', 0.2],
];

/** Mapa del sitio de cada país, con el hreflang de las páginas que existen en los dos (es-CO / en-US). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ahora = new Date();
  if ((await region()) === 'us') {
    return PROPIAS_US.map(([ruta, changeFrequency, priority]) => {
      const co = equivalenteCO(ruta);
      return { url: urlUS(ruta), lastModified: ahora, changeFrequency, priority, alternates: co ? { languages: { 'en-US': urlUS(ruta), 'es-CO': co } } : undefined };
    });
  }
  const n = await negocio();
  const pg = paginas(n);
  const rutas: MetadataRoute.Sitemap = PROPIAS.map(([ruta, changeFrequency, priority]) => {
    const us = equivalenteUS(ruta);
    return { url: url(ruta), lastModified: ahora, changeFrequency, priority, alternates: us ? { languages: { 'es-CO': url(ruta), 'en-US': us } } : undefined };
  });
  if (pg.reservar) rutas.push({ url: url('/reservar/'), lastModified: ahora, changeFrequency: 'weekly', priority: 0.9 });
  if (pg.contacto) rutas.push({ url: url('/contacto/'), lastModified: ahora, changeFrequency: 'monthly', priority: 0.6 });
  return rutas;
}
