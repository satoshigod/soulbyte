import { Baldosa, Cabecera, Confianza, Cta, EMPEZAR, Ico, Leyenda, Pasos, Preguntas, VENTAS } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/whatsapp-business-api/. */
export const metadatos = {
  titulo: 'WhatsApp Business API for online stores in the U.S. — Soulbyte',
  descripcion: 'Connect your number to the official WhatsApp Business API: self-service menu, catalog in the chat, a cart that’s paid in your store and order updates. In English or Spanish.',
  ogTitulo: 'WhatsApp Business API for online stores — Soulbyte',
  ogDescripcion: 'Self-service, catalog in the chat, a cart that’s paid in your store and updates on every order, on your own number. Menus in English, Spanish or both.',
  ruta: '/whatsapp-business-api/',
};

export const jsonld: unknown[] = [
  jsonLdMigas('WhatsApp Business API', '/whatsapp-business-api/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'WhatsApp Business API for online stores',
    serviceType: 'WhatsApp Business Platform setup and automation',
    url: 'https://us.soulbyte.app/whatsapp-business-api/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    availableLanguage: ['en', 'es'],
    description: 'Connection of the business’s own number to Meta’s official WhatsApp Business API, with a self-service menu, the catalog in the chat, carts turned into a checkout link of the store, WhatsApp Flows forms and order notifications.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'What is the WhatsApp Business API?', r: 'It’s Meta’s official way for a business to connect its WhatsApp number to its systems: reply automatically, send updates with approved templates and receive messages in its own operation. It connects through a technology provider, such as Soulbyte.' },
  { p: 'Can I use the number I already have?', r: 'Yes, as long as it can receive a text or a call to verify it. If that number is on the WhatsApp or WhatsApp Business app today, we review with you how to move it without losing touch with your customers.' },
  { p: 'How much does it cost?', r: 'Meta bills your business for template messages by category, with the payment method on your account; replies within 24 hours of the customer’s last message are free. Soulbyte’s setup and operation are quoted based on your channels: email us at hola@soulbyte.app.' },
  { p: 'Can customers pay inside WhatsApp?', r: 'In the U.S., WhatsApp doesn’t process payments in the chat. That’s why the bot replies with the order, the subtotal and a “Pay for my order” button that opens your store’s checkout with the cart ready.' },
  { p: 'Can my team keep answering?', r: 'Yes. The bot handles the repetitive questions and hands off to a person when the customer asks or the question isn’t routine. If someone on your team replied in the last 24 hours, the bot stays out.' },
  { p: 'Can the menus be in English and Spanish?', r: 'Yes. Menus and automatic replies use the text you write, in English, Spanish or both. Order updates are templates that Meta approves in the language they’re written in; ours run in Spanish today, so if your customers need English, tell us before setup.' },
  { p: 'Do you use AI to reply?', r: 'No. Replies come from rules you define and from your store’s data —orders, inventory and catalog— so nothing gets made up.' },
  { p: 'Do I need my store on Soulbyte?', r: 'No. If you already have a store, we connect order updates and your catalog to what you use today, as long as it exposes orders and products through an API or a file. If you don’t have a store, we deploy one on our engine.' },
];

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#how-it-connects">
              <span className="punto" aria-hidden="true"></span>WhatsApp Business Platform · Meta’s official API
            </a>
            <h1>
              WhatsApp Business API for online stores, <em>ready on your number</em>.
            </h1>
            <p className="lead">Soulbyte connects your business number to Meta’s official API and leaves it selling and serving on its own: a self-service menu, your catalog in the chat, a cart that’s paid in your store and updates on every order. It runs today on the Hit-Air Colombia and Ekivibes numbers.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href={EMPEZAR}>
                Get started <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20WhatsApp%20Business%20API">
                Talk to sales
              </a>
            </div>
            <Confianza items={['Your number, your account and your templates', 'Meta bills you directly, no markup', 'Menus in English, Spanish or both']} />
          </div>
          <div className="marco marco-hero">
            <div className="telefono" role="img" aria-label="Illustration of a WhatsApp conversation handled by Soulbyte: self-service menu, order status and a cart with the Pay for my order button.">
              <div className="chat-cabecera" aria-hidden="true">
                <span className="avatar">YB</span>
                <div>
                  <b>Your brand</b>
                  <small>Business account</small>
                </div>
              </div>
              <div className="chat-cuerpo" aria-hidden="true">
                <div className="burbuja entra">
                  Hi, where’s my order?<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  Hi, Laura! How can I help?{' '}
                  <div className="opciones">
                    <span>Order status</span>
                    <span>Size guide</span>
                    <span>See catalog</span>
                    <span>Talk to a person</span>
                  </div>
                </div>
                <div className="burbuja sale">
                  <b>Order #1042</b> · On its way. Arrives tomorrow.<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  <div className="carrito-chat">
                    <b>Your cart</b>
                    <div className="linea-item">
                      <span>1 × Product A</span>
                      <span>$89.00</span>
                    </div>
                    <div className="linea-item">
                      <span>1 × Accessory</span>
                      <span>$12.00</span>
                    </div>
                    <div className="total">
                      <span>Subtotal</span>
                      <span>$101.00</span>
                    </div>
                  </div>
                  <span className="boton-chat">Pay for my order</span>
                </div>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="what-it-does" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What it does on your number" titulo="The repetitive stuff handles itself. What matters reaches your team." lead="Everything comes from your store’s data —orders, inventory, prices and customers— and from rules you define. No AI: nothing gets made up." />
          <div className="bento">
            <Baldosa icono="i-menu" titulo="Self-service menu" texto="Order status checked live in your store, size guide, catalog, warranty or talk to a person." />
            <Baldosa icono="i-tienda" titulo="Catalog in the chat" texto="Your products synced every hour from your store, with real prices and availability and an “Add to cart” button." />
            <Baldosa icono="i-carrito" titulo="From cart to checkout" texto="The cart a customer builds in the chat becomes a cart in your store with a “Pay for my order” button. Sold-out items aren’t sent to checkout." />
            <Baldosa icono="i-documento" titulo="WhatsApp Flows" texto="Forms inside the chat: a size guide with the customer’s measurements and a survey after delivery. A low rating opens a ticket." />
            <Baldosa icono="i-campana" titulo="Updates on every order" texto="Confirmation, payment, shipping and delivery; a check-in at 2 days, a review request at 10 and a replacement reminder at 12 months. Abandoned carts only with permission." />
            <Baldosa icono="i-llave" titulo="Verification codes" texto="Six digits that expire in ten minutes, with send and attempt limits, to verify a customer’s number." />
            <Baldosa clase="completa oscura" icono="i-usuarios" titulo="Your team comes first" texto="The bot hands off to a person when the customer asks or the question isn’t routine. If someone on your team replied in the last 24 hours, it stays out. STOP is honored and every message is logged. If your team replies from the dashboard after 24 hours, the message goes out as an approved template, as Meta requires." />
          </div>
        </div>
      </section>

      <section id="checkout" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="From cart to checkout" titulo="In the U.S., WhatsApp doesn’t charge inside the chat. Your store does." lead="So the catalog cart ends in your store’s checkout, with your store’s payment methods." />
          <Pasos
            pasos={[
              { t: 'The customer builds a cart', d: 'They pick products from the catalog inside the chat and send the order request.' },
              { t: 'Gets the order in seconds', d: 'Items, subtotal and the “Pay for my order” button, with your store’s prices and inventory.' },
              { t: 'Pays in your store', d: 'The button opens checkout with the cart ready. If the cart mixes two stores, one link per store.' },
              { t: 'Just one reminder', d: 'If they don’t pay, they get one reminder in the same conversation, during your hours. Nothing more.' },
            ]}
          />
        </div>
      </section>

      <section id="costs" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="Costs" titulo="Meta bills messages to your business. We don’t touch them." />
          <div className="dos-columnas">
            <div className="caja">
              <h3>What Meta charges</h3>
              <ul>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>A fee per template message by category —marketing, utility or authentication— charged to the payment method on your WhatsApp Business account.</span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>Replies within 24 hours of the customer’s last message are free, and so are utility templates sent within that window.</span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>If the customer comes from a click-to-WhatsApp ad or your Facebook Page button, all messages are free for 72 hours from your reply.</span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    Rates by country in <a href="https://developers.facebook.com/docs/whatsapp/pricing/">Meta’s official pricing documentation</a>.
                  </span>
                </li>
              </ul>
            </div>
            <div className="caja estado-fase">
              <h3>What doesn’t change</h3>
              <ul>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>Your account stays yours.</b> The number, the account and the templates stay in your business portfolio at Meta. Remove our access anytime from Meta Business Suite.
                  </span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>No middleman.</b> Soulbyte doesn’t resell or mark up WhatsApp messages.
                  </span>
                </li>
                <li>
                  <Ico n="i-check-circulo" />
                  <span>
                    <b>WhatsApp Business permissions only.</b> Management and messaging; we don’t ask for access to your profile, friends or posts.
                  </span>
                </li>
              </ul>
              <p>
                How much do Soulbyte’s setup and operation cost? Email us at <a href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20WhatsApp%20Business%20API">hola@soulbyte.app</a> and we’ll send a proposal based on your channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="app-or-api" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="App or API" titulo="When should you move from the WhatsApp Business app to the API?" lead="When orders no longer fit on one phone: the app is for answering by hand; the API connects WhatsApp to your store and your operation." />
          <div className="comparacion">
            <table>
              <caption>The WhatsApp Business app compared with the API through Soulbyte</caption>
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col">WhatsApp Business app</th>
                  <th scope="col" className="nuestro">
                    API with Soulbyte
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Replies', 'By hand, from the phone.', 'Menu, order status and catalog handled automatically; your team when needed.'],
                  ['Order updates', 'Written one by one.', 'Meta-approved templates that go out on their own with each order status.'],
                  ['Catalog', 'Uploaded and updated by hand.', 'Synced every hour with the store: real prices and availability.'],
                  ['Checkout', 'You send the payment link by hand.', 'The chat cart becomes a store cart with a payment button.'],
                  ['Store and data', 'No connection to the store.', 'Orders, inventory and customers on the same engine; every message logged.'],
                  ['Cost with Meta', 'Free.', 'Template messages by category; replies within 24 hours are free.'],
                ].map(([tema, app, api]) => (
                  <tr key={tema}>
                    <th scope="row">{tema}</th>
                    <td className="ellos" data-col="WhatsApp Business app">
                      {app}
                    </td>
                    <td className="nuestro" data-col="API with Soulbyte">
                      <span className="con-icono">
                        <Ico n="i-check" />
                        <span>{api}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="how-it-connects" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="How it connects" titulo="Three steps, with Meta’s guided signup." />
          <Pasos
            tres
            pasos={[
              { t: 'Your details', d: 'Tell us your business name and contact on the get-started page, and we send you the link to Meta’s guided signup.' },
              { t: 'Signup with Meta', d: 'On Meta’s page for Soulbyte you choose or create your business portfolio and WhatsApp Business account, and verify the number by text or call.' },
              { t: 'Setup', d: 'We contact you within one business day, register the number on the API and submit your templates for Meta’s review. Once approved, order updates start going out.' },
            ]}
          />
          <div className="hero-acciones centrado">
            <a className="btn btn-primario" href={EMPEZAR}>
              Get started <Ico n="i-flecha" />
            </a>
          </div>
        </div>
      </section>

      <Preguntas titulo="About the WhatsApp Business API." preguntas={PREGUNTAS} />

      <Cta titulo="Connect your WhatsApp Business and we’ll contact you within one business day." texto="Guided signup with Meta, nothing to install. We do the rest of the setup with you, in English or Spanish." primario={{ texto: 'Get started', href: EMPEZAR }} secundario={{ texto: 'Email us', href: VENTAS }} />
    </>
  );
}
