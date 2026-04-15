"use client";

import { useState, useEffect, FormEvent } from "react";

/* ═══════════════════════════════════════════
   TRANSLATIONS
   ═══════════════════════════════════════════ */
const t = {
  es: {
    nav: { project: "El Proyecto", location: "Ubicaci\u00f3n", invest: "Invertir", faq: "FAQ", contact: "Contacto" },
    hero: {
      badge: "\u00daltimos Lotes Disponibles",
      title1: "Su Terreno en Panam\u00e1",
      title2: "a 15 Minutos de la Playa",
      subtitle: "Lotes residenciales de 1,000 m\u00b2 en Las Lajas de Coronado, la comunidad de playa m\u00e1s exclusiva de Panam\u00e1 Oeste. Construya la casa de sus sue\u00f1os con facilidades de pago.",
      cta1: "Solicitar Informaci\u00f3n",
      cta2: "Conocer el Proyecto",
      scroll: "Descubra m\u00e1s",
    },
    stats: [
      { num: "1,000 m\u00b2", label: "Por Lote" },
      { num: "15 min", label: "De la Playa" },
      { num: "100%", label: "T\u00edtulo de Propiedad" },
      { num: "USD $", label: "Moneda Oficial" },
    ],
    trust: ["T\u00edtulo de Propiedad", "Libre Construcci\u00f3n", "Servicios Incluidos", "Facilidades de Pago"],
    project: {
      tag: "Proyecto Villa Real",
      title: "Su Refugio en el Pac\u00edfico Paname\u00f1o",
      desc: "Un desarrollo residencial exclusivo con lotes amplios de 1,000 m\u00b2, infraestructura completa y un entorno natural privilegiado. A solo minutos de las playas m\u00e1s hermosas de Panam\u00e1.",
      videoLabel: "Descubra la belleza de Coronado, Panam\u00e1",
      photoLabels: ["Vista a\u00e9rea del proyecto", "Lotes disponibles", "Entorno natural"],
    },
    infra: {
      tag: "Infraestructura Completa",
      title: "Listo para Construir",
      desc: "Su lote incluye todos los servicios esenciales. Empiece a construir desde el primer d\u00eda.",
      items: [
        { title: "Calles de Acceso", desc: "V\u00edas internas pavimentadas para acceso c\u00f3modo a cada lote del proyecto." },
        { title: "Energ\u00eda El\u00e9ctrica", desc: "Red el\u00e9ctrica disponible con conexi\u00f3n inmediata para su propiedad." },
        { title: "Agua Potable", desc: "Servicio de agua potable garantizado dentro del desarrollo." },
        { title: "Fibra \u00d3ptica", desc: "Internet de alta velocidad para trabajo remoto y entretenimiento." },
        { title: "Port\u00f3n de Seguridad", desc: "Acceso controlado para la tranquilidad de usted y su familia." },
        { title: "Libre Construcci\u00f3n", desc: "Dise\u00f1e y construya a su gusto, sin restricciones de estilo." },
      ],
    },
    location: {
      tag: "Ubicaci\u00f3n Privilegiada",
      title: "Todo lo que Necesita, Cerca de Usted",
      items: [
        { text: "A 15 min de las playas de Coronado", detail: "Disfrute del Pac\u00edfico paname\u00f1o" },
        { text: "A 3 km de la V\u00eda Interamericana", detail: "Conexi\u00f3n directa con Ciudad de Panam\u00e1" },
        { text: "Hospitales y centros de salud", detail: "Atenci\u00f3n m\u00e9dica de calidad cercana" },
        { text: "Supermercados y comercios", detail: "Rey, Machetazo, plazas en Coronado" },
        { text: "Campo de golf y club de playa", detail: "Coronado Golf & Beach Resort" },
        { text: "Bancos y servicios financieros", detail: "Principales bancos del pa\u00eds" },
      ],
    },
    invest: {
      tag: "Inversi\u00f3n Inteligente",
      title: "\u00bfPor Qu\u00e9 Invertir en Panam\u00e1?",
      items: [
        { title: "Extranjeros Bienvenidos", desc: "Mismos derechos de propiedad que un ciudadano paname\u00f1o. 100% a su nombre." },
        { title: "Alta Valorizaci\u00f3n", desc: "Coronado es el mercado de playa m\u00e1s consolidado con apreciaci\u00f3n constante." },
        { title: "Calidad de Vida", desc: "Clima tropical todo el a\u00f1o, playas, naturaleza y servicios de primer nivel." },
        { title: "Econom\u00eda en D\u00f3lares", desc: "Panam\u00e1 usa el USD. Cero riesgo cambiario en su inversi\u00f3n." },
      ],
    },
    ideal: {
      title: "\u00bfPara Qui\u00e9n es Villa Real?",
      items: [
        { title: "Su Casa de Ensue\u00f1o", desc: "Construya la vivienda que siempre so\u00f1\u00f3, a su medida, en un entorno seguro a minutos de la playa." },
        { title: "Casa de Descanso", desc: "El escape perfecto del ruido. Fines de semana, vacaciones y retiro en un ambiente de paz total." },
        { title: "Inversi\u00f3n Rentable", desc: "Coronado rinde 5-8% anual en alquiler. El terreno se valoriza constantemente." },
      ],
    },
    testimonials: {
      tag: "Testimonios",
      title: "Quienes Ya Eligieron Villa Real",
      items: [
        { name: "Carlos M.", loc: "Ciudad de Panam\u00e1", text: "Buscaba un lugar tranquilo para construir mi casa de retiro. Villa Real tiene todo: naturaleza, seguridad y est\u00e1 cerca de la playa." },
        { name: "Jennifer R.", loc: "Miami, FL", text: "Como extranjera, el proceso fue sencillo y transparente. Los lotes son amplios y la zona tiene mucho potencial de valorizaci\u00f3n." },
        { name: "Roberto S.", loc: "Bogot\u00e1, Colombia", text: "Invert\u00ed en Villa Real por la seguridad jur\u00eddica de Panam\u00e1 y lo accesible. Ya estoy planeando construir mi casa vacacional." },
      ],
    },
    faq: {
      tag: "Preguntas Frecuentes",
      title: "Todo lo que Necesita Saber",
      items: [
        { q: "\u00bfPuedo comprar siendo extranjero?", a: "S\u00ed. La Constituci\u00f3n de Panam\u00e1 otorga a los extranjeros los mismos derechos de propiedad que a los ciudadanos paname\u00f1os. Puede comprar a t\u00edtulo personal o mediante sociedad an\u00f3nima." },
        { q: "\u00bfQu\u00e9 incluye cada lote?", a: "Cada lote de 1,000 m\u00b2 incluye acceso a calles internas, conexi\u00f3n a energ\u00eda el\u00e9ctrica, agua potable, fibra \u00f3ptica disponible y acceso al port\u00f3n de seguridad." },
        { q: "\u00bfHay restricciones de construcci\u00f3n?", a: "No. Los lotes son de libre construcci\u00f3n. Dise\u00f1e la casa de sus sue\u00f1os a su gusto, cumpliendo normas municipales b\u00e1sicas." },
        { q: "\u00bfD\u00f3nde est\u00e1 ubicado?", a: "En Las Lajas de Coronado, Panam\u00e1 Oeste. A 3 km de la V\u00eda Interamericana, 15 min de la playa y ~1.5 horas de la Ciudad de Panam\u00e1." },
        { q: "\u00bfOfrecen facilidades de pago?", a: "S\u00ed, ofrecemos planes de pago flexibles. Cont\u00e1ctenos para conocer las opciones disponibles." },
        { q: "\u00bfLos lotes tienen t\u00edtulo de propiedad?", a: "S\u00ed. Todos los lotes cuentan con plano aprobado y t\u00edtulo de propiedad registrado para total seguridad jur\u00eddica." },
        { q: "\u00bfQu\u00e9 tan cerca est\u00e1n los servicios?", a: "Coronado cuenta con supermercados, hospitales, escuelas, bancos, restaurantes, golf y club de playa, todo a minutos." },
        { q: "\u00bfEs buena inversi\u00f3n?", a: "Panam\u00e1 es uno de los mercados inmobiliarios m\u00e1s estables de Am\u00e9rica Latina, usa el d\u00f3lar y ofrece exoneraciones fiscales en nuevas construcciones." },
      ],
    },
    contact: {
      tag: "D\u00e9 el Primer Paso",
      title: "Solicite Informaci\u00f3n Sin Compromiso",
      desc: "D\u00e9jenos sus datos y un asesor le contactar\u00e1 con toda la informaci\u00f3n sobre lotes disponibles, facilidades de pago y c\u00f3mo agendar una visita.",
      bullets: ["Asesor\u00eda personalizada sin costo", "Informaci\u00f3n completa de precios", "Agende una visita al proyecto", "Respuesta en menos de 24 horas"],
      emailLabel: "O escr\u00edbanos directamente:",
      formTitle: "Solicitar Informaci\u00f3n",
      formSub: "Complete el formulario y le contactaremos pronto",
      name: "Nombre Completo",
      email: "Correo Electr\u00f3nico",
      phone: "Tel\u00e9fono",
      message: "Mensaje",
      optional: "opcional",
      send: "Enviar Solicitud",
      sending: "Enviando...",
      privacy: "Sus datos est\u00e1n seguros. No compartimos su informaci\u00f3n con terceros.",
      successTitle: "\u00a1Solicitud Enviada!",
      successMsg: "Gracias por su inter\u00e9s. Un asesor le contactar\u00e1 en las pr\u00f3ximas 24 horas.",
      namePh: "Ej: Juan P\u00e9rez",
      emailPh: "juan@ejemplo.com",
      phonePh: "+507 6000-0000",
      msgPh: "Preguntas o mejor horario para contactarle...",
    },
    finalCta: {
      title: "No Deje Pasar Esta Oportunidad",
      desc: "Los terrenos en Coronado se valorizan a\u00f1o tras a\u00f1o. Asegure su lote de 1,000 m\u00b2 hoy con facilidades de pago.",
      btn: "Quiero Mi Lote en Villa Real",
    },
    footer: {
      brand: "Terrenos en Panam\u00e1",
      desc: "Proyecto Villa Real \u2014 Lotes residenciales de 1,000 m\u00b2 en Las Lajas de Coronado, Panam\u00e1 Oeste.",
      links: "Enlaces",
      contactLabel: "Contacto",
      copy: "Todos los derechos reservados.",
    },
    stickyText: "\u00daltimos Lotes Disponibles en Coronado",
    stickyBtn: "Reservar Mi Lote",
  },
  en: {
    nav: { project: "The Project", location: "Location", invest: "Invest", faq: "FAQ", contact: "Contact" },
    hero: {
      badge: "Last Lots Available",
      title1: "Your Land in Panama",
      title2: "15 Minutes from the Beach",
      subtitle: "Residential lots of 1,000 m\u00b2 in Las Lajas de Coronado, the most exclusive beach community in Panama West. Build your dream home with flexible payment plans.",
      cta1: "Request Information",
      cta2: "Explore the Project",
      scroll: "Discover more",
    },
    stats: [
      { num: "1,000 m\u00b2", label: "Per Lot" },
      { num: "15 min", label: "From Beach" },
      { num: "100%", label: "Property Title" },
      { num: "USD $", label: "Official Currency" },
    ],
    trust: ["Property Title", "Free Construction", "Services Included", "Payment Plans"],
    project: {
      tag: "Proyecto Villa Real",
      title: "Your Refuge on the Pacific",
      desc: "An exclusive residential development with spacious 1,000 m\u00b2 lots, complete infrastructure and a privileged natural environment. Just minutes from Panama's most beautiful beaches.",
      videoLabel: "Discover the beauty of Coronado, Panama",
      photoLabels: ["Aerial view of the project", "Available lots", "Natural surroundings"],
    },
    infra: {
      tag: "Complete Infrastructure",
      title: "Ready to Build",
      desc: "Your lot includes all essential services. Start building from day one.",
      items: [
        { title: "Access Roads", desc: "Paved internal roads for comfortable access to every lot." },
        { title: "Electricity", desc: "Electrical grid available with immediate connection." },
        { title: "Drinking Water", desc: "Guaranteed potable water service within the development." },
        { title: "Fiber Optic", desc: "High-speed internet for remote work and entertainment." },
        { title: "Security Gate", desc: "Controlled access for your peace of mind and your family's." },
        { title: "Free Construction", desc: "Design and build to your taste, no architectural restrictions." },
      ],
    },
    location: {
      tag: "Privileged Location",
      title: "Everything You Need, Close to You",
      items: [
        { text: "15 min from Coronado beaches", detail: "Enjoy the Panamanian Pacific" },
        { text: "3 km from the Interamericana Hwy", detail: "Direct link to Panama City" },
        { text: "Hospitals & health centers", detail: "Quality medical care nearby" },
        { text: "Supermarkets & shopping", detail: "Rey, Machetazo, Coronado plazas" },
        { text: "Golf course & beach club", detail: "Coronado Golf & Beach Resort" },
        { text: "Banks & financial services", detail: "All major banks in the area" },
      ],
    },
    invest: {
      tag: "Smart Investment",
      title: "Why Invest in Panama?",
      items: [
        { title: "Foreigners Welcome", desc: "Same property rights as Panamanian citizens. 100% in your name." },
        { title: "High Appreciation", desc: "Coronado is the most established beach market with constant appreciation." },
        { title: "Quality of Life", desc: "Tropical climate year-round, beaches, nature and top-tier services." },
        { title: "USD Economy", desc: "Panama uses the US dollar. Zero currency risk on your investment." },
      ],
    },
    ideal: {
      title: "Who is Villa Real For?",
      items: [
        { title: "Your Dream Home", desc: "Build the home you've always dreamed of, on your terms, in a secure environment minutes from the beach." },
        { title: "Vacation Home", desc: "The perfect escape from the noise. Weekends, holidays and retirement in total peace." },
        { title: "Profitable Investment", desc: "Coronado yields 5-8% annual rental returns. Land appreciates constantly in this high-growth area." },
      ],
    },
    testimonials: {
      tag: "Testimonials",
      title: "Those Who Chose Villa Real",
      items: [
        { name: "Carlos M.", loc: "Panama City", text: "I was looking for a quiet place to build my retirement home. Villa Real has everything: nature, security, and it's close to the beach." },
        { name: "Jennifer R.", loc: "Miami, FL", text: "As a foreigner, the process was simple and transparent. The lots are spacious and the area has great appreciation potential." },
        { name: "Roberto S.", loc: "Bogota, Colombia", text: "I invested in Villa Real for the legal security of Panama and the accessible pricing. Already planning my vacation home." },
      ],
    },
    faq: {
      tag: "FAQ",
      title: "Everything You Need to Know",
      items: [
        { q: "Can foreigners buy land?", a: "Yes. Panama's Constitution grants foreigners the same property rights as Panamanian citizens. You can buy under your name or through a corporation." },
        { q: "What does each lot include?", a: "Each 1,000 m\u00b2 lot includes access to internal roads, electricity, potable water, fiber optic availability, and security gate access." },
        { q: "Are there building restrictions?", a: "No. Lots are free construction. Design your dream home however you like, meeting basic municipal standards." },
        { q: "Where is it located?", a: "In Las Lajas de Coronado, Panama West. 3 km from the Interamericana Highway, 15 min from the beach, ~1.5 hours from Panama City." },
        { q: "Do you offer payment plans?", a: "Yes, we offer flexible payment plans. Contact us to learn about available options." },
        { q: "Do lots have property titles?", a: "Yes. All lots have approved plans and registered property titles for full legal security." },
        { q: "How close are services?", a: "Coronado has supermarkets, hospitals, schools, banks, restaurants, golf and beach club, all within minutes." },
        { q: "Is it a good investment?", a: "Panama is one of the most stable real estate markets in Latin America, uses the USD, and offers tax exemptions on new construction." },
      ],
    },
    contact: {
      tag: "Take the First Step",
      title: "Request Information, No Commitment",
      desc: "Leave your details and an advisor will contact you with all information about available lots, payment plans and how to schedule a visit.",
      bullets: ["Free personalized advisory", "Complete pricing information", "Schedule a project visit", "Response within 24 hours"],
      emailLabel: "Or write us directly:",
      formTitle: "Request Information",
      formSub: "Fill out the form and we'll contact you soon",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      message: "Message",
      optional: "optional",
      send: "Send Request",
      sending: "Sending...",
      privacy: "Your data is secure. We don't share your information with third parties.",
      successTitle: "Request Sent!",
      successMsg: "Thank you for your interest. An advisor will contact you within 24 hours.",
      namePh: "e.g. John Smith",
      emailPh: "john@example.com",
      phonePh: "+1 555 000-0000",
      msgPh: "Questions or best time to reach you...",
    },
    finalCta: {
      title: "Don't Miss This Opportunity",
      desc: "Land in Coronado appreciates year after year. Secure your 1,000 m\u00b2 lot today with flexible payment plans.",
      btn: "I Want My Lot in Villa Real",
    },
    footer: {
      brand: "Terrenos en Panam\u00e1",
      desc: "Proyecto Villa Real \u2014 1,000 m\u00b2 residential lots in Las Lajas de Coronado, Panama West.",
      links: "Links",
      contactLabel: "Contact",
      copy: "All rights reserved.",
    },
    stickyText: "Last Lots Available in Coronado",
    stickyBtn: "Reserve My Lot",
  },
};

