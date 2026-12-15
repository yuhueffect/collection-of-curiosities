/* =====================================================================
   A COLLECTION OF CURIOSITIES · project + object data
   ---------------------------------------------------------------------
   This is the only file you need to touch to change WHAT is in the
   exhibition and WHERE it hangs. The visual code reads everything here.

   IMPORTANT: every title / category below is a FIRST GUESS taken from
   Inés's project list. Nothing is confirmed yet. Each object carries
   `confirmed: false` until you check it. While SHOW_DRAFT_MARKERS is
   true, unconfirmed labels show a small "draft" mark in the preview.
   ===================================================================== */

window.SHOW_DRAFT_MARKERS = false;

/* ---------------------------------------------------------------------
   HOW THE POSITION VALUES WORK (desktop)

   x          Horizontal position of the suspension point,
              in % of the screen width. 0 = left edge, 100 = right edge.
   y          Vertical position of the TOP of the object (where the thread
              meets it), in "screens". 0 = top of the page, 1 = one full
              screen height further down, 2.5 = two and a half screens…
   size       Object width, in % of the screen width (e.g. 18 = 18%).
   thread     Length of the part of the thread that swings with the object,
              in screens. Above it the thread always continues up out of
              view (to the ceiling), so no object looks like it is floating.
   rotation   Resting tilt in degrees (negative = tilts left).
   speed      Swing speed. 1 = normal, 0.7 = slower/heavier, 1.3 = livelier.
   depth      Distance from the viewer, 0 → 1.
              0   = far away (smaller parallax, softer, slightly hazy)
              1   = very close (more parallax, reacts more to the cursor)
   hook       Suspension point ON the image, as fractions of its width and
              height: { x: 0.5, y: 0 } = top centre. Move it if the thread
              should attach somewhere else (e.g. the hat's crown).
   mobile     Optional { x, y, size } override for phones. Leave it out and
              the site builds an asymmetric single column automatically.
   hideOnMobile  true = this object is skipped on small screens.
   hang       false = the project is NOT hung in the exhibition, it only
              appears in the Project Index (useful before choosing an object).

   PROJECT PAGE CONTENT (optional, see "all-thats-left" at the end)
   page.tagline   One line under the title.
   page.meta      Small facts shown under the title: [{ label, value }].
   page.sections  The story, in order: [{ heading, text, style }].
                  Wrap words in *asterisks* to set them in italics.
                  style "statement" = large centred question,
                  style "quote"     = closing reflection in italics,
                  no style          = heading on the left, text on the right.
   page.cover     Optional large image right after the title: { src, alt }.
   page.cover     can also be a video: { video, poster, caption }.
   section.media  Images or videos placed right after a section:
                  { type: "images", columns: 2 or 3, ratio: "4/5" (optional crop), items: [{ src, alt, caption }] }
                  { type: "video", src, poster, caption, vertical: true }
                  { type: "videos", columns: 3, items: [{ src, poster, caption }] }
                  { type: "youtube", url: "https://www.youtube.com/watch?v=…", caption }
                  { type: "carousel", items: [{ src, alt }] }  (swipeable slides, in order)
                  { type: "panorama", src, alt, caption, link }  (very wide image, scrolls sideways)  (vertical clips side by side)
                  Keep each video under ~25 MB (GitHub Pages refuses files over 100 MB).
   page.gallery   Images: [{ src, alt, caption, wide }]. Put the files in
                  assets/projects/<project-id>/. While it is empty the page
                  shows labelled empty frames as placeholders.
   badge          Optional short tag, e.g. "Launching soon!" (on the label, index and page).
   page.cta       Optional button under the title: { label, url }.
   page.credits   [{ label, value }]  ·  page.links [{ label, url }]
   Projects without `page` show a short "in progress" page.
   --------------------------------------------------------------------- */

