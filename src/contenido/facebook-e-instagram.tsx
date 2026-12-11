/** Contenido de /facebook-e-instagram/: el panel de redes de la plataforma (Facebook, Instagram y TikTok: publicar, responder y respuestas automáticas). */
export const metadatos = {
  titulo: 'Facebook, Instagram y TikTok para empresas en Colombia — Soulbyte',
  descripcion: 'Publica reels y carruseles en Facebook, Instagram y TikTok desde un panel, y responde comentarios y mensajes con reglas que escribes tú, sin IA.',
  ogTitulo: 'Facebook, Instagram y TikTok para empresas en Colombia — Soulbyte',
  ogDescripcion: 'Escribes una vez y sale en las tres redes con el texto ajustado a cada una; los comentarios sin responder, a la vista; y respuestas automáticas con tus reglas.',
  ruta: '/facebook-e-instagram/',
  noIndex: false,
};

export const jsonld: unknown[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://soulbyte.app/' },
      { '@type': 'ListItem', position: 2, name: 'Facebook, Instagram y TikTok', item: 'https://soulbyte.app/facebook-e-instagram/' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Facebook, Instagram y TikTok para empresas',
    serviceType: 'Gestión y respuestas automáticas de la página de Facebook, Messenger, Instagram y TikTok de una empresa',
    url: 'https://soulbyte.app/facebook-e-instagram/',
    provider: { '@type': 'Organization', '@id': 'https://soulbyte.app/#organizacion', name: 'Soulbyte', url: 'https://soulbyte.app/' },
    areaServed: 'CO',
    audience: { '@type': 'BusinessAudience', audienceType: 'Tiendas, marcas y empresas de servicios en Colombia' },
    description:
      'Panel para la página de Facebook, la cuenta profesional de Instagram y la cuenta de TikTok de una empresa: publicaciones con fotos, carruseles y reels, ahora o programadas, en una red o en las tres con el texto ajustado a cada una, e historias en Facebook e Instagram; en Instagram, colaboradores, música en los reels, reel de prueba, encuesta o pregunta para comentar, etiquetas de colaboración pagada y de hecho con IA, e invitaciones para colaborar; publicaciones de Instagram llevadas a Facebook y a TikTok; comentarios de las tres redes y mensajes de Messenger e Instagram en un solo lugar, con los comentarios sin responder a la vista; estadísticas de Instagram y TikTok y comparación con otras cuentas de Instagram, y respuestas automáticas por reglas que escribe la empresa, sin inteligencia artificial: palabras clave, menú del chat, preguntas al abrir el chat, menciones y respuestas a historias de Instagram, avisos al equipo, actividad de 30 días y resumen semanal por correo.',
  },
];

