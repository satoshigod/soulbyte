import { Baldosa, Cabecera, Confianza, Cta, EMPEZAR, Ico, Leyenda, ListaCheck, Pasos, Preguntas, VENTAS } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/google-merchant-center/. */
export const metadatos = {
  titulo: 'Google Merchant Center for your online store — Soulbyte',
  descripcion: 'Your catalog in Google Merchant Center, straight from the engine that sells: prices, sizes and availability updated daily for free listings on Search, Images and Shopping.',
  ogTitulo: 'Google Merchant Center with your catalog always up to date — Soulbyte',
  ogDescripcion: 'A Merchant Center sub-account per store, the same catalog Meta uses, your Business Profile and a weekly Search Console report.',
  ruta: '/google-merchant-center/',
};

export const jsonld: unknown[] = [
  jsonLdMigas('Google Merchant Center', '/google-merchant-center/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Google Merchant Center for online stores',
    serviceType: 'Product feed, Merchant Center sub-account, Business Profile and Search Console reporting',
    url: 'https://us.soulbyte.app/google-merchant-center/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    description: 'A Merchant Center sub-account under an advanced account for each store, with a product feed generated from the store’s engine and downloaded every day, structured data on product pages, Business Profile setup and a weekly Search Console report.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'Does it cost to show up on Google?', r: 'Free listings don’t cost anything: Google doesn’t charge to show them. Shopping ads are separate and paid through Google Ads.' },
  { p: 'Does Google guarantee my products will show?', r: 'No. Google decides when to show them based on the quality of the catalog and what people search for. Our job is to send complete, accurate data every day.' },
  { p: 'What is an advanced Merchant Center account?', r: 'A Merchant Center account that manages several businesses as sub-accounts. Each store gets its own sub-account under ours, with its own catalog and settings.' },
  { p: 'How often is my catalog updated?', r: 'Merchant Center downloads it every day, built at that moment from your store’s data. Meta reads the same feed every hour for your WhatsApp catalog.' },
  { p: 'Do I need my store on Soulbyte?', r: 'To send the feed straight from the engine, yes. If your store is somewhere else and can export its products through an API or a file, we connect it.' },
  { p: 'Can you handle my Google Business Profile?', r: 'Yes. We set it up and verify it for your brand when your business meets Google’s requirements, so it can show up on Search and Maps.' },
];

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#how-it-works">
              <span className="punto" aria-hidden="true"></span>Google · advanced Merchant Center account
            </a>
            <h1>
              Google Merchant Center for your store, <em>with the catalog always up to date</em>.
            </h1>
            <p className="lead">Soulbyte connects your store to Google Merchant Center with a catalog that comes from the same engine that sells: prices, sizes and availability update themselves, and your products can show up for free on Search, Images and the Shopping tab. It runs today on the Hit-Air Colombia and Ekivibes sub-accounts.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href={EMPEZAR}>
                Get started <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20Google%20Merchant%20Center">
                Talk to sales
              </a>
            </div>
            <Confianza items={['Free listings: Google doesn’t charge to show them', 'The same catalog Meta uses', 'No commission per sale']} />
          </div>
          <div className="marco marco-hero" role="img" aria-label="Illustration with sample data of three products on Google with price and availability, and the catalog sent to Merchant Center.">
            <div className="resultados" aria-hidden="true">
              <div className="producto">
                <div className="foto"></div>
                <b>Product A</b>
                <span className="precio">$89.00</span>
                <small>In stock</small>
              </div>
              <div className="producto">
                <div className="foto"></div>
                <b>Product B</b>
                <span className="precio">$125.00</span>
                <small>In stock</small>
              </div>
              <div className="producto">
                <div className="foto"></div>
                <b>Accessory</b>
                <span className="precio">$12.00</span>
                <small>Pre-order</small>
              </div>
            </div>
            <div className="estado-feed" aria-hidden="true">
              <span className="icono-mini">
                <Ico n="i-buscar" />
              </span>
              <div>
                <b>Catalog sent to Merchant Center</b>
                <span>Today, 6:00 a.m. · store sub-account</span>
              </div>
              <span className="pildora ok">Up to date</span>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="whats-included" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What’s included" titulo="Your store, well presented on Google." lead="The catalog, the product pages, your brand profile and search, all working from the same data." />
          <div className="bento">
            <Baldosa icono="i-datos" titulo="Feed from the engine" texto="One row per size and color, with its SKU, price in dollars, photos, availability and shipping cost. It comes from the same store that sells." />
            <Baldosa icono="i-cajas" titulo="Real availability" texto="Sold-out items show as sold out. If you sell before the goods arrive, each product goes out as a pre-order with its availability date." />
            <Baldosa icono="i-capas" titulo="A sub-account per store" texto="Each store or brand gets its own sub-account under our advanced account, with its own catalog and settings." />
            <Baldosa icono="i-documento" titulo="Product pages with data for Google" texto="Every product in your store carries structured data with price, availability, shipping and return policy." />
            <Baldosa icono="i-bandera" titulo="Business Profile" texto="Set up and verified for your brand, so it can show up on Search and Maps." />
            <Baldosa icono="i-grafico" titulo="Search Console every Monday" texto="Clicks, impressions and position versus last week, pages losing clicks and searches close to the first page." />
            <Baldosa clase="completa oscura" icono="i-rayo" titulo="One catalog for Google and Meta" texto="The same feed powers Merchant Center and the Meta catalog that WhatsApp uses: change a price in your store and it changes in both. Meta reads it every hour and Merchant Center every day." />
          </div>
        </div>
      </section>

      <section id="feed" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">The feed</p>
            <h2>A catalog that comes from the engine, not from a spreadsheet.</h2>
            <p className="lead">Every time Google asks for it, the feed is built at that moment with your store’s data. No files to upload, no spreadsheets to update.</p>
            <ListaCheck
              puntos={[
                { t: 'One row per size and color.', d: 'With its SKU and a title that states the size and color, grouped as one product.' },
                { t: 'Prices and photos from the store.', d: 'The retail price in dollars, the main photo and up to ten more.' },
                { t: 'Availability up to date.', d: 'With your store’s inventory, or a pre-order with a date while the goods are on their way.' },
                { t: 'Shipping on every product.', d: 'The shipping cost travels with each row.' },
              ]}
            />
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of a product feed with one row per size: in stock, sold out and pre-order.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Product feed · one row per size</b>
                <span className="pildora ok">0 errors</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className="num">Price</th>
                    <th className="num">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Product A · Size M</td>
                    <td className="num">$89.00</td>
                    <td className="num">
                      <span className="pildora ok">In stock</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Product A · Size L</td>
                    <td className="num">$89.00</td>
                    <td className="num">
                      <span className="pildora aviso">Sold out</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Accessory</td>
                    <td className="num">$12.00</td>
                    <td className="num">
                      <span className="pildora neutra">Pre-order · Jan 15</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-reloj" />
                <span>
                  <b>Downloaded by Merchant Center today at 6:00 a.m.,</b> with the prices and inventory of that moment.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="free-listings" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="Free listings" titulo="Showing up on Google is free. Showing up well depends on your data." lead="With Merchant Center, your products can appear without paying for ads. Google decides when to show them based on catalog quality and what people search for." />
          <div className="dos-columnas">
            <div className="caja">
              <h3>Where they can appear</h3>
              <ul>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>On Search, with price and availability next to the result.</span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>On Images, with the product label.</span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>On the Shopping tab.</span>
                </li>
              </ul>
            </div>
            <div className="caja">
              <h3>What Google asks for</h3>
              <ul>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>Complete data.</b> ID, title, description, link, image, price and availability for each product.
                  </span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>Shipping and returns.</b> What shipping costs and what your return policy is.
                  </span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>A matching store.</b> The feed’s price and availability must match the product page; that’s why both come from the same engine.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <p className="nota">Google doesn’t guarantee your products will show. Shopping ads are separate and paid through Google Ads.</p>
        </div>
      </section>

      <section id="how-it-works" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="How it works" titulo="How your catalog gets to Google." />
          <Pasos
            pasos={[
              { t: 'Your catalog in the engine', d: 'Products, sizes, colors, prices, photos and inventory live in your store.' },
              { t: 'The feed builds itself', d: 'Every time Google asks for it, it comes from the engine with that moment’s data.' },
              { t: 'Merchant Center downloads it', d: 'Every day, in your store’s account. Test products never go out.' },
              { t: 'We review it every Monday', d: 'The Search Console report shows which pages gain or lose clicks and which searches are close to the first page.' },
            ]}
          />
        </div>
      </section>

      <section id="search" className="seccion suave">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Search</p>
            <h2>Search Console, reviewed every Monday.</h2>
            <p className="lead">A report with Google’s data, no AI: just what happened this week and where to look.</p>
            <ListaCheck
              puntos={[
                { t: 'This week versus last.', d: 'Clicks, impressions, CTR and average position.' },
                { t: 'What’s dropping.', d: 'Pages losing clicks or no longer showing up.' },
                { t: 'What’s close.', d: 'Searches in positions 4 to 15 and pages with many impressions and few clicks, to review their titles.' },
                { t: 'The sitemap.', d: 'An alert if it has errors, and each week’s history saved.' },
              ]}
            />
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of the weekly SEO report: clicks, impressions and average position versus the previous week.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Weekly SEO report · Monday</b>
                <span className="pildora ok">Sitemap OK</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="num">Week</th>
                    <th className="num">Previous</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Clicks</td>
                    <td className="num">412</td>
                    <td className="num">368</td>
                  </tr>
                  <tr>
                    <td>Impressions</td>
                    <td className="num">18,300</td>
                    <td className="num">16,950</td>
                  </tr>
                  <tr>
                    <td>Average position</td>
                    <td className="num">14.2</td>
                    <td className="num">15.1</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-buscar" />
                <span>
                  <b>Close to the first page:</b> “product a price”, position 6.8 with 540 impressions.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <Preguntas titulo="About Google Merchant Center." preguntas={PREGUNTAS} />

      <Cta titulo="Put your catalog on Google with data that’s always right." texto="Tell us where you sell today and we’ll send you a proposal for your store and your channels." primario={{ texto: 'Get started', href: EMPEZAR }} secundario={{ texto: 'Email us', href: VENTAS }} />
    </>
  );
}
