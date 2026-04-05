import React from 'react';

/**
 * Blog posts data.
 * Each post has:
 *  - slug: URL-friendly identifier  (becomes /blog/[slug])
 *  - title: H1 + <title> tag
 *  - description: meta description (150-160 chars)
 *  - date: ISO date string
 *  - readTime: estimated reading minutes
 *  - category: tag label
 *  - accent: brand color for category
 *  - excerpt: 2-3 sentences for landing preview card
 *  - keywords: primary + secondary for on-page SEO
 *  - content: JSX body of the post
 */

export const POSTS = [
  {
    slug: 'diseno-web-mendoza-guia-completa',
    title: 'Diseño web en Mendoza: qué tener en cuenta antes de contratar',
    description:
      'Guía completa para contratar un estudio de diseño web en Mendoza. Qué preguntar, qué evitar y cómo asegurarte de que tu inversión genere resultados reales.',
    date: '2025-03-15',
    readTime: 6,
    category: 'Diseño Web',
    accent: '#8B5CF6',
    excerpt:
      'Contratar un estudio de diseño web en Mendoza puede ser una de las mejores inversiones para tu negocio… o un dolor de cabeza si elegís mal. Esta guía te dice exactamente qué preguntar antes de firmar.',
    keywords: ['diseño web Mendoza', 'agencia web Mendoza', 'contratar diseñador web Argentina'],
    content: (
      <>
        <p>
          El mercado de diseño web en Mendoza creció muchísimo en los últimos años. Cada vez hay más
          opciones: desde freelancers hasta estudios boutique y agencias grandes. El problema es que
          la calidad varía enormemente, y muchos negocios terminan pagando por resultados mediocres.
        </p>
        <p>
          Esta guía te da el mapa completo para tomar una decisión inteligente.
        </p>

        <h2>1. Portafolio real, no templates</h2>
        <p>
          Lo primero que tenés que pedir es el portafolio. No alcanza con que te muestren imágenes —
          pedí los links reales de los proyectos. Entrá a cada uno, navegalo en el celular, medí la
          velocidad. Un buen diseñador web no tiene miedo de que revises su trabajo en profundidad.
        </p>
        <p>
          Desconfiá si todos los proyectos se ven exactamente igual: podría ser un template de
          Squarespace o Wix con el logo cambiado. Un sitio personalizado tiene que sentirse único.
        </p>

        <h2>2. Preguntá quién hace el trabajo</h2>
        <p>
          Algunos estudios "subcontratan" el trabajo a equipos en otros países o a freelancers sin
          experiencia. No está mal si son transparentes, pero tenés que saberlo. Preguntá directamente:
          ¿quién va a diseñar y desarrollar mi sitio? ¿Puedo hablar con esa persona?
        </p>

        <h2>3. SEO desde el día uno</h2>
        <p>
          Un sitio hermoso que Google no puede indexar es dinero tirado. Asegurate de que el estudio
          incluya al menos SEO técnico básico: URLs limpias, meta tags, estructura de headings, velocidad
          de carga optimizada y diseño mobile-first.
        </p>
        <p>
          En Mendoza, si tu negocio es local, también necesitás SEO local: Google Business Profile
          vinculado, datos estructurados (schema LocalBusiness) y contenido orientado a búsquedas
          locales como "diseño web Mendoza" o "tienda online Mendoza".
        </p>

        <h2>4. Qué incluye el precio</h2>
        <p>
          El precio más bajo no siempre es la mejor opción. Preguntá qué incluye exactamente:
        </p>
        <ul>
          <li>¿Hosting y dominio?</li>
          <li>¿Soporte post-lanzamiento? ¿Por cuánto tiempo?</li>
          <li>¿Revisiones ilimitadas o con límite?</li>
          <li>¿Entrenamiento para que puedas editar el contenido vos mismo?</li>
        </ul>

        <h2>5. Plazos de entrega claros</h2>
        <p>
          Un estudio serio te da un plazo estimado antes de empezar. Si alguien no puede decirte
          cuándo vas a tener el sitio listo, es una señal de alerta. Los mejores estudios en Mendoza
          trabajan con plazos de 4 a 10 días para proyectos estándar.
        </p>

        <h2>Conclusión</h2>
        <p>
          Contratar diseño web en Mendoza con el estudio correcto puede triplicar tus consultas,
          automatizar tu captación de clientes y diferenciarte de la competencia local. Tomá el tiempo
          para comparar, hacer las preguntas correctas y no te quedes solo con el precio.
        </p>
        <p>
          En Bit.Med Estudio llevamos proyectos a clientes de toda Argentina con foco en resultados
          reales. Si querés una consulta sin compromiso, escribinos por WhatsApp.
        </p>
      </>
    ),
  },
  {
    slug: 'que-es-n8n-automatizacion-negocios-argentina',
    title: 'n8n: cómo automatizar tu negocio sin saber programar',
    description:
      'Qué es n8n, para qué sirve y cómo los negocios argentinos lo usan para ahorrar tiempo, eliminar errores y escalar sin contratar más personal.',
    date: '2025-03-28',
    readTime: 7,
    category: 'Automatización',
    accent: '#EC4899',
    excerpt:
      '¿Seguís copiando datos de un formulario a una planilla de cálculo a mano? n8n puede hacer eso —y mucho más— de forma automática. Te explicamos cómo sin tecnicismos.',
    keywords: ['n8n automatización', 'automatización negocios Argentina', 'automatizar procesos sin programar'],
    content: (
      <>
        <p>
          Imaginate que cada vez que alguien llena tu formulario de contacto, automáticamente:
        </p>
        <ul>
          <li>Se guarda en tu CRM</li>
          <li>Te llega un mensaje por WhatsApp</li>
          <li>El cliente recibe un email de bienvenida</li>
          <li>Se agenda una tarea en tu tablero de Trello</li>
        </ul>
        <p>
          Todo eso en menos de 3 segundos, sin que vos hagas nada. Eso es n8n.
        </p>

        <h2>¿Qué es n8n exactamente?</h2>
        <p>
          n8n es una herramienta de automatización de flujos de trabajo (workflow automation). Funciona
          conectando diferentes aplicaciones entre sí: tu formulario web, tu email, tu WhatsApp Business,
          tu Google Sheets, tu CRM, y prácticamente cualquier servicio que tenga una API.
        </p>
        <p>
          Lo que lo diferencia de Zapier o Make es que es open-source: podés instalarlo en tu propio
          servidor, lo que lo hace más seguro, más barato y sin límites de operaciones mensuales.
        </p>

        <h2>¿Para qué lo usan los negocios en Argentina?</h2>

        <h3>Captura de leads automática</h3>
        <p>
          Cada lead que completa un formulario en tu web va directo a tu CRM (HubSpot, Notion, Airtable,
          una planilla de Google). Sin copiar, sin pegar, sin errores. Los datos llegan en segundos.
        </p>

        <h3>Atención al cliente con IA</h3>
        <p>
          Combinando n8n con modelos de lenguaje (como GPT-4), podés crear un bot que responde
          preguntas frecuentes de tus clientes por WhatsApp o email, las 24 horas del día.
          Se entrena con la información de tu negocio.
        </p>

        <h3>Reportes automáticos</h3>
        <p>
          Todos los lunes a las 8am te llega por email o Slack un resumen de tus ventas de la semana,
          el stock actual, las consultas pendientes y lo que necesitás saber para arrancar la semana
          con información real.
        </p>

        <h3>Integraciones entre herramientas</h3>
        <p>
          n8n tiene más de 400 integraciones nativas: Gmail, WhatsApp, Mercado Libre, Instagram,
          Shopify, WordPress, Stripe, PayPal, HubSpot, Slack, Trello, Notion y muchas más.
        </p>

        <h2>¿Cuánto cuesta implementarlo?</h2>
        <p>
          El software en sí es gratuito (open-source). Lo que tiene costo es la implementación:
          configurar los flujos, conectar las herramientas y adaptarlo a tu negocio. En Bit.Med Estudio
          ofrecemos paquetes de automatización desde $20.000 si ya tenés un sitio web, o desde $30.000
          como complemento a un proyecto nuevo.
        </p>

        <h2>¿Lo puedo operar yo mismo?</h2>
        <p>
          Sí. Una vez configurado, los workflows corren solos. Si querés modificar algo, la interfaz
          visual de n8n es bastante intuitiva. También podés pedirnos soporte cuando lo necesitás —
          incluimos 12 meses de acompañamiento en todos nuestros proyectos.
        </p>

        <h2>¿Por dónde empezar?</h2>
        <p>
          Lo más efectivo es identificar el proceso manual que más tiempo te consume o el que más
          errores genera. Ese es el primero para automatizar. Después se va sumando de a poco.
        </p>
        <p>
          Si querés saber qué procesos de tu negocio se pueden automatizar, escribinos por WhatsApp
          y hacemos un análisis gratuito.
        </p>
      </>
    ),
  },
  {
    slug: 'landing-page-vs-sitio-web-cual-necesito',
    title: 'Landing page vs sitio web: ¿cuál necesita tu negocio?',
    description:
      'La diferencia entre una landing page y un sitio web completo, cuándo conviene cada opción y cómo elegir según tu objetivo de negocio.',
    date: '2025-04-01',
    readTime: 5,
    category: 'Estrategia Digital',
    accent: '#06B6D4',
    excerpt:
      'Muchos negocios invierten en un sitio web grande cuando lo que realmente necesitaban era una landing page enfocada. O al revés. La diferencia importa, y el error sale caro.',
    keywords: ['landing page Argentina', 'landing page vs sitio web', 'cuándo hacer landing page'],
    content: (
      <>
        <p>
          Es una de las preguntas más frecuentes que recibimos: "¿necesito una landing page o un sitio
          web completo?". La respuesta depende de tu objetivo, tu presupuesto y el momento en que está
          tu negocio.
        </p>

        <h2>¿Qué es una landing page?</h2>
        <p>
          Una landing page (página de aterrizaje) es una página única diseñada con un solo objetivo:
          convertir al visitante en lead o cliente. No tiene menú de navegación con decenas de opciones,
          no tiene blog, no tiene sección "sobre nosotros" extensa. Todo apunta a una acción: que te
          escriban, que compren, que se suscriban.
        </p>

        <h2>¿Qué es un sitio web completo?</h2>
        <p>
          Un sitio web completo tiene múltiples páginas: inicio, servicios, quiénes somos, portafolio,
          blog, contacto. Permite construir autoridad de marca a largo plazo, posicionarse en más
          keywords de búsqueda y dar información detallada sobre todo lo que ofrecés.
        </p>

        <h2>¿Cuándo conviene una landing page?</h2>
        <ul>
          <li>Estás lanzando un producto o servicio nuevo y querés validarlo rápido</li>
          <li>Tenés una campaña de publicidad (Google Ads, Meta Ads) y necesitás una página de destino enfocada</li>
          <li>Tu objetivo es claro y único: que te contacten para presupuestar</li>
          <li>Tenés presupuesto limitado y querés el máximo impacto con mínimo costo</li>
          <li>Sos consultor, profesional independiente o tenés un servicio específico</li>
        </ul>

        <h2>¿Cuándo conviene un sitio web completo?</h2>
        <ul>
          <li>Tenés múltiples servicios o líneas de negocio</li>
          <li>Querés posicionarte orgánicamente en Google con contenido (SEO)</li>
          <li>Necesitás construir credibilidad institucional</li>
          <li>Tenés un e-commerce con catálogo de productos</li>
          <li>Tu negocio tiene clientes recurrentes que vuelven a buscar información</li>
        </ul>

        <h2>¿Cuánto tarda y cuesta cada opción?</h2>
        <p>
          En Bit.Med Estudio, una landing page tarda entre 4 y 7 días y arranca desde $175.000 ARS.
          Un e-commerce completo tarda entre 7 y 10 días desde $200.000 ARS. En ambos casos el plazo
          depende de qué tan complejo sea el diseño y cuántos datos nos proveas de entrada.
        </p>

        <h2>El error más común</h2>
        <p>
          Muchos negocios con poca presencia online creen que necesitan un sitio enorme para ser
          tomados en serio. En realidad, una landing page bien hecha, con buena copy y optimizada
          para conversión, supera en resultados a un sitio de 10 páginas hecho a medias.
        </p>
        <p>
          Lo contrario también pasa: negocios con mucho para mostrar se limitan a una sola página
          cuando podrían construir autoridad con más contenido.
        </p>

        <h2>¿Cuál es tu caso?</h2>
        <p>
          Si no estás seguro de cuál necesitás, contanos en qué momento está tu negocio y qué
          objetivo querés cumplir. Te damos una recomendación honesta antes de presupuestarte cualquier
          cosa. Sin compromiso.
        </p>
      </>
    ),
  },
];
