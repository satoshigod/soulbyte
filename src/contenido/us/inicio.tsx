import { Baldosa, Cabecera, Caja, Confianza, Cta, EMPEZAR, Ico, Leyenda, ListaCheck, Pasos, Preguntas, Valores, VENTAS } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdOrgUS, jsonLdSitioUS, type Pregunta } from '@/marca/us/seo';

/** Contenido de la portada de us.soulbyte.app (Soulbyte LLC, para negocios latinos en EE. UU.). */
export const metadatos = {
  titulo: 'Soulbyte — E-commerce and automation for Latino-owned businesses in the U.S.',
  descripcion: 'Online stores, WhatsApp Business, Instagram, TikTok and Google, plus booking and follow-up automation, for Latino-owned businesses in the U.S. Se habla español.',
  ogTitulo: 'Soulbyte — Sell online and automate your business',
  ogDescripcion: 'Your store, WhatsApp, Instagram, TikTok and Google on one engine, plus automation for service businesses. Built for Latino-owned businesses in the U.S.',
  ruta: '/',
};

export const jsonld: unknown[] = [
  jsonLdSitioUS(),
  jsonLdOrgUS(),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Soulbyte e-commerce and automation platform',
    serviceType: 'Online store, WhatsApp Business, social media and Google, set up and operated',
    url: 'https://us.soulbyte.app/#platform',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    availableLanguage: ['en', 'es'],
    audience: { '@type': 'BusinessAudience', audienceType: 'Latino-owned businesses in the United States: retailers, distributors, dropshippers, social sellers and service businesses' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'What the Soulbyte engine includes',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Multi-brand store with a wholesale channel', description: 'One catalog, inventory and operation for several stores with their own domains and a wholesale channel with price lists per customer group.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'No platform commission per sale', description: 'The business pays only its payment processor fee; the engine does not keep a percentage of each order.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'WhatsApp Business sales and support automation', url: 'https://us.soulbyte.app/whatsapp-business-api/', description: 'Self-service menu with live order status, the Meta catalog inside the chat, carts turned into a checkout link of the business’s store, WhatsApp Flows forms and order notifications on the business’s own number.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Facebook, Instagram and TikTok management', url: 'https://us.soulbyte.app/facebook-instagram-tiktok/', description: 'Scheduled posts, reels and carousels on the three networks, comments and messages answered with rules the business writes, and weekly summaries.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Merchant Center', url: 'https://us.soulbyte.app/google-merchant-center/', description: 'A Merchant Center sub-account under an advanced account, with the catalog synced every day from the engine.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Meta measurement, audiences and ad monitoring', description: 'Meta Pixel and Conversions API with purchases deduplicated by order and hashed customer data, daily custom audiences, hourly ad monitoring and a daily report with the real return.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'B2B wholesale e-commerce', url: 'https://us.soulbyte.app/b2b-wholesale-ecommerce/', description: 'Distributor accounts with their own price list, quotes that turn into orders, and payment terms with credit limits.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Service business automation', url: 'https://us.soulbyte.app/service-business-automation/', description: 'Online booking with reminders by email or WhatsApp, rule-based WhatsApp, lead capture, quote follow-up and payment reminders.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'U.S. sourcing and export', url: 'https://us.soulbyte.app/sourcing-and-export/', description: 'Purchasing from U.S. suppliers, consolidation in Miami and coordination of ocean or air freight to any country, with the landed cost per unit.' } },
      ],
    },
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'Do you work with businesses in the U.S.?', r: 'Yes. Soulbyte LLC serves businesses across the United States from North Miami, Florida, with support in English and Spanish. The platform is the same one that runs our own brands in production every day.' },
  { p: 'What language are customer messages in?', r: 'WhatsApp menus and automatic replies use the text you write, in English, Spanish or both. The social media dashboard works in English and Spanish. Booking confirmations, reminders and order notifications run in Spanish today: if your customers need them in English, tell us before setup.' },
  { p: 'Does my WhatsApp Business account stay mine?', r: 'Yes. The account, the number and the message templates stay in your business portfolio at Meta. You authorize Soulbyte to operate them and can remove that access anytime from Meta Business Suite.' },
  { p: 'Who pays for WhatsApp messages?', r: 'Meta bills template messages directly to your business, with the payment method on your WhatsApp Business account; replies within 24 hours of the customer’s last message are free. Soulbyte doesn’t resell or mark up your messages.' },
  { p: 'Can customers pay inside WhatsApp?', r: 'In the U.S., WhatsApp doesn’t process payments in the chat: the catalog cart arrives as an order request. So the bot replies with the order, the subtotal and a “Pay for my order” button that opens your store’s checkout with the cart ready. The customer pays with your store’s payment methods and the order comes in like any online sale.' },
  { p: 'Do you run my Facebook and Instagram ads?', r: 'We measure, monitor and prepare; you decide the spend. Campaigns built from the table stay paused until someone reviews and turns them on, and no automation raises budgets. The only automatic action on a live ad is pausing it when its product sells out and turning it back on when stock returns. The ad account, payment method and Meta billing are yours.' },
  { p: 'Do I need my store on Soulbyte to connect WhatsApp or Google?', r: 'No. If you already have a store, we connect order messages and your Google catalog to what you use today, as long as it exposes orders and products through an API or a file. If you don’t have a store, we deploy one on our engine.' },
  { p: 'Can you buy products in the U.S. and ship them to my country?', r: 'Yes. We purchase from U.S. suppliers, consolidate the cargo in Miami and coordinate ocean or air freight to any country, with the landed cost per unit before you buy.' },
  { p: 'Why not just Shopify?', r: 'For a single brand with no wholesale and no custom rules, a rented platform works: it comes with a proven checkout and guaranteed uptime without anyone maintaining servers. Soulbyte exists for what those platforms won’t let you do or charge an enterprise plan for: several brands on one inventory, a full wholesale channel, custom cart rules and no percentage per sale. The engine maintenance, backups and monitoring that come included there, we take on here.' },
  { p: 'What data do you see?', r: 'Only what’s needed to operate: your business’s orders, customers and messages. We don’t sell data, we don’t use it for our own advertising or anyone else’s, and we don’t mix data between businesses. The details are in our privacy policy.' },
];

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#faq">
              <span className="punto" aria-hidden="true"></span>Se habla español · Built for Latino-owned businesses
            </a>
            <h1>
              Sell online and <em>automate your business</em>.
            </h1>
            <p className="lead">
              Soulbyte sets up and runs online stores for retailers —multi-brand, wholesale and dropshipping— and automates service businesses with online booking, a WhatsApp that answers by your rules, quotes and payment follow-up. Everything connects to WhatsApp Business, Instagram, TikTok, Meta and Google, and the accounts and data stay yours.
            </p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href={EMPEZAR}>
                Get started <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href={VENTAS}>
                Talk to sales
              </a>
            </div>
            <Confianza items={['Support in English and Spanish', '0% commission per sale', 'Your accounts, your data']} />
          </div>
          <div className="escena" role="img" aria-label="Illustration of the platform with sample data: today’s sales by channel, a WhatsApp conversation with the Pay for my order button, the catalog synced with Google Merchant Center and a purchase sent to Meta’s Conversions API.">
            <div className="ventana" aria-hidden="true">
              <div className="ventana-barra">
                <i></i>
                <i></i>
                <i></i>
                <span>Soulbyte · Store dashboard</span>
              </div>
              <div className="panel">
                <div className="panel-lateral">
                  <ul>
                    <li className="activo">
                      <Ico n="i-grafico" />
                      Overview
                    </li>
                    <li>
                      <Ico n="i-carrito" />
                      Orders
                    </li>
                    <li>
                      <Ico n="i-capas" />
                      Catalog
                    </li>
                    <li>
                      <Ico n="i-usuarios" />
                      Customers
                    </li>
                    <li>
                      <Ico n="i-cajas" />
                      Wholesale
                    </li>
                    <li>
                      <Ico n="i-chat" />
                      Channels
                    </li>
                    <li>
                      <Ico n="i-rayo" />
                      Automations
                    </li>
                  </ul>
                </div>
                <div className="panel-principal">
                  <div className="panel-titulo">
                    <b>Today</b>
                    <span>All stores</span>
                  </div>
                  <div className="kpis">
                    <div className="kpi">
                      <small>Sales</small>
                      <b>$4,860</b>
                      <em>+12%</em>
                    </div>
                    <div className="kpi">
                      <small>Orders</small>
                      <b>31</b>
                      <em>+5</em>
                    </div>
                    <div className="kpi">
                      <small>Chats</small>
                      <b>118</b>
                      <em>92% self-served</em>
                    </div>
                  </div>
                  <p className="subtitulo-panel">Sales by channel</p>
                  <div className="barras">
                    <div className="fila">
                      <span>Online store</span>
                      <div className="barra">
                        <i style={{ width: '78%' }}></i>
                      </div>
                      <span>48%</span>
                    </div>
                    <div className="fila">
                      <span>WhatsApp</span>
                      <div className="barra">
                        <i style={{ width: '52%' }}></i>
                      </div>
                      <span>27%</span>
                    </div>
                    <div className="fila">
                      <span>Wholesale</span>
                      <div className="barra">
                        <i style={{ width: '30%' }}></i>
                      </div>
                      <span>15%</span>
                    </div>
                    <div className="fila">
                      <span>Instagram</span>
                      <div className="barra">
                        <i style={{ width: '18%' }}></i>
                      </div>
                      <span>10%</span>
                    </div>
                  </div>
                  <ul className="pedidos">
                    <li>
                      <b>#1042</b>
                      <span>WhatsApp · 2 items</span>
                      <em className="pildora ok">Paid</em>
                    </li>
                    <li>
                      <b>#1041</b>
                      <span>Distributor · wholesale list</span>
                      <em className="pildora neutra">Draft</em>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flotante f1" aria-hidden="true">
              <div className="cabeza">
                <Ico n="i-chat" />
                WhatsApp
              </div>
              <p>Your cart is ready: 2 items, subtotal $101.00.</p>
              <span className="boton-chat">Pay for my order</span>
            </div>
            <div className="flotante f2" aria-hidden="true">
              <div className="cabeza">
                <Ico n="i-buscar" />
                Google Merchant
              </div>
              <p>Catalog synced today at 6:00 a.m. Prices and sizes up to date.</p>
            </div>
            <div className="flotante f3" aria-hidden="true">
              <div className="cabeza">
                <Ico n="i-grafico" />
                Meta
              </div>
              <p>Purchase #1042 sent to the Conversions API.</p>
            </div>
            <p className="leyenda">Illustration of the interface with sample data.</p>
          </div>
        </div>
      </section>

      <section className="prueba" aria-label="Brands and integrations in production">
        <div className="envoltura prueba-grid">
          <div>
            <p className="rotulo">Running in production with real brands</p>
            <div className="tiendas">
              <a className="tienda" href="https://hitaircolombia.com">
                <b>Hit-Air Colombia</b>
                <span>Airbag vests for riders · hitaircolombia.com</span>
              </a>{' '}
              <a className="tienda" href="https://ekivibes.com">
                <b>Ekivibes</b>
                <span>Equestrian · ekivibes.com</span>
              </a>
            </div>
          </div>
          <div>
            <p className="rotulo">Integrations in production</p>
            <ul className="integraciones">
              <li>WhatsApp Business Platform</li>
              <li>Meta Pixel and Conversions API</li>
              <li>Instagram</li>
              <li>Facebook and Messenger</li>
              <li>TikTok</li>
              <li>Google Merchant Center</li>
              <li>Google Business Profile</li>
              <li>Transactional email</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="platform" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="Platform" titulo="One platform. Every channel where your brand sells." lead="Catalog, inventory, orders and customers live in one engine, and every channel reads and writes the same data. No copying prices, no reconciling inventory by hand." />
          <div className="bento">
            <Baldosa clase="ancha oscura" icono="i-tienda" titulo="Your own store, multi-brand, with a wholesale channel" texto="Your domain, your catalog, your rules. Several brands and a wholesale channel on the same inventory. Built on open-source software: the store is yours, not rented. And it serves customers on its own: size advisor, back-in-stock alerts, order tracking and verified reviews." href="#why-soulbyte" mas="Why your own engine">
              <ul className="datos-tienda">
                <li>Your domain</li>
                <li>Wholesale prices</li>
                <li>Self-service</li>
                <li>Verified reviews</li>
                <li>Open source</li>
              </ul>
            </Baldosa>
            <Baldosa icono="i-chat" titulo="WhatsApp Business" texto="Self-service, catalog in the chat, a cart that’s paid with one tap and updates on every order, on your own number." href="/whatsapp-business-api/" mas="See WhatsApp" />
            <Baldosa icono="i-grafico" titulo="Meta: measurement and ads" texto="Pixel and Conversions API, audiences that update themselves and ads watched every hour against real sales." href="#meta" mas="See Meta" />
            <Baldosa icono="i-imagen" titulo="Facebook, Instagram & TikTok" texto="Post to all three from one dashboard; on Facebook and Instagram, comments and messages get answered by your rules, connected to your store." href="/facebook-instagram-tiktok/" mas="See social media" />
            <Baldosa icono="i-buscar" titulo="Google" texto="Merchant Center under our advanced account, your catalog sent every day, Business Profile and Search Console watched." href="/google-merchant-center/" mas="See Google" />
            <Baldosa icono="i-porcentaje" titulo="B2B wholesale" texto="Price lists per distributor, quotes that turn into orders and receivables with reminders every morning." href="/b2b-wholesale-ecommerce/" mas="See wholesale" />
            <Baldosa icono="i-calendario" titulo="Booking & services" texto="Online booking with reminders by email or WhatsApp, quotes and follow-up for businesses that sell services." href="/service-business-automation/" mas="See services" />
            <Baldosa icono="i-datos" titulo="Data & automation" texto="A light ERP and CRM in a database your business owns, with encrypted backups. Payment reconciliation, reports, alerts, suggested reorders and a monthly P&L run on their own." href="#operations" mas="See automatic operations" />
            <Baldosa clase="completa oscura" icono="i-rayo" titulo="Dropshipping & social sellers" texto="One store per product that you open and close with the trend, with inventory, orders and WhatsApp in one place." href="#dropshipping" mas="See dropshipping">
              <ul className="datos-tienda">
                <li>Multi-store</li>
                <li>Central inventory</li>
                <li>Official WhatsApp</li>
                <li>Payments</li>
                <li>Google</li>
              </ul>
            </Baldosa>
            <Baldosa clase="completa" icono="i-globo" titulo="Sourcing & export" texto="Buy from U.S. suppliers and ship to any country: we purchase, consolidate the cargo in Miami and coordinate the freight. If you sell online, we set up your store, social media and automations in the same project." href="/sourcing-and-export/" mas="See sourcing & export">
              <ul className="datos-tienda">
                <li>U.S. purchasing</li>
                <li>Miami consolidation</li>
                <li>Ocean & air freight</li>
                <li>Landed cost</li>
                <li>Store & automation</li>
              </ul>
            </Baldosa>
          </div>
        </div>
      </section>

      <section id="whatsapp" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">WhatsApp Business · Meta’s official API</p>
            <h2>Your WhatsApp sells and serves on its own. And knows when your team steps in.</h2>
            <p className="lead">It runs today on the Hit-Air Colombia and Ekivibes numbers, with native WhatsApp Flows forms and the Meta catalog inside the chat. A new business gets the same package installed on its own account.</p>
            <ListaCheck
              puntos={[
                { t: 'Self-service menu.', d: 'Live order status, size guide, catalog, warranty or talk to a person.' },
                { t: 'Catalog in the chat.', d: 'Synced every hour from your store, with real prices and availability and an “Add to cart” button.' },
                { t: 'WhatsApp Flows.', d: 'Size guide with the customer’s measurements and a survey after delivery; a low rating opens a ticket.' },
                { t: 'Every order, followed through.', d: 'Confirmation, payment, shipping and delivery; a check-in at 2 days, a review request at 10 and a replacement reminder at 12 months; abandoned-cart messages only with permission.' },
                { t: 'Verification codes.', d: 'Six digits that expire in ten minutes, with send and attempt limits.' },
                { t: 'Your team comes first.', d: 'If someone replied in the last 24 hours, the bot stays out; STOP is honored and everything is logged.' },
              ]}
            />
            <div className="destacado">
              <b>From cart to checkout, with one tap</b>
              <p>In the U.S., WhatsApp doesn’t process payments inside the chat. The catalog cart gets its items, the subtotal and a “Pay for my order” button within seconds, and the button opens your store’s checkout with the cart ready. If it mixes two stores, one link per store; sold-out items aren’t sent to checkout, and if the customer doesn’t pay, just one reminder.</p>
            </div>
            <p className="nota">Connected through Meta’s guided signup. Meta bills messages directly to your business; Soulbyte doesn’t resell or mark them up.</p>
            <p>
              <a className="enlace-flecha" href="/whatsapp-business-api/">
                Everything about the WhatsApp Business API <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco">
            <div className="telefono" role="img" aria-label="Illustration of a WhatsApp conversation in Spanish handled by Soulbyte: self-service menu, order status and a cart with the Pagar mi pedido (Pay for my order) button.">
              <div className="chat-cabecera" aria-hidden="true">
                <span className="avatar">YB</span>
                <div>
                  <b>Your brand</b>
                  <small>Business account</small>
                </div>
              </div>
              <div className="chat-cuerpo" aria-hidden="true" lang="es">
                <div className="burbuja entra">
                  Hola, ¿cómo va mi pedido?<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  ¡Hola, Laura! ¿En qué te ayudo?{' '}
                  <div className="opciones">
                    <span>Estado de mi pedido</span>
                    <span>Guía de talla</span>
                    <span>Ver catálogo</span>
                    <span>Hablar con un asesor</span>
                  </div>
                </div>
                <div className="burbuja sale">
                  <b>Pedido #1042</b> · En camino. Llega mañana.<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  <div className="carrito-chat">
                    <b>Tu carrito</b>
                    <div className="linea-item">
                      <span>1 × Producto A</span>
                      <span>$89.00</span>
                    </div>
                    <div className="linea-item">
                      <span>1 × Accesorio</span>
                      <span>$12.00</span>
                    </div>
                    <div className="total">
                      <span>Subtotal</span>
                      <span>$101.00</span>
                    </div>
                  </div>
                  <span className="boton-chat">Pagar mi pedido</span>
                </div>
              </div>
            </div>
            <p className="leyenda">Illustration with sample data: the same flow works in English or Spanish.</p>
          </div>
        </div>
      </section>

      <section id="meta" className="seccion suave">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Meta · Facebook and Instagram</p>
            <h2>Ads measured against real sales and watched every hour.</h2>
            <p className="lead">Built on Meta’s official APIs and connected to the same order and inventory engine. Replies come from rules you set, with no AI, and no automation spends on its own: new campaigns are created paused.</p>
            <ListaCheck
              puntos={[
                { t: 'Every sale attributed.', d: 'Pixel on your store and every paid purchase sent server-side through the Conversions API, with customer data hashed (SHA-256) and the order as the ID so it’s never counted twice.' },
                { t: 'Audiences that update themselves.', d: 'Buyers, carts, WhatsApp contacts and distributors, every day. Anyone who opts out, or replied STOP, is never uploaded.' },
                { t: 'Hourly watch.', d: 'An alert if Meta rejects an ad, a pause when its product sells out and reactivation when it’s back; spend and cost-per-purchase alerts.' },
                { t: 'The real return, every morning.', d: 'Spend and purchases per campaign matched with your store’s paid sales, not just what Meta reports.' },
                { t: 'Facebook Page and Messenger.', d: 'Scheduled posts, comments answered by rules with a private message, self-service in Messenger and click-to-WhatsApp contacts tagged with the ad they came from.' },
              ]}
            />
            <p className="nota">Your Facebook Page and Messenger connect from the dashboard. Measurement, audiences and ad monitoring run today on our own brands’ pixel and ad account; for another business’s, Meta must also approve our app’s ads permissions. The ad account and its billing stay yours.</p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of the daily ads report: spend, purchases and real return per campaign, and an ad paused because its product ran out of stock.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Daily report · Meta</b>
                <span>Yesterday · United States</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Campaign</th>
                    <th className="num">Spend</th>
                    <th className="num">Purchases</th>
                    <th className="num">Real return</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Catalog · repeat buyers</td>
                    <td className="num">$180</td>
                    <td className="num">6</td>
                    <td className="num">
                      <span className="pildora ok">7.4×</span>
                    </td>
                  </tr>
                  <tr>
                    <td>New arrivals</td>
                    <td className="num">$240</td>
                    <td className="num">4</td>
                    <td className="num">
                      <span className="pildora ok">4.1×</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Lookalike 1%</td>
                    <td className="num">$150</td>
                    <td className="num">1</td>
                    <td className="num">
                      <span className="pildora aviso">1.3×</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-pausa" />
                <span>
                  <b>Ad paused:</b> its product ran out of stock. It turns back on when stock returns.
                </span>
              </div>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-escudo" />
                <span>
                  <b>Purchase sent to the Conversions API</b> with the order as the ID. Email and phone hashed.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="social" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Facebook, Instagram and TikTok · official Meta and TikTok APIs</p>
            <h2>Your social accounts post, reply and alert you, by your rules.</h2>
            <p className="lead">In production on the Hit-Air Colombia and Ekivibes pages. Each business writes its own rules and replies in its dashboard, with no AI, and every part has its own switch: anything without a rule goes to your team. The social dashboard works in English and Spanish.</p>
            <ListaCheck
              puntos={[
                { t: 'Your catalog in the feed.', d: 'Scheduled photo or carousel posts of up to ten; when a product arrives or comes back in stock, the post schedules itself.' },
                { t: 'Three networks, one caption.', d: 'Reels and carousels on Facebook, Instagram and TikTok, and stories on Facebook and Instagram: write once and each network gets its version. On Instagram, invite collaborator accounts.' },
                { t: 'Comments answered instantly.', d: 'Price, size, shipping or where to buy, with a private message when a link is needed; words you flag get hidden, and anything unanswered stays visible in your inbox.' },
                { t: 'Self-service in Messenger and Instagram.', d: 'Ice-breaker questions and a menu with buttons: order status, size guide, catalog or a person during your hours.' },
                { t: 'Mentions.', d: 'A thank-you to anyone who mentions your account in their story, and an alert when you’re mentioned in comments or posts.' },
                { t: 'Monday summary.', d: 'Followers, reach, posts and what the assistant answered, by email.' },
              ]}
            />
            <p className="nota">We connect your business’s Facebook Page and Instagram. The Instagram account must be professional and connected to its Page. The accounts and their followers stay yours.</p>
            <p>
              <a className="enlace-flecha" href="/facebook-instagram-tiktok/">
                Everything about Facebook, Instagram and TikTok <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco">
            <div className="publicacion" role="img" aria-label="Illustration of a post with comments in Spanish and English: each question gets an automatic reply in the same language.">
              <div className="publicacion-cabeza" aria-hidden="true">
                <span className="avatar">YB</span>yourbrand
              </div>
              <div className="publicacion-imagen" aria-hidden="true">
                <span>New in the catalog</span>
              </div>
              <div className="comentarios" aria-hidden="true">
                <div lang="es">
                  <b>andres.moto</b> ¿Precio y tallas?
                </div>
                <div className="respuesta" lang="es">
                  <b>yourbrand</b>
                  <span className="marca-auto">Auto</span> ¡Hola! Te escribimos por mensaje directo con el precio y la guía de tallas.
                </div>
                <div>
                  <b>jessica.m</b> Do you ship to Texas?
                </div>
                <div className="respuesta">
                  <b>yourbrand</b>
                  <span className="marca-auto">Auto</span> Yes, anywhere in the U.S. Shipping is calculated at checkout: link in bio.
                </div>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="google" className="seccion suave">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Google · advanced Merchant Center account</p>
            <h2>Your catalog on Google, always up to date.</h2>
            <p className="lead">Each store or brand gets its own Merchant Center sub-account under our advanced account, with prices, sizes and availability sent every day from the engine.</p>
            <ListaCheck
              puntos={[
                { t: 'Merchant Center.', d: 'Your own sub-account, with the catalog synced daily in the same format Meta uses.' },
                { t: 'Business Profile.', d: 'Set up and verified for each brand.' },
                { t: 'Search.', d: 'Search Console and rankings watched by us, with a weekly report.' },
                { t: 'A site built to measure.', d: 'Your own URLs, redirects, sitemap and structured data on your store.' },
              ]}
            />
            <p>
              <a className="enlace-flecha" href="/google-merchant-center/">
                Everything about Google Merchant Center <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of three products on Google with price and availability, and the catalog synced with Merchant Center.">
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
                <small>Last units</small>
              </div>
            </div>
            <div className="estado-feed" aria-hidden="true">
              <span className="icono-mini">
                <Ico n="i-buscar" />
              </span>
              <div>
                <b>Catalog synced with Merchant Center</b>
                <span>Today, 6:00 a.m. · store sub-account</span>
              </div>
              <span className="pildora ok">Up to date</span>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="wholesale" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Wholesale · B2B</p>
            <h2>Your wholesale channel, without spreadsheets.</h2>
            <p className="lead">Retail customers and distributors buy from the same inventory, each at their own price. Distributors see the full catalog with their price list, in the same account and the same order.</p>
            <ListaCheck
              puntos={[
                { t: 'Approved in minutes.', d: 'Approve a distributor in the ERP and they get their price list, an approval email and a welcome series.' },
                { t: 'Quotes that turn into orders.', d: 'An accepted quote becomes a draft order on its own; unanswered ones are flagged at 3, 7 and 14 days.' },
                { t: 'Receivables under control.', d: 'Due dates and credit limits sent to your team every morning.' },
                { t: 'Prices that get verified.', d: 'Prices you approve are published to the store and the wholesale lists, then checked.' },
              ]}
            />
            <p>
              <a className="enlace-flecha" href="/b2b-wholesale-ecommerce/">
                Everything about the B2B wholesale channel <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of a distributor price list next to retail prices, and an accepted quote turned into a draft order.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Price list · Distributor</b>
                <span className="pildora ok">Approved</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th className="num">Retail</th>
                    <th className="num">Distributor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Product A</td>
                    <td className="num">$89.00</td>
                    <td className="num">$66.80</td>
                  </tr>
                  <tr>
                    <td>Product B</td>
                    <td className="num">$125.00</td>
                    <td className="num">$94.00</td>
                  </tr>
                  <tr>
                    <td>Accessory</td>
                    <td className="num">$12.00</td>
                    <td className="num">$8.40</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-documento" />
                <span>
                  <b>Quote Q-118 accepted:</b> a draft order was created for review.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="dropshipping" className="seccion suave">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Dropshipping · social sellers</p>
            <h2>Multi-store for people who sell by trend.</h2>
            <p className="lead">For dropshippers and sellers on WhatsApp, Instagram and TikTok who launch products by trend and need to open and close stores fast. Open one store per product, switch it when the trend changes, and run inventory, orders and WhatsApp from one place.</p>
            <ListaCheck
              puntos={[
                { t: 'Multi-store.', d: 'Several stores on one platform, each with its own domain, brand and catalog. Open and close them with the trend.' },
                { t: 'Central inventory.', d: 'One dashboard for stock across all your stores and warehouses, supplier purchases and movements, with restock reports.' },
                { t: 'Marketplace.', d: 'We build your multi-vendor marketplace or connect your catalog to external marketplaces.' },
                { t: 'Official WhatsApp.', d: 'Order confirmations, shipping updates and cart recovery with the customer’s permission, through the official API.' },
                { t: 'Payments.', d: 'Charges through your business’s own payment processor.' },
                { t: 'Google and TikTok.', d: 'Your catalog in Google Merchant Center, sent every day; your TikTok account connects from the dashboard to post and answer comments.' },
              ]}
            />
            <p className="nota">The marketplace is built on request for each client, on the same engine or by integrating an external platform.</p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of three product stores sharing one inventory, a suggested restock and a WhatsApp order confirmation.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Stores · one inventory</b>
                <span>Today</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Store</th>
                    <th className="num">Units</th>
                    <th className="num">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Store A · Product A</td>
                    <td className="num">320</td>
                    <td className="num">
                      <span className="pildora ok">Active</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Store B · Product B</td>
                    <td className="num">85</td>
                    <td className="num">
                      <span className="pildora ok">Active</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Store C · Product C</td>
                    <td className="num">12</td>
                    <td className="num">
                      <span className="pildora neutra">Closed</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-cajas" />
                <span>
                  <b>Suggested restock · Product B:</b> 300 units, based on its sales velocity and the supplier’s lead time.
                </span>
              </div>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-chat" />
                <span>
                  <b>Order #2051 · Store B:</b> confirmation and shipping update sent on WhatsApp.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="sourcing" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Sourcing & export · from the U.S.</p>
            <h2>Buy from U.S. suppliers. We ship it to any country.</h2>
            <p className="lead">For importers and businesses abroad that buy American products, and for brands that want to sell in Latin America: we purchase from U.S. suppliers, consolidate the cargo in Miami and coordinate the freight to your country. If you sell online, we also set up your store, social media and automations.</p>
            <ListaCheck
              puntos={[
                { t: 'U.S. purchasing.', d: 'We buy from retailers, wholesalers and manufacturers in the U.S., with the invoices and documents your import needs.' },
                { t: 'Consolidation in Miami.', d: 'Your orders arrive at our freight forwarder’s Miami warehouse, where they’re counted, checked and consolidated.' },
                { t: 'Ocean or air freight.', d: 'Less-than-container load (LCL), a full container or air, compared to fit your volume and timeline.' },
                { t: 'Landed cost before you buy.', d: 'What each unit costs delivered in your country: product, freight, insurance, duties and fees.' },
                { t: 'Your sales channel, ready on arrival.', d: 'Store with pre-orders, WhatsApp, social media and automations while the cargo travels.' },
              ]}
            />
            <p>
              <a className="enlace-flecha" href="/sourcing-and-export/">
                Everything about sourcing & export <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of an export order from Miami: purchase done, cargo received, ocean freight in transit and customs documents ready.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Export order · Miami → Cartagena</b>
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
                    <td>Received in Miami</td>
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
                <Ico n="i-avion" />
                <span>
                  <b>Your store is already taking pre-orders:</b> 42 orders with a delivery date. When the cargo arrives, every customer gets a notice.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="store" className="seccion suave">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Online store · self-service</p>
            <h2>Your store answers on its own what customers used to ask you on WhatsApp.</h2>
            <p className="lead">Running since September 26, 2026 on Hit-Air Colombia and Ekivibes: the product page, the cart and the order confirmation handle sizing, sold-out items and order status, and show what other buyers think.</p>
            <ListaCheck
              puntos={[
                { t: 'What’s my size?', d: 'With height and measurements, the product page recommends a size and selects it. If it falls between two, it opens WhatsApp with the measurements already written.' },
                { t: 'Notify me when it’s back.', d: 'If a size sells out, the button says so and the customer leaves their email with their consent: they get a confirmation right away and another email when units are back. If they leave a phone number, your team gets it to follow up.' },
                { t: 'Track my order.', d: 'With the order number and email, customers see payment, shipping and tracking without writing to you. If the details don’t match, the page doesn’t reveal whether the order exists.' },
                { t: 'After the purchase.', d: 'The confirmation keeps your WhatsApp handy with the order number, tracking, instructions and warranty, plus a calendar reminder for the yearly check-up.' },
                { t: 'Verified buyer reviews.', d: '4- and 5-star answers from the post-delivery survey arrive as proposals; only the ones you approve get published, and the rating goes into the product data Google reads.' },
                { t: 'Help chat, no AI.', d: 'A menu on every page: track the order right there, catalog, shipping, payments and warranty, sizing or a person during business hours.' },
                { t: 'Cart to phone.', d: 'Customers send their cart to themselves on WhatsApp and finish buying on another device, with the same items.' },
              ]}
            />
            <div className="destacado">
              <b>Nothing changes in how people buy</b>
              <p>Each piece turns on or off per store in minutes, and none of them changes how the cart, prices, promotions or checkout work. Emails go out with your store’s name and domain.</p>
            </div>
            <p>
              <a className="enlace-flecha" href="https://hitaircolombia.com/co/guia-de-tallas#calcula-tu-talla" hrefLang="es-CO">
                Try it on Hit-Air Colombia (in Spanish) <Ico n="i-flecha" />
              </a>
            </p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of a product page with the recommended size, a back-in-stock waitlist, an order tracked with its number and email, and verified reviews.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Product page · Product A</b>
                <span>Sizes</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th className="num">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>S</td>
                    <td className="num">
                      <span className="pildora ok">Available</span>
                    </td>
                  </tr>
                  <tr>
                    <td>M · recommended</td>
                    <td className="num">
                      <span className="pildora ok">Available</span>
                    </td>
                  </tr>
                  <tr>
                    <td>L</td>
                    <td className="num">
                      <span className="pildora aviso">Sold out · notify me</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-campana" />
                <span>
                  <b>Back in stock:</b> 14 people are waiting for size L. When it arrives, each one gets an email.
                </span>
              </div>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-camion" />
                <span>
                  <b>Order #1045 · On its way:</b> payment approved and carrier tracking, checked with the number and email.
                </span>
              </div>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-check-circulo" />
                <span>
                  <b>4.8 of 5 · 12 verified reviews:</b> “The size was perfect and it arrived in two days.” Verified buyer.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="operations" className="seccion oscura">
        <div className="envoltura">
          <Cabecera eyebrow="Data & operations" titulo="Your operation runs on its own: every day, every week, every month." lead="Orders, customers, inventory and costs in a database your business owns, with encrypted backups. Prices you approve in the ERP are published to the store and verified." />
          <div className="tiempos">
            <div className="tiempo">
              <span className="cuando">
                <Ico n="i-reloj" />
                Every day
              </span>
              <ul>
                <li>Payment reconciliation and sales report.</li>
                <li>Sales-drop alerts and overdue tickets.</li>
                <li>A WhatsApp reminder if a bank transfer doesn’t arrive within 12 hours.</li>
                <li>Backup and service checks; the site is monitored every 5 minutes.</li>
              </ul>
            </div>
            <div className="tiempo">
              <span className="cuando">
                <Ico n="i-calendario" />
                Every week
              </span>
              <ul>
                <li>Suggested reorder by sales velocity, goods in transit and lead time.</li>
                <li>Landed cost and inventory reconciliation.</li>
                <li>Customer segments and Search Console.</li>
                <li>Arrival notice to pre-order buyers.</li>
              </ul>
            </div>
            <div className="tiempo">
              <span className="cuando">
                <Ico n="i-grafico" />
                Every month
              </span>
              <ul>
                <li>Profit and loss statement.</li>
                <li>Win-back of customers after six months.</li>
              </ul>
            </div>
          </div>
          <p className="pie-seccion">No automatic purchase orders: reorders arrive as suggestions and the decision is yours.</p>
        </div>
      </section>

      <section id="services" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="Services · for businesses that don’t sell products" titulo="Sell services? We automate your business too." lead="For law firms, beauty and wellness, contractors and agencies: online booking, a WhatsApp that answers by rules, every contact logged, quotes and payment follow-up, and your social media up to date —clear rules, no AI. Built with the same pieces that already run on Soulbyte, tailored to your trade." />
          <div className="bento">
            <Baldosa icono="i-escudo" titulo="Law firms" texto="Online consultation booking and, tailored to your firm, case intake by form and reminders for pending documents." href="/service-business-automation/#law-firms" mas="Law firms" />
            <Baldosa icono="i-calendario" titulo="Beauty & wellness" texto="Online booking with confirmation and reminders by email or WhatsApp, and a review request after each visit." href="/service-business-automation/#beauty-wellness" mas="Salons, spas and studios" />
            <Baldosa icono="i-camion" titulo="Contractors & home services" texto="Quote and visit requests from your site, work orders with a status link for your client, and quotes approved online." href="/service-business-automation/#contractors" mas="Contractors" />
          </div>
          <div className="hero-acciones centrado acciones-seccion">
            <a className="btn btn-primario" href="/service-business-automation/">
              Automation for services <Ico n="i-flecha" />
            </a>
          </div>
        </div>
      </section>

      <section id="why-soulbyte" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Why Soulbyte" titulo="What a rented store won’t let you do —or charges you an enterprise plan for." lead="Hit-Air Colombia and Ekivibes run on this engine because no rented platform let them work this way: two brands and a wholesale channel in one system, custom rules in the cart and no percentage per sale. The same is available to every business that connects." />
          <Valores
            valores={[
              { icono: 'i-capas', t: 'Multi-brand and wholesale', d: 'One catalog, one inventory and one operation for several stores with their own domains and a wholesale channel, with no subscription per brand and no limit on price lists.' },
              { icono: 'i-carrito', t: 'Your rules in the cart', d: 'Accessories added automatically, installments for retail only, wholesale prices only for signed-in distributors. Built into the engine, no third-party apps.' },
              { icono: 'i-porcentaje', t: 'No commission per sale', d: 'You pay your payment processor’s fee and nothing else.' },
              { icono: 'i-llave', t: 'Your site and your data', d: 'URLs, SEO, database and encrypted backups belong to your business. Open source: you can leave with everything whenever you want.' },
            ]}
          />
          <div className="comparacion">
            <table>
              <caption>The Soulbyte engine compared with a rented store</caption>
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col" className="nuestro">
                    Soulbyte engine
                  </th>
                  <th scope="col">Rented store</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Several brands or stores', 'One engine, one inventory and as many stores with their own domain as you need.', 'One store per brand, each with its own subscription, catalog and inventory.'],
                  ['Wholesale (B2B)', 'Unlimited price lists per customer group; the full catalog in the same order.', 'Up to three price lists; more lists, a dedicated B2B store or deposits require the enterprise plan.'],
                  ['Cart and checkout rules', 'Built into the engine, on request.', 'A closed box; custom checkout logic requires the enterprise plan, from $2,300 a month.'],
                  ['Commission per sale', 'None; only your payment processor’s.', '0.2% to 2% extra per order with an outside payment gateway, on top of the monthly fee.'],
                  ['Data and code', 'A database and an open-source engine owned by your business.', 'Exportable data, but the engine, the cart and the checkout belong to the platform.'],
                ].map(([tema, nuestro, ellos]) => (
                  <tr key={tema}>
                    <th scope="row">{tema}</th>
                    <td className="nuestro" data-col="Soulbyte engine">
                      <span className="con-icono">
                        <Ico n="i-check" />
                        <span>{nuestro}</span>
                      </span>
                    </td>
                    <td className="ellos" data-col="Rented store">
                      {ellos}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nota">“Rented store” column based on Shopify’s public information (Basic, Grow, Advanced and Plus plans; third-party payment gateway fees; native B2B features) checked on September 21, 2026. It may change.</p>
        </div>
      </section>

      <section className="cifras-banda" aria-label="Soulbyte in numbers">
        <div className="envoltura">
          <ul className="cifras">
            <li>
              <b>2 brands</b>
              <span>selling every day on the platform.</span>
            </li>
            <li>
              <b>0%</b>
              <span>commission per sale: you only pay your payment processor.</span>
            </li>
            <li>
              <b>2 languages</b>
              <span>support in English and Spanish.</span>
            </li>
            <li>
              <b>1 engine</b>
              <span>for your store, WhatsApp, social media, Google and wholesale.</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="How it works" titulo="Every new store starts from a base that’s already in production." />
          <Pasos
            pasos={[
              { t: 'Setup', d: 'Your domain, catalog, prices, payments and shipping.' },
              { t: 'Connections', d: 'WhatsApp Business on your own Meta account, pixel and ad account, Google Merchant sub-account, Business Profile and transactional email.' },
              { t: 'Automation', d: 'Order, payment, post-purchase, catalog, wholesale and reporting flows; self-service and forms on WhatsApp; measurement, audiences and monitoring on Meta.' },
              { t: 'Operations', d: 'Soulbyte monitors, backs up and maintains the engine; your business sells.' },
            ]}
          />
          <div className="dos-columnas">
            <Caja
              titulo="Who it’s for"
              items={[
                'Latino-owned businesses that already sell on WhatsApp, Instagram or TikTok and want to automate without changing numbers or handing over their accounts.',
                'Brands and distributors with one or several stores that want one engine and one operation.',
                'Businesses that sell to retail customers and distributors from the same inventory, with their own price and payment rules per channel.',
                'Dropshippers and social sellers who open a store per product and switch it when the trend changes, with one inventory.',
                <>
                  Importers abroad and brands that want to buy in the U.S. and ship to any country: see <a href="/sourcing-and-export/">sourcing & export</a>.
                </>,
                <>
                  <a href="/service-business-automation/">Service businesses</a> —law firms, beauty and wellness, contractors, agencies— that want to automate customer service, follow-up and social media.
                </>,
                'Businesses that would rather own their store and their data than rent them.',
              ]}
            />
            <Caja
              fase
              titulo="Where we are"
              items={[
                <>
                  <b>In production.</b> Two brands selling every day with orders, payments, WhatsApp Business and Google Merchant Center; since September 22, 2026, also Meta measurement, audiences and ad monitoring, and Instagram.
                </>,
                <>
                  <b>Opening now.</b> Other businesses connect their WhatsApp Business from the dashboard —through Meta’s signup, which opens right there— along with their Facebook Page and Instagram, and get Merchant Center sub-accounts per store. Meta ads for other businesses once Meta approves those permissions.
                </>,
                <>
                  <b>Want to be among the first?</b> <a href={EMPEZAR}>Get started</a> and we’ll contact you to complete the setup.
                </>,
              ]}
            />
          </div>
        </div>
      </section>

      <Preguntas titulo="What people ask us before connecting." preguntas={PREGUNTAS} />

      <Cta titulo="Tell us how you sell today and we’ll reply within one business day." texto="Guided signup with Meta, nothing to install. We do the rest of the setup with you, in English or Spanish." primario={{ texto: 'Get started', href: EMPEZAR }} secundario={{ texto: 'Email us', href: VENTAS }} />
    </>
  );
}
