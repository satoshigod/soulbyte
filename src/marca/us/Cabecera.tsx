'use client';
import { useEffect, useRef, useState } from 'react';
import sitio from '../../../sitio.config';

/**
 * Cabecera de us.soulbyte.app: el mismo marcado, clases y comportamiento que la de soulbyte.app (src/marca/Cabecera.tsx),
 * con los menús en inglés y el enlace al sitio de Colombia en la barra de aviso.
 */

type Entrada = { href: string; icono: string; titulo: string; texto: string };

const ECOMMERCE: Entrada[] = [
  { href: '/#platform', icono: 'i-tienda', titulo: 'Platform', texto: 'Your own store, inventory and operations' },
  { href: '/whatsapp-business-api/', icono: 'i-chat', titulo: 'WhatsApp Business', texto: 'Self-service, catalog and checkout from the chat' },
  { href: '/#meta', icono: 'i-grafico', titulo: 'Meta ads', texto: 'Measurement, audiences and ads watched hourly' },
  { href: '/facebook-instagram-tiktok/', icono: 'i-imagen', titulo: 'Facebook, Instagram & TikTok', texto: 'Post to all three and reply with your rules' },
  { href: '/google-merchant-center/', icono: 'i-buscar', titulo: 'Google', texto: 'Merchant Center and Business Profile' },
  { href: '/b2b-wholesale-ecommerce/', icono: 'i-porcentaje', titulo: 'B2B wholesale', texto: 'Price lists, quotes and payment terms' },
  { href: '/#dropshipping', icono: 'i-cajas', titulo: 'Dropshipping', texto: 'One store per product, one inventory' },
  { href: '/sourcing-and-export/', icono: 'i-globo', titulo: 'Sourcing & export', texto: 'Buy from U.S. suppliers, ship to any country' },
];

const SERVICIOS: Entrada[] = [
  { href: '/service-business-automation/', icono: 'i-rayo', titulo: 'Service businesses', texto: 'Booking, WhatsApp, follow-up and social, automated' },
  { href: '/service-business-automation/#law-firms', icono: 'i-escudo', titulo: 'Law firms', texto: 'Intake, consultations and document reminders' },
  { href: '/service-business-automation/#beauty-wellness', icono: 'i-calendario', titulo: 'Beauty & wellness', texto: 'Online booking, reminders and reviews' },
  { href: '/service-business-automation/#contractors', icono: 'i-camion', titulo: 'Contractors & home services', texto: 'Quote requests, visits and work orders' },
  { href: '/service-business-automation/#agencies', icono: 'i-capas', titulo: 'Agencies & consultants', texto: 'Leads, proposals and project updates' },
  { href: '/facebook-instagram-tiktok/', icono: 'i-imagen', titulo: 'Facebook, Instagram & TikTok', texto: 'Comments and messages with your rules' },
];

const VENTAS = 'mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20I%20want%20to%20sell%20online';
const ENTRAR = `${sitio.plataforma}/entrar`;
const EMPEZAR = '/get-started/';

