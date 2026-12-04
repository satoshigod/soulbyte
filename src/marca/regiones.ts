/**
 * soulbyte.app (Colombia, en español) y us.soulbyte.app (Estados Unidos, en inglés) salen de este mismo sitio.
 * El proxy (`src/proxy.ts`) sirve las páginas de `src/app/us/` en el subdominio; aquí van los datos que comparten
 * el servidor y el navegador: dominios y páginas equivalentes entre los dos países.
 */

export const DOMINIO_CO = 'https://soulbyte.app';
export const DOMINIO_US = 'https://us.soulbyte.app';

export type Region = 'co' | 'us';

/** Cabecera interna con la ruta que ve el visitante en us.soulbyte.app (la pone el proxy). */
export const CABECERA_RUTA = 'x-sb-ruta';

/** ¿El host es el de Estados Unidos? (us.soulbyte.app; en local, us.localhost). */
export function esHostUS(host: string | null | undefined): boolean {
  if (!host) return false;
  return host.split(',')[0].trim().toLowerCase().startsWith('us.');
}

/**
 * La misma página en los dos países y los dos idiomas: van como hreflang (es-CO / en-US) en las páginas y en
 * los dos mapas del sitio. Solo páginas con el mismo contenido; las que son propias de un país no se cruzan.
 */
export const EQUIVALENTES: { co: string; us: string }[] = [
  { co: '/', us: '/' },
  { co: '/whatsapp-business-api/', us: '/whatsapp-business-api/' },
  { co: '/facebook-e-instagram/', us: '/facebook-instagram-tiktok/' },
  { co: '/google-merchant-center/', us: '/google-merchant-center/' },
  { co: '/ecommerce-b2b-mayoristas/', us: '/b2b-wholesale-ecommerce/' },
  { co: '/automatizacion-empresas-de-servicios/', us: '/service-business-automation/' },
  { co: '/crear-cuenta/', us: '/get-started/' },
];

/** Para el selector de país: la página más parecida del otro sitio (si no hay, el inicio). */
const PARECIDAS: { co: string; us: string }[] = [...EQUIVALENTES, { co: '/importacion-y-logistica/', us: '/sourcing-and-export/' }, { co: '/privacidad/', us: '/privacy/' }];

const conBarra = (ruta: string) => (ruta.endsWith('/') ? ruta : `${ruta}/`);

export function equivalenteCO(rutaUS: string): string | null {
  const e = EQUIVALENTES.find((x) => x.us === conBarra(rutaUS));
  return e ? `${DOMINIO_CO}${e.co}` : null;
}

export function equivalenteUS(rutaCO: string): string | null {
  const e = EQUIVALENTES.find((x) => x.co === conBarra(rutaCO));
  return e ? `${DOMINIO_US}${e.us}` : null;
}

/** Dirección de soulbyte.app para quien está en una página de us.soulbyte.app. */
export function paginaCO(rutaUS: string): string {
  const e = PARECIDAS.find((x) => x.us === conBarra(rutaUS));
  return `${DOMINIO_CO}${e ? e.co : '/'}`;
}
