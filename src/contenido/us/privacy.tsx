import { DIRECCION_US, jsonLdMigas, US } from '@/marca/us/seo';

/**
 * Contenido de us.soulbyte.app/privacy/: política de privacidad de Soulbyte LLC para el sitio y los servicios en EE. UU.
 * Como en la de soulbyte.app, aquí sí se nombran los encargados del tratamiento.
 */
export const metadatos = {
  titulo: 'Privacy policy — Soulbyte',
  descripcion: 'What information Soulbyte LLC collects on us.soulbyte.app and through the Soulbyte platform, why, where it’s stored, who we share it with and how to exercise your choices.',
  ogTitulo: 'Privacy policy — Soulbyte',
  ogDescripcion: 'What information Soulbyte LLC collects, why, where it’s stored, who we share it with and how to exercise your choices.',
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
          Effective December 4, 2026. This policy covers us.soulbyte.app and the services Soulbyte LLC provides in the United States. Soulbyte LLC, {DIRECCION_US}. Email: {CORREO}.
        </p>

        <h2>Who we are</h2>
        <p>Soulbyte LLC (“Soulbyte”, “we”) provides e-commerce and automation software and services, and U.S. sourcing and export services. Our affiliated company in Colombia operates the Soulbyte platform and supports our clients, and processes information on our behalf under the commitments in this policy.</p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <b>When you write to us or request an account on this site:</b> your name, business name, mobile number, email, preferred language, what you’re interested in, your message, whether you agree to be contacted on WhatsApp, the page you came from and the first page you visited (your browser keeps this only during the visit), and your IP address.
          </li>
          <li>
            <b>When you browse this site:</b> pages viewed and actions such as sending a form, measured with the Meta Pixel and Google Analytics, which use cookies (see “Cookies and measurement”).
          </li>
          <li>
            <b>From businesses that use the platform:</b> business name, contact person, email, phone and website, and the identifiers of the Meta, Google, TikTok or other accounts they connect, with the access tokens those platforms issue when the business authorizes the connection.
          </li>
          <li>
            <b>From our clients’ customers, on our clients’ behalf:</b> name, phone number, order number and status, the content of WhatsApp, Messenger and Instagram messages and the public comments they exchange with the business, the ad they came from if any, cart items, booking details, survey ratings and comments, and, when the business turns on Meta measurement on its store, browsing and purchase events with email, phone, name, city, ZIP code and customer ID hashed with SHA-256 before they leave.
          </li>
          <li>
            <b>From the TikTok accounts a business connects:</b> the account’s identifier, username, name and profile photo, its statistics and posts, the public comments on its posts with the commenter’s username, and the access tokens TikTok issues.
          </li>
          <li>
            <b>For sourcing and export orders:</b> contact and company details, the products and quantities ordered, delivery addresses and the shipping and customs information needed to buy and ship them.
          </li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your requests, create and support your account, and provide the services you contract.</li>
          <li>To operate, on our clients’ instructions, their WhatsApp Business, Facebook, Messenger, Instagram, TikTok and Google Merchant Center features: notifications about their orders and bookings, rule-based replies, scheduled posts, catalogs and reports.</li>
          <li>To measure, on our clients’ instructions, the sales their Meta ads generate and keep custom audiences up to date in their own ad accounts.</li>
          <li>To buy, consolidate and ship goods for sourcing and export orders, and prepare their documents.</li>
          <li>To understand, in aggregate, how people find and use this site and to measure our own ads.</li>
          <li>To keep our services secure, prevent fraud and comply with the law.</li>
        </ul>
        <p>We don’t sell personal information. We don’t use our clients’ data for our own advertising or anyone else’s, and we don’t combine data between clients: Meta measurement and audiences are done only for the business that owns the data, in its own ad account. Marketing messages go only to people who opted in, and anyone can stop them by replying STOP.</p>
        <p>For information that our clients collect from their own customers through the platform, the client is responsible for it and we process it on their instructions. If you are a customer of one of our clients, you can also contact that business directly.</p>

        <h2>Who we share it with</h2>
        <p>We use service providers that process information for us under their own terms: Meta Platforms for WhatsApp Business messaging, the Pixel and Conversions API, custom audiences, ad management, Facebook Pages with Messenger and Instagram accounts; TikTok API for Business for connected TikTok accounts; Google for Merchant Center and Google Analytics; Resend for transactional email; Cloudflare for DNS and traffic protection; Railway for hosting; and, for sourcing and export orders, the suppliers, freight forwarders and customs brokers involved in each shipment. Our affiliated company in Colombia accesses information to operate and support the platform. We may also disclose information when the law requires it.</p>

        <h2>Where and for how long</h2>
        <p>Information is stored in our own databases hosted by Railway in the United States, encrypted in transit, with encrypted backups and access restricted to our staff. Our team in Colombia accesses it to operate and support the platform. We keep information while our relationship with you or with the business lasts, and afterward only as long as legal, tax and accounting obligations require. Each business’s access tokens are revoked when the service ends.</p>

        <h2>Cookies and measurement</h2>
        <p>
          This site uses the Meta Pixel and Google Analytics, which set cookies (such as <code>_fbp</code> and <code>_ga</code>) to count visits and measure our ads. You can block or delete cookies in your browser, adjust your ad preferences in your Meta account, and install the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">
            Google Analytics opt-out browser add-on
          </a>
          . We don’t use cookies to remember where you came from: your browser keeps that only during the visit.
        </p>

        <h2>Your choices and rights</h2>
        <p>You can ask us to access, correct or delete your personal information, or to give you a copy of it, by writing to {CORREO}. You can stop marketing messages at any time by replying STOP on WhatsApp or using the unsubscribe link in our emails. Depending on the state where you live, you may have additional privacy rights; we honor these requests for everyone, regardless of state, and we won’t treat you differently for exercising them. We may need to verify your identity before acting on a request, and we reply within 45 days.</p>
        <p>If you wrote or commented to a business through Instagram, Facebook or TikTok, you can ask us at the same email to delete your messages and your contact record. A business can disconnect Soulbyte at any time from Meta Business Suite, from its Merchant Center sub-account, from TikTok or from the dashboard, and can ask us to delete its data; when a business removes access to its TikTok account, we delete its access tokens.</p>

        <h2>Children</h2>
        <p>Our site and services are meant for businesses and are not directed to children under 13. We don’t knowingly collect information from children.</p>

        <h2>Security</h2>
        <p>We protect information with encryption in transit, encrypted backups and restricted access. No system is completely secure, so we can’t guarantee absolute security, but we work to keep your information safe and will notify you as the law requires if a breach affects you.</p>

        <h2>Changes</h2>
        <p>If we change this policy, we’ll post the new version on this page with its effective date.</p>

        <h2>Contact</h2>
        <p>
          Soulbyte LLC, {DIRECCION_US}. Email: {CORREO}. Se habla español.
        </p>
      </article>
    </div>
  );
}
