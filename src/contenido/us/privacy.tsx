import { DIRECCION_US, jsonLdMigas, US } from '@/marca/us/seo';

/**
 * Contenido de us.soulbyte.app/privacy/: política de privacidad de Soulbyte LLC para el sitio y los servicios en EE. UU.
 * Revisada el 4-dic-2026 contra las de servicios parecidos (Calendly, HighLevel, Jobber, WATI, respond.io, MyUS) y contra
 * lo que de verdad hace la plataforma: plazos de borrado (avisos y mensajes de Meta a los 30 días, fotos a los 2 días),
 * respaldos cifrados (7 diarios y 12 mensuales), tokens cifrados, STOP o BAJA en WhatsApp y respuestas por reglas, sin IA.
 * Si cambia algo de eso en la plataforma, se cambia aquí. Como en la de soulbyte.app, aquí sí se nombran los encargados
 * del tratamiento; no se nombra la razón social de Colombia.
 */
export const metadatos = {
  titulo: 'Privacy policy — Soulbyte',
  descripcion: 'How Soulbyte LLC collects, uses, shares and protects information on us.soulbyte.app and in the Soulbyte platform, how long we keep it and how to access or delete it.',
  ogTitulo: 'Privacy policy — Soulbyte',
  ogDescripcion: 'What Soulbyte LLC collects, why, who we share it with, how long we keep it and how to access or delete it.',
  ruta: '/privacy/',
};

export const jsonld: unknown[] = [jsonLdMigas('Privacy policy', '/privacy/')];

const CORREO = <a href={`mailto:${US.correo}`}>{US.correo}</a>;

