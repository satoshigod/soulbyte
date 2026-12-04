import type { ReactNode } from 'react';
import { JsonLd } from '@/plataforma/seo';
import { jsonLdPreguntasUS, type Pregunta } from './seo';

/**
 * Piezas de marcado de las páginas de us.soulbyte.app: las mismas clases de marca.css que usan las páginas de
 * Colombia (portadas del sitio estático), para que los dos sitios se vean igual.
 */

export function Ico({ n }: { n: string }) {
  return (
    <svg className="ico" aria-hidden="true">
      <use href={`#${n}`} />
    </svg>
  );
}

export function Leyenda() {
  return <p className="leyenda">Illustration with sample data.</p>;
}

export function Cabecera({ eyebrow, titulo, lead }: { eyebrow: string; titulo: ReactNode; lead?: ReactNode }) {
  return (
    <div className="cabecera">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{titulo}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export type Punto = { t: string; d: ReactNode };

export function ListaCheck({ puntos }: { puntos: Punto[] }) {
  return (
    <ul className="lista-check">
      {puntos.map((p) => (
        <li key={p.t}>
          <Ico n="i-check" />
          <span>
            <b>{p.t}</b> {p.d}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Baldosa({ id, icono, titulo, texto, href, mas, clase, children }: { id?: string; icono: string; titulo: string; texto: ReactNode; href?: string; mas?: string; clase?: string; children?: ReactNode }) {
  return (
    <article className={`baldosa${clase ? ` ${clase}` : ''}`} id={id}>
      <span className="icono">
        <Ico n={icono} />
      </span>
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {children}
      {href && mas && (
        <a className="mas" href={href}>
          {mas} <Ico n="i-flecha" />
        </a>
      )}
    </article>
  );
}

/** Lista con marcas de verificación y textos simples (sin título en negrita), como la de las tarjetas por oficio. */
export function ListaSimple({ items }: { items: ReactNode[] }) {
  return (
    <ul className="lista-check">
      {items.map((t, i) => (
        <li key={i}>
          <Ico n="i-check" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pasos({ pasos, tres }: { pasos: Punto[]; tres?: boolean }) {
  return (
    <ol className={`pasos${tres ? ' pasos-3' : ''}`}>
      {pasos.map((p) => (
        <li key={p.t}>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Valores({ valores }: { valores: { icono: string; t: string; d: ReactNode }[] }) {
  return (
    <div className="valores">
      {valores.map((v) => (
        <div className="valor" key={v.t}>
          <span className="icono">
            <Ico n={v.icono} />
          </span>
          <h3>{v.t}</h3>
          <p>{v.d}</p>
        </div>
      ))}
    </div>
  );
}

export function Caja({ titulo, items, fase }: { titulo: string; items: ReactNode[]; fase?: boolean }) {
  return (
    <div className={`caja${fase ? ' estado-fase' : ''}`}>
      <h3>{titulo}</h3>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <Ico n="i-check-circulo" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Preguntas frecuentes con su JSON-LD (FAQPage) a partir de los mismos textos. */
export function Preguntas({ titulo, preguntas, suave }: { titulo: string; preguntas: Pregunta[]; suave?: boolean }) {
  return (
    <section id="faq" className={`seccion faq${suave ? ' suave' : ''}`}>
      <JsonLd datos={jsonLdPreguntasUS(preguntas)} />
      <div className="envoltura faq-grid">
        <div className="cabecera-lateral">
          <p className="eyebrow">FAQ</p>
          <h2>{titulo}</h2>
          <p className="lead">
            Another question? Email us at <a href="mailto:hola@soulbyte.app">hola@soulbyte.app</a>. Se habla español.
          </p>
        </div>
        <div>
          {preguntas.map((q) => (
            <details key={q.p}>
              <summary>{q.p}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export type Enlace = { texto: string; href: string };

export function Cta({ titulo, texto, primario, secundario }: { titulo: string; texto: string; primario: Enlace; secundario?: Enlace }) {
  return (
    <section className="seccion" style={{ paddingTop: '0' }}>
      <div className="envoltura">
        <div className="cta">
          <div>
            <h2>{titulo}</h2>
            <p>{texto}</p>
          </div>
          <div className="hero-acciones">
            <a className="btn btn-claro" href={primario.href}>
              {primario.texto} <Ico n="i-flecha" />
            </a>{' '}
            {secundario && (
              <a className="btn btn-oscuro-contorno" href={secundario.href}>
                {secundario.texto}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Confianza({ items }: { items: string[] }) {
  return (
    <ul className="confianza">
      {items.map((t) => (
        <li key={t}>
          <Ico n="i-check-circulo" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export const VENTAS = 'mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20I%20want%20to%20sell%20online';
export const EMPEZAR = '/get-started/';
