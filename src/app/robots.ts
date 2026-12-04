import type { MetadataRoute } from 'next';
import { region } from '@/marca/region';
import { urlUS } from '@/marca/us/seo';
import { url } from '@/plataforma/seo';

/** robots.txt de cada país: us.soulbyte.app apunta a su propio mapa del sitio. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  if ((await region()) === 'us') return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: urlUS('/sitemap.xml') };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/mi-cita/', '/orden/', '/propuesta/', '/api/'] }],
    sitemap: url('/sitemap.xml'),
  };
}
