import type { Metadata } from "next";
import Link from "next/link";
import CookieSettingsButton from "../../components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Privacy and cookie policy",
  description:
    "How T&C Ninja handles your questions, logs and optional Google Analytics cookies. Política de privacidad y cookies en inglés y español.",
  alternates: { canonical: "/privacy" },
};

const H2 = "text-xl font-bold text-zinc-100 mt-8 mb-2";
const BUTTON =
  "mt-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium transition-colors";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-300 p-4 md:p-12 font-sans">
      <div className="max-w-3xl mx-auto leading-relaxed space-y-3">
        <Link href="/" className="text-emerald-400 hover:text-emerald-300 text-sm underline underline-offset-2">
          ← T&amp;C Ninja
        </Link>
        <h1 className="text-3xl font-black tracking-tight text-zinc-100">Privacy and cookie policy</h1>
        <p className="text-sm text-zinc-500">
          English · <a className="underline underline-offset-2" href="#es">Español</a>
        </p>

        <section id="en" lang="en">
          <p className="text-sm text-zinc-500">Last updated: 30 November 2026</p>

          <h2 className={H2}>1. Controller</h2>
          <p>T&amp;C Ninja is a Marabunta Labs project. Contact: rodolerio@gmail.com.</p>

          <h2 className={H2}>2. What data is processed</h2>
          <p>
            You do not need an account, and the site does not ask for your name or email. The questions you type and
            the platforms you select are processed to produce an answer:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Your question, the recent turns of the conversation, the selected platforms and the language are sent
              from your browser to the T&amp;C Ninja backend.
            </li>
            <li>
              The backend sends the question (and, for follow-ups, the recent conversation) to the Google Gemini API to
              detect which platforms you mean, rewrite follow-up questions, compute the embedding used for search,
              rerank the results and write the answer.
            </li>
            <li>
              The search itself runs against a Supabase database that holds the public Terms &amp; Conditions of the
              platforms. That database receives the search query (as text and as an embedding) but stores no user data.
            </li>
            <li>
              Questions and answers are not saved in a database and are not linked to any account. They only live in
              your browser tab until you close or reload it.
            </li>
            <li>
              Like any web service, the backend keeps technical request logs: date and time, HTTP method and path,
              response code, duration and a random request identifier. When a follow-up question is rewritten, the
              rewritten search query is also written to those logs, so avoid including personal data in your
              questions. The hosting of the frontend (Vercel) also processes technical data such as your IP address to
              serve the pages.
            </li>
          </ul>
          <p>
            <strong>Cookie-free analytics.</strong> This site uses Vercel Web Analytics, which counts visits in
            aggregate without cookies or personal identifiers.
          </p>
          <p>
            <strong>Web analytics (only with your consent).</strong> If you click &ldquo;Accept&rdquo;, we use Google
            Analytics 4 to measure, in aggregate, how the site is used: pages visited, visit duration, device and
            browser type, and approximate location (country and city). Google Analytics 4 does not log or store IP
            addresses. It sets the <code>_ga</code> and <code>_ga_&lt;ID&gt;</code> cookies (up to 2 years). We do not
            use this data for advertising or to build personal profiles. If you reject, nothing is loaded.
          </p>
          <p>
            <strong>Product analytics and errors (only with your consent).</strong> If you click &ldquo;Accept&rdquo;, we also use PostHog (data hosted in the EU) to see how the site is used and to catch bugs: page views, whether a question was sent and answered (and how long the answer took), device and browser type, and technical errors on the site (error message and trace). The text of your questions and answers is never sent to PostHog. PostHog receives your IP address with each event, uses it only to estimate country and city, and does not store it. It keeps a random identifier in your browser (localStorage and the <code>ph_…_posthog</code> cookie, up to 1 year) that is not linked to your account or email. We do not record your screen or use this data for advertising. If you click &ldquo;Reject&rdquo; or do not answer, PostHog is not loaded.
          </p>

          <h2 className={H2}>3. Legal basis</h2>
          <p>
            Your consent (GDPR art. 6.1(a) and Spanish LSSI art. 22.2) for Google Analytics and PostHog. You can withdraw it at any
            time with the button below or by clearing your browser cookies. Rejecting does not limit your use of the
            site. Processing your questions to answer them, and keeping basic technical logs, rests on our legitimate
            interest in providing and securing the service (art. 6.1(f)).
          </p>

          <h2 className={H2}>4. Recipients and transfers</h2>
          <p>
            Google Ireland Limited provides Google Analytics, and Google provides the Gemini API; both may transfer
            data to Google LLC (USA) under the EU-US Data Privacy Framework. Other processors: Vercel (frontend
            hosting and Web Analytics), PostHog (product analytics and errors, only with your consent; data hosted in the EU) and Supabase (database of public documents).
          </p>

          <h2 className={H2}>5. Retention</h2>
          <p>
            Google Analytics data is kept for up to 14 months and PostHog data for up to 1 year. T&amp;C Ninja does not store your questions. Technical
            logs are kept only for the time needed to operate and debug the service.
          </p>

          <h2 className={H2}>6. Your rights</h2>
          <p>
            You can exercise your rights of access, rectification, erasure, objection, restriction and portability by
            writing to rodolerio@gmail.com. If you believe your data has not been handled properly, you can complain
            to the Spanish Data Protection Agency (www.aepd.es).
          </p>

          <h2 className={H2}>7. Changes</h2>
          <p>If this policy changes, this page will be updated with a new date.</p>
          <CookieSettingsButton className={BUTTON}>Manage cookies</CookieSettingsButton>
        </section>

        <hr className="border-zinc-800 my-10" />

        <section id="es" lang="es">
          <h2 className="text-2xl font-black text-zinc-100">Política de privacidad y cookies</h2>
          <p className="text-sm text-zinc-500">Última actualización: 30 de noviembre de 2026</p>

          <h2 className={H2}>1. Responsable</h2>
          <p>T&amp;C Ninja es un proyecto de Marabunta Labs. Contacto: rodolerio@gmail.com.</p>

          <h2 className={H2}>2. Qué datos se tratan</h2>
          <p>
            No hace falta registrarse y la web no te pide nombre ni correo. Las preguntas que escribes y las
            plataformas que seleccionas se tratan para generar la respuesta:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Tu pregunta, los últimos turnos de la conversación, las plataformas seleccionadas y el idioma se envían
              desde tu navegador al backend de T&amp;C Ninja.
            </li>
            <li>
              El backend envía la pregunta (y, en preguntas de seguimiento, la conversación reciente) a la API de
              Google Gemini para detectar de qué plataformas hablas, reescribir preguntas de seguimiento, calcular el
              embedding de la búsqueda, reordenar los resultados y redactar la respuesta.
            </li>
            <li>
              La búsqueda se hace en una base de datos de Supabase que contiene los términos y condiciones públicos de
              las plataformas. Esa base de datos recibe la consulta de búsqueda (como texto y como embedding), pero no
              guarda datos de usuarios.
            </li>
            <li>
              Las preguntas y respuestas no se guardan en ninguna base de datos ni se asocian a una cuenta. Solo
              existen en la pestaña de tu navegador hasta que la cierras o la recargas.
            </li>
            <li>
              Como cualquier servicio web, el backend conserva registros técnicos de las peticiones: fecha y hora,
              método y ruta HTTP, código de respuesta, duración y un identificador aleatorio de petición. Cuando se
              reescribe una pregunta de seguimiento, la consulta reescrita también se escribe en esos registros, así
              que evita incluir datos personales en tus preguntas. El alojamiento del frontend (Vercel) también trata
              datos técnicos, como tu dirección IP, para servir las páginas.
            </li>
          </ul>
          <p>
            <strong>Analítica sin cookies.</strong> Esta web usa Vercel Web Analytics, que mide visitas de forma
            agregada sin cookies ni identificadores personales.
          </p>
          <p>
            <strong>Analítica web (solo con tu consentimiento).</strong> Si pulsas «Aceptar», usamos Google Analytics 4
            para medir de forma agregada cómo se usa la web: páginas visitadas, duración de la visita, tipo de
            dispositivo y navegador, y ubicación aproximada (país y ciudad). Google Analytics 4 no registra ni almacena
            direcciones IP. Instala las cookies <code>_ga</code> y <code>_ga_&lt;ID&gt;</code> (hasta 2 años). No
            usamos estos datos para publicidad ni para elaborar perfiles personales. Si rechazas, no se carga nada.
          </p>
          <p>
            <strong>Analítica de producto y errores (solo con tu consentimiento).</strong> Si pulsas «Aceptar», usamos también PostHog (con los datos alojados en la UE) para saber cómo se usa la web y detectar fallos: páginas vistas, si se envió una pregunta y se recibió respuesta (y cuánto tardó), tipo de dispositivo y navegador, y los errores técnicos de la web (mensaje y traza del fallo). El texto de tus preguntas y de las respuestas no se envía nunca a PostHog. PostHog recibe tu dirección IP con cada evento, la usa solo para estimar el país y la ciudad y no la guarda. Guarda en tu navegador un identificador aleatorio (localStorage y la cookie <code>ph_…_posthog</code>, hasta 1 año) que no está vinculado a tu cuenta ni a tu correo. No grabamos tu pantalla ni usamos estos datos para publicidad. Si pulsas «Rechazar» o no respondes, PostHog no se carga.
          </p>

          <h2 className={H2}>3. Base legal</h2>
          <p>
            Tu consentimiento (art. 6.1.a RGPD y art. 22.2 LSSI) para la analítica con Google Analytics y PostHog. Puedes
            retirarlo en cualquier momento con el botón de abajo o borrando las cookies del navegador. Rechazar no
            limita el uso de la web. El tratamiento de tus preguntas para responderlas y los registros técnicos básicos
            se basan en nuestro interés legítimo en prestar y proteger el servicio (art. 6.1.f).
          </p>

          <h2 className={H2}>4. Destinatarios y transferencias</h2>
          <p>
            Google Ireland Limited presta el servicio de Google Analytics y Google presta la API de Gemini; ambos
            pueden transferir datos a Google LLC (EE. UU.) bajo el Marco de Privacidad de Datos UE-EE. UU. Otros
            encargados: Vercel (alojamiento del frontend y Web Analytics), PostHog (analítica de producto y errores, solo con tu consentimiento; datos alojados en la UE) y Supabase (base de datos de documentos
            públicos).
          </p>

          <h2 className={H2}>5. Conservación</h2>
          <p>
            Los datos de Google Analytics se conservan hasta 14 meses y los de PostHog, hasta 1 año. T&amp;C Ninja no guarda tus preguntas. Los
            registros técnicos se conservan solo el tiempo necesario para operar y depurar el servicio.
          </p>

          <h2 className={H2}>6. Tus derechos</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
            escribiendo a rodolerio@gmail.com. Si consideras que tus datos no se han tratado correctamente, puedes
            reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).
          </p>

          <h2 className={H2}>7. Cambios</h2>
          <p>Si esta política cambia, se actualizará en esta página con una nueva fecha.</p>
          <CookieSettingsButton className={BUTTON}>Gestionar cookies</CookieSettingsButton>
        </section>

        <p className="text-sm text-zinc-500 pt-8">
          Made by{" "}
          <a className="underline underline-offset-2" href="https://marabunta-labs.vercel.app">
            Marabunta Labs
          </a>
        </p>
      </div>
    </main>
  );
}
