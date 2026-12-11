import type { ReactNode } from 'react';
import { Baldosa, Cabecera, Caja, Confianza, Cta, EMPEZAR, Ico, Leyenda, ListaCheck, Pasos, Preguntas, VENTAS } from '@/marca/us/piezas';
import { ID_ORG_US, jsonLdMigas, type Pregunta } from '@/marca/us/seo';

/** Contenido de us.soulbyte.app/facebook-instagram-tiktok/. */
export const metadatos = {
  titulo: 'Facebook, Instagram and TikTok from one dashboard — Soulbyte',
  descripcion: 'Post and schedule on Facebook, Instagram and TikTok, answer comments and messages, and auto-reply with rules you write, no AI. Dashboard in English and Spanish.',
  ogTitulo: 'Your Facebook, Instagram and TikTok from one dashboard — Soulbyte',
  ogDescripcion: 'Posts, reels and stories, comments and messages, and automatic replies with your rules. Your pages and followers stay yours.',
  ruta: '/facebook-instagram-tiktok/',
};

export const jsonld: unknown[] = [
  jsonLdMigas('Facebook, Instagram and TikTok', '/facebook-instagram-tiktok/'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Facebook, Instagram and TikTok management for businesses',
    serviceType: 'Social media publishing, moderation and rule-based automatic replies',
    url: 'https://us.soulbyte.app/facebook-instagram-tiktok/',
    provider: { '@id': ID_ORG_US },
    areaServed: 'US',
    availableLanguage: ['en', 'es'],
    description: 'Publishing and scheduling on Facebook, Instagram and TikTok, comments and Messenger and Instagram messages from one dashboard, rule-based automatic replies without AI, statistics and a weekly summary.',
  },
];

