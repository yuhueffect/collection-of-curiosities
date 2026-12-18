/* =====================================================================
   A COLLECTION OF CURIOSITIES · languages (EN / ES)
   ---------------------------------------------------------------------
   - Decides the language: ?lang=es or ?lang=en in the address, otherwise
     the visitor's last choice, otherwise English.
   - Adds the EN / ES switch to the menu on every page.
   - Translates the fixed texts of each page: any element with
     data-i18n="key" gets the Spanish text stored under that key below.
   - window.T("English text") gives the Spanish version of short texts
     (categories, headings, captions, buttons) when Spanish is on.
   Project stories are in projects.es.js.
   ===================================================================== */
(function () {
  "use strict";
  const KEY = "cc-lang";
  const q = new URLSearchParams(location.search).get("lang");
  let lang = q === "es" || q === "en" ? q : null;
  try { if (lang) localStorage.setItem(KEY, lang); else lang = localStorage.getItem(KEY); } catch (e) {}
  if (lang !== "es") lang = "en";
  window.LANG = lang;
  document.documentElement.lang = lang;

  /* Short texts: English → Spanish */
  const ES_UI = window.ES_UI = {
    // menu and common
    "Exhibition": "Exposición",
    "Project Index": "Índice de proyectos",
    "About": "Sobre mí",
    "Let's connect": "Conectemos",
    "View project": "Ver proyecto",
    "No.": "Nº",
    "Next in the collection": "Siguiente en la colección",
    "← Back to the exhibition": "← Volver a la exposición",
    "Watch on YouTube ↗": "Ver en YouTube ↗",
    "Open ↗": "Abrir ↗",
    "Previous slide": "Diapositiva anterior",
    "Next slide": "Diapositiva siguiente",
    "Slides": "Diapositivas",
    "Credits": "Créditos",
    "Links": "Enlaces",
    "In progress": "En proceso",
    "The story of this project is being written. Text, images and credits will be added here.": "La historia de este proyecto se está escribiendo. Aquí se añadirán textos, imágenes y créditos.",
    "Image to come": "Imagen pendiente",
    "Project not found": "Proyecto no encontrado",
    "Return to the exhibition to choose another object.": "Vuelve a la exposición para elegir otro objeto.",
    "Open project": "Abrir proyecto",
    // categories and tags
    "Material Explorations": "Exploraciones materiales",
    "Participatory Experiences": "Experiencias participativas",
    "Ideas & Possible Futures": "Ideas y futuros posibles",
    "Art & Emerging Technology": "Arte y tecnología emergente",
    "Creative Tools": "Herramientas creativas",
    "Launching soon!": "¡Muy pronto!",
    // section headings and fact labels
    "The question": "La pregunta",
    "The concept": "El concepto",
    "The making": "El proceso",
    "The outcome": "El resultado",
    "The reflection": "La reflexión",
    "Format": "Formato",
    "Shown": "Exhibido en",
    "Year": "Año",
    "Note": "Nota",
    "Case study": "Caso de estudio",
    "Materials": "Materiales",
    "Status": "Estado",
    "Medium": "Medio",
    // captions and buttons inside projects
    "Hats of Beauty, short film": "Hats of Beauty, cortometraje",
    "Beauty as external validation": "La belleza como validación externa",
    "Behind the scenes": "Detrás de las cámaras",
    "Printed art publication, with an augmented reality (AR) experience": "Publicación de arte impresa, con una experiencia de realidad aumentada (RA)",
    "Exhibition view": "Vista de la exposición",
    "The film on a large screen": "La película en pantalla grande",
    "Make a wish": "Pide un deseo",
    "Open Draw a Wish": "Abrir Draw a Wish",
    "Changes, video on YouTube": "Changes, vídeo en YouTube",
    "Watch on YouTube": "Ver en YouTube",
    "Concept mockups": "Mockups del concepto",
    "Posters in local shops": "Carteles en los comercios del barrio",
    "Explore the process on Miro": "Explora el proceso en Miro",
    "The full map. Scroll sideways, or explore it on Miro.": "El mapa completo. Desplázate hacia los lados o explóralo en Miro.",
    "Moodboard from the development stage": "Moodboard de la fase de desarrollo",
    "Teaser: Something is coming…": "Teaser: «Something is coming…»",
    "Digital sticker pack": "Pack de stickers digitales",
    "Try the Brief Generator": "Prueba el Brief Generator",
    "Open the Brief Generator": "Abrir el Brief Generator"
  };
  window.T = s => (lang === "es" && s != null && Object.prototype.hasOwnProperty.call(ES_UI, s)) ? ES_UI[s] : s;

  /* Longer fixed texts of the pages, by key (data-i18n="key") */
  const ES_PAGE = {
    // homepage
    "skip-index": "Saltar al índice de proyectos",
    "intro-title": "Una colección<br>de curiosidades",
    "intro-line": "Entre manos, mentes y máquinas.",
    "intro-scroll": '<span class="intro__wire" aria-hidden="true"></span>Desplázate despacio para explorar la colección',
    "collection": "La colección",
    "noscript": "Esta exposición necesita JavaScript para colgar los objetos.",
    // let's connect (homepage + about)
    "connect-kicker": "Conectemos",
    "connect-h": "Las ideas, mejor compartidas.",
    "connect-p": "Siempre con curiosidad por conocer gente nueva, intercambiar ideas y explorar conexiones inesperadas.",
    // about
    "ab-title": "Hola, soy&nbsp;Inés.",
    "ab-tag": "Una mente curiosa que trabaja entre el arte, la ciencia, la tecnología y la creatividad humana.",
    "ab-curious": "Siempre curiosa",
    "ab-p1": "Nunca se me ha dado especialmente bien quedarme en una sola disciplina. Estudié Ciencias Ambientales y trabajé en ingeniería y sostenibilidad. Entonces decidí darle un giro a mi vida y apostar por mi pasión: estudié un máster en dirección de arte y diseño. Fue la mejor decisión de mi vida. Después trabajé en agencias y, con el tiempo, acabé explorando las posibilidades creativas de las tecnologías emergentes.",
    "ab-p2": "Mirando atrás, hay un hilo conductor que une todas estas experiencias: la curiosidad por el mundo, el amor por hacer cosas y el deseo de explorar cómo la creatividad puede contribuir a un cambio positivo.",
    "ab-making": "Hacer con las manos",
    "ab-p3": "Me encanta trabajar con las manos tanto como experimentar con la tecnología. Disfruto haciendo libros, construyendo objetos interactivos, jugando con materiales, creando metáforas visuales y diseñando experiencias que invitan a participar.",
    "ab-work": "Trabajo",
    "ab-p4": "Durante la última década he trabajado en dirección creativa, diseño, innovación y educación, con etapas en BCG y Superside. Hoy trabajo de forma independiente como AI Creative Advisor, ayudando a profesionales y organizaciones creativas a encontrar su propio camino en medio del cambio tecnológico. A través de procesos de consultoría, he transformado equipos creativos y lo sigo haciendo.",
    "ab-p5": "Desde 2022 he introducido a más de 3.000 creativos en la IA generativa. A través de clases, talleres, charlas y experimentos creativos, he podido explorar cómo vive la gente esta transformación: qué les ilusiona, qué les preocupa y qué temen perder.",
    "ab-share": "La creatividad es algo que compartimos.",
    "ab-teaching": "Docencia",
    "ab-n1": "3.000+",
    "ab-t1": "Creativos introducidos en la IA desde 2022",
    "ab-workshops": "Talleres prácticos",
    "ab-t2": "Alumnos al año",
    "ab-speaking": "Charlas",
    "ab-t3": "Charlas y talleres al año",
    "ab-now": "Ahora",
    "ab-p6": "Estas conversaciones han hecho que me interese cada vez más la relación entre el progreso tecnológico y la creatividad humana.",
    "ab-p7": "Me ilusiona todo lo que la IA hace posible. Al mismo tiempo, creo que necesitamos cuidar activamente nuestra imaginación, nuestra curiosidad, nuestra individualidad, nuestro pensamiento crítico y nuestra capacidad de hacer cosas.",
    "ab-p8": "Mi trabajo actual explora cómo podemos hacer ambas cosas.",
    "ab-believe": "En qué creo",
    "ab-q1": "Creo que la creatividad es algo que merece la pena proteger, practicar y compartir.",
    "ab-q2": "Y quiero explorar cómo es eso en un mundo moldeado por la IA.",
    "ab-see": "Ver todos los proyectos",
    "ab-skip": "Saltar al texto",
    "pp-skip": "Saltar al proyecto",
    "about-title": "Sobre mí · Inés Poggio"
  };

  function translatePage() {
    if (lang === "es") {
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const k = el.getAttribute("data-i18n");
        if (ES_PAGE[k] != null) el.innerHTML = ES_PAGE[k];
      });
      // menu links and other short texts marked with data-t
      document.querySelectorAll("[data-t]").forEach(el => { el.textContent = window.T(el.textContent.trim()); });
      const tk = document.querySelector("meta[name='cc-title-key']");
      if (tk && ES_PAGE[tk.content]) document.title = ES_PAGE[tk.content];
    }
    // the EN / ES switch, at the end of the menu
    const nav = document.querySelector(".site-head .nav");
    if (nav && !nav.querySelector(".lang")) {
      const sw = document.createElement("span");
      sw.className = "lang";
      sw.setAttribute("role", "group");
      sw.setAttribute("aria-label", lang === "es" ? "Idioma" : "Language");
      ["en", "es"].forEach((l, i) => {
        if (i) { const s = document.createElement("span"); s.className = "lang__sep"; s.setAttribute("aria-hidden", "true"); s.textContent = "/"; sw.appendChild(s); }
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l.toUpperCase();
        b.lang = l;
        b.setAttribute("aria-label", l === "en" ? "English" : "Español");
        if (l === lang) b.setAttribute("aria-pressed", "true"); else b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => {
          if (l === lang) return;
          try { localStorage.setItem(KEY, l); } catch (e) {}
          const u = new URL(location.href);
          u.searchParams.set("lang", l);
          location.replace(u.toString());
        });
        sw.appendChild(b);
      });
      nav.appendChild(sw);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", translatePage);
  else translatePage();
})();
