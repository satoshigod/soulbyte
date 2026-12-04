import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import sitio from '../../sitio.config';
import { Cabecera } from '@/marca/Cabecera';
import { Pie } from '@/marca/Pie';
import { region, rutaVisible } from '@/marca/region';
import { DOMINIO_US, paginaCO } from '@/marca/regiones';
import { Sprite } from '@/marca/Sprite';
import { CabeceraUS } from '@/marca/us/Cabecera';
import { PieUS } from '@/marca/us/Pie';
import { metaUS, US } from '@/marca/us/seo';
import { ChatWeb } from '@/plataforma/chat';
import { Medicion } from '@/plataforma/medicion';
import { negocio, paginas } from '@/plataforma/negocio';
import { meta } from '@/plataforma/seo';
import './globals.css';

const ICONOS: Metadata['icons'] = { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' };

// us.soulbyte.app (EE. UU., en inglés) sale de este mismo layout: el host decide el idioma, la cabecera y el pie.
export async function generateMetadata(): Promise<Metadata> {
  if ((await region()) === 'us') return { ...metaUS({ titulo: `Soulbyte — ${US.lema}`, descripcion: US.descripcion, ruta: '/' }), metadataBase: new URL(DOMINIO_US), icons: ICONOS };
  return { ...meta({ ruta: '/' }), metadataBase: new URL(sitio.dominio), icons: ICONOS };
}
export const viewport: Viewport = { themeColor: sitio.marca.colorTema, width: 'device-width', initialScale: 1 };

// El negocio se lee de la plataforma en cada petición (con caché corta); si no responde, el sitio sigue en pie.
export const dynamic = 'force-dynamic';

// Origen de la visita (primera página y sitio de procedencia), sin cookies: lo usan los formularios de conexión.
const ORIGEN = `try { if (!sessionStorage.getItem('sb_origen')) sessionStorage.setItem('sb_origen', JSON.stringify({ ref: (document.referrer || '').slice(0, 300), entrada: (location.pathname + location.search).slice(0, 300) })); } catch (e) {}`;

export default async function Layout({ children }: { children: ReactNode }) {
  if ((await region()) === 'us') {
    // Sin el chat de la plataforma: sus textos están en español.
    return (
      <html lang="en-US">
        <body>
          <Sprite />
          <CabeceraUS colombia={paginaCO(await rutaVisible())} />
          <main id="contenido">{children}</main>
          <PieUS />
          <Medicion />
          <script dangerouslySetInnerHTML={{ __html: ORIGEN }} />
        </body>
      </html>
    );
  }
  const n = await negocio();
  const pg = paginas(n);
  return (
    <html lang={sitio.idioma}>
      <body>
        <Sprite />
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        {pg.chat && n.disponible && <ChatWeb negocio={n.nombre} whatsapp={sitio.whatsapp || n.whatsapp} />}
        <Medicion />
        <script dangerouslySetInnerHTML={{ __html: ORIGEN }} />
      </body>
    </html>
  );
}