/* ═══ SVG Icons ═══ */
const icons = {
  road: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" /></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
  water: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 2-4.5 6.5-4.5 9.5a4.5 4.5 0 009 0C16.5 9.5 13.2 5 12 3z" /></svg>,
  wifi: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" /></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>,
  chevron: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>,
  star: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-400"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>,
  trending: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>,
  sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>,
  dollar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>,
};
const infraIcons = [icons.road, icons.bolt, icons.water, icons.wifi, icons.shield, icons.home];
const investIcons = [icons.globe, icons.trending, icons.sun, icons.dollar];
const idealIcons = [icons.home, icons.sun, icons.trending];

/* ═══ FAQ Component ═══ */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer hover:bg-slate-50 transition-colors" aria-expanded={open}>
        <span className="font-semibold text-slate-800 pr-4 text-base">{q}</span>
        <span className={`transition-transform duration-300 text-emerald-600 flex-shrink-0 ${open ? "rotate-180" : ""}`}>{icons.chevron}</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <p className="px-6 pt-4 pb-8 text-slate-600 leading-relaxed text-base">{a}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */
export default function Home() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const c = t[lang];
  const [formData, setFormData] = useState({ nombre: "", email: "", telefono: "", mensaje: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handler = () => setShowSticky(window.scrollY > 700);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) { setSubmitted(true); }
    } catch {
      const subject = encodeURIComponent("Solicitud - Proyecto Villa Real");
      const body = encodeURIComponent(`Nombre: ${formData.nombre}\nEmail: ${formData.email}\nTel: ${formData.telefono}\nMsg: ${formData.mensaje}`);
      window.location.href = `mailto:info@terrenosenpanama.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
    setSending(false);
  }

  return (
    <>
      {/* ═══ STICKY NAV ═══ */}
      <div className={`fixed top-0 left-0 right-0 z-50 sticky-nav transition-all duration-500 ${showSticky ? "translate-y-0 shadow-2xl" : "-translate-y-full"}`}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse-glow" />
            <p className="text-white text-sm font-medium hidden sm:block">{c.stickyText}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="lang-toggle hidden sm:flex">
              <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
              <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            </div>
            <a href="#contacto" className="cta-primary px-5 py-2 rounded-full text-sm whitespace-nowrap">{c.stickyBtn}</a>
          </div>
        </div>
      </div>

      {/* ═══ HERO ═══ */}
      <section className="hero-section relative flex items-center justify-center">
        {/* Language toggle in hero */}
        <div className="absolute top-6 right-6 z-10">
          <div className="lang-toggle">
            <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 py-24 sm:py-32 text-center">
          <div className="animate-fade-up">
            <span className="urgency-badge animate-pulse-glow inline-block mb-8">{c.hero.badge}</span>
          </div>

          <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-black mb-4 animate-fade-up-delay-1 leading-tight">
            {c.hero.title1}<br />
            <span className="text-amber-300">{c.hero.title2}</span>
          </h1>

          <p className="text-emerald-100/90 text-base sm:text-lg max-w-2xl mx-auto mb-8 animate-fade-up-delay-2 leading-relaxed">
            {c.hero.subtitle}
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-up-delay-2">
            {c.trust.map((item) => (
              <span key={item} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm px-3 py-2 rounded-full border border-white/20 whitespace-nowrap">
                <span className="text-emerald-400 flex-shrink-0">{icons.check}</span> {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-up-delay-3 mt-6">
            <a href="#contacto" className="cta-primary px-10 py-4 rounded-full text-lg">{c.hero.cta1}</a>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="bg-white py-8 sm:py-10 border-b border-slate-100 shadow-sm relative -mt-1">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {c.stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-800">{s.num}</p>
              <p className="text-sm text-slate-500 mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PROJECT ═══ */}
      <section id="proyecto" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.project.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3 mb-3">{c.project.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">{c.project.desc}</p>
          </div>

          {/* Video placeholder */}
          <div className="rounded-2xl overflow-hidden shadow-2xl mb-10 aspect-video" style={{ background: "linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)" }}>
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.2)" }}>
                <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 ml-1"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <p className="text-white/70 text-sm font-medium">{c.project.videoLabel}</p>
              <p className="text-white/40 text-xs">{lang === "es" ? "Aquí va el video del proyecto" : "Project video goes here"}</p>
            </div>
          </div>

          {/* Photo placeholders with Unsplash images */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
            {[
              "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
              "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=600&h=400&fit=crop",
              "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop",
            ].map((src, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden h-52 group">
                <img src={src} alt={c.project.photoLabels[i]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                  <p className="text-white text-sm font-medium">{c.project.photoLabels[i]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ INFRASTRUCTURE ═══ */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.infra.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3 mb-3">{c.infra.title}</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-base text-center">{c.infra.desc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.infra.items.map((item, i) => (
              <div key={i} className="feature-card">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-5">
                  {infraIcons[i]}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: "Inter, sans-serif" }}>{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LOCATION + MAP ═══ */}
      <section id="ubicacion" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.location.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3">{c.location.title}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-96 border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15800!2d-79.9511!3d8.5627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicaci\u00f3n Proyecto Villa Real"
              />
            </div>

            <div className="space-y-4">
              {c.location.items.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    {icons.pin}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800" style={{ fontFamily: "Inter, sans-serif" }}>{item.text}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WHY INVEST ═══ */}
      <section id="invertir" className="section-padding bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-400 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-300 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-amber-300 font-semibold uppercase tracking-widest text-xs">{c.invest.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold mt-3">{c.invest.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.invest.items.map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/15 hover:bg-white/15 transition-all">
                <div className="text-amber-300 mb-5">{investIcons[i]}</div>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "Inter, sans-serif" }}>{item.title}</h3>
                <p className="text-emerald-200 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ IDEAL FOR ═══ */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 text-center mb-10">{c.ideal.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {c.ideal.items.map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-emerald-100 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-5 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">{idealIcons[i]}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: "Inter, sans-serif" }}>{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.testimonials.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3">{c.testimonials.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.testimonials.items.map((item, i) => (
              <div key={i} className="testimonial-card">
                <div className="flex gap-1 mb-4 relative z-10">
                  {Array.from({ length: 5 }).map((_, j) => <span key={j}>{icons.star}</span>)}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-5 relative z-10">{item.text}</p>
                <div className="border-t border-slate-100 pt-4">
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.faq.tag}</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3">{c.faq.title}</h2>
          </div>
          <div className="space-y-3">
            {c.faq.items.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT FORM ═══ */}
      <section id="contacto" className="section-padding bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left */}
            <div className="lg:pr-6">
              <span className="text-emerald-600 font-semibold uppercase tracking-widest text-xs">{c.contact.tag}</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3 mb-4">{c.contact.title}</h2>
              <p className="text-slate-500 leading-relaxed mb-8">{c.contact.desc}</p>

              <div className="space-y-3">
                {c.contact.bullets.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0">{icons.check}</div>
                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form — dark tech design */}
            <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ background: "linear-gradient(145deg, #0f172a 0%, #1e293b 100%)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <div className="p-8 sm:p-10">
                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.4)" }}>
                      <svg className="w-10 h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{c.contact.successTitle}</h3>
                    <p className="text-slate-400 text-lg">{c.contact.successMsg}</p>
                  </div>
                ) : (
                  <>
                    {/* Form header */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(16,185,129,0.8)" }} />
                        <span className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">{c.contact.tag}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "Inter, sans-serif" }}>{c.contact.formTitle}</h3>
                      <p className="text-slate-400 text-sm">{c.contact.formSub}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label htmlFor="nombre" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{c.contact.name} *</label>
                        <input
                          id="nombre" type="text" required
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          placeholder={c.contact.namePh}
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "0.875rem 1.25rem", width: "100%", color: "#fff", fontSize: "1rem", outline: "none", transition: "all 0.3s" }}
                          onFocus={e => { e.target.style.borderColor = "rgba(16,185,129,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.15)"; }}
                          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{c.contact.email} *</label>
                        <input
                          id="email" type="email" required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={c.contact.emailPh}
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "0.875rem 1.25rem", width: "100%", color: "#fff", fontSize: "1rem", outline: "none", transition: "all 0.3s" }}
                          onFocus={e => { e.target.style.borderColor = "rgba(16,185,129,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.15)"; }}
                          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                        />
                      </div>
                      <div>
                        <label htmlFor="telefono" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{c.contact.phone} *</label>
                        <input
                          id="telefono" type="tel" required
                          value={formData.telefono}
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                          placeholder={c.contact.phonePh}
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "0.875rem 1.25rem", width: "100%", color: "#fff", fontSize: "1rem", outline: "none", transition: "all 0.3s" }}
                          onFocus={e => { e.target.style.borderColor = "rgba(16,185,129,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.15)"; }}
                          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                        />
                      </div>
                      <div>
                        <label htmlFor="mensaje" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{c.contact.message} <span className="text-slate-600 normal-case font-normal">({c.contact.optional})</span></label>
                        <textarea
                          id="mensaje" rows={4}
                          value={formData.mensaje}
                          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                          placeholder={c.contact.msgPh}
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "0.875rem 1.25rem", width: "100%", color: "#fff", fontSize: "1rem", outline: "none", transition: "all 0.3s", resize: "none" }}
                          onFocus={e => { e.target.style.borderColor = "rgba(16,185,129,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.15)"; }}
                          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                        />
                      </div>
                      <button
                        type="submit" disabled={sending}
                        style={{ width: "100%", padding: "1rem", borderRadius: "12px", border: "none", cursor: sending ? "not-allowed" : "pointer", fontSize: "1rem", fontWeight: 700, letterSpacing: "0.02em", transition: "all 0.3s", background: sending ? "rgba(16,185,129,0.5)" : "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "#fff", boxShadow: sending ? "none" : "0 4px 24px rgba(16,185,129,0.35)" }}
                      >
                        {sending ? c.contact.sending : c.contact.send}
                      </button>
                      <p className="text-xs text-slate-500 text-center mt-2">{c.contact.privacy}</p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="bg-emerald-900 py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-400 rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 text-center">{c.finalCta.title}</h2>
          <p className="text-emerald-200 text-lg max-w-2xl mx-auto leading-relaxed text-center">{c.finalCta.desc}</p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-slate-950 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">{c.footer.brand}</h3>
              <p className="text-slate-400 leading-relaxed">{c.footer.desc}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-300">{c.footer.links}</h4>
              <ul className="space-y-3 text-slate-400">
                <li><a href="#proyecto" className="hover:text-white transition-colors">{c.nav.project}</a></li>
                <li><a href="#ubicacion" className="hover:text-white transition-colors">{c.nav.location}</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">{c.nav.faq}</a></li>
                <li><a href="#contacto" className="hover:text-white transition-colors">{c.nav.contact}</a></li>
                <li><a href="https://instagram.com/proyectovillarealpanama" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-300">{c.footer.contactLabel}</h4>
              <p className="text-slate-400">info@terrenosenpanama.com</p>
              <p className="text-slate-400 mt-2">Las Lajas de Coronado</p>
              <p className="text-slate-400">Panam&aacute; Oeste, Panam&aacute;</p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Terrenos en Panam&aacute; - Proyecto Villa Real. {c.footer.copy}</p>
            <p className="mt-2 sm:mt-0">www.terrenosenpanama.com</p>
          </div>
        </div>
      </footer>
    </>
  );
}
