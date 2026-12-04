import { headers } from 'next/headers';
import { CABECERA_RUTA, esHostUS, type Region } from './regiones';

/** País de la petición, según el host: us.soulbyte.app es Estados Unidos; cualquier otro, Colombia. Solo en el servidor. */
export async function region(): Promise<Region> {
  const h = await headers();
  return esHostUS(h.get('x-forwarded-host') || h.get('host')) ? 'us' : 'co';
}

/** Ruta que ve el visitante de us.soulbyte.app (sin el /us interno); '/' si no se conoce. */
export async function rutaVisible(): Promise<string> {
  return (await headers()).get(CABECERA_RUTA) || '/';
}