export function Contenido() {
  return (
    <>
      <section className="hero">
        <div className="envoltura hero-grid">
          <div>
            <a className="chip" href="#respuestas">
              <span className="punto" aria-hidden="true"></span>Facebook, Messenger, Instagram y TikTok · API oficial de Meta y de TikTok
            </a>
            <h1>
              Tu Facebook, Instagram y TikTok, <em>desde un solo panel</em>.
            </h1>
            <p className="lead">
              Publica y programa en las tres redes, responde comentarios y mensajes, y deja que las preguntas de siempre se respondan solas con reglas que escribes tú, sin inteligencia artificial. Conectas la página de Facebook y el Instagram de tu empresa, como ya lo hacen Hit-Air Colombia y Ekivibes.
            </p>
            <div className="hero-acciones">
              <a className="btn btn-primario" href="/reservar/">
                Agenda una llamada <svg className="ico"><use href="#i-flecha" /></svg>
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="mailto:hola@soulbyte.app?subject=Quiero%20Facebook%2C%20Instagram%20y%20TikTok%20con%20Soulbyte">
                Hablar con ventas
              </a>
            </div>
            <ul className="confianza">
              <li>
                <svg className="ico"><use href="#i-check-circulo" /></svg>Todo arranca apagado: tú decides qué se responde solo
              </li>
              <li>
                <svg className="ico"><use href="#i-check-circulo" /></svg>Tus páginas y tus seguidores siguen siendo tuyos
              </li>
              <li>
                <svg className="ico"><use href="#i-check-circulo" /></svg>Lo que no tiene regla le llega a tu equipo
              </li>
            </ul>
          </div>
          <div className="marco marco-hero">
            <div className="telefono" role="img" aria-label="Ilustración de un chat de Instagram atendido por Soulbyte: las preguntas al abrir el chat, el menú con botones y la respuesta a la opción Guía de tallas.">
              <div className="chat-cabecera" aria-hidden="true">
                <span className="avatar">TM</span>
                <div>
                  <b>tumarca</b>
                  <small>Instagram · cuenta de empresa</small>
                </div>
              </div>
              <div className="chat-cuerpo" aria-hidden="true">
                <div className="burbuja sale">
                  ¡Hola! Soy el asistente de Tu Marca. ¿En qué te ayudo?
                  <div className="opciones">
                    <span>Estado de mi pedido</span>
                    <span>Guía de tallas</span>
                    <span>Ver catálogo</span>
                    <span>Hablar con asesor</span>
                  </div>
                </div>
                <div className="burbuja entra">
                  Guía de tallas<span className="hora">10:21</span>
                </div>
                <div className="burbuja sale">
                  Aquí está nuestra guía de tallas: tumarca.com/guia-de-tallas. Si me dices tu estatura y tu peso, te ayudamos a elegir.<span className="hora">10:21</span>
                </div>
              </div>
            </div>
            <p className="leyenda">Ilustración con datos de ejemplo.</p>
          </div>
        </div>
      </section>

      <section id="por-red" className="seccion">
        <div className="envoltura">
          <div className="cabecera">
            <p className="eyebrow">Facebook, Messenger e Instagram</p>
            <h2>Lo que haces en cada red, sin salir del panel.</h2>
            <p className="lead">Conectas la página de Facebook de tu empresa y, con ella, su Messenger y su cuenta de Instagram. Desde ese momento, tú y tu equipo hacen todo esto desde un solo lugar.</p>
          </div>
          <div className="dos-columnas">
            <div className="caja">
              <h3>En tu página de Facebook y en Messenger</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Conectar tu página.</b> Eliges la página de tu empresa, y sus comentarios, publicaciones y mensajes nuevos te llegan al momento.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Ver publicaciones y comentarios.</b> Lo que publica la página y lo que le comentan, leído en vivo.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Publicar.</b> Publicaciones con una o varias fotos, reels e historias con foto o con video, ahora o programadas.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Moderar comentarios.</b> Respondes como la página, corriges tus respuestas, ocultas, vuelves a mostrar y eliminas.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Messenger.</b> Lees las conversaciones y las respondes desde el panel o con tus reglas, hasta 24 horas después del último mensaje de la persona.
                  </span>
                </li>
              </ul>
            </div>
            <div className="caja">
              <h3>En tu cuenta de Instagram</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Perfil y publicaciones.</b> El perfil de la cuenta y lo que ha publicado, leídos en vivo.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Publicar.</b> Fotos, carruseles, reels e historias, con cuentas colaboradoras, música en los reels, reel de prueba, encuesta o pregunta para comentar, y las etiquetas de colaboración pagada y de hecho con IA.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Comentarios.</b> Comentas, respondes, ocultas, vuelves a mostrar y eliminas. Instagram no deja editar el texto de un comentario. Las respuestas a tu pregunta para comentar se señalan en el hilo.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Mensajes directos.</b> Lees y respondes las conversaciones, también con fotos o un PDF, con las preguntas al abrir el chat, el agradecimiento a quien te menciona en su historia y la respuesta a quien responde tus historias.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Invitaciones para colaborar.</b> Aceptas o rechazas desde el panel las que te hacen otras cuentas para salir en sus publicaciones.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Estadísticas.</b> Seguidores, alcance, visualizaciones, reposts e interacciones de la cuenta y de cada publicación, cuántos se van de un reel antes de 3 segundos y los números de las historias al aire. Y te comparas con otras cuentas profesionales, como las de tu competencia.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <p className="nota">La cuenta de Instagram debe ser profesional y estar conectada a la página. Tu página, tu cuenta y sus seguidores siguen siendo de tu empresa.</p>
        </div>
      </section>

      <section id="que-hace" className="seccion suave">
        <div className="envoltura">
          <div className="cabecera">
            <p className="eyebrow">Qué hace el panel</p>
            <h2>Tus redes en un solo lugar, leídas en vivo.</h2>
            <p className="lead">Sin saltar entre la app de Facebook, la de Instagram, la de TikTok y Business Suite. Si manejas varias marcas, cambias de una a otra con el mismo usuario.</p>
          </div>
          <div className="bento">
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-calendario" /></svg></span>
              <h3>Publicar y programar</h3>
              <p>Foto, carrusel de hasta diez fotos o reel, en Facebook, Instagram, TikTok o las tres, y también historias en Facebook e Instagram, ahora o con fecha y hora. En Instagram invitas hasta tres cuentas como colaboradoras de una publicación o de un reel. Si una red falla por algo pasajero, la programada se reintenta sola.</p>
            </article>
            <article className="baldosa ancha">
              <span className="icono"><svg className="ico"><use href="#i-capas" /></svg></span>
              <h3>Un texto, tres redes</h3>
              <p>Escribes una vez y ves cómo sale en cada red antes de publicar. En Instagram y TikTok, donde los enlaces no se pueden tocar, pasan a «el enlace de la bio»; Instagram se queda con hasta 30 hashtags y Facebook con los tres primeros de un bloque al final, y cada red recibe su largo. Si quieres, cambias a mano el texto de una red.</p>
            </article>
            <article className="baldosa ancha">
              <span className="icono"><svg className="ico"><use href="#i-rayo" /></svg></span>
              <h3>Opciones de Instagram</h3>
              <p>Música o el sonido de otro reel en tus reels, reel de prueba para mostrárselo primero a quienes no te siguen, encuesta o pregunta para comentar —con el resultado de la encuesta y las respuestas a la vista en el panel— y las etiquetas de colaboración pagada y de hecho con IA.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-imagen" /></svg></span>
              <h3>Llevar a Facebook y a TikTok</h3>
              <p>Lo que ya publicaste en Instagram lo llevas a Facebook o a TikTok con sus fotos o su video y su texto. Lo revisas y lo publicas.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-chat" /></svg></span>
              <h3>Comentarios</h3>
              <p>Responde, oculta o elimina los comentarios de Facebook, Instagram y TikTok sin entrar a cada red. Los que nadie ha respondido quedan a la vista en tu bandeja hasta que alguien los atiende.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-usuarios" /></svg></span>
              <h3>Mensajes de Messenger e Instagram</h3>
              <p>Las conversaciones de las dos bandejas, con respuesta desde el panel: por Instagram también con fotos o un PDF, y en las dos citando un mensaje puntual. Lo que llega aparece al momento, sin recargar; si lo enciendes, la persona ve «visto» y «escribiendo…», y cuando respondes tú, el asistente se hace a un lado con esa persona durante 12 horas.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-grafico" /></svg></span>
              <h3>Estadísticas de Instagram y TikTok</h3>
              <p>Seguidores, alcance, visualizaciones, visitas al perfil e interacciones de 7, 14 o 28 días, y los números de cada publicación. En Instagram, también los reposts, cuántos se van de un reel antes de 3 segundos y las historias al aire con los toques en su enlace.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-porcentaje" /></svg></span>
              <h3>Comparar con otras cuentas</h3>
              <p>Tu cuenta de Instagram al lado de hasta cinco cuentas profesionales, como las de tu competencia: seguidores, cuánto publican, me gusta y comentarios por publicación, interacción y vistas por reel.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-campana" /></svg></span>
              <h3>Resumen cada lunes</h3>
              <p>Seguidores y cuánto cambiaron, alcance, publicaciones de la semana y lo que respondió el asistente, por tema, en el correo de tu negocio.</p>
            </article>
            <article className="baldosa">
              <span className="icono"><svg className="ico"><use href="#i-documento" /></svg></span>
              <h3>Actividad</h3>
              <p>Qué se respondió, a quién y con qué regla en los últimos 30 días, y lo que no se pudo enviar.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="respuestas" className="seccion">
        <div className="envoltura division">
          <div className="division-texto">
            <p className="eyebrow">Respuestas automáticas · Facebook e Instagram</p>
            <h2>Tú escribes las reglas. El panel las cumple, sin inventar nada.</h2>
            <p className="lead">Cada respuesta sale de un texto que escribiste. Lo que no tiene regla le llega a tu equipo, y cada parte tiene su interruptor.</p>
            <ul className="lista-check">
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Palabras clave.</b> «Precio», «talla», «envío»… valen al comienzo de una palabra y sin tildes. Cada regla responde en público, le escribe por privado a quien comentó, oculta el comentario o avisa a tu equipo.
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Menú del chat.</b> Un saludo y hasta cinco opciones como botones, cada una con su respuesta, y al final siempre «Hablar con alguien».
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Preguntas al abrir el chat.</b> Antes del primer mensaje, Messenger e Instagram muestran tus primeras opciones para tocar.
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Menciones de Instagram.</b> Agradece por mensaje a quien te menciona en su historia y te avisa cuando te mencionan en comentarios o publicaciones.
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Respuestas a tus historias.</b> A quien responde una historia de tu Instagram le contestas con tu texto, una vez al día, y cada historia al aire puede tener su propia respuesta.
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Una persona cuando hace falta.</b> «Hablar con alguien» avisa a tu equipo y el asistente deja de responderle solo a esa persona. Con «stop» no le vuelve a responder hasta que escriba «hola».
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>Quien pregunta queda para seguimiento.</b> Si lo enciendes, quien recibe la respuesta de una regla, elige una opción del menú o pide hablar con alguien queda en tu lista de Solicitudes, con el tema por el que preguntó y un botón para escribirle. Una por persona cada 30 días, sin repetidos.
                </span>
              </li>
              <li>
                <svg className="ico"><use href="#i-check" /></svg>
                <span>
                  <b>«¿Cómo va mi pedido?» en el mismo chat.</b> Con tu tienda en línea conectada, quien escribe «pedido 84» y el correo de su compra recibe el estado y la guía por Messenger o por Instagram. Si no se puede confirmar, pasa a una persona de tu equipo.
                </span>
              </li>
            </ul>
            <p className="nota">Funciona en la página de Facebook de tu empresa y en la cuenta de Instagram conectada a ella. La cuenta de Instagram debe ser profesional.</p>
          </div>
          <div className="marco">
            <div className="publicacion" role="img" aria-label="Ilustración de una publicación con comentarios: las preguntas por el precio y por los envíos reciben respuestas automáticas.">
              <div className="publicacion-cabeza" aria-hidden="true">
                <span className="avatar">TM</span>tumarca
              </div>
              <div className="publicacion-imagen" aria-hidden="true">
                <span>Nueva colección</span>
              </div>
              <div className="comentarios" aria-hidden="true">
                <div>
                  <b>andres.moto</b> ¿Precio?
                </div>
                <div className="respuesta">
                  <b>tumarca</b>
                  <span className="marca-auto">Automático</span> ¡Hola! Te escribimos por mensaje privado con precios y tallas.
                </div>
                <div>
                  <b>carolina.r</b> ¿Hacen envíos a Cali?
                </div>
                <div className="respuesta">
                  <b>tumarca</b>
                  <span className="marca-auto">Automático</span> ¡Hola! Enviamos a todo Colombia. El costo lo ves al pagar, según tu ciudad.
                </div>
              </div>
            </div>
            <p className="leyenda">Ilustración con datos de ejemplo.</p>
          </div>
        </div>
      </section>

      <section id="tiktok" className="seccion suave">
        <div className="envoltura">
          <div className="cabecera">
            <p className="eyebrow">TikTok · API oficial de TikTok for Business</p>
            <h2>TikTok, en el mismo panel que tus otras redes.</h2>
            <p className="lead">Conectas la cuenta de TikTok de tu empresa entrando con su usuario, sin darnos la contraseña, y queda como una red más: publicas, respondes y ves sus números junto a Facebook e Instagram.</p>
          </div>
          <div className="dos-columnas">
            <div className="caja">
              <h3>Publicar</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Reels como video.</b> El mismo reel de Facebook e Instagram sale en TikTok, con videos de hasta 10 minutos.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Fotos como carrusel.</b> Una publicación con fotos sale en TikTok como carrusel de fotos, de 1 a 35, ajustadas al tamaño que TikTok acepta.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>
                    <b>Desde Instagram.</b> Lo que ya publicaste en Instagram lo llevas a TikTok con su video o sus fotos y su texto. Las historias no van a TikTok.
                  </span>
                </li>
              </ul>
            </div>
            <div className="caja">
              <h3>Comentarios y estadísticas</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-chat" /></svg>
                  <span>
                    <b>Comentarios.</b> Los de cada publicación, también los ocultos: respondes como la cuenta, ocultas o vuelves a mostrar los de otras personas y eliminas los tuyos.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-grafico" /></svg>
                  <span>
                    <b>Estadísticas.</b> Seguidores, visualizaciones, espectadores, visitas al perfil, me gusta, comentarios y compartidos de 7, 14 o 28 días, y los números de cada publicación.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-reloj" /></svg>
                  <span>
                    <b>Límites de TikTok.</b> Hasta 15 publicaciones al día por cuenta; lo que va a TikTok sale en segundo plano y el panel te avisa cuando quedó publicado.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <p className="nota">Las respuestas automáticas por palabra clave son de Facebook e Instagram; en TikTok los comentarios se responden desde el panel.</p>
        </div>
      </section>

      <section id="limites" className="seccion">
        <div className="envoltura">
          <div className="cabecera">
            <p className="eyebrow">Límites</p>
            <h2>Responde rápido, pero no le escribe de más a nadie.</h2>
          </div>
          <div className="dos-columnas">
            <div className="caja">
              <h3>Lo que nunca hace</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>Responderle a tu propia página o a tu propia cuenta.</span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>Responder comentarios editados o lo que llegó hace más de seis horas.</span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>Repetirle la misma regla a la misma persona antes de una hora, o mandarle el menú más de una vez cada media hora.</span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>Pasar de 120 respuestas automáticas por hora en tu negocio.</span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-check-circulo" /></svg>
                  <span>Decir algo de un pedido sin que tu tienda confirme que es de quien pregunta, ni responderlo en un comentario.</span>
                </li>
              </ul>
            </div>
            <div className="caja estado-fase">
              <h3>Lo que no cambia</h3>
              <ul>
                <li>
                  <svg className="ico"><use href="#i-llave" /></svg>
                  <span>
                    <b>Tus cuentas siguen siendo tuyas.</b> La página, la cuenta de Instagram y sus seguidores siguen en el portafolio de tu empresa en Meta, y la cuenta de TikTok sigue a tu nombre. Retiras el acceso cuando quieras desde Meta Business Suite, desde TikTok o desde el panel.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-escudo" /></svg>
                  <span>
                    <b>Sin contraseñas.</b> La página se comparte con Soulbyte desde Meta y TikTok se conecta entrando con tu usuario: nunca te pedimos la clave de Facebook, de Instagram ni de TikTok.
                  </span>
                </li>
                <li>
                  <svg className="ico"><use href="#i-pausa" /></svg>
                  <span>
                    <b>Se apaga con un clic.</b> Si apagas los mensajes, también se quitan de Meta las preguntas al abrir el chat.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="como-se-conecta" className="seccion suave">
        <div className="envoltura">
          <div className="cabecera">
            <p className="eyebrow">Cómo se conecta</p>
            <h2>Tres pasos, sin instalar nada.</h2>
          </div>
          <ol className="pasos pasos-3">
            <li>
              <h3>Compartes tu página</h3>
              <p>En la configuración de tu negocio en Meta agregas a Soulbyte como socio y le compartes tu página de Facebook y la cuenta profesional de Instagram conectada a ella. No entregas contraseñas.</p>
            </li>
            <li>
              <h3>La habilitamos en tu panel</h3>
              <p>Tu página aparece en Redes con sus publicaciones, comentarios, mensajes y estadísticas, y la conectas con un clic. TikTok lo conectas tú, entrando con el usuario de tu cuenta.</p>
            </li>
            <li>
              <h3>Escribes tus reglas</h3>
              <p>Las palabras clave, el menú del chat y los avisos a tu equipo. Pruebas, y enciendes cada parte cuando quieras.</p>
            </li>
          </ol>
          <div className="hero-acciones centrado">
            <a className="btn btn-primario" href="/reservar/">
              Agenda una llamada <svg className="ico"><use href="#i-flecha" /></svg>
            </a>
          </div>
        </div>
      </section>

      <section id="preguntas" className="seccion faq">
        <div className="envoltura faq-grid">
          <div className="cabecera-lateral">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2>Sobre Facebook, Instagram y TikTok con Soulbyte.</h2>
            <p className="lead">
              ¿Otra duda? Escríbenos a <a href="mailto:hola@soulbyte.app">hola@soulbyte.app</a>.
            </p>
          </div>
          <div>
            <details>
              <summary>¿Usan inteligencia artificial para responder?</summary>
              <p>No. Cada respuesta es un texto que escribes tú en el panel. Si un mensaje no coincide con ninguna regla, el asistente responde que lo recibió y le avisa a tu equipo.</p>
            </details>
            <details>
              <summary>¿Tengo que darles mi contraseña de Facebook o de Instagram?</summary>
              <p>No. Compartes la página con Soulbyte desde la configuración de tu negocio en Meta y puedes retirar ese acceso cuando quieras.</p>
            </details>
            <details>
              <summary>¿Qué pasa si un cliente quiere hablar con una persona?</summary>
              <p>Toca «Hablar con alguien» o lo pide, tu equipo recibe el aviso y el asistente deja de responderle solo. Si alguien de tu equipo le contesta desde el panel, el asistente se calla 12 horas con esa persona.</p>
            </details>
            <details>
              <summary>¿Qué puedo publicar y programar?</summary>
              <p>Fotos, carruseles de hasta diez fotos, reels e historias, ahora o con fecha y hora. El carrusel sale en Instagram como carrusel, en Facebook como una publicación con varias fotos y en TikTok como carrusel de fotos; el reel, como reel en Facebook si es vertical y dura hasta 90 segundos (si no, como video de la página) y como video en TikTok. Las historias, con foto o con video, van a Instagram y a Facebook; en Facebook, el video va vertical. En Instagram, además, música en los reels, reel de prueba, encuesta o pregunta para comentar y las etiquetas de colaboración pagada y de hecho con IA; la de colaboración pagada pide tener activadas las herramientas de contenido de marca de tu cuenta.</p>
            </details>
            <details>
              <summary>¿Tengo que escribir un texto para cada red?</summary>
              <p>No. Escribes uno y el panel lo ajusta a cada red con reglas fijas, sin inteligencia artificial: los enlaces pasan a «el enlace de la bio» en Instagram y TikTok, y cada red recibe su largo y sus hashtags. Antes de publicar ves cómo sale en cada una y, si quieres, cambias a mano el de una red.</p>
            </details>
            <details>
              <summary>¿Sirve para cualquier página?</summary>
              <p>Para la página de Facebook de tu empresa y la cuenta profesional de Instagram conectada a ella. En TikTok, la cuenta de tu empresa autoriza la conexión por su lado.</p>
            </details>
            <details>
              <summary>¿Cuánto cuesta?</summary>
              <p>La instalación y la operación se cotizan según tus canales. Escríbenos a hola@soulbyte.app y te enviamos la propuesta.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="seccion" style={{ paddingTop: '0' }}>
        <div className="envoltura">
          <div className="cta">
            <div>
              <h2>Agenda una llamada y te mostramos el panel con tus redes.</h2>
              <p>Revisamos qué te preguntan hoy en comentarios y mensajes, y armamos contigo las primeras reglas.</p>
            </div>
            <div className="hero-acciones">
              <a className="btn btn-claro" href="/reservar/">
                Agenda una llamada <svg className="ico"><use href="#i-flecha" /></svg>
              </a>{' '}
              <a className="btn btn-oscuro-contorno" href="mailto:hola@soulbyte.app?subject=Quiero%20Facebook%2C%20Instagram%20y%20TikTok%20con%20Soulbyte">
                Escribirnos
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