window.PROJECTS = [
  {
    id: "hat",
    image: "assets/objects/hat.webp",
    alt: "A soft felt hat with a wide brim, hanging in a pale sky",
    title: "Hats of Beauty",
    category: "Material Explorations",
    url: "projects/project.html?id=hat",
    confirmed: false,
    x: 22, y: 0.98, size: 23, thread: 0.6, rotation: -4, speed: 0.75, depth: 0.9,
    hook: { x: 0.47, y: 0.02 }
,
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "What are we carrying when we wear beauty?",
      meta: [
        { label: "Format", value: "Visual collection and artistic short film" },
        { label: "Shown", value: "Galleries in Barcelona, Miami Art Basel, printed art publication" }
      ],
      // The short film opens the page
      cover: { video: "assets/projects/hats-of-beauty/film.mp4", poster: "assets/projects/hats-of-beauty/film-poster.webp", caption: "Hats of Beauty, short film" },
      sections: [
        { heading: "The question", style: "statement",
          text: "What lies beneath our perception of beauty? What does it represent, and what do we carry in its pursuit?" },
        { heading: "The concept",
          text: "A collection of surreal hats that embody the many contradictions of beauty: sacrifice, identity, status, cultural heritage, validation, freedom and self-expression. Each hat becomes a visual metaphor for our complex relationship with beauty.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/hats-of-beauty/beauty-as-external-validation.webp", wide: true,
                alt: "Portrait of a person against a deep blue sky, face hidden behind a red heart-shaped balloon worn on a pink hat",
                caption: "Beauty as external validation" } ] }
          ] },
        { heading: "The making",
          text: "A human-led creative process combining conceptual exploration, hand-drawn sketches, visual experimentation with generative AI, animation, scriptwriting, sound design and film editing.",
          media: [
            { type: "video", vertical: true, src: "assets/projects/hats-of-beauty/bts.mp4", poster: "assets/projects/hats-of-beauty/bts-poster.webp", caption: "Behind the scenes" }
          ] },
        { heading: "The outcome",
          text: "A visual collection and artistic short film. The project was exhibited in galleries in Barcelona and during Miami Art Basel, and featured in a printed art publication.",
          media: [
            { type: "images", columns: 2, caption: "Printed art publication, with an augmented reality (AR) experience", items: [
              { src: "assets/projects/hats-of-beauty/publication-spread-1.webp", alt: "Printed art publication open at a spread titled Inés Poggio, Hats of Beauty" },
              { src: "assets/projects/hats-of-beauty/publication-spread-2.webp", alt: "Printed art publication open at a spread of portraits wearing surreal floral hats" } ] },
            { type: "images", columns: 3, items: [
              { src: "assets/projects/hats-of-beauty/miami-art-basel.webp", alt: "A boat with a screen of portraits on the water, under the title Creativa, AI Art Book in Miami Art Basel", caption: "Miami Art Basel" },
              { src: "assets/projects/hats-of-beauty/exhibition-wall-1.webp", alt: "Framed Hats of Beauty portraits hung on a weathered gallery wall", caption: "Exhibition view" },
              { src: "assets/projects/hats-of-beauty/exhibition-wall-2.webp", alt: "A long white gallery space with the series hung along the walls", caption: "Exhibition view" } ] },
            { type: "video", vertical: true, src: "assets/projects/hats-of-beauty/screening.mp4", poster: "assets/projects/hats-of-beauty/screening-poster.webp", caption: "The film on a large screen" }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project deepened my interest in using AI as an artistic medium to explore complex human experiences through visual metaphors. It also reinforced my belief that curiosity, personal perspective and creative intention are essential to meaningful AI-assisted art." }
      ]
    }
  },
  {
    id: "cloud",
    image: "assets/objects/cloud.webp",
    alt: "A glossy translucent cloud-shaped sculpture",
    title: "Draw a Wish",       // formerly "Blow Your Cloud Wish"
    category: "Participatory Experiences",
    url: "projects/project.html?id=cloud",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 74, y: 0.36, size: 19, thread: 0.5, rotation: 3, speed: 0.85, depth: 0.5,
    hook: { x: 0.42, y: 0.02 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Draw a wish. Blow to send it.",
      meta: [
        { label: "Format", value: "Interactive web experience" }
      ],
      cta: { label: "Make a wish", url: "https://draw-a-wish.vercel.app/" },
      sections: [
        { heading: "The question", style: "statement",
          text: "How can technology bring a little magic back into our everyday lives?" },
        { heading: "The concept",
          text: "A playful digital experience inspired by the simple ritual of making a wish. It brings together drawing, imagination and a familiar human gesture to create a small moment of wonder.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/draw-a-wish/screen-1.webp", wide: true, link: "https://draw-a-wish.vercel.app/",
                alt: "Draw a Wish: a heart drawn in soft cloud against a blue evening sky with a glowing sun, and the prompt Now blow.",
                caption: "draw-a-wish.vercel.app" } ] }
          ] },
        { heading: "The making",
          text: "An exploration of interactive design, creative coding and AI-assisted development, connecting digital illustration with physical interaction." },
        { heading: "The outcome",
          text: "An interactive web experience where users can draw a personal wish and blow to send it away.",
          media: [
            { type: "images", columns: 2, items: [
              { src: "assets/projects/draw-a-wish/screen-2.webp", link: "https://draw-a-wish.vercel.app/", alt: "The cloud heart drifting apart across the sky after being blown" },
              { src: "assets/projects/draw-a-wish/screen-3.webp", link: "https://draw-a-wish.vercel.app/", alt: "Night mode: a dark sky with a crescent moon, scattered stars and the line Draw a wish. Blow to send it." } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "I'm interested in creating technology that leaves room for imagination, emotion and play. This project explores how simple human gestures can make digital experiences feel more personal and meaningful." }
      ],
      links: [ { label: "Open Draw a Wish", url: "https://draw-a-wish.vercel.app/" } ]
    }
  },
  {
    id: "door",
    image: "assets/objects/door.webp",
    alt: "A cobalt-blue door floating at an angle",
    title: "Changes",
    category: "Ideas & Possible Futures",
    url: "projects/project.html?id=door",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 64, y: 0.74, size: 9.5, thread: 0.75, rotation: 2, speed: 0.9, depth: 0.7,
    hook: { x: 0.38, y: 0.01 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Every decision shapes who we become.",
      meta: [
        { label: "Format", value: "Handmade interactive book" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "What if we stopped seeing our decisions as right or wrong and embraced everything they teach us?" },
        { heading: "The concept",
          text: "A deeply personal book exploring the most significant decisions in my life. Doors represent moments of choice, while peepholes invite readers to discover the positive and negative emotions that followed each decision.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/changes/book-3.webp", wide: true,
                alt: "Hands holding the open book: one page reads Good or bad decisions don't exist, the facing page shows a pair of doors with the words Take the risk or lose the chance" } ] }
          ] },
        { heading: "The making",
          text: "A handmade book combining photography, typography, paper craft and experimental printing. Using only two colours, printed separately to mimic screen printing, I introduced intentional imperfections as a visual metaphor for life's unexpected turns.",
          media: [
            { type: "images", columns: 2, items: [
              { src: "assets/projects/changes/book-1.webp", alt: "Two concentric-square designs in red and teal titled The emotional peephole, with a round peephole view between them" },
              { src: "assets/projects/changes/book-2.webp", alt: "Two-colour collage of a teal mask, red pins, a hand holding brushes and a bat, seen around a circular peephole" } ] }
          ] },
        { heading: "The outcome",
          text: "An interactive editorial piece that invites readers to open doors, look through peepholes and discover the emotional layers behind each decision.",
          media: [
            { type: "youtube", url: "https://www.youtube.com/watch?v=68AwtzMuk5M", caption: "Changes, video on YouTube" }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project reflects my fascination with meaningful imperfections, tactile experiences and visual metaphors. It is also a personal reminder that every decision, with its positive and negative consequences, contributes to who we become." }
      ],
      links: [ { label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=68AwtzMuk5M" } ]
    }
  },
  {
    id: "camera",
    image: "assets/objects/camera.webp",
    alt: "A transparent glass reflex camera catching the light",
    title: "ICBB 2016",        // formerly "Biotechnology Festival"
    category: "Material Explorations",
    url: "projects/project.html?id=camera",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 42, y: 1.4, size: 17, thread: 0.55, rotation: -3, speed: 1, depth: 0.8,
    hook: { x: 0.5, y: 0.03 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Where science meets craft.",
      meta: [
        { label: "Format", value: "Visual identity for a biotechnology and bioengineering conference" },
        { label: "Year", value: "2016" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How can art and design make science more visible and spark conversations about its importance for our future?" },
        { heading: "The concept",
          text: "A visual identity for a biotechnology and bioengineering conference, inspired by *Trypanosoma brucei*, the parasite responsible for sleeping sickness. Its form becomes a metaphor for scientific progress held back by economic and political interests.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/icbb-2016/poster.webp", tall: true,
                alt: "ICBB 2016 poster: sculpted, speckled ribbon forms in blue, pink and yellow floating on black around the title, XXII International Conference on Bioengineering and Biotechnology, 15 to 17 July, Barcelona" } ] }
          ] },
        { heading: "The making",
          text: "A combination of scientific research, handmade sculpture, physical experimentation and digital graphic design. I wanted to explore how organic forms and tangible materials could become the foundation of a visual identity.",
          media: [
            { type: "images", columns: 2, ratio: "3/2", items: [
              { src: "assets/projects/icbb-2016/sculpture-process-1.webp", alt: "Hand-painted ribbon sculptures being photographed and spray-painted in the studio" },
              { src: "assets/projects/icbb-2016/sculpture-process-2.webp", alt: "A curving painted sculpture set on a black backdrop on a workbench, ready to be photographed" } ] }
          ] },
        { heading: "The outcome",
          text: "An event identity spanning poster design, merchandising and sculptural elements, bringing together science, craft and visual communication.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/icbb-2016/merchandising.webp", tall: true,
                alt: "ICBB 2016 merchandising: black t-shirt, notebooks, lanyard, badges and tote bag carrying the sculptural forms and logo" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project brings together two of my greatest interests: science and creativity. I've always loved working with my hands, experimenting with physical materials and exploring how technology can extend the creative possibilities of traditional craft." }
      ]
    }
  },
  {
    id: "lemon-peel",
    image: "assets/objects/lemon-peel.webp",
    alt: "A long, curling lemon peel spiralling in the air",
    title: "Wear the Wild",
    category: "Ideas & Possible Futures",
    url: "projects/project.html?id=lemon-peel",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 78, y: 1.62, size: 18, thread: 0.45, rotation: 0, speed: 1.05, depth: 0.65,
    hook: { x: 0.3, y: 0.03 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Illustration for a cause.",
      meta: [
        { label: "Format", value: "Hand-drawn digital illustration, silk scarf pattern" },
        { label: "Note", value: "Fictional concept, not affiliated with Hermès" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How could fashion and illustration help raise awareness and funds to fight climate change?" },
        { heading: "The concept",
          text: "A fictional silk scarf designed for Hermès, imagining a limited-edition collection where luxury fashion contributes to environmental conservation. The illustration celebrates the richness and diversity of the natural world.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/wear-the-wild/scarf-illustration.webp", tall: true,
                alt: "Symmetrical scarf illustration of toucans, tigers, snakes, butterflies and beetles among green leaves with orange flame-like borders" } ] }
          ] },
        { heading: "The making",
          text: "Hand-drawn on an iPad, the illustration explores organic shapes, botanical elements, wildlife, symmetry and colour, combining traditional illustration techniques with digital tools." },
        { heading: "The outcome",
          text: "A digital illustration designed as a silk scarf pattern for a fictional fundraising campaign addressing climate change.",
          media: [
            { type: "images", columns: 2, ratio: "4/3", caption: "Concept mockups", items: [
              { src: "assets/projects/wear-the-wild/scarf-mockup-1.webp", alt: "Mockup of the printed silk scarf spilling from an orange gift box on a dark green surface" },
              { src: "assets/projects/wear-the-wild/scarf-mockup-2.webp", alt: "Mockup of the folded scarf inside an open orange box beside its lid, under leafy shadows" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project brings together my passion for nature, illustration and design. It explores how everyday objects can carry meaningful stories and how creativity can become a tool for environmental advocacy." }
      ]
    }
  },
  {
    id: "ring",
    image: "assets/objects/ring.webp",
    alt: "A translucent ring marbled in blue and white",
    title: "¿Cuál es tu rollo?",
    category: "Participatory Experiences",
    url: "projects/project.html?id=ring",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 16, y: 1.9, size: 11, thread: 0.8, rotation: 0, speed: 1.1, depth: 0.4,
    hook: { x: 0.48, y: 0.01 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "50 days, 50 stories, one everyday object.",
      meta: [
        { label: "Format", value: "50 illustrated stories, printed book, community posters" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How can creativity bring a little humour, connection and optimism during a time of collective uncertainty?" },
        { heading: "The concept",
          text: "A daily creative challenge born during the COVID-19 lockdown, using toilet paper, an unexpected symbol of the pandemic, as the starting point for visual metaphors and short stories about our changing everyday lives." },
        { heading: "The making",
          text: "For 50 consecutive days, I created an original illustration accompanied by a short written story, experimenting with visual metaphors, humour, colour and storytelling within a consistent creative constraint.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/cual-es-tu-rollo/img-0.webp", tall: true,
                alt: "Grid of nine colourful flat illustrations featuring toilet paper rolls as a paper boat, a genie, coins, snails, a Pantone swatch and more" } ] }
          ] },
        { heading: "The outcome",
          text: "A collection of 50 illustrated stories brought together in a printed book. The project also extended into a community initiative, with free posters distributed to local shops to encourage people to support small businesses.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/cual-es-tu-rollo/img-1.webp", tall: true, narrow: true, alt: "Hands holding the printed book open at an illustration of a paint roller made from a toilet roll, with a short story on the facing page" } ] },
            { type: "images", columns: 5, ratio: "3/4", caption: "Posters in local shops", items: [
              { src: "assets/projects/cual-es-tu-rollo/img-2.webp", alt: "Pink poster reading Gracias por consumir localmente with a toilet-roll paint roller" },
              { src: "assets/projects/cual-es-tu-rollo/img-3.webp", alt: "Poster with a stack of coins in a fishmonger's window" },
              { src: "assets/projects/cual-es-tu-rollo/img-4.webp", alt: "Blue poster with a genie rising from a lamp in a toy shop window" },
              { src: "assets/projects/cual-es-tu-rollo/img-5.webp", alt: "Small teal poster in a shop window" },
              { src: "assets/projects/cual-es-tu-rollo/img-6.webp", alt: "Pink poster with a toilet roll in a bookshop door" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project showed me how a daily creative practice can help us process uncertainty, find inspiration in ordinary things and connect with others. It also reinforced my belief that even small creative gestures can contribute to positive change in our communities." }
      ]
    }
  },
  {
    id: "bottle",
    image: "assets/objects/bottle.webp",
    alt: "A faceted glass beer bottle reflecting sky",
    title: "Mapping the Creative Process",
    category: "Art & Emerging Technology",
    url: "projects/project.html?id=bottle",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 66, y: 2.22, size: 6.5, thread: 0.6, rotation: 3, speed: 0.95, depth: 0.75,
    hook: { x: 0.5, y: 0.0 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Exploring human–AI collaboration.",
      meta: [
        { label: "Format", value: "Visual map of a human-led, AI-supported creative workflow" },
        { label: "Case study", value: "Heineken creative brief" }
      ],
      cta: { label: "Explore the process on Miro", url: "https://miro.com/app/board/uXjVJEiCXA0=/?share_link_id=120873091278" },
      sections: [
        { heading: "The question", style: "statement",
          text: "How can we integrate AI into the creative process while preserving human creative direction, critical thinking and decision-making?" },
        { heading: "The concept",
          text: "Using a Heineken creative brief as a case study, I explored how a traditional creative process could evolve into a hybrid workflow, identifying opportunities for meaningful collaboration between humans and AI." },
        { heading: "The making",
          text: "I mapped the entire creative process, from research and concept development to final presentation. At each stage, I experimented with different AI tools, techniques and approaches, examining where technology could add value and where human input remained essential.",
          media: [
            { type: "panorama", src: "assets/projects/mapping-creative-process/process-map.webp", link: "https://miro.com/app/board/uXjVJEiCXA0=/?share_link_id=120873091278",
              alt: "The full process map on a Miro board: briefing, then three rows for research, development and presentation, each a chain of numbered boards",
              caption: "The full map. Scroll sideways, or explore it on Miro." }
          ] },
        { heading: "The outcome",
          text: "A detailed visual map of a human-led, AI-supported creative workflow, illustrated through practical examples across the different stages of a campaign.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/mapping-creative-process/moodboard.webp", wide: true,
                alt: "Moodboard with five keywords, Ambitious, Aspirational, Creative, Authenticity and Celebratory, above collected images of people, landscapes and Heineken bottles",
                caption: "Moodboard from the development stage" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This exploration helped shape my approach to AI adoption. I believe we need to understand our creative processes, identify what we want to protect and make intentional decisions about where and how technology can support us." }
      ],
      links: [ { label: "Explore the process on Miro", url: "https://miro.com/app/board/uXjVJEiCXA0=/?share_link_id=120873091278" } ]
    }
  },
  {
    id: "arduino",
    image: "assets/objects/arduino.webp",
    alt: "A small electronics board with chips and pins, the object for Farad",
    title: "Farad",            // formerly "Arduino interactive installations"
    category: "Art & Emerging Technology",
    url: "projects/project.html?id=arduino",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 36, y: 2.5, size: 10, thread: 0.9, rotation: -6, speed: 1.2, depth: 0.35,
    hook: { x: 0.5, y: 0.08 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "A sculpture to be played.",
      meta: [
        { label: "Format", value: "Interactive sound installation" },
        { label: "Materials", value: "Sculpture, aluminium, paper, electronic circuits, Arduino" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "What if an artwork could become a musical instrument through human touch?" },
        { heading: "The concept",
          text: "An interactive musical sculpture that invites visitors to explore sound through physical contact. Inspired by urban landscapes, the piece transforms everyday shapes, objects and surfaces into an unconventional instrument.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/farad/installation.webp", tall: true,
                alt: "Black table-top sculpture of a miniature city of blocks and cylinders, connected by paths of aluminium tape, in a gallery" } ] }
          ] },
        { heading: "The making",
          text: "A combination of physical sculpture, aluminium, paper, electronic circuits and Arduino. Conductive surfaces respond to touch, while introducing other conductive objects creates new possibilities for musical experimentation." },
        { heading: "The outcome",
          text: "An interactive sound installation exhibited in an art gallery, where visitors could play, experiment and create their own melodies through physical interaction with the sculpture.",
          media: [
            { type: "videos", columns: 3, items: [
              { src: "assets/projects/farad/play-1.mp4", poster: "assets/projects/farad/play-1-poster.webp" },
              { src: "assets/projects/farad/play-2.mp4", poster: "assets/projects/farad/play-2-poster.webp" },
              { src: "assets/projects/farad/play-3.mp4", poster: "assets/projects/farad/play-3-poster.webp" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "This project explored how technology can bring physical objects to life and turn spectators into active participants. I was particularly interested in creating an experience driven by curiosity, human touch and collective play." }
      ]
    }
  },
  {
    id: "airplane",
    image: "assets/objects/airplane.webp",
    alt: "A pearlescent miniature airplane in flight",
    title: "The Creative Toolkit",
    category: "Creative Tools",
    url: "projects/project.html?id=airplane",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 70, y: 2.78, size: 23, thread: 0.65, rotation: -2, speed: 0.85, depth: 0.6,
    hook: { x: 0.55, y: 0.36 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "Pack your curiosity.",
      meta: [
        { label: "Format", value: "Educational social media carousel, 15 slides" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How can we make learning about AI tools a more inspiring and memorable experience?" },
        { heading: "The concept",
          text: "A visual journey through the world of creative AI tools, using travel as a metaphor for learning and discovery. Each tool is represented by a symbolic object that reflects its purpose and creative possibilities." },
        { heading: "The making",
          text: "A combination of content strategy, visual storytelling, art direction and generative AI, building a consistent visual universe around the metaphor of travel." },
        { heading: "The outcome",
          text: "An educational social media carousel that introduces creative AI tools through visual metaphors and a cohesive editorial narrative.",
          media: [
            { type: "carousel", items: [
              { src: "assets/projects/creative-toolkit/slide-01.webp", alt: "Slide 1 of 15: Cover: My creative toolkit unpacked" },
              { src: "assets/projects/creative-toolkit/slide-02.webp", alt: "Slide 2 of 15: ChatGPT" },
              { src: "assets/projects/creative-toolkit/slide-03.webp", alt: "Slide 3 of 15: Claude" },
              { src: "assets/projects/creative-toolkit/slide-04.webp", alt: "Slide 4 of 15: Gemini" },
              { src: "assets/projects/creative-toolkit/slide-05.webp", alt: "Slide 5 of 15: Miro" },
              { src: "assets/projects/creative-toolkit/slide-06.webp", alt: "Slide 6 of 15: Notion" },
              { src: "assets/projects/creative-toolkit/slide-07.webp", alt: "Slide 7 of 15: Pinterest" },
              { src: "assets/projects/creative-toolkit/slide-08.webp", alt: "Slide 8 of 15: Midjourney" },
              { src: "assets/projects/creative-toolkit/slide-09.webp", alt: "Slide 9 of 15: Magnific, Weavy or Flora" },
              { src: "assets/projects/creative-toolkit/slide-10.webp", alt: "Slide 10 of 15: CapCut" },
              { src: "assets/projects/creative-toolkit/slide-11.webp", alt: "Slide 11 of 15: Granola" },
              { src: "assets/projects/creative-toolkit/slide-12.webp", alt: "Slide 12 of 15: GitHub and Vercel" },
              { src: "assets/projects/creative-toolkit/slide-13.webp", alt: "Slide 13 of 15: Canva and Affinity" },
              { src: "assets/projects/creative-toolkit/slide-14.webp", alt: "Slide 14 of 15: Pack for your creative needs" },
              { src: "assets/projects/creative-toolkit/slide-15.webp", alt: "Slide 15 of 15: What's in yours?" }
            ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "Even when creating educational content for social media, I enjoy developing a creative concept and a thoughtful art direction. I believe learning experiences can be more engaging, accessible and memorable when we give as much attention to how we communicate as to what we communicate." }
      ]
    }
  },
  {
    id: "gilda",
    image: "assets/objects/gilda.webp",
    alt: "A gilda pintxo: olives, peppers and anchovy on a skewer topped with a small fan",
    title: "De gildas a farolillos",
    category: "Participatory Experiences",
    url: "projects/project.html?id=gilda",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 20, y: 3.2, size: 9.5, thread: 0.7, rotation: 3, speed: 1, depth: 0.7,
    hook: { x: 0.61, y: 0.01 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "From cultural storytelling to playful experiences.",
      meta: [
        { label: "Format", value: "Gamified celebration: postcards, coasters, scratch-off menu, collectible gilda, sticker pack" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How can we turn a personal celebration into an immersive, playful experience through design, storytelling and cultural identity?" },
        { heading: "The concept",
          text: "A gamified bachelorette experience that brings together Basque, Madrid and Andalusian cultures. Inspired by local traditions, food and social rituals, the celebration becomes a journey of discovery through Madrid.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/gildas-farolillos/cover.webp", tall: true, narrow: true,
                alt: "Pink cover reading De gildas a farolillos, una despedida con mucho salero, with a hand holding a bouquet of gildas tied with a red ribbon" } ] },
            { type: "video", src: "assets/projects/gildas-farolillos/despedida.mp4", poster: "assets/projects/gildas-farolillos/despedida-poster.webp",
              vertical: true, loop: true, caption: "Teaser: Something is coming…" }
          ] },
        { heading: "The making",
          text: "A combination of experience design, game mechanics, AI-assisted art direction and physical crafting. Each element was designed around a shared visual identity, using cultural symbols, playful illustrations and a risograph-inspired aesthetic.",
          media: [
            { type: "images", columns: 2, ratio: "4/3", items: [
              { src: "assets/projects/gildas-farolillos/photo-1.webp", alt: "Round illustrated coasters in red, green, blue and yellow spread on a wooden table" },
              { src: "assets/projects/gildas-farolillos/photo-2.webp", alt: "Blue De gildas a farolillos card on a table beside the collectible gilda pieces: olives, peppers and a red fan" } ] }
          ] },
        { heading: "The outcome",
          text: "A collection of interconnected physical and digital experiences: neighbourhood postcards with games, conversation-starting coasters, a scratch-off menu revealing activities throughout the day, a collectible gilda assembled by completing challenges, and a custom digital sticker pack.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/gildas-farolillos/postcards.webp", wide: true, alt: "Four illustrated neighbourhood postcards, fronts and backs, for La Latina, Malasaña and other Madrid barrios" } ] },
            { type: "images", columns: 1, items: [
              { src: "assets/projects/gildas-farolillos/gilda-game-guide.webp", tall: true,
                alt: "Visual guide to the Gilda of the Day game in five steps, from start to the final assembled gilda in a little organza bag" } ] },
            { type: "images", columns: 4, style: "stickers", caption: "Digital sticker pack", items: [
              { src: "assets/projects/gildas-farolillos/sticker-1.webp", alt: "Sticker: a glass of vermouth wearing a bridal veil, ¡Que se casa!" },
              { src: "assets/projects/gildas-farolillos/sticker-2.webp", alt: "Sticker: a gilda skewer, ¡Aúpa!" },
              { src: "assets/projects/gildas-farolillos/sticker-3.webp", alt: "Sticker: a red carnation, ¡Viva la novia!" },
              { src: "assets/projects/gildas-farolillos/sticker-4.webp", alt: "Sticker: an olive in sunglasses and a flamenco comb, ¡Olé!" } ] }
          ] },
        { heading: "The reflection", style: "quote",
          text: "I love exploring how digital creativity can extend beyond the screen. This project allowed me to use AI as part of the creative process while designing a tangible experience centred on human connection, curiosity, shared memories and play." }
      ]
    }
  },
  {
    id: "roulette",
    image: "assets/objects/roulette.webp",
    alt: "A clear glass roulette wheel tilted in the air",
    title: "Creative Brief Generator",
    category: "Creative Tools",
    url: "projects/project.html?id=roulette",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 80, y: 3.45, size: 14, thread: 0.8, rotation: 0, speed: 0.9, depth: 0.5,
    hook: { x: 0.48, y: 0.05 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "An invitation to create.",
      meta: [
        { label: "Format", value: "Web application" }
      ],
      // A clear button under the title
      cta: { label: "Try the Brief Generator", url: "https://briefing-generator-ashy.vercel.app/" },
      sections: [
        { heading: "The question", style: "statement",
          text: "How can we help creatives overcome the blank page, break away from familiar ideas and find new opportunities to experiment?" },
        { heading: "The concept",
          text: "An interactive tool that generates creative briefs, encouraging users to explore unexpected ideas, challenge their creative habits and develop self-initiated projects.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/creative-brief-generator/app-screenshot.webp", wide: true, link: "https://briefing-generator-ashy.vercel.app/",
                alt: "Screenshot of the Brief Generator web app: a large cobalt title, a row of optional reels such as audience, emotion and constraint, four reels with lock buttons, and Spin and Generate Brief buttons",
                caption: "briefing-generator-ashy.vercel.app" } ] }
          ] },
        { heading: "The making",
          text: "An exploration of creative methodologies, user experience, interface design and AI-assisted development, translating a creative exercise into an accessible digital tool." },
        { heading: "The outcome",
          text: "A web application that provides creative professionals with a starting point for experimentation, personal projects and portfolio development." },
        { heading: "The reflection", style: "quote",
          text: "I'm interested in building technology that encourages people to exercise their creativity. This project explores how digital tools can spark curiosity, introduce creative constraints and leave room for personal interpretation." }
      ],
      links: [ { label: "Open the Brief Generator", url: "https://briefing-generator-ashy.vercel.app/" } ]
    }
  },
  {
    id: "book",
    image: "assets/objects/book.webp",
    alt: "An open book with iridescent translucent pages",
    title: "Rumbo propio",
    badge: "Launching soon!",   // small tag on the label, index and page; delete when published
    category: "Ideas & Possible Futures",
    url: "projects/project.html?id=book",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 30, y: 3.82, size: 16, thread: 0.6, rotation: -3, speed: 0.95, depth: 0.75,
    hook: { x: 0.45, y: 0.06 },
    /* Text below is Inés's own (Dec 2026). */
    page: {
      tagline: "AI for creatives who want to stay true to themselves.",
      meta: [
        { label: "Format", value: "Book, in Spanish" },
        { label: "Status", value: "Final stages of production" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "How can we embrace artificial intelligence without losing our creative identity, curiosity and sense of purpose?" },
        { heading: "The concept",
          text: "A book that helps creative professionals find their own way through the age of AI. Using the metaphor of a journey, it encourages readers to explore technology while protecting and nurturing what makes them unique.",
          media: [
            { type: "images", columns: 1, items: [
              { src: "assets/projects/rumbo-propio/book.webp", tall: true, alt: "An open book with pages of blue sky and white clouds, seen through ribbed glass" } ] }
          ] },
        { heading: "The making",
          text: "A combination of personal experiences, research, teaching methodologies, visual metaphors and practical exercises, drawing on my years of helping creatives navigate technological change." },
        { heading: "The outcome",
          text: "A book written in Spanish, combining personal reflections, 29 practical exercises and complementary digital resources. Currently in the final stages of production, with publication coming soon." },
        { heading: "The reflection", style: "quote",
          text: "Writing this book has allowed me to bring together much of what I believe about creativity and technology. I want to help people develop a more intentional relationship with AI, one that strengthens their creative confidence, independence and individuality." }
      ]
    }
  },
  {
    /* Text below is from Inés's document "All that is left" (Dec 2026). */
    id: "all-thats-left",
    image: "assets/objects/crystal-ball.webp",
    alt: "A crystal ball on a slender glass pedestal",
    title: "All That's Left",
    category: "Ideas & Possible Futures",
    url: "projects/project.html?id=all-thats-left",
    confirmed: false,          // object confirmed by Inés; category still to confirm
    x: 60, y: 4.2, size: 11, thread: 0.7, rotation: 0, speed: 0.8, depth: 0.6,
    hook: { x: 0.42, y: 0.01 },
    page: {
      tagline: "The finest materials we have left.",
      meta: [
        { label: "Medium", value: "Generative AI, art direction" },
        { label: "Format", value: "Fictional haute couture collection" }
      ],
      sections: [
        { heading: "The question", style: "statement",
          text: "What if the things we throw away today became the luxury materials of tomorrow?" },
        { heading: "The concept",
          text: "A fictional haute couture collection made entirely from garbage bags, using the visual language of luxury fashion to question overconsumption, waste and our perception of value." },
        { heading: "The making",
          text: "An exploration through generative AI and art direction, inspired by 1980s fashion photography, experimenting with sculptural silhouettes, plastic textures and bold colours." },
        { heading: "The outcome",
          text: "A series of AI-generated fashion photographs that explore the uncomfortable contrast between beauty and waste.",
          gallery: true },
        { heading: "The reflection", style: "quote",
          text: "This project made me reflect on the power of art direction to turn something undesirable into something aspirational, and how AI can help us visualise alternative futures and question our current choices." }
      ],
      // Large opening image shown right after the title
      cover: { src: "assets/projects/all-thats-left/magazine-spread.webp",
               alt: "Open magazine spread titled All That's Left, Post-Consumer Couture, with a model in a voluminous dress of yellow, red and black plastic bags on a pile of rubbish" },
      gallery: [
        { src: "assets/projects/all-thats-left/portrait-colour.webp",
          alt: "Close-up portrait of a model wearing a ruffled collar of orange, yellow, pink and blue plastic bags against a blue sky" },
        { src: "assets/projects/all-thats-left/black-plastic.webp",
          alt: "Model in a sculptural garment of glossy black plastic bags, face cropped at the lips" },
        { src: "assets/projects/all-thats-left/full-body.webp",
          alt: "Full-body shot of a model in a long patchwork coat of colourful plastic bags, seated on a mound of black rubbish bags under a cloudy sky" },
        { src: "assets/projects/all-thats-left/orange-coat.webp",
          alt: "Model in a voluminous orange plastic coat and black boots, seated among rubbish bags, wearing green sunglasses" }
      ],
      credits: [],
      links: []
    }
  }
];
