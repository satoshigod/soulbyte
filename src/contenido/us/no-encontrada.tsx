import { Ico } from '@/marca/us/piezas';

/** Contenido del 404 de us.soulbyte.app. */
export function ContenidoUS() {
  return (
    <section className="pagina-cabecera error-404">
      <div className="envoltura">
        <p className="eyebrow">Error 404</p>
        <h1>This page doesn&apos;t exist.</h1>
        <p className="lead">The link may be mistyped, or the page may have moved. You can find what you were looking for from here.</p>
        <div className="hero-acciones">
          <a className="btn btn-primario" href="/">
            Go to home <Ico n="i-flecha" />
          </a>{' '}
          <a className="btn btn-contorno" href="/get-started/">
            Get started
          </a>
        </div>
        <ul className="enlaces-404">
          <li>
            <a href="/#platform">Platform</a>
          </li>
          <li>
            <a href="/whatsapp-business-api/">WhatsApp Business</a>
          </li>
          <li>
            <a href="/#meta">Meta ads</a>
          </li>
          <li>
            <a href="/facebook-instagram-tiktok/">Facebook, Instagram &amp; TikTok</a>
          </li>
          <li>
            <a href="/google-merchant-center/">Google</a>
          </li>
          <li>
            <a href="/b2b-wholesale-ecommerce/">B2B wholesale</a>
          </li>
          <li>
            <a href="/#dropshipping">Dropshipping</a>
          </li>
          <li>
            <a href="/sourcing-and-export/">Sourcing &amp; export</a>
          </li>
          <li>
            <a href="/service-business-automation/">Service businesses</a>
          </li>
          <li>
            <a href="/#faq">FAQ</a>
          </li>
          <li>
            <a href="mailto:hola@soulbyte.app">hola@soulbyte.app</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
