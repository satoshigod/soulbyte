import type { ReactNode } from 'react';
import { FormularioSolicitudUS } from '@/marca/us/FormularioSolicitud';
import { Baldosa, Cabecera, Caja, Confianza, Ico, Leyenda, ListaSimple, Pasos, Preguntas } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/service-business-automation/. */
export const metadatos = {
  titulo: 'Service business automation with WhatsApp and online booking — Soulbyte',
  descripcion: 'Online booking with reminders, a WhatsApp that answers by your rules, every lead logged, quote and payment follow-up. For law firms, salons, contractors and agencies in the U.S.',
  ogTitulo: 'Automate your service business with WhatsApp and online booking — Soulbyte',
  ogDescripcion: 'Bookings, reminders, rule-based WhatsApp, lead capture, quote follow-up and social media, with no AI. Se habla español.',
  ruta: '/service-business-automation/',
};

export const jsonld: unknown[] = [
  jsonLdMigas('Service business automation', '/service-business-automation/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Service business automation',
    serviceType: 'Online booking, WhatsApp automation and client follow-up',
    url: 'https://us.soulbyte.app/service-business-automation/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    availableLanguage: ['en', 'es'],
    audience: { '@type': 'BusinessAudience', audienceType: 'Law firms, tax and insurance offices, beauty and wellness businesses, fitness studios, contractors and agencies' },
    description: 'Online booking on the business’s domain with confirmations and reminders by email or WhatsApp, rule-based WhatsApp with forms inside the chat, lead capture with source, quote follow-up, payment reminders, automated email series and social media management.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'Can my clients book on their own?', r: 'Yes. We set up an online booking page on your domain with your services, hours and staff. Every booking, change or cancellation goes into your client base and your team gets an alert. Confirmations and reminders go out by email and, once Meta approves your number’s templates, by WhatsApp too.' },
  { p: 'Is it in English?', r: 'The WhatsApp menus and replies use the texts you write, in English, Spanish or both, and the social media dashboard works in English. Your booking page, confirmations and reminders run in Spanish today: if your clients need them in English, tell us before setup.' },
  { p: 'Do you use AI to reply?', r: 'No. Replies come from rules you define and from your business’s data, so nothing gets made up. Anything that doesn’t fit a rule goes to a person.' },
  { p: 'Can my clients still talk to a person?', r: 'Yes. The bot handles the repetitive questions and hands off to a person when the client asks or the question isn’t routine. If someone on your team replied in the last 24 hours, the bot stays out.' },
  { p: 'Can I use the number I already have?', r: 'Yes, as long as it can receive a text or a call to verify it. If that number is on the WhatsApp or WhatsApp Business app today, we review with you how to move it without losing touch with your clients.' },
  { p: 'What happens with my clients’ data?', r: 'It stays in a database your business owns, with encrypted backups. For law firms and similar offices, automatic messages carry no case details: they notify, and a person follows up.' },
  { p: 'Do I need an online store?', r: 'No. This line is for businesses that sell services. If you also sell products, the store and its channels are on our home page.' },
  { p: 'How much does it cost?', r: 'It’s quoted based on the flows and channels you connect; email us at hola@soulbyte.app. Meta bills WhatsApp template messages directly to your business, with no markup from Soulbyte.' },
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
            <a className="chip" href="#what-we-automate">
              <span className="punto" aria-hidden="true"></span>For businesses that sell services, not products
            </a>
            <h1>
              Automate your service business <em>with WhatsApp and online booking</em>.
            </h1>
            <p className="lead">Law firms, tax and insurance offices, salons, contractors, agencies. Soulbyte sets up and runs automations that take bookings, answer WhatsApp with clear rules, log every contact, follow up on quotes and payments, and keep your social media up to date. They’re the same pieces Soulbyte and its brands run on today.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href="#talk-to-us">
                Get started <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="#what-we-automate">
                What we automate
              </a>
            </div>
            <Confianza items={['No AI: rules you define', 'Your accounts and your data', 'Se habla español']} />
          </div>
          <div className="marco marco-hero">
            <div className="telefono" role="img" aria-label="Illustration of a service business WhatsApp conversation: self-service menu, a form inside the chat and a logged request.">
              <div className="chat-cabecera" aria-hidden="true">
                <span className="avatar">YB</span>
                <div>
                  <b>Your business</b>
                  <small>Business account</small>
                </div>
              </div>
              <div className="chat-cuerpo" aria-hidden="true">
                <div className="burbuja entra">
                  Hi, I’d like a quote<span className="hora">9:14</span>
                </div>
                <div className="burbuja sale">
                  Hi, Andrés! How can we help?{' '}
                  <div className="opciones">
                    <span>Request a quote</span>
                    <span>Hours and location</span>
                    <span>Status of my request</span>
                    <span>Talk to a person</span>
                  </div>
                </div>
                <div className="burbuja sale">
                  Fill out this short form and we’ll send you the proposal. <span className="boton-chat">Open form</span>
                </div>
                <div className="burbuja sale">
                  <b>Request #218 logged.</b> Someone from the team will write to you today.<span className="hora">9:16</span>
                </div>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="what-we-automate" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What we automate" titulo="What gets done by hand today, in flows that run on their own." lead="These pieces already run in production. We connect them to your number, your email, your site and your client base, and adjust them to your trade." />
          <div className="bento">
            <Baldosa icono="i-calendario" titulo="Online booking" texto="Clients pick the service and time on a booking page with your name, logo and colors, on your domain. Every booking, change or cancellation goes into your client base and your team gets an email alert." />
            <Baldosa icono="i-campana" titulo="Confirmations and reminders" texto="By email or WhatsApp: a confirmation when booking, a notice if it changes or is canceled, a reminder 24 hours and another 2 hours before, and afterward a thank-you with a link to leave a review." />
            <Baldosa icono="i-tienda" titulo="Your services on your site" texto="The list of services, with duration and a book button, comes from your booking calendar: change a service there and your site updates itself." />
            <Baldosa icono="i-chat" titulo="WhatsApp that answers by rules" texto="Self-service menu and keyword replies on your own number. It hands off to a person when the client asks or the question isn’t routine." />
            <Baldosa icono="i-documento" titulo="Forms inside the chat" texto="With WhatsApp Flows: requests, details before the first appointment or surveys after the service. A low rating opens a ticket." />
            <Baldosa icono="i-usuarios" titulo="Every contact logged" texto="What comes in from your site’s form or a click-to-WhatsApp ad lands in your client base with its source, and your team gets an alert." />
            <Baldosa icono="i-reloj" titulo="Quotes with follow-up" texto="Unanswered proposals reach you at 3, 7 and 14 days, with expired ones flagged." />
            <Baldosa icono="i-porcentaje" titulo="Payments without chasing" texto="A WhatsApp reminder if a transfer doesn’t arrive, payment terms and credit limits per client, and what’s due every morning." />
            <Baldosa icono="i-rayo" titulo="Emails that send themselves" texto="Scheduled welcome and first-steps series, and a new touchpoint with clients who haven’t come back in six months." />
            <Baldosa clase="completa oscura" icono="i-imagen" titulo="Your social media up to date" texto="Posts, carousels and reels on Facebook, Instagram and TikTok, and stories on Facebook and Instagram, now or scheduled; comments and messages in one dashboard; automatic replies with your rules —keywords, chat menu and ice-breaker questions." href="/facebook-instagram-tiktok/" mas="See Facebook, Instagram & TikTok" />
          </div>
        </div>
      </section>

      <section id="by-trade" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Tailored" titulo="What we build for each trade." lead="With those same pieces, connected to your booking calendar, your email and your forms. These flows are built for your business: they’re not templates." />
          <div className="bento">
            <Baldosa id="law-firms" icono="i-escudo" titulo="Law firms" texto="For firms that get inquiries through many channels.">
              <ListaSimple items={['Case intake by form, with an alert to the attorney.', 'Online consultation booking, with reminders.', 'A list of pending documents, with reminders.', 'Status updates with no case details.']} />
            </Baldosa>
            <Baldosa id="tax-insurance" icono="i-documento" titulo="Tax and insurance offices" texto="For offices that get busy in season and live on follow-up.">
              <ListaSimple items={['Appointment booking with confirmation and reminders.', 'Leads from your site and ads, logged with their source.', 'Reminders for documents a client still owes you.', 'Quotes followed up at 3, 7 and 14 days.']} />
            </Baldosa>
            <Baldosa id="beauty-wellness" icono="i-calendario" titulo="Beauty & wellness" texto="For salons, barbershops and spas whose calendar lives on the phone.">
              <ListaSimple items={['Online booking with your services, staff and hours.', 'Reminders 24 hours and 2 hours before.', 'A thank-you with a link to leave a review.', 'A touchpoint with clients who haven’t come back in six months.']} />
            </Baldosa>
            <Baldosa id="fitness" icono="i-usuarios" titulo="Fitness & classes" texto="For studios and gyms that sell classes, packages and memberships.">
              <ListaSimple items={['A class schedule with open spots.', 'Packages, monthly plans and courses.', 'Spot booking with confirmation.', 'Reminders before each class.']} />
            </Baldosa>
            <Baldosa id="contractors" icono="i-camion" titulo="Contractors & home services" texto="For crews that quote, visit and come back under warranty.">
              <ListaSimple items={['Quote and visit requests from your site and WhatsApp.', 'Work orders with a status link for your client.', 'Quotes approved or declined online.', 'Warranty date recorded on each job.']} />
            </Baldosa>
            <Baldosa id="agencies" icono="i-capas" titulo="Agencies & consultants" texto="For businesses like Soulbyte that sell projects and hours.">
              <ListaSimple items={['Site requests into your client base, with their source.', 'Proposals with follow-up at 3, 7 and 14 days.', 'Client welcome and progress updates on WhatsApp.', 'Reminders for invoices coming due.']} />
            </Baldosa>
          </div>
        </div>
      </section>

      <section id="how-we-work" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="How we work" titulo="You define the rules. We put them to work." />
          <Pasos
            pasos={[
              { t: 'Diagnosis', d: 'We review how clients reach you today, what gets answered by hand and where they get lost.' },
              { t: 'Rules and messages', d: 'We define with you the menus, replies, templates and who gets alerted in each case.' },
              { t: 'Connection', d: 'WhatsApp through Meta’s guided signup, your email, your booking calendar, your site and your client base.' },
              { t: 'Operations', d: 'Errors reach our inbox, we check the system’s health every day and send you a summary every week.' },
            ]}
          />
        </div>
      </section>

      <section id="conditions" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Conditions" titulo="What connects today and what depends on others." />
          <div className="dos-columnas">
            <Caja
              titulo="Connects today"
              items={[
                it('Your online booking,', 'on a subdomain of yours (for example, book.yourbusiness.com), with your services, hours and staff.'),
                it('WhatsApp Business,', 'through Meta’s guided signup.'),
                it('Your site and your email:', 'forms, team alerts and email series.'),
                it('Your client base,', 'in a database your business owns, with encrypted backups.'),
              ]}
            />
            <Caja
              fase
              titulo="What depends on others"
              items={[
                it('Facebook and Instagram.', 'To connect them, you share your Page with Soulbyte from your business settings at Meta, and the Instagram account must be professional.'),
                it('WhatsApp messages.', 'Confirmations and reminders use templates Meta approves for your number, and Meta bills template messages directly to your business; Soulbyte doesn’t resell or mark them up.'),
                it('Sensitive information.', 'For law firms and similar offices, automatic messages carry no case details: they notify, and a person follows up.'),
                it('Language.', 'Your booking page, confirmations and reminders run in Spanish today; WhatsApp menus and replies use your texts, in English, Spanish or both.'),
              ]}
            />
          </div>
        </div>
      </section>

      <Preguntas titulo="About service business automation." preguntas={PREGUNTAS} suave />

      <section id="talk-to-us" className="seccion">
        <div className="envoltura agenda-grid">
          <div>
            <p className="eyebrow">Talk to Soulbyte</p>
            <h2>Tell us what you do by hand today.</h2>
            <p className="lead">Leave us your details and we’ll contact you within one business day, in English or Spanish. We’ll propose the flows, what connects first and how it’s run.</p>
            <p className="nota">
              Prefer email? Write to us at <a href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20service%20business%20automation">hola@soulbyte.app</a>.
            </p>
          </div>
          <FormularioSolicitudUS
            id="services-request"
            titulo="Write to us"
            asunto="Service business automation."
            etiquetaInteres="What do you want to automate?"
            intereses={['Booking and reminders', 'WhatsApp customer service', 'Quotes and payments', 'Emails and social media', 'Something else']}
            origen="us-servicios"
          />
        </div>
      </section>
    </>
  );
}
