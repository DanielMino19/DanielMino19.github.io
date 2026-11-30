// Language layer (ES / EN). The HTML ships in English; Spanish strings live here.
// Choice order: ?lang= in the URL > saved choice > browser language. Runs before main.js.
// Before the text-split animations run (i.e. during the intro) a switch is applied in place;
// after that, switching reloads the page (the browser keeps the scroll position).
(function () {
  var ES = {
 "skip": "Saltar al contenido",
 "introSkip": "saltar ↵",
 "brandLabel": "Daniel Miño, inicio",
 "navLabel": "Principal",
 "navStory": "Historia",
 "navWork": "Proyectos",
 "navServices": "Servicios",
 "navAbout": "Sobre mí",
 "navContact": "Contacto",
 "navSystem": "Sistema ↗",
 "hudInit": "01 / 08 — IDENTIDAD",
 "hud_top": "IDENTIDAD",
 "hud_story": "TRANSACCIÓN",
 "storyLabel": "Seguí una transacción",
 "hud_manifesto": "MANIFIESTO",
 "manifLabel": "Manifiesto",
 "hud_work": "PROYECTOS",
 "hud_services": "SERVICIOS",
 "hud_stack": "STACK",
 "hud_about": "SOBRE MÍ",
 "hud_contact": "CONTACTO",
 "tagsLabel": "Áreas de foco",
 "tagTx": "<span class=\"sl\" aria-hidden=\"true\">/</span> Sistemas transaccionales",
 "pcap": "FIG. 00 — OPERADOR<span class=\"cursor\"><svg viewBox=\"0 0 18 18\"><path d=\"M2 1l13 7.5-5.8 1.6L7 16z\"/></svg><b>Daniel</b></span>",
 "h1Label": "Soy Daniel Miño",
 "heroIm": "Soy",
 "heroLead": "Construyo sistemas de punto de venta, pagos y facturación electrónica de punta a punta.",
 "ctaCv": "Descargar CV <span class=\"arr\" aria-hidden=\"true\">↓</span>",
 "ctaWork": "Ver el trabajo <span class=\"arr\" aria-hidden=\"true\">↓</span>",
 "storyIdx": "<b>02</b><span>Seguí una transacción</span>",
 "storyH": "Seguí una transacción<i class=\"dot\"></i>",
 "storyIntro": "Una venta, desde la caja hasta producción. Tech Lead en <strong>DSN Empresas</strong>, donde diseñé la arquitectura de una plataforma POS multi-tenant con pagos en terminales de tarjeta y facturación electrónica. Go, TypeScript, PostgreSQL, colas, Keycloak, Docker y CI/CD, de la base de datos al deploy.",
 "fig1": "VENTA POS",
 "st1": "venta creada",
 "fig2": "PAGO CON TARJETA",
 "st2": "pago aprobado",
 "fig3": "FACTURA ELECTRÓNICA",
 "st3": "factura autorizada",
 "fig4": "DEPLOY",
 "st4": "desplegado en producción",
 "fig5": "EL EQUIPO",
 "st5": "entregado por un equipo",
 "s1i": "<b>01 / 05</b><span>Venta POS</span>",
 "s1t": "Una <strong>plataforma multi-tenant de pagos POS y facturación electrónica</strong>. Los cajeros venden desde ERPNext POS, con aislamiento de tenants basado en Keycloak. En producción en un comercio minorista de carnes.",
 "s1f": "<li>Diseñé la arquitectura de la plataforma de punta a punta, desde la venta hasta la autorización fiscal.</li><li>Backend core: NestJS, PostgreSQL, MongoDB, Redis, MinIO, Elasticsearch, Keycloak OIDC.</li>",
 "s1live": "En producción",
 "s2i": "<b>02 / 05</b><span>Pago con tarjeta</span>",
 "s2h": "Un orquestador de pagos en Go",
 "s2t": "Los pagos con tarjeta corren en <strong>terminales físicas Mercado Pago Point</strong> a través de un orquestador de pagos en Go.",
 "s3i": "<b>03 / 05</b><span>Autorización de la factura electrónica</span>",
 "s3h": "Middleware de facturación electrónica en Go",
 "s3t": "Un middleware multi-tenant en Go que recibe webhooks de ERPNext, pide códigos de autorización electrónica (CAE) a <strong>ARCA</strong>, la agencia de recaudación de Argentina, y avisa a los tenants por webhooks.",
 "s3f": "<li>Echo, colas Redis/Asynq, reintentos con backoff exponencial y recuperación automática.</li><li>Observabilidad con Prometheus y Grafana.</li>",
 "s4i": "<b>04 / 05</b><span>Deploy</span>",
 "s4h": "core-ops, la plataforma GitOps",
 "s4t": "Creé la organización de GitHub de la empresa y su flujo de trabajo de desarrollo, y diseñé <strong>core-ops</strong>: GitHub Actions reutilizables, imágenes privadas en GHCR, un runner self-hosted, configuraciones de nginx generadas y TLS automático.",
 "s4f": "<li>Reemplacé el polling manual de Docker Hub + watchtower por deploys inmediatos y con rollback.</li>",
 "s5i": "<b>05 / 05</b><span>El equipo detrás</span>",
 "s5h": "Liderar a quienes lo entregan",
 "s5t": "Lidero el equipo de software de 4 personas (frontend, full stack, UX/UI): arquitectura, dirección técnica, estándares de código y entregas de todo el software de la empresa.",
 "s5f": "\n            <li>Lideré a 3 desarrolladores en un <strong>sistema de control de acceso para un paso fronterizo internacional</strong>, más su sistema de tickets.</li>\n            <li>Desplegué software de cartelería digital en un aeropuerto.</li>\n            <li>Arquitecto principal del <strong>panel de administración</strong> (Angular 21, signals, PrimeNG, Keycloak) y principal contribuidor del <strong>backend core</strong> (NestJS, PostgreSQL, Redis, Keycloak).</li>\n            <li>Evalúo factibilidad técnica, alcance y arquitectura para las <strong>licitaciones públicas</strong> en las que se presenta la empresa.</li>\n          ",
 "rail": "<li class=\"is-active\"><span>01 POS</span></li><li><span>02 Tarjeta</span></li><li><span>03 Factura</span></li><li><span>04 Deploy</span></li><li><span>05 Equipo</span></li>",
 "m0": "El stack cambia todos los años.",
 "m0p": "<span class=\"pill\">Framework del año</span><span class=\"pill pill--accent\">Nuevo: otro más</span>",
 "m1g": "<span>Reintentos</span><span>Idempotente</span><span>Rollback</span>",
 "m1": "Las transacciones no <span class=\"anno\"><span class=\"anno__sel\"><i></i><i></i><i></i><i></i></span><span class=\"anno__chip\">idempotente</span><span class=\"accent\">perdonan</span><span class=\"cursor\"><svg viewBox=\"0 0 18 18\"><path d=\"M2 1l13 7.5-5.8 1.6L7 16z\"/></svg><b>Daniel</b></span></span><i class=\"dot\"></i>",
 "m2": "<span>Cada venta<i class=\"dot\"></i></span> <span>Cada factura<i class=\"dot\"></i></span> <span>Cada deploy<i class=\"dot\"></i></span>",
 "m3": "La IA lo hace rápido.",
 "m4a": "Yo lo hago",
 "m4b": "<span>confiable</span><span class=\"cursor\"><svg viewBox=\"0 0 18 18\"><path d=\"M2 1l13 7.5-5.8 1.6L7 16z\"/></svg><b>Daniel</b></span>",
 "workIdx": "<b>04</b><span>Proyectos destacados</span>",
 "workH": "Proyectos destacados<i class=\"dot\"></i>",
 "workP": "Proyectos personales con los mismos hábitos que el trabajo diario: APIs idempotentes, reintentos, límites claros y nada que haya que estar vigilando.",
 "pMsg": "Mensajería",
 "pNet": "Redes",
 "pType": "Tipo",
 "pSide": "Proyecto personal",
 "pProg": "En progreso",
 "pMt": "API multi-tenant",
 "pTv": "App de Android TV",
 "p1d": "Mini plataforma retail: catálogo, pedidos y tickets ESC/POS como microservicios en Go, con outbox transaccional, APIs idempotentes y un POS en React.",
 "p2d": "API de notificaciones multi-tenant para email, SMS y WhatsApp, con credenciales cifradas, seguimiento de entregas, reintentos e idempotencia.",
 "p3d": "App de Android TV que desactiva de forma segura publicidad, rastreo y bloatware desde el propio televisor. Planes por modelo con reglas de seguridad, puntos de restauración, reversible, sin conexión y sin root.",
 "p4d": "Bloqueador de publicidad por DNS plug-and-play para hardware barato: Pi-hole más un panel de control en Python, con pausa por dispositivo, actualizaciones automáticas y un servicio de systemd.",
 "pView": "Ver caso <span class=\"arr\" aria-hidden=\"true\">→</span>",
 "f1": "Servicios + ticket",
 "f2": "Flujo de entrega",
 "f3": "Plan en la TV",
 "f4": "Log de consultas DNS",
 "svcIdx": "<b>05</b><span>Servicios</span>",
 "svcH": "Qué hago<i class=\"dot\"></i>",
 "svcP": "Sistemas backend por donde pasan el dinero y los papeles fiscales: hechos para ser observables, reintentables y aburridos en producción.",
 "svcT1": "Backend y APIs",
 "svcD1": "Servicios en Go y NestJS sobre REST y gRPC, con PostgreSQL, colas en Redis, reintentos e idempotencia.",
 "svcT2": "POS y pagos",
 "svcD2": "POS multi-tenant con pagos con tarjeta en terminales Mercado Pago Point, orquestados en Go.",
 "svcT3": "Facturación electrónica (ARCA)",
 "svcD3": "Middleware que pide la autorización CAE a la agencia de recaudación de Argentina, con colas, backoff y webhooks.",
 "svcT4": "Plataforma y DevOps",
 "svcD4": "Deploys GitOps con GitHub Actions reutilizables, imágenes privadas, TLS automático y rollbacks.",
 "svcT5": "Liderazgo técnico",
 "svcD5": "Arquitectura, estándares de código y entregas para un equipo de 4 personas, más evaluaciones de factibilidad para licitaciones públicas.",
 "svcTag5": "Arquitectura · Entregas · Licitaciones",
 "stackIdx": "<b>06</b><span>Stack · uso diario</span>",
 "bandLabel": "Disponible para trabajar",
 "band": "Disponible para trabajar",
 "aboutIdx": "<b>07</b><span>Sobre mí</span>",
 "aboutH": "Hola, soy Daniel<i class=\"dot\"></i>",
 "about1": "Soy desarrollador de software y tech lead, con <span class=\"hl\">unos cuatro años</span> construyendo sistemas transaccionales y de retail tech de punta a punta. En DSN Empresas lidero un <span class=\"hl\">equipo de producto de 4 personas</span> y diseñé la arquitectura de una plataforma POS multi-tenant con pagos en terminales de tarjeta y facturación electrónica integrada con la agencia de recaudación de Argentina, además de la plataforma de deploy de la empresa y sus servicios core.",
 "about2": "Me manejo bien con Go, TypeScript (NestJS, Angular), PostgreSQL, colas en Redis, Keycloak/OIDC y CI/CD basado en Docker. También evalúo la factibilidad técnica de las licitaciones públicas en las que se presenta la empresa, y uso <span class=\"hl\">desarrollo asistido por IA</span> todos los días.",
 "aboutMeta": "<span>Concordia, Argentina</span><span>Remoto</span><span>Español (nativo)</span><span>Inglés (B2, EF SET 2023)</span>",
 "xpL": "Experiencia",
 "xp1w": "Ene 2023 — Actualidad",
 "xp1r": "Software Engineer &amp; Tech Lead · Retail tech y sistemas transaccionales",
 "xp1m": "Concordia, Argentina (híbrido). Tech Lead desde enero de 2025; antes, Full Stack Developer.",
 "xp1l": "\n              <li>Lidero el equipo de software de 4 personas (frontend, full stack, UX/UI): arquitectura, dirección técnica, estándares de código y entregas de todo el software de la empresa.</li>\n              <li>Diseñé la arquitectura de la plataforma multi-tenant de pagos POS y facturación electrónica, y de la plataforma de deploy GitOps; construí el middleware de facturación electrónica en Go.</li>\n              <li>Principal contribuidor del backend core (NestJS) y arquitecto principal del panel de administración en Angular.</li>\n              <li>Lideré un equipo de 3 en un sistema de control de acceso para un paso fronterizo internacional; construí su sistema de tickets.</li>\n              <li>Entregué integraciones para clientes industriales y de procesamiento de alimentos: un puente con ERPNext (Python), una herramienta de conciliación de extractos bancarios y sitios web corporativos.</li>\n            ",
 "xp2w": "May — Ago 2023",
 "xp2r": "Frontend Developer · simulaciones laborales (2 cohortes) · Remoto",
 "xp2m": "Apps en Angular en equipos Scrum multidisciplinarios: un marketplace de tutores (pagos con MercadoPago) y una app de reservas de coworking (Supabase, Stripe).",
 "skL": "Habilidades",
 "skLang": "Lenguajes",
 "skBe": "gRPC/Protobuf, REST, NestJS, Express, Fiber, microservicios, patrones orientados a eventos",
 "skData": "Datos",
 "skSec": "Seguridad",
 "skAi": "Herramientas de IA",
 "skAiD": "Agentes LLM, servidores MCP, RAG (embeddings, búsqueda híbrida, reranking)",
 "eduL": "Educación",
 "edu": "\n        <li>Certificado Full Stack Java Developer (Spring Boot + Angular) · Argentina Programa, 2023</li>\n        <li>Tecnicatura en Desarrollo de Software · Universidad Gastón Dachary (cursada, no completada)</li>\n        <li>Autodidacta: currícula de Ciencias de la Computación de OSSU (en curso)</li>\n      ",
 "ctIdx": "<b>08</b><span>Contacto</span>",
 "ctH": "Manos a la obra<i class=\"dot\"></i>",
 "ctP": "Abierto a roles remotos de backend y full stack. Contame qué estás construyendo y dónde duele.",
 "ctAv": "Disponible para",
 "ctAv2": "Backend · Full stack · Remoto",
 "ctPdf": "Descargar PDF",
 "ctMail": "Escribir un email",
 "footSub": "Software Engineer &amp; Tech Lead ✦ Retail tech y sistemas transaccionales",
 "footBuilt": "Hecho con <a class=\"u\" href=\"design-system.html\">Blueprint, mi sistema de diseño</a>",
 "footTop": "Volver arriba ↑",
 "cvHref": "Daniel-Mino-CV-ES.pdf",
 "_menu": "Menú",
 "_close": "Cerrar",
 "_langLabel": "Idioma",
 "_title": "Daniel Miño — Software Engineer & Tech Lead",
 "_desc": "Daniel Miño es desarrollador de software y tech lead: construye sistemas de retail tech y transaccionales (POS, pagos con tarjeta, facturación electrónica) con Go, TypeScript, PostgreSQL y Kubernetes. Desde Argentina, remoto."
};
  var EN = {"_menu": "Menu", "_close": "Close", "_langLabel": "Language"};
  var root = document.documentElement;
  try { if (sessionStorage.getItem('restoreY') && 'scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var norm = function (l) { return l === 'es' || l === 'en' ? l : null; };
  var fromUrl = null;
  try { fromUrl = norm(new URLSearchParams(location.search).get('lang')); } catch (e) {}
  var saved = null;
  try { saved = norm(localStorage.getItem('lang')); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  var lang = fromUrl || saved || (/^es\b/i.test(nav) ? 'es' : 'en');

  var origText = new Map(), origAttr = new Map(), origTitle = document.title;
  var meta = document.querySelector('meta[name="description"]'), origDesc = meta && meta.content;

  function t(k) { return (lang === 'es' ? ES : EN)[k]; }
  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!origText.has(el)) origText.set(el, el.innerHTML);
      var k = el.getAttribute('data-i18n');
      var v = lang === 'es' && ES[k] != null ? ES[k] : origText.get(el);
      if (el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split('|').forEach(function (pair) {
        var p = pair.split(':'), a = p[0], k = p[1], id = a + '\u0000';
        if (!origAttr.has(el)) origAttr.set(el, {});
        var o = origAttr.get(el);
        if (!(id in o)) o[id] = el.getAttribute(a);
        el.setAttribute(a, lang === 'es' && ES[k] != null ? ES[k] : o[id]);
      });
    });
    root.lang = lang;
    document.title = lang === 'es' ? ES._title : origTitle;
    if (meta) meta.content = lang === 'es' ? ES._desc : origDesc;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('[data-lang-group]').forEach(function (g) { g.setAttribute('aria-label', t('_langLabel')); });
  }
  function set(l, opts) {
    l = norm(l); if (!l) return;
    try { localStorage.setItem('lang', l); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(history.state, '', u); }
    } catch (e) {}
    if (l === lang) return;
    lang = l;
    if (window.i18n.locked && !(opts && opts.inPlace)) {
      // the browser would restore the scroll before the pinned sections exist; main.js restores it instead
      try { sessionStorage.setItem('restoreY', String(Math.round(scrollY))); } catch (e) {}
      location.reload(); return;
    }
    apply();
    dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  window.i18n = { get lang() { return lang; }, t: t, set: set, apply: apply, locked: false };
  apply();
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b && !b.closest('.intro')) set(b.getAttribute('data-lang'));
  });
})();
