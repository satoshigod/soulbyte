import { NextResponse, type NextRequest } from 'next/server';
import { CABECERA_RUTA, DOMINIO_US, esHostUS } from './marca/regiones';

/**
 * us.soulbyte.app y soulbyte.app salen del mismo sitio:
 * - En us.soulbyte.app, cada página se sirve desde `src/app/us/` (us.soulbyte.app/x muestra /us/x, sin cambiar la dirección).
 * - En soulbyte.app, /us/… no existe como tal: redirige a la misma página en us.soulbyte.app, para que cada página tenga una sola dirección.
 * Los archivos comunes (scripts, estilos, imágenes, robots.txt, sitemap.xml, manifiesto, API) se sirven igual en los dos;
 * robots.txt, sitemap.xml y el manifiesto cambian según el host.
 */

const COMUNES = /^\/(?:_next\/|assets\/|api\/|favicon\.ico$|icon\.svg$|apple-touch-icon\.png$|robots\.txt$|sitemap\.xml$|manifest\.webmanifest$)/;
const PREFIJO = /^\/us(?=\/|$)/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const sinPrefijo = () => NextResponse.redirect(`${DOMINIO_US}${pathname.replace(PREFIJO, '') || '/'}${search}`, 308);

  if (!esHostUS(host)) return PREFIJO.test(pathname) ? sinPrefijo() : NextResponse.next();

  if (COMUNES.test(pathname)) return NextResponse.next();
  // us.soulbyte.app/us/x → us.soulbyte.app/x
  if (PREFIJO.test(pathname)) return sinPrefijo();

  const destino = request.nextUrl.clone();
  destino.pathname = `/us${pathname}`;
  // La ruta que ve el visitante (sin /us), para que el layout arme el enlace a la misma página en soulbyte.app.
  const cabeceras = new Headers(request.headers);
  cabeceras.set(CABECERA_RUTA, pathname);
  return NextResponse.rewrite(destino, { request: { headers: cabeceras } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
};
