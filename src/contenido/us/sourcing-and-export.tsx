import type { ReactNode } from 'react';
import { DOMINIO_CO } from '@/marca/regiones';
import { FormularioSolicitudUS } from '@/marca/us/FormularioSolicitud';
import { Baldosa, Cabecera, Caja, Confianza, Ico, Leyenda, ListaCheck, Pasos, Preguntas } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/sourcing-and-export/: compras en EE. UU. y exportación a cualquier país. */
export const metadatos = {
  titulo: 'U.S. sourcing and export to any country — Soulbyte',
  descripcion: 'We buy from U.S. suppliers, consolidate your cargo in Miami and coordinate ocean or air freight to any country, with the landed cost per unit before you buy.',
  ogTitulo: 'Buy in the U.S., we ship it to your country — Soulbyte',
  ogDescripcion: 'Purchasing from U.S. retailers, wholesalers and manufacturers, consolidation in Miami, ocean or air freight and your sales channel ready on arrival.',
  ruta: '/sourcing-and-export/',
};

export const jsonld: unknown[] = [
  jsonLdMigas('Sourcing & export', '/sourcing-and-export/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'U.S. sourcing and export',
    serviceType: 'Purchasing from U.S. suppliers, consolidation and international freight coordination',
    url: 'https://us.soulbyte.app/sourcing-and-export/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'Worldwide',
    availableLanguage: ['en', 'es'],
    description: 'Purchasing from U.S. retailers, wholesalers and manufacturers, consolidation at a freight forwarder’s warehouse in Miami, coordination of ocean (LCL or full container) or air freight to any country, export documents and the landed cost per unit before buying.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'What can you buy for me?', r: 'Products from U.S. retailers, wholesalers and manufacturers that can be legally exported to your country. Regulated products —food, cosmetics, medicines, veterinary products or chemicals— may need permits at destination; we check that before buying.' },
  { p: 'Which countries do you ship to?', r: 'Any country our freight forwarders reach by sea or air. We quote each route and compare ocean and air for your volume and timeline.' },
  { p: 'Who pays duties and taxes at destination?', r: 'The importer of record in your country pays import duties and taxes there. We estimate them in the landed cost, so you know what each unit costs delivered before you buy.' },
  { p: 'Is there a minimum order?', r: 'There’s no fixed minimum, but on small shipments the fixed charges weigh more than the freight. If a courier makes more sense for your order, we tell you.' },
  { p: 'Can you also sell my product in Colombia?', r: 'Yes. Our team in Colombia imports, stores, presents in Spanish and sells your product while you test the market, with numbers every week. It’s the same operation we run for the brand we import from Japan.' },
  { p: 'Can you set up my online store too?', r: 'Yes. While the cargo travels, we set up your store with pre-orders, WhatsApp Business, social media, Google and automations on the same engine our brands run on.' },
];

const it = (t: string, d: ReactNode) => (
  <>
    <b>{t}</b> {d}
  </>
);

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#how-it-works">
              <span className="punto" aria-hidden="true"></span>Sourcing & export · from Miami to any country
            </a>
            <h1>
              Buy in the U.S. <em>We ship it to your country</em>.
            </h1>
            <p className="lead">Soulbyte LLC buys from U.S. retailers, wholesalers and manufacturers, consolidates the cargo at our freight forwarder’s warehouse in Miami and coordinates the freight to any country. Before you buy, you know what each unit costs delivered in your country. And if you sell online, we set up your store, WhatsApp and social media while the cargo travels.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href="#quote">
                Request a quote <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="#how-it-works">
                How it works
              </a>
            </div>
            <Confianza items={['Purchases with U.S. invoices', 'Landed cost before you buy', 'Se habla español']} />
          </div>
          <div className="marco marco-hero" role="img" aria-label="Illustration with sample data of an export order from Miami: purchase done, cargo received and checked, ocean freight in transit and customs documents ready.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Export order · Miami → your port</b>
                <span>52 boxes · 940 kg</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th className="num">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Purchase from U.S. suppliers</td>
                    <td className="num">
                      <span className="pildora ok">Done</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Received and checked in Miami</td>
                    <td className="num">
                      <span className="pildora ok">52 of 52</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Ocean freight · LCL</td>
                    <td className="num">
                      <span className="pildora aviso">In transit</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Customs at destination</td>
                    <td className="num">
                      <span className="pildora neutra">Documents ready</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-datos" />
                <span>
                  <b>Landed cost:</b> $96.40 per unit delivered to your warehouse, freight, insurance and estimated duties included.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="what-we-coordinate" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What we coordinate" titulo="From the U.S. supplier to your warehouse, with one team." lead="You choose the products. We buy them, consolidate them, ship them and tell you, before buying, what each unit costs delivered in your country." />
          <div className="bento">
            <Baldosa icono="i-carrito" titulo="U.S. purchasing" texto="We buy from retailers, wholesalers and manufacturers in the U.S. through Soulbyte LLC, with the commercial invoices your import needs." />
            <Baldosa icono="i-cajas" titulo="Consolidation in Miami" texto="Your orders arrive at our freight forwarder’s Miami warehouse, where they’re counted, checked against the order and consolidated into one shipment." />
            <Baldosa icono="i-avion" titulo="Ocean or air freight" texto="Less-than-container load (LCL), a full container or air, compared to fit your volume, weight and timeline." />
            <Baldosa icono="i-documento" titulo="Export documents" texto="Commercial invoice, packing list and, when your country has a trade agreement with the U.S. and the product qualifies, the proof of origin to claim it." />
            <Baldosa icono="i-escudo" titulo="Customs at destination" texto="Coordinated with a customs broker in your country, who receives the documents ready. The importer of record pays the duties and taxes there." />
            <Baldosa icono="i-datos" titulo="Landed cost per unit" texto="Product, freight, insurance, estimated duties and fees: what each unit costs delivered, before you buy." />
            <Baldosa clase="completa oscura" icono="i-tienda" titulo="Your sales channel, ready on arrival" texto="If you sell online, we set up your store with pre-orders, WhatsApp Business, social media, Google and automations while the cargo travels, on the same engine our brands run on. When the goods arrive, you’re already selling." href="/" mas="See the platform" />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="How it works" titulo="How we run your order." />
          <Pasos
            pasos={[
              { t: 'Tell us what you need', d: 'Products, quantities, links or references, and where you want them delivered.' },
              { t: 'Quote and landed cost', d: 'We check availability, permits at destination and the best freight option, and send you the cost per unit delivered.' },
              { t: 'Purchase and consolidation', d: 'We buy from the suppliers and receive everything in Miami, counted and checked against the order.' },
              { t: 'Freight and delivery', d: 'Ocean or air to your country, with the documents for customs and updates when it ships and when it arrives.' },
            ]}
          />
        </div>
      </section>

      <section id="lessons" className="seccion suave">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">What we learned shipping</p>
            <h2>The right mode depends on weight, volume and permits.</h2>
            <p className="lead">We move cargo for our own brands, so we quote the way we’d buy for ourselves.</p>
            <ListaCheck
              puntos={[
                { t: 'Small shipments carry fixed charges.', d: 'Below a certain weight, handling and documents cost more than the freight: we compare with courier or consolidate orders.' },
                { t: 'Bulky but light pays by volume.', d: 'By air you pay for dimensional weight and by sea for space, so we choose the mode per product.' },
                { t: 'Heavy goods win by sea.', d: 'Liquids, tools and dense products cost far less per pound by ocean than by courier.' },
                { t: 'Permits come first.', d: 'Food, cosmetics, veterinary or chemical products may need a permit at destination: we check it before buying, not at customs.' },
              ]}
            />
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data comparing courier, air and ocean freight for one shipment.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Freight comparison · 52 boxes</b>
                <span>940 kg · 16.7 m³</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th className="num">Transit</th>
                    <th className="num">Per unit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Courier</td>
                    <td className="num">5–8 days</td>
                    <td className="num">$31.80</td>
                  </tr>
                  <tr>
                    <td>Air cargo</td>
                    <td className="num">3–5 days</td>
                    <td className="num">$22.10</td>
                  </tr>
                  <tr>
                    <td>Ocean · LCL</td>
                    <td className="num">18–25 days</td>
                    <td className="num">
                      <span className="pildora ok">$7.90</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="sell-in-colombia" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Selling in Colombia" titulo="Want to test Colombia? We run the whole operation there." lead="For brands that want to sell in Colombia before setting up a company: our team there imports, stores, presents in Spanish and sells your product, and you see the numbers every week. It’s the same operation we run for the brand we import from Japan." />
          <div className="dos-columnas">
            <Caja
              titulo="What we do in Colombia"
              items={[
                it('Import and customs.', 'Freight, customs clearance with a customs broker, duties and taxes, and permits if your product needs them. If your brand has no company in Colombia, our team there can import and invoice.'),
                it('Warehouse and fulfillment.', 'We receive the cargo, check it against the packing list and ship each order with real box weights and dimensions.'),
                it('Your brand in Spanish.', 'Official photos and product pages, infographics translated on the original file and the Spanish information each product requires.'),
                it('Store and sales channels.', 'Store with local payments, WhatsApp Business, Instagram and Facebook, your catalog on Google and a wholesale channel for stores and distributors.'),
                it('Numbers every week.', 'Daily sales; landed cost, inventory and suggested reorders every week; a P&L every month.'),
              ]}
            />
            <Caja
              fase
              titulo="Three stages, you decide at each review"
              items={[
                it('Test market.', 'We choose a few products and a first batch with you. Before buying we agree on the retail price, the sales goal, the review date and what happens to the inventory if the test doesn’t work.'),
                it('Grow with Soulbyte.', 'If the numbers work, we add products and channels, buy in volume to lower the unit cost and open sales to stores and distributors.'),
                it('Set up in Colombia.', 'When you want to operate with your own company, we hand over the operation ready: store, catalog, accounts, processes and sales history. We can stay on as your platform and logistics operator.'),
              ]}
            />
          </div>
          <p className="nota">
            Read more in Spanish on <a href={`${DOMINIO_CO}/vender-en-colombia/`} hrefLang="es-CO">selling in Colombia</a>.
          </p>
        </div>
      </section>

      <Preguntas titulo="About sourcing and export." preguntas={PREGUNTAS} suave />

      <section id="quote" className="seccion">
        <div className="envoltura agenda-grid">
          <div>
            <p className="eyebrow">Request a quote</p>
            <h2>Tell us what you want to buy and where it goes.</h2>
            <p className="lead">Send us the products, quantities and destination, and we’ll reply with the cost per unit delivered in your country and the best freight option, in English or Spanish.</p>
            <p className="nota">
              Have a list or links? Email them to <a href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20sourcing%20and%20export%20quote">hola@soulbyte.app</a>.
            </p>
          </div>
          <FormularioSolicitudUS
            id="export-request"
            titulo="Request a quote"
            asunto="Sourcing and export quote."
            etiquetaInteres="What do you need?"
            intereses={['Buy and ship products', 'Sell my brand in Colombia', 'Freight only', 'Something else']}
            boton="Request a quote"
            origen="us-exportacion"
          />
        </div>
      </section>
    </>
  );
}
