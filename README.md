# A Collection of Curiosities · Inés Poggio

Static website: plain HTML, CSS and JavaScript. No build step, no accounts, no paid services.

## Files
- `index.html` · the exhibition homepage
- `styles.css` · colours, fonts, labels, layout
- `script.js` · swing, cursor reaction, parallax, scroll reveal, index view (feel settings at the top, in `FEEL`)
- `projects.js` · **the file you edit**: titles, categories, links, and where each object hangs
- `projects/project.html` · the project page template: one file for every project, filled from the `page` field in `projects.js` (example: All That's Left)
- `assets/objects/` · the 15 objects, background removed, as transparent WebP
- `assets/backgrounds/` · the painted cloud room
- `assets/fonts/` · Instrument Serif and Space Grotesk (self-hosted, free licence)
- `assets/projects/` · empty for now: project images go here later

## Preview on your computer
Double-clicking `index.html` works in most browsers. For the most faithful preview, open a terminal in this folder and run
`python3 -m http.server` then visit http://localhost:8000

## Changing the composition
Open `projects.js`. Each object has `x`, `y`, `size`, `thread`, `rotation`, `speed`, `depth` and `hook`.
The comment at the top of the file explains each one. Save and reload the page.

## Before publishing
Every title/category in `projects.js` is a draft guess (`confirmed: false`).
Set `confirmed: true` once checked, and set `SHOW_DRAFT_MARKERS = false` to hide the yellow "draft" tags.

## About page
`about.html` holds the About page (text in the HTML itself, photos in `assets/about/`). The homepage footer now only keeps Contact.

## Sharing details (link previews)
Each page has a description, a favicon (the glass cloud) and a preview image
(`assets/share/preview.jpg`, 1200×630). Most social networks only show the
image if its address is complete. Once the site has its final address
(for example `https://inespoggio.github.io/portfolio/`), in `index.html`,
`about.html` and `projects/project.html`:
1. put that address in front of `assets/share/preview.jpg` in `og:image` and `twitter:image`
   (project page: replace `../` with the address);
2. add `<meta property="og:url" content="THE ADDRESS">`.