const PREGUNTAS: Pregunta[] = [
  { p: 'Do you use AI to reply?', r: 'No. Every reply is a text you write in the dashboard. If a message doesn’t match any rule, the assistant replies that it was received and alerts your team.' },
  { p: 'Do I have to give you my Facebook or Instagram password?', r: 'No. You share your Page with Soulbyte from your business settings at Meta, and you can remove that access anytime. TikTok connects by signing in with your account; we never ask for your password.' },
  { p: 'What happens if a customer wants to talk to a person?', r: 'They tap “Talk to someone” or ask for it, your team gets an alert and the assistant stops replying to that person. If someone on your team answers from the dashboard, the assistant stays quiet with that person for 12 hours.' },
  { p: 'What can I post and schedule?', r: 'Photos, carousels of up to ten photos, reels and stories, now or for a date and time. A carousel goes to Instagram as a carousel, to Facebook as a multi-photo post and to TikTok as a photo carousel; a reel goes to Facebook as a Reel when it is vertical and up to 90 seconds long (otherwise as a Page video) and to TikTok as a video. Stories, with a photo or a video, go to Instagram and Facebook; on Facebook, video stories must be vertical.' },
  { p: 'Do I need to write a caption for each network?', r: 'No. You write one and the dashboard adapts it to each network with fixed rules, no AI: links become “link in bio” on Instagram and TikTok, and each network gets its own length and hashtags. Before publishing you see how it looks on each one and can edit any of them by hand.' },
  { p: 'Is the dashboard in English?', r: 'Yes. The social media dashboard works in English or Spanish, depending on each user’s language. The automatic replies are the texts you write, so they can be in English, Spanish or both.' },
  { p: 'Does it work with any page?', r: 'With your business’s Facebook Page and the professional Instagram account connected to it. On TikTok, your business account authorizes the connection on its side.' },
  { p: 'How much does it cost?', r: 'Setup and operation are quoted based on your channels. Email us at hola@soulbyte.app and we’ll send you a proposal.' },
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
            <a className="chip" href="#how-it-connects">
              <span className="punto" aria-hidden="true"></span>Facebook, Messenger, Instagram and TikTok · official Meta and TikTok APIs
            </a>
            <h1>
              Your Facebook, Instagram and TikTok, <em>from one dashboard</em>.
            </h1>
            <p className="lead">Post and schedule on all three, answer comments and messages, and let the usual questions answer themselves with rules you write, no AI. Connect your business’s Facebook Page and Instagram, like Hit-Air Colombia and Ekivibes already do. The dashboard works in English and Spanish.</p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href={EMPEZAR}>
                Get started <Ico n="i-flecha" />
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="mailto:hola@soulbyte.app?subject=Soulbyte%20USA%3A%20Facebook%2C%20Instagram%20and%20TikTok">
                Talk to sales
              </a>
            </div>
            <Confianza items={['Everything starts switched off: you decide what gets answered', 'Your pages and followers stay yours', 'Anything without a rule goes to your team']} />
          </div>
          <div className="marco marco-hero">
            <div className="telefono" role="img" aria-label="Illustration of an Instagram chat handled by Soulbyte: the ice-breaker questions, the menu with buttons and the reply to the Size guide option.">
              <div className="chat-cabecera" aria-hidden="true">
                <span className="avatar">YB</span>
                <div>
                  <b>yourbrand</b>
                  <small>Instagram · business account</small>
                </div>
              </div>
              <div className="chat-cuerpo" aria-hidden="true">
                <div className="burbuja sale">
                  Hi! I’m Your Brand’s assistant. How can I help?
                  <div className="opciones">
                    <span>Order status</span>
                    <span>Size guide</span>
                    <span>See catalog</span>
                    <span>Talk to someone</span>
                  </div>
                </div>
                <div className="burbuja entra">
                  Size guide<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  Here’s our size guide: yourbrand.com/size-guide. Tell us your height and weight and we’ll help you choose.<span className="hora">10:21</span>
                </div>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="per-network" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Facebook, Messenger and Instagram" titulo="What you do on each network, without leaving the dashboard." lead="Connect your business’s Facebook Page and, with it, its Messenger and its Instagram account. From then on, you and your team do all of this from one place." />
          <div className="dos-columnas">
            <Caja
              titulo="On your Facebook Page and Messenger"
              items={[
                it('Connect your Page.', 'Choose your business’s Page, and its new comments, posts and messages reach you instantly.'),
                it('See posts and comments.', 'What the Page publishes and what people comment, read live.'),
                it('Post.', 'Posts with one or more photos, reels, and photo or video stories, now or scheduled.'),
                it('Moderate comments.', 'Reply as the Page, edit your replies, hide, unhide and delete.'),
                it('Messenger.', 'Read conversations and answer them from the dashboard or with your rules, up to 24 hours after the person’s last message.'),
              ]}
            />
            <Caja
              titulo="On your Instagram account"
              items={[
                it('Profile and posts.', 'The account’s profile and what it has published, read live.'),
                it('Post.', 'Photos, carousels, reels and stories, with collaborator accounts on posts and reels.'),
                it('Comments.', 'Comment, reply, hide, unhide and delete. Instagram doesn’t allow editing a comment’s text.'),
                it('Direct messages.', 'Read and answer conversations, with ice-breaker questions and a thank-you to anyone who mentions you in their story.'),
                it('Stats.', 'Followers, reach, views and interactions for the account and for each post.'),
              ]}
            />
          </div>
          <p className="nota">The Instagram account must be professional and connected to the Page. Your Page, your account and their followers stay with your business.</p>
        </div>
      </section>

      <section id="what-it-does" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="What the dashboard does" titulo="Your social accounts in one place, read live." lead="No more jumping between the Facebook app, Instagram, TikTok and Business Suite. If you manage several brands, switch between them with the same login." />
          <div className="bento">
            <Baldosa icono="i-calendario" titulo="Post and schedule" texto="A photo, a carousel of up to ten photos or a reel on Facebook, Instagram, TikTok or all three, plus stories on Facebook and Instagram, now or for a date and time. If a network fails for a passing reason, the scheduled post retries on its own." />
            <Baldosa icono="i-documento" titulo="One caption, three networks" texto="Write once and preview how it looks on each network. On Instagram and TikTok, where links aren’t clickable, they become “link in bio”; each network gets its own length and hashtags, and you can edit any of them by hand." />
            <Baldosa icono="i-flecha" titulo="Bring it to Facebook and TikTok" texto="What you already posted on Instagram goes to Facebook or TikTok with its photos or video and its caption. Review it and publish." />
            <Baldosa icono="i-chat" titulo="Comments" texto="Reply to, hide or delete comments on Facebook, Instagram and TikTok without opening each app. Unanswered ones stay visible in your inbox until someone handles them." />
            <Baldosa icono="i-usuarios" titulo="Messenger and Instagram messages" texto="Both inboxes, with replies from the dashboard. New messages show up instantly, and when you reply yourself, the assistant steps aside with that person for 12 hours." />
            <Baldosa icono="i-grafico" titulo="Instagram and TikTok stats" texto="Followers, reach, views, profile visits and interactions for 7, 14 or 28 days, plus the numbers for each post." />
            <Baldosa icono="i-campana" titulo="Monday summary" texto="Followers and how much they changed, reach, the week’s posts and what the assistant answered, by topic, sent to your business email." />
            <Baldosa icono="i-reloj" titulo="Activity" texto="What was answered, to whom and with which rule in the last 30 days, and anything that couldn’t be sent." />
            <Baldosa icono="i-globo" titulo="English or Spanish" texto="The social dashboard speaks your team’s language: each user works in English or Spanish." />
          </div>
        </div>
      </section>

      <section id="auto-replies" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Automatic replies · Facebook and Instagram</p>
            <h2>You write the rules. The dashboard follows them, without making anything up.</h2>
            <p className="lead">Every reply comes from a text you wrote. Anything without a rule goes to your team, and every part has its own switch.</p>
            <ListaCheck
              puntos={[
                { t: 'Keywords.', d: '“Price”, “size”, “shipping”, “precio”… they match at the start of a word, with or without accents. Each rule replies publicly, messages the commenter privately, hides the comment or alerts your team.' },
                { t: 'Chat menu.', d: 'A greeting and up to five options as buttons, each with its reply, and always “Talk to someone” at the end.' },
                { t: 'Ice-breaker questions.', d: 'Before the first message, Messenger and Instagram show your first options to tap.' },
                { t: 'Instagram mentions.', d: 'A thank-you message to anyone who mentions you in their story, and an alert when you’re mentioned in comments or posts.' },
                { t: 'A person when needed.', d: '“Talk to someone” alerts your team and the assistant stops replying to that person. With “stop”, it won’t reply again until they write “hi”.' },
                { t: 'Follow-up list.', d: 'If you turn it on, anyone who gets a rule’s reply, picks a menu option or asks for a person lands in your Requests list, with the topic and a button to write to them. One per person every 30 days, no duplicates.' },
                { t: '“Where’s my order?” in the same chat.', d: 'With your online store connected, anyone who writes their order number and purchase email gets the status and tracking on Messenger or Instagram. If it can’t be confirmed, a person on your team takes over.' },
              ]}
            />
            <p className="nota">Works on your business’s Facebook Page and the Instagram account connected to it. The Instagram account must be professional.</p>
          </div>
          <div className="marco">
            <div className="publicacion" role="img" aria-label="Illustration of a post with comments in Spanish and English, each answered automatically in its language.">
              <div className="publicacion-cabeza" aria-hidden="true">
                <span className="avatar">YB</span>yourbrand
              </div>
              <div className="publicacion-imagen" aria-hidden="true">
                <span>New collection</span>
              </div>
              <div className="comentarios" aria-hidden="true">
                <div lang="es">
                  <b>andres.moto</b> ¿Precio?
                </div>
                <div className="respuesta" lang="es">
                  <b>yourbrand</b>
                  <span className="marca-auto">Auto</span> ¡Hola! Te escribimos por mensaje privado con precios y tallas.
                </div>
                <div>
                  <b>jessica.m</b> Do you ship to Houston?
                </div>
                <div className="respuesta">
                  <b>yourbrand</b>
                  <span className="marca-auto">Auto</span> Hi! We ship anywhere in the U.S. You’ll see the cost at checkout, based on your ZIP code.
                </div>
              </div>
            </div>
            <Leyenda />
          </div>
        </div>
      </section>

      <section id="tiktok" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="TikTok · official TikTok for Business API" titulo="TikTok, in the same dashboard as your other networks." lead="Connect your business’s TikTok account by signing in with it —no password shared with us— and it becomes one more network: post, reply and see its numbers next to Facebook and Instagram." />
          <div className="dos-columnas">
            <Caja
              titulo="Post"
              items={[
                it('Reels as video.', 'The same reel from Facebook and Instagram goes out on TikTok, with videos up to 10 minutes long.'),
                it('Photos as a carousel.', 'A photo post goes out on TikTok as a photo carousel, from 1 to 35, resized to what TikTok accepts.'),
                it('From Instagram.', 'What you already posted on Instagram goes to TikTok with its video or photos and caption. Stories don’t go to TikTok.'),
              ]}
            />
            <Caja
              titulo="Comments and stats"
              items={[
                it('Comments.', 'Every post’s comments, hidden ones included: reply as the account, hide or unhide other people’s comments and delete your own.'),
                it('Stats.', 'Followers, views, viewers, profile visits, likes, comments and shares for 7, 14 or 28 days, plus each post’s numbers.'),
                it('TikTok’s limits.', 'Up to 15 posts a day per account; what goes to TikTok publishes in the background and the dashboard tells you when it’s live.'),
              ]}
            />
          </div>
          <p className="nota">Keyword auto-replies are for Facebook and Instagram; on TikTok, comments are answered from the dashboard.</p>
        </div>
      </section>

      <section id="limits" className="seccion">
        <div className="envoltura">
          <Cabecera eyebrow="Limits" titulo="It replies fast, but never over-messages anyone." />
          <div className="dos-columnas">
            <Caja
              titulo="What it never does"
              items={[
                'Reply to your own Page or your own account.',
                'Reply to edited comments or to anything that arrived more than six hours ago.',
                'Repeat the same rule to the same person within an hour, or send them the menu more than once every half hour.',
                'Go over 120 automatic replies per hour for your business.',
                'Say anything about an order unless your store confirms it belongs to the person asking, or answer it in a comment.',
              ]}
            />
            <Caja
              fase
              titulo="What doesn’t change"
              items={[
                it('Your accounts stay yours.', 'The Page, the Instagram account and their followers stay in your business portfolio at Meta, and the TikTok account stays in your name. Remove access anytime from Meta Business Suite, from TikTok or from the dashboard.'),
                it('No passwords.', 'The Page is shared with Soulbyte from Meta and TikTok connects by signing in with your account: we never ask for your Facebook, Instagram or TikTok password.'),
                it('Off with one click.', 'If you turn off messages, the ice-breaker questions are removed from Meta too.'),
              ]}
            />
          </div>
        </div>
      </section>

      <section id="how-it-connects" className="seccion suave">
        <div className="envoltura">
          <Cabecera eyebrow="How it connects" titulo="Three steps, nothing to install." />
          <Pasos
            tres
            pasos={[
              { t: 'Share your Page', d: 'In your business settings at Meta, add Soulbyte as a partner and share your Facebook Page and the professional Instagram account connected to it. No passwords involved.' },
              { t: 'We enable it in your dashboard', d: 'Your Page shows up in Social with its posts, comments, messages and stats, and you connect it with one click. You connect TikTok yourself by signing in with your account.' },
              { t: 'Write your rules', d: 'Keywords, the chat menu and team alerts. Test them, and turn each part on when you’re ready.' },
            ]}
          />
          <div className="hero-acciones centrado">
            <a className="btn btn-primario" href={EMPEZAR}>
              Get started <Ico n="i-flecha" />
            </a>
          </div>
        </div>
      </section>

      <Preguntas titulo="About Facebook, Instagram and TikTok with Soulbyte." preguntas={PREGUNTAS} />

      <Cta titulo="Get started and we’ll show you the dashboard with your accounts." texto="We review what people ask you today in comments and messages, and write the first rules with you." primario={{ texto: 'Get started', href: EMPEZAR }} secundario={{ texto: 'Email us', href: VENTAS }} />
    </>
  );
}