export function Contenido() {
  return (
    <div className="envoltura">
      <article className="legal">
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy</h1>
        <p className="vigencia">
          Last updated December 4, 2026. Soulbyte LLC, {DIRECCION_US}. Email: {CORREO}.
        </p>
        <p>
          This policy explains what information Soulbyte LLC (“Soulbyte”, “we”) collects through us.soulbyte.app, through the Soulbyte dashboard at app.soulbyte.app when it’s used by businesses that work with us, and through the services we provide in the United States: online stores, WhatsApp Business, social media, Google and booking automation, and U.S. sourcing and export. It also explains what we do with that information, who we share it with, how long we keep it and the choices you have.
        </p>

        <h2 id="short-version">The short version</h2>
        <ul>
          <li>We don’t sell personal information, and we don’t use our clients’ data for our own advertising or anyone else’s.</li>
          <li>For the customers of businesses that use Soulbyte, the business decides. We handle that information only to run the features the business turns on.</li>
          <li>The Soulbyte platform doesn’t use AI: automated replies follow rules each business writes, and we don’t use anyone’s information to train AI models.</li>
          <li>WhatsApp promotions go only to people who agreed to receive them, and anyone can stop our WhatsApp messages by replying STOP or BAJA.</li>
          <li>You can ask to see, correct, export or delete your information by writing to {CORREO}, in English or Spanish.</li>
        </ul>

        <h2 id="who-we-are">Who we are and our two roles</h2>
        <p>
          Soulbyte LLC provides e-commerce and automation software and services to businesses in the United States, and buys products from U.S. suppliers and ships them to buyers in other countries. Our affiliated company in Colombia operates the Soulbyte platform and supports our clients; it handles information for us under the commitments in this policy.
        </p>
        <ul>
          <li>
            <b>When we decide how information is used,</b> we’re responsible for it under this policy. That covers visitors to this site, people who contact us, our clients and the team members who use the dashboard, and our sourcing and export customers.
          </li>
          <li>
            <b>When a business uses Soulbyte to serve its own customers,</b> through its WhatsApp chats, bookings, orders, comments and messages, that business decides what to collect and why, and its own privacy policy applies. We act as its service provider: we process that information only on its instructions and to provide our services. If you’re a customer of one of those businesses, contact the business to exercise your rights. If you write to us instead, we’ll pass your request on and help the business answer it.
          </li>
        </ul>

        <h2 id="information-we-collect">Information we collect</h2>
        <ul>
          <li>
            <b>What you give us.</b> When you fill out a form on this site: your name, business name, mobile number, email, preferred language, what you’re interested in, your message and whether you agree to be contacted on WhatsApp. When you open an account: your name, email, password and role. For sourcing and export orders: contact and company details, the products, quantities and suppliers involved, delivery addresses, and the shipping, customs and tax ID details each shipment requires. When you pay us: invoice and payment records.
          </li>
          <li>
            <b>Automatically, on this site and in the dashboard.</b> Your IP address, browser and device, the pages you view, the page and campaign that brought you (such as UTM parameters or ad click IDs) and actions such as sending a form, partly through the Meta Pixel and Google Analytics (see “Cookies and measurement”). In the dashboard we also record sign-ins and changes to keep accounts secure.
          </li>
          <li>
            <b>From the accounts a business connects.</b> When a business connects its WhatsApp Business number, Facebook Pages, Instagram account, TikTok account, Google Merchant Center sub-account, Mercado Libre account or its own online store and inventory, we receive the identifiers, profile details and statistics of those accounts, the access tokens each platform issues and the information the features the business uses need.
          </li>
          <li>
            <b>About the customers of businesses that use Soulbyte, on their behalf.</b> Depending on the features each business turns on: name, phone number and email; the WhatsApp, Messenger and Instagram messages and the public comments and mentions exchanged with the business, including the ad someone came from; usernames on Instagram, TikTok and Mercado Libre; bookings, services and notes; orders, carts, order status and tracking; questions and sales on Mercado Libre; survey ratings and comments; and the consents each person gave (to the processing of their data, to WhatsApp messages and to promotions) with their dates. Health details and photos are recorded only when the person gives the business express permission for sensitive information.
          </li>
          <li>
            <b>For a business’s own Meta ads.</b> When a business turns on Meta measurement on its online store, the store sends browsing and purchase events to that business’s own Meta ad account, with email, phone, name, city, ZIP code and customer ID hashed with SHA-256 before they leave. Its custom audiences (buyers, abandoned carts, WhatsApp contacts and distributors) are hashed the same way and go only to its own ad account; people who asked not to be included or replied STOP are never sent and are removed from existing audiences.
          </li>
        </ul>

        <h2 id="how-we-use-it">How we use information</h2>
        <ul>
          <li>To answer your questions, prepare quotes and proposals, open and support your account, and provide the services you contract.</li>
          <li>To run, on each business’s instructions, the features it turns on: order and booking notifications, confirmations and reminders, rule-based replies on WhatsApp, Messenger, Instagram and TikTok, alerts to its team, scheduled posts, product catalogs on Google and Mercado Libre, weekly summaries and reports.</li>
          <li>To measure the sales a business’s Meta ads generate and keep its custom audiences up to date, only in that business’s own ad account.</li>
          <li>To buy, receive, consolidate and ship goods for sourcing and export orders, and prepare their commercial, shipping and customs documents.</li>
          <li>To understand, in aggregate, how people find and use this site, and to measure and improve our own advertising.</li>
          <li>To bill, collect payments and keep accounting and tax records.</li>
          <li>To keep our services secure, prevent fraud and abuse, fix problems and comply with the law.</li>
        </ul>
        <p>We don’t combine one business’s data with another’s, and we don’t use our clients’ customer data for our own marketing.</p>

        <h2 id="messages">Messages we send</h2>
        <ul>
          <li>
            <b>WhatsApp.</b> We, and the businesses that use Soulbyte, send WhatsApp messages about requests, orders and bookings to people who started the conversation or gave their number for it. Promotions go only to people who agreed to receive them. Reply STOP or BAJA at any time and we stop writing to you on that channel; write “hola” if you change your mind.
          </li>
          <li>
            <b>Email.</b> We send the emails you need about your account, your requests and our services. Any marketing email from us includes a way to unsubscribe, and you can also reply asking us to stop.
          </li>
          <li>
            <b>Your number stays with us.</b> We don’t sell or share mobile numbers or messaging consent with third parties for their own marketing.
          </li>
        </ul>

        <h2 id="no-ai">Rules, not AI</h2>
        <p>
          The Soulbyte platform doesn’t use artificial intelligence. Automated replies, chat menus and the way a post is adjusted for each social network follow fixed rules that each business sets up. We don’t use our clients’ information or their customers’ information to train AI models.
        </p>

        <h2 id="platform-data">Information from Meta, TikTok, Google and Mercado Libre</h2>
        <p>
          When a business connects one of these platforms, we use what we receive only to provide the features that business turned on. We don’t sell it, we don’t use it for advertising other than in the business’s own ad accounts, and we don’t combine it across businesses. Access tokens are never sent to the browser, and the ones we store are encrypted. When a business disconnects a TikTok or Mercado Libre account, we delete its access tokens; when it disconnects a Facebook Page or Instagram account, we delete the comments and messages copied from it.
        </p>

        <h2 id="sharing">Who we share it with</h2>
        <ul>
          <li>
            <b>Service providers</b> that host, deliver or support our services under terms that limit how they use information: Railway (hosting and databases in the United States); GitHub (stores our encrypted backups, which it can’t read); Cloudflare (domain names and email forwarding); Resend (sending transactional email); Google (email, Google Analytics and Merchant Center); Meta Platforms (WhatsApp Business messaging, the Meta Pixel and the Conversions API); and the banks and payment processors that handle payments to us.
          </li>
          <li>
            <b>Platforms a business connects.</b> WhatsApp, Facebook, Messenger, Instagram, TikTok, Google Merchant Center and Mercado Libre receive the messages, replies, posts, catalogs and listings the business sends through Soulbyte, and handle them under their own privacy policies.
          </li>
          <li>
            <b>Our affiliated company in Colombia,</b> which operates the platform and supports our clients.
          </li>
          <li>
            <b>Sourcing and export partners:</b> the suppliers we buy from, the freight forwarders, carriers, warehouses and customs brokers involved in each shipment, and customs and export authorities in the United States and in the destination country when the law requires a filing.
          </li>
          <li>
            <b>For legal reasons:</b> when the law, a court order or a government request requires it, or to protect the rights, property or safety of our clients, their customers, the public or Soulbyte.
          </li>
          <li>
            <b>In a business transfer:</b> if Soulbyte is involved in a merger, acquisition or sale of assets, information may pass to the new owner, who must keep honoring this policy.
          </li>
          <li>
            <b>With your consent</b> or at your direction.
          </li>
        </ul>

        <h2 id="cookies">Cookies and measurement</h2>
        <p>
          This site uses the Meta Pixel and Google Analytics. They set cookies such as <code>_fbp</code> (Meta, up to 90 days) and <code>_ga</code> (Google, up to two years) to count visits, see which pages work and measure our ads, and Meta may use them to show our ads to people who visited this site. The dashboard uses only the cookies it needs to keep you signed in and to protect account connections.
        </p>
        <p>
          You can block or delete cookies in your browser, turn off “Your activity off Meta technologies” in your Meta account settings, install the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">
            Google Analytics opt-out add-on
          </a>{' '}
          or use the opt-out pages of the{' '}
          <a href="https://optout.aboutads.info/" rel="noopener">
            Digital Advertising Alliance
          </a>{' '}
          and the{' '}
          <a href="https://optout.networkadvertising.org/" rel="noopener">
            Network Advertising Initiative
          </a>
          . This site works the same without these cookies. It doesn’t currently respond to Do Not Track or Global Privacy Control browser signals, so use the options above to opt out.
        </p>

        <h2 id="retention">How long we keep it</h2>
        <ul>
          <li>
            <b>Comments, mentions and Messenger and Instagram messages</b> from connected pages: 30 days, or less if the business disconnects the page or the content is deleted on Meta.
          </li>
          <li>
            <b>Photos and videos uploaded to publish:</b> two days after they’re uploaded, or two days after the scheduled post goes out.
          </li>
          <li>
            <b>Requests sent through this site</b> and our replies: while we’re in touch and as long as we need them for follow-up and our records. We delete them sooner if you ask.
          </li>
          <li>
            <b>Accounts and the information each business keeps in Soulbyte</b> (customers, conversations, bookings and orders): while the business uses Soulbyte. When a business closes its account, it can ask us to delete its data and its customers’ data, and we do so within 45 days, except what the law requires us to keep.
          </li>
          <li>
            <b>Invoices, payments and export records:</b> for the periods tax, accounting and export laws require (five years for export records, for example).
          </li>
          <li>
            <b>Backups:</b> encrypted daily copies are kept for seven days and monthly copies for 12 months, so deleted information can remain in a backup until it rotates out.
          </li>
        </ul>

        <h2 id="security">How we protect it</h2>
        <ul>
          <li>Information travels encrypted (HTTPS) between browsers, our servers and the platforms we connect to.</li>
          <li>Each business’s data is kept apart at the database level, so one business can’t see another’s.</li>
          <li>Passwords are stored only as one-way hashes, and access tokens are stored encrypted.</li>
          <li>Backups are encrypted with AES-256 before they leave our servers.</li>
          <li>Only staff who need personal information for their work can access it.</li>
        </ul>
        <p>No system is completely secure, so we can’t guarantee absolute security. If a breach affects your personal information, we’ll notify you as the law requires.</p>

        <h2 id="where">Where information is processed</h2>
        <p>
          Our servers and databases are in the United States. Our team in Colombia accesses information to operate the platform and support our clients, and some of our providers process information in other countries. Wherever it’s processed, we protect it as this policy describes.
        </p>

        <h2 id="your-rights">Your rights and choices</h2>
        <p>Wherever you live in the United States, you can ask us to:</p>
        <ul>
          <li>tell you what personal information we have about you and give you a copy in a portable format;</li>
          <li>correct information that’s inaccurate;</li>
          <li>delete your information;</li>
          <li>stop using it for marketing, or withdraw a consent you gave.</li>
        </ul>
        <p>
          Several state laws give their residents these rights; we extend them to everyone. To make a request, email {CORREO} or write to Soulbyte LLC, {DIRECCION_US}. We may ask for information to verify your identity, and we answer within 45 days, or tell you if we need up to 45 more. An authorized agent can make a request for you with your signed permission. If we decline a request, you can appeal by replying to our answer; we’ll respond within 60 days, and if you’re still not satisfied you can contact your state attorney general. We won’t charge you or treat you differently for exercising these rights.
        </p>
        <p>
          We don’t sell personal information, and we don’t share it with third parties for their own direct marketing; California residents can ask us about this under California Civil Code § 1798.83. Some state laws may consider our use of the Meta Pixel to measure and show our own ads “sharing” or “targeted advertising”: you can opt out with the options under “Cookies and measurement” or by writing to us.
        </p>

        <h2 id="data-deletion">How to delete your data</h2>
        <ul>
          <li>
            <b>If you wrote or commented to a business on Facebook, Messenger, Instagram or TikTok, or asked it a question on Mercado Libre,</b> email {CORREO} with the subject “Delete my data”, your username on that platform and the business’s name. We’ll delete your messages, comments and contact record from Soulbyte within 45 days and confirm when it’s done. Comments and messages from connected pages are also deleted automatically after 30 days.
          </li>
          <li>
            <b>If you’re a customer of a business that uses Soulbyte,</b> for example because you booked with it or wrote to it on WhatsApp, you can ask the business or us; we’ll work it out with the business.
          </li>
          <li>
            <b>If you’re a business,</b> you can disconnect Soulbyte at any time from Meta Business Suite, from TikTok, from Mercado Libre, from your Merchant Center sub-account or from the dashboard, and ask us to delete your account data and your customers’ data.
          </li>
        </ul>

        <h2 id="children">Children</h2>
        <p>
          Soulbyte is a service for businesses, and accounts are for adults. This site and our services aren’t directed to children under 13, and we don’t knowingly collect their personal information for ourselves; if you believe a child gave us personal information, write to us and we’ll delete it. Businesses that use Soulbyte to serve minors, such as a sports academy, are responsible for getting the consent the law requires from parents or guardians.
        </p>

        <h2 id="links">Links to other sites</h2>
        <p>This site and the dashboard link to other sites and platforms, such as WhatsApp, Instagram or a business’s online store. Their own privacy policies apply there.</p>

        <h2 id="changes">Changes to this policy</h2>
        <p>If we change this policy, we’ll post the new version on this page with its date. If the change is significant, we’ll also tell account holders by email or in the dashboard before it takes effect.</p>

        <h2 id="contact">Contact us</h2>
        <p>
          Soulbyte LLC, {DIRECCION_US}. Email: {CORREO}. Se habla español: you can write to us in English or Spanish.
        </p>
      </article>
    </div>
  );
}