function Desplegable({ id, titulo, entradas, dosCol, abierto, alternar, cerrar }: { id: string; titulo: string; entradas: Entrada[]; dosCol?: boolean; abierto: boolean; alternar: () => void; cerrar: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`desplegable${abierto ? ' abierto' : ''}`}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) cerrar();
      }}
    >
      <button className="desplegable-boton" type="button" aria-expanded={abierto} aria-controls={id} onClick={alternar}>
        {titulo}
        <svg className="ico" aria-hidden="true">
          <use href="#i-chevron" />
        </svg>
      </button>
      <div className="desplegable-panel" id={id}>
        <p className="desplegable-titulo">{titulo}</p>
        <div className={`desplegable-lista${dosCol ? ' dos-col' : ''}`}>
          {entradas.map((e) => (
            <a
              key={e.href + e.titulo}
              href={e.href}
              onClick={() => {
                cerrar();
                (document.activeElement as HTMLElement | null)?.blur();
              }}
            >
              <span className="icono-mini" aria-hidden="true">
                <svg className="ico">
                  <use href={`#${e.icono}`} />
                </svg>
              </span>
              <span>
                <b>{e.titulo}</b>
                <small>{e.texto}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/** `colombia`: la misma página (o la más parecida) en soulbyte.app; la calcula el layout con la ruta que ve el visitante. */
export function CabeceraUS({ colombia }: { colombia: string }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [desplegable, setDesplegable] = useState<'ecommerce' | 'servicios' | null>(null);

  useEffect(() => {
    const clic = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('.desplegable')) return;
      setDesplegable(null);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setDesplegable(null);
      setMenuAbierto(false);
    };
    document.addEventListener('click', clic);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('click', clic);
      document.removeEventListener('keydown', tecla);
    };
  }, []);

  return (
    <>
      <a className="salto" href="#contenido">
        Skip to content
      </a>
      <aside className="anuncio" aria-label="Notice">
        Se habla español<span className="anuncio-extra">: support in Spanish and English</span>
        <span className="anuncio-cta">
          {' · '}
          <a href={EMPEZAR}>Get started →</a>
        </span>
        <a className="pais" href={colombia} hrefLang="es-CO" lang="es">
          Colombia (español)
        </a>
      </aside>
      <header className="sitio">
        <div className="envoltura">
          <a className="marca" href="/" aria-label="Soulbyte, home">
            <span className="isotipo" aria-hidden="true">
              s
            </span>
            <span>
              soul<b>byte</b>
            </span>
            <span className="marca-pais">USA</span>
          </a>
          <nav
            className={`menu${menuAbierto ? ' abierto' : ''}`}
            id="menu"
            aria-label="Main"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) setMenuAbierto(false);
            }}
          >
            <div className="menu-cuenta">
              <a className="btn btn-primario" href={EMPEZAR}>
                Get started
              </a>
              <a className="btn btn-contorno" href={ENTRAR}>
                Log in
              </a>
            </div>
            <Desplegable id="menu-ecommerce" titulo="E-commerce" entradas={ECOMMERCE} dosCol abierto={desplegable === 'ecommerce'} alternar={() => setDesplegable((d) => (d === 'ecommerce' ? null : 'ecommerce'))} cerrar={() => setDesplegable((d) => (d === 'ecommerce' ? null : d))} />
            <Desplegable id="menu-servicios" titulo="Services" entradas={SERVICIOS} abierto={desplegable === 'servicios'} alternar={() => setDesplegable((d) => (d === 'servicios' ? null : 'servicios'))} cerrar={() => setDesplegable((d) => (d === 'servicios' ? null : d))} />
            <a href="/#why-soulbyte">Why Soulbyte</a>
            <a href="/#faq">FAQ</a>
            <a className="solo-movil" href={VENTAS}>
              Talk to sales
            </a>
            <a className="solo-movil" href={colombia} hrefLang="es-CO" lang="es">
              Colombia (español)
            </a>
          </nav>
          <div className="acciones-barra">
            <a className="enlace" href={VENTAS}>
              Talk to sales
            </a>
            <a className="enlace enlace-cuenta" href={ENTRAR}>
              <svg className="ico" aria-hidden="true">
                <use href="#i-usuario" />
              </svg>
              Log in
            </a>
            <a className="btn btn-primario btn-chico btn-cuenta" href={EMPEZAR}>
              Get started
            </a>
            <a className="cuenta-movil" href={ENTRAR} aria-label="Log in" title="Log in">
              <svg className="ico" aria-hidden="true">
                <use href="#i-usuario" />
              </svg>
            </a>
            <button
              className="nav-toggle"
              type="button"
              aria-controls="menu"
              aria-expanded={menuAbierto}
              aria-label={menuAbierto ? 'Close menu' : 'Open menu'}
              onClick={() => {
                setMenuAbierto((v) => !v);
                setDesplegable(null);
              }}
            >
              <svg className="ico" aria-hidden="true">
                <use href="#i-menu" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
