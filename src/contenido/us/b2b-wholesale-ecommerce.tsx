import { Baldosa, Cabecera, Confianza, Cta, Ico, Leyenda, ListaCheck, Pasos, Preguntas } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/b2b-wholesale-ecommerce/. */
export const metadatos = {
  titulo: 'B2B wholesale e-commerce with a price for each distributor — Soulbyte',
  descripcion: 'A wholesale channel in your own store: distributor accounts with their price list, quotes that turn into orders, and Net 15, 30 or 60 terms with credit limits. No commission per sale.',
  ogTitulo: 'B2B wholesale e-commerce on your own store — Soulbyte',
  ogDescripcion: 'Each distributor signs in and sees their price. Your team approves, quotes and tracks receivables from a light ERP, and reminders go out on their own.',
  ruta: '/b2b-wholesale-ecommerce/',
};

const VENTAS_B2B = 'mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20B2B%20wholesale%20channel';

export const jsonld: unknown[] = [
  jsonLdMigas('B2B wholesale e-commerce', '/b2b-wholesale-ecommerce/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'B2B wholesale e-commerce',
    serviceType: 'Wholesale channel on the business’s own online store',
    url: 'https://us.soulbyte.app/b2b-wholesale-ecommerce/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    description: 'Distributor accounts with their own price list on the same store and inventory as retail, quotes with follow-up that turn into draft orders, payment terms and credit limits per customer with daily due-date alerts, and prices published and verified from a light ERP.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'What is B2B e-commerce?', r: 'An online store for selling to other businesses —distributors, stores or resellers— that buy in volume, with prices, terms and credit different from retail.' },
  { p: 'Do I need a separate store for my distributors?', r: 'No. The wholesale channel works on the same store and inventory as your retail sales: the distributor signs in with their account and sees their price list on every product.' },
  { p: 'What if I sell on another platform today?', r: 'The wholesale channel runs on the Soulbyte engine, where prices, accounts and orders live. If you sell on another platform today, we review with you how to move your catalog and customers to your own store on that engine.' },
  { p: 'Can the public see or use wholesale prices?', r: 'No. The wholesale price only applies when an approved account is signed in. If someone types a distributor’s email without signing in, the store asks them to sign in before continuing.' },
  { p: 'Can I give my distributors credit?', r: 'Yes. Each customer has their own terms —prepayment, payment on order, or Net 15, 30 or 60— and a credit limit. Orders on terms go into receivables, and every morning you get what’s due and who’s over their limit. Your business grants the credit; Soulbyte doesn’t finance or collect for you.' },
  { p: 'Can I have several price lists?', r: 'Yes, with no limit: one per brand or per customer group. Each distributor is assigned to a list when approved, and prices are published and verified from the ERP.' },
  { p: 'Does it connect to the ERP I already have?', r: 'The channel works with Soulbyte’s light ERP, a database your business owns. If you already use another ERP, we review with you how to bring in products, prices and customers through an API or a file.' },
  { p: 'How much does it cost?', r: 'Soulbyte doesn’t charge a percentage per sale: you pay your payment processor’s fee. Setup and operation are quoted based on your channels; email us at hola@soulbyte.app.' },
];

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#how-it-works">
              <span className="punto" aria-hidden="true"></span>Wholesale channel · in production at Hit-Air Colombia and Ekivibes
            </a>
            <h1>
              B2B wholesale e-commerce, <em>with each distributor’s price</em>.
            </h1>
            <p className="lead">Soulbyte sets up your wholesale channel on your own store, on the same inventory as your retail sales. Each distributor signs in with their account and sees their price list; your team approves, quotes and tracks receivables from a light ERP, and reminders go out on their own. That’s how the Hit-Air Colombia and Ekivibes wholesale channel runs today.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href={VENTAS_B2B}>
                Talk to sales <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="#how-it-works">
                How it works
              </a>
            </div>
            <Confianza items={['Wholesale prices only when signed in', 'Unlimited price lists', 'No commission per sale']} />
          </div>
          <div className="marco marco-hero" role="img" aria-label="Illustration with sample data of the store as a signed-in distributor sees it: retail price and their price for each product.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Your store · distributor view</b>
                <span className="pildora ok">Signed in</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th className="num">Retail</th>
                    <th className="num">Your price</th>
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
                <Ico n="i-usuario" />
                <span>
                  <b>Distributor A approved:</b> price list “Distributors”, Net 30 terms and a $8,000 credit limit.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="what-it-does" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What it does" titulo="What lives in spreadsheets, emails and chats today, in one system." lead="Prices, distributors, quotes and receivables come from Soulbyte’s light ERP —a database your business owns, with encrypted backups— and show up in your store on their own." />
          <div className="bento">
            <Baldosa icono="i-usuario" titulo="One account per distributor" texto="They sign in to your store and see their price on every product. Without signing in, nobody sees or pays the wholesale price." />
            <Baldosa icono="i-porcentaje" titulo="Price lists per group" texto="One list per brand or customer group, with no limit on lists. The public still sees its own price." />
            <Baldosa icono="i-documento" titulo="Quotes that turn into orders" texto="With a discount per line or on the total and an expiration date. Once accepted, it becomes a draft order in your store with the negotiated prices." />
            <Baldosa icono="i-reloj" titulo="Quote follow-up" texto="Unanswered quotes reach you at 3, 7 and 14 days, with expired ones flagged." />
            <Baldosa icono="i-escudo" titulo="Terms and credit per customer" texto="Prepayment, payment on order or Net 15, 30 or 60, with a credit limit per customer and due dates every morning." />
            <Baldosa icono="i-check-circulo" titulo="Prices that get verified" texto="Mark new prices in the ERP and every 15 minutes they’re published to the store and the wholesale lists; then each one is checked." />
            <Baldosa clase="completa oscura" icono="i-cajas" titulo="One inventory for both channels" texto="Retail customers and distributors buy from the same inventory, each at their own price. Orders, customers and history from both channels live on the same engine." />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="How it works" titulo="From a yes in the ERP to their first order." lead="This is how a distributor is onboarded. Your team approves; the rest happens on its own." />
          <Pasos
            pasos={[
              { t: 'Approve them in the ERP', d: 'Mark the distributor as approved and choose their price list, payment terms and credit limit.' },
              { t: 'Active in minutes', d: 'They join their list and get an email with their terms. If they don’t have an account yet, they’re asked to create one with the same email, and it activates on its own.' },
              { t: 'They buy in your store', d: 'They sign in, see their price on every product and pay with your store’s payment methods.' },
              { t: 'Their welcome series', d: 'On day three, how to place their first order; on day ten, the terms and the material to sell your brand.' },
            ]}
          />
        </div>
      </section>

      <section id="quotes" className="seccion suave">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Quotes</p>
            <h2>Quotes that don’t get lost in email.</h2>
            <p className="lead">For large, special or institutional orders. You quote in the ERP and the system does the follow-up and the order.</p>
            <ListaCheck
              puntos={[
                { t: 'Tailored to each deal.', d: 'A discount per line or on the total, and an expiration date.' },
                { t: 'Follow-up at 3, 7 and 14 days.', d: 'Quotes still sent or under negotiation reach you by email, with their expiration in view.' },
                { t: 'Accepted means ordered.', d: 'Within minutes there’s a draft order in your store with the negotiated prices, and you get an alert.' },
                { t: 'You confirm the payment.', d: 'The draft is confirmed once you agree on payment; if the customer has terms, it goes into receivables.' },
              ]}
            />
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of an accepted quote with three products and the draft order created in the store.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Quote Q-118 · Distributor A</b>
                <span className="pildora ok">Accepted</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th className="num">Qty</th>
                    <th className="num">Net price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Product A</td>
                    <td className="num">12</td>
                    <td className="num">$63.46</td>
                  </tr>
                  <tr>
                    <td>Product B</td>
                    <td className="num">6</td>
                    <td className="num">$89.30</td>
                  </tr>
                  <tr>
                    <td>Accessory</td>
                    <td className="num">24</td>
                    <td className="num">$8.40</td>
                  </tr>
                  <tr>
                    <td>
                      <b>Total</b>
                    </td>
                    <td className="num"></td>
                    <td className="num">
                      <b>$1,498.92</b>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-carrito" />
                <span>
                  <b>Draft order #1187</b> created in the store with the quote’s prices.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="receivables" className="seccion">
        <div className="envoltura division invertida">
          <div className="division-texto">
            <p className="eyebrow">Receivables</p>
            <h2>Terms and credit limits per customer, reviewed every morning.</h2>
            <p className="lead">Each distributor has their own terms. Orders on terms go into receivables, and your team only gets what needs attention.</p>
            <ListaCheck
              puntos={[
                { t: 'Terms per customer.', d: 'Prepayment, payment on order or Net 15, 30 or 60, plus a credit limit.' },
                { t: 'Due dates on time.', d: 'What’s due in 3 days, what’s due today and what’s overdue, every week until it’s paid.' },
                { t: 'Limits in view.', d: 'Customers whose balance is over their limit show up separately.' },
                { t: 'No double entry.', d: 'When you record the payment in the store, the order leaves the list.' },
              ]}
            />
            <p className="nota">Your business grants the credit: Soulbyte doesn’t finance or collect on your behalf.</p>
          </div>
          <div className="marco" role="img" aria-label="Illustration with sample data of wholesale receivables: orders due in 3 days, due today and overdue, and a customer over their credit limit.">
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="tarjeta-ui-cabecera">
                <b>Wholesale receivables · today</b>
                <span className="pildora aviso">3 alerts</span>
              </div>
              <table className="tabla-ui">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th className="num">Amount</th>
                    <th className="num">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#1204 · Distributor A</td>
                    <td className="num">$3,560</td>
                    <td className="num">
                      <span className="pildora neutra">Due in 3 days</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#1188 · Store B</td>
                    <td className="num">$1,890</td>
                    <td className="num">
                      <span className="pildora aviso">Due today</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#1150 · Shop C</td>
                    <td className="num">$2,240</td>
                    <td className="num">
                      <span className="pildora aviso">7 days overdue</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="tarjeta-ui" aria-hidden="true">
              <div className="alerta-ui">
                <Ico n="i-escudo" />
                <span>
                  <b>Over limit:</b> Distributor A, balance of $9,100 with an $8,000 credit limit.
                </span>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="before-after" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="Before and after" titulo="Spreadsheets and chat versus a B2B channel." lead="What changes when your distributors buy in your store and your team works from one system." />
          <div className="comparacion">
            <table>
              <caption>Wholesale with spreadsheets and chat compared with the B2B channel on Soulbyte</caption>
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col">Spreadsheets, email and chat</th>
                  <th scope="col" className="nuestro">
                    B2B channel on Soulbyte
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Prices', 'A PDF or Excel list that goes out of date.', 'Each distributor sees their price when they sign in, published from the ERP and verified.'],
                  ['Orders', 'They arrive by chat or email and someone types them in.', 'The distributor orders in your store; an accepted quote becomes a draft order.'],
                  ['Inventory', 'Confirmed by hand with the warehouse.', 'The same inventory the store uses.'],
                  ['Quotes', 'Follow-up depends on someone’s memory.', 'Alerts at 3, 7 and 14 days, with expiration in view.'],
                  ['Receivables', 'A spreadsheet reviewed when there’s time.', 'Due dates and customers over their limit, every morning.'],
                  ['Access to prices', 'The list circulates by chat and can reach anyone.', 'The wholesale price requires an approved account to be signed in.'],
                ].map(([tema, antes, ahora]) => (
                  <tr key={tema}>
                    <th scope="row">{tema}</th>
                    <td className="ellos" data-col="Spreadsheets, email and chat">
                      {antes}
                    </td>
                    <td className="nuestro" data-col="B2B channel on Soulbyte">
                      <span className="con-icono">
                        <Ico n="i-check" />
                        <span>{ahora}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nota">
            Comparing it with a rented store? See <a href="/#why-soulbyte">why Soulbyte</a>.
          </p>
        </div>
      </section>

      <section id="getting-started" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Getting started" titulo="Your wholesale channel, in three steps." />
          <Pasos
            tres
            pasos={[
              { t: 'Catalog and lists', d: 'We load your products into the ERP with the retail price and each wholesale list’s price.' },
              { t: 'Distributors', d: 'We register your distributors with their terms and credit limits, and from then on your team approves new ones.' },
              { t: 'Go live', d: 'We activate the accounts, the quote alerts and receivables. Your team works from the ERP.' },
            ]}
          />
        </div>
      </section>

      <Preguntas titulo="About the wholesale channel." preguntas={PREGUNTAS} suave />

      <Cta titulo="Build your wholesale channel on your own store." texto="Tell us how you sell to your distributors today and we’ll send a proposal with your lists and terms." primario={{ texto: 'Talk to sales', href: VENTAS_B2B }} secundario={{ texto: 'Get started', href: '/get-started/' }} />
    </>
  );
}
