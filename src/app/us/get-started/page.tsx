import { Contenido, jsonld, metadatos } from '@/contenido/us/get-started';
import { metaUS } from '@/marca/us/seo';
import { JsonLd } from '@/plataforma/seo';

export const metadata = metaUS(metadatos);

export default function Pagina() {
  return (
    <>
      {jsonld.map((d, i) => (
        <JsonLd key={i} datos={d} />
      ))}
      <Contenido />
    </>
  );
}
