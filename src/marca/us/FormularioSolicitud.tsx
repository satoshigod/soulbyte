'use client';
import { useState } from 'react';
import { enviar } from '@/plataforma/api';
import { rastrear } from '@/plataforma/medicion';

/**
 * Formulario de solicitud de us.soulbyte.app (en inglés): mismo marcado y clases que el de soulbyte.app
 * (src/marca/FormularioSolicitud.tsx) y el mismo destino, Solicitudes del panel de Soulbyte por la API pública.
 * El celular sale siempre con su indicativo (+1 si es de EE. UU.): sin él, la plataforma tomaría un número de diez
 * dígitos que empiece por 3 (305, 786…) como celular colombiano.
 */

const INTERESES = ['Online store', 'WhatsApp Business', 'Facebook, Instagram & TikTok', 'Booking and reminders', 'B2B wholesale', 'Sourcing & export', 'Talk to sales'];
const IDIOMAS = ['English', 'Español'];

/** +1 y diez dígitos para EE. UU.; con «+» adelante, el número internacional tal como viene. */
export function celularConIndicativo(valor: string): string | null {
  const v = valor.trim();
  const d = v.replace(/\D/g, '');
  if (v.startsWith('+')) return d.length >= 10 && d.length <= 15 ? `+${d}` : null;
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return null;
}

type Props = {
  id?: string;
  titulo?: string;
  sub?: string;
  etiquetaInteres?: string;
  intereses?: string[];
  /** Primera línea del mensaje que llega a Solicitudes. */
  asunto?: string;
  /** Para crear una cuenta: el negocio y el correo son obligatorios. */
  paraCuenta?: boolean;
  boton?: string;
  nota?: string;
  exito?: string;
  origen?: string;
};

export function FormularioSolicitudUS({
  id = 'request',
  titulo = 'Write to us',
  sub = 'We reply by WhatsApp or email, in English or Spanish.',
  etiquetaInteres = 'What are you interested in?',
  intereses = INTERESES,
  asunto,
  paraCuenta = false,
  boton = 'Send',
  nota = 'We usually reply within one business day.',
  exito = 'Thanks! We got your request and will contact you soon.',
  origen = 'us',
}: Props) {
  const [estado, setEstado] = useState<{ texto: string; error?: boolean } | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [t0] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const v = (n: string) => String((f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
    const marcado = (n: string) => Boolean((f.elements.namedItem(n) as HTMLInputElement | null)?.checked);
    const celular = celularConIndicativo(v('telefono'));
    if (v('nombre').length < 2) return setEstado({ texto: 'Please enter your name.', error: true });
    if (paraCuenta && v('empresa_cliente').length < 2) return setEstado({ texto: 'Please enter your business name.', error: true });
    if (!celular) return setEstado({ texto: 'Enter a 10-digit U.S. mobile number, like (305) 555-0123, or add your country code with +.', error: true });
    if (paraCuenta && !v('email')) return setEstado({ texto: 'Please enter your email: your account activation link goes there.', error: true });
    if (v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return setEstado({ texto: 'Please check your email address.', error: true });
    if (!marcado('consentimiento')) return setEstado({ texto: 'Please accept the privacy policy so we can reply to you.', error: true });
    if (v('_hp') || Date.now() - t0 < 1500) return setEstado({ texto: 'We could not send your request. Please email us at hola@soulbyte.app.', error: true });
    setEnviando(true);
    setEstado({ texto: 'Sending…' });
    const mensaje = ['Request from us.soulbyte.app (USA)', asunto, `Interested in: ${v('servicio')}`, `Preferred language: ${v('idioma')}`, v('mensaje')].filter(Boolean).join('\n');
    const r = await enviar<{ id: string }>('solicitudes', { nombre: v('nombre'), celular, correo: v('email') || null, empresa: v('empresa_cliente') || null, autorizaDatos: true, recordatorios: marcado('whatsapp_optin'), promociones: false, mensaje });
    setEnviando(false);
    if (!r.ok) return setEstado({ texto: 'We could not send your request. Please try again in a few minutes, or email us at hola@soulbyte.app.', error: true });
    f.reset();
    setEstado({ texto: exito });
    rastrear('solicitud', { origen });
  }

  return (
    <form className="ficha" id={id} noValidate onSubmit={onSubmit}>
      <p className="ficha-titulo">{titulo}</p>
      <p className="ficha-sub">{sub}</p>
      <label htmlFor="u-nombre">Name</label>
      <input id="u-nombre" name="nombre" autoComplete="name" maxLength={120} required />
      <label htmlFor="u-empresa">
        {paraCuenta ? (
          'Business name'
        ) : (
          <>
            Business <span className="opcional">(optional)</span>
          </>
        )}
      </label>
      <input id="u-empresa" name="empresa_cliente" autoComplete="organization" maxLength={160} required={paraCuenta} />
      <label htmlFor="u-telefono">Mobile number</label>
      <input id="u-telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" placeholder="(305) 555-0123" maxLength={40} required aria-describedby="u-telefono-ayuda" />
      <p className="ayuda-campo" id="u-telefono-ayuda">
        U.S. number, or any country with its code (for example +52).
      </p>
      <label htmlFor="u-email">
        Email {!paraCuenta && <span className="opcional">(optional)</span>}
      </label>
      <input id="u-email" name="email" type="email" autoComplete="email" maxLength={160} required={paraCuenta} />
      <label htmlFor="u-idioma">Preferred language</label>
      <select id="u-idioma" name="idioma" defaultValue={IDIOMAS[0]}>
        {IDIOMAS.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label htmlFor="u-servicio">{etiquetaInteres}</label>
      <select id="u-servicio" name="servicio" defaultValue={intereses[0]}>
        {intereses.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label htmlFor="u-mensaje">
        Tell us more <span className="opcional">(optional)</span>
      </label>
      <textarea id="u-mensaje" name="mensaje" maxLength={2000} />
      <div className="trampa" aria-hidden="true">
        <label htmlFor="u-web">Leave blank</label>
        <input id="u-web" name="_hp" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="casilla">
        <input type="checkbox" name="consentimiento" required />
        <span>
          I agree that Soulbyte LLC may use my information to respond to this request, as described in its <a href="/privacy/">privacy policy</a>.
        </span>
      </label>
      <label className="casilla">
        <input type="checkbox" name="whatsapp_optin" />
        <span>You may message me on WhatsApp about this request. Reply STOP anytime to opt out.</span>
      </label>
      <button className="boton" type="submit" disabled={enviando}>
        {boton}
      </button>
      <p className="nota">{nota}</p>
      <div className={`estado${estado ? ' visible' : ''}${estado?.error ? ' error' : ''}`} role="status" aria-live="polite">
        {estado?.texto}
      </div>
    </form>
  );
}
