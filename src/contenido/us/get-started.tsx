import sitio from '../../../sitio.config';
import { FormularioSolicitudUS } from '@/marca/us/FormularioSolicitud';
import { Ico } from '@/marca/us/piezas';
import { jsonLdMigas } from '@/marca/us/seo';

/**
 * Contenido de us.soulbyte.app/get-started/: como /crear-cuenta/ en soulbyte.app, las cuentas se crean por invitación;
 * el negocio deja sus datos (llegan a Solicitudes del panel de Soulbyte) y le llega al correo el enlace de activación.
 */
export const metadatos = {
  titulo: 'Get started: create your business account — Soulbyte',
  descripcion: 'Create your business account on Soulbyte: tell us what you do, we prepare it with what you’ll use and you get the activation link by email. Support in English and Spanish.',
  ogTitulo: 'Create your business account — Soulbyte',
  ogDescripcion: 'Store, booking, WhatsApp Business, Facebook, Instagram and TikTok: leave your business details and we’ll send you the link to activate your account.',
  ruta: '/get-started/',
};

export const jsonld: unknown[] = [jsonLdMigas('Get started', '/get-started/')];

const ENTRAR = `${sitio.plataforma}/entrar`;
const USOS = ['Online store', 'Booking and services', 'WhatsApp Business', 'Facebook, Instagram & TikTok', 'B2B wholesale', 'Sourcing & export', 'I’m not sure yet'];

export function Contenido() {
  return (
    <section className="pagina-cabecera">
      <div className="envoltura conectar-grid">
        <div className="conectar-intro">
          <p className="eyebrow">Your Soulbyte account</p>
          <h1>Create your business account.</h1>
          <p className="lead">Tell us what you do and where your customers reach you, we prepare your account with what you’ll use —store, booking, WhatsApp Business, Facebook, Instagram or TikTok— and you get the activation link by email.</p>
          <p>
            <a className="enlace-flecha" href={ENTRAR}>
              Already have an account? Log in <Ico n="i-flecha" />
            </a>
          </p>
        </div>
        <FormularioSolicitudUS
          id="account"
          titulo="Your business details"
          sub="One minute here and we’ll prepare your account."
          etiquetaInteres="What do you want to use first?"
          intereses={USOS}
          asunto="I want to create my business account on Soulbyte."
          paraCuenta
          boton="Create my account"
          nota="When your account is ready, the activation link arrives by email."
          exito="We got your details. When your account is ready, the activation link will arrive by email; if anything is missing, we’ll write to you."
          origen="us-crear-cuenta"
        />
        <div className="conectar-detalle">
          <h2>How your account gets created</h2>
          <ol className="pasos-lista">
            <li>
              <span>
                <b>Tell us about your business</b>What you sell or which services you provide, and where your customers reach you.
              </span>
            </li>
            <li>
              <span>
                <b>We prepare your account</b>We create your business on Soulbyte with what you’ll use. If any detail is missing, we write to you.
              </span>
            </li>
            <li>
              <span>
                <b>Activate your account</b>You get an email with a link to create your password; it expires in seven days. Only you know it: nobody from Soulbyte will ever ask for it.
              </span>
            </li>
          </ol>
          <h2>Good to know</h2>
          <ul className="requisitos">
            <li>
              <Ico n="i-check-circulo" />
              <span>Your customers, orders and conversations stay with your business.</span>
            </li>
            <li>
              <Ico n="i-check-circulo" />
              <span>The dashboard is in Spanish today; its social media section also works in English. Our team supports you in English or Spanish.</span>
            </li>
            <li>
              <Ico n="i-check-circulo" />
              <span>You connect your WhatsApp Business number yourself from the dashboard, under WhatsApp → Conexión: Meta’s signup window opens right there, and the number is connected when you finish.</span>
            </li>
            <li>
              <Ico n="i-check-circulo" />
              <span>You always sign in from “Log in”, at the top right, with your account email.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
