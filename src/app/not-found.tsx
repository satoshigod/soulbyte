import { Contenido } from '@/contenido/no-encontrada';
import { ContenidoUS } from '@/contenido/us/no-encontrada';
import { region } from '@/marca/region';
import { metaUS } from '@/marca/us/seo';
import { meta } from '@/plataforma/seo';

export async function generateMetadata() {
  if ((await region()) === 'us') return metaUS({ titulo: 'Page not found — Soulbyte', descripcion: 'This page does not exist on us.soulbyte.app.', ruta: '/404', noIndex: true });
  return meta({ titulo: 'Página no encontrada', ruta: '/404', noIndex: true });
}

export default async function NoEncontrada() {
  return (await region()) === 'us' ? <ContenidoUS /> : <Contenido />;
}
