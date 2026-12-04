import type { MetadataRoute } from 'next';
import sitio from '../../sitio.config';
import { region } from '@/marca/region';
import { US } from '@/marca/us/seo';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const us = (await region()) === 'us';
  return {
    name: us ? 'Soulbyte USA' : sitio.nombre,
    short_name: sitio.nombre.slice(0, 12),
    description: us ? US.descripcion : sitio.descripcion,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: sitio.marca.colorTema,
    lang: us ? 'en-US' : sitio.idioma,
    icons: [{ src: sitio.marca.logo, sizes: '512x512', type: 'image/png' }],
  };
}
