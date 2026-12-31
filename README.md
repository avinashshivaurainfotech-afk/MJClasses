# MJ Classes website

Responsive MJ Classes website built with React, Vite, JavaScript, HTML and CSS.

## Project layout

```text
index.html              HTML template; titles and addresses are filled in at build time
vercel.json             Sends every address to the app, so refreshing any page works
src/
  main.jsx, App.jsx     Start-up, routes and page transitions
  config/site.js        Contact details and site address (single source)
  config/pages.js       Address, title and description of every page
  data/                 Courses, class groups, Sanskar topics, FAQs, faculty, counters, banners
  pages/                One file per page
  components/           Header, footer, cards, banners, enquiry window
  services/leadService.js  Where every enquiry form ends up (Firebase goes here later)
  whatsapp.js           All WhatsApp messages, in English and Marathi
  i18n/                 Language switch and Marathi text
  lib/                  Theme, music and phone-number helpers
  styles/               base, layout, sections and the logo intro
assets/                 Images bundled with the site
public/                 Files served as they are (faculty photo, Sanskar artwork, audio, PDFs)
scripts/                Script for regenerating the sample PDFs
```

## Run locally

1. Install [Node.js](https://nodejs.org/) if it is not installed.
2. Open this project folder in VS Code.
3. In the terminal, run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the localhost address printed by Vite, usually `http://localhost:5173`.

For a production build, run `npm run build`, then preview it with `npm run preview`.
Run `npm run format` to format the project files with Prettier.

## Contact details and domain

Phone, WhatsApp, address, days, hours, map and Instagram live in `src/config/site.js`. Change them
there and every page, WhatsApp link and Marathi translation follows.

To move to the owner's domain, change `SITE_URL` in the same file (no slash at the end) and rebuild.
The canonical links, sharing tags, structured data, `robots.txt` and `sitemap.xml` follow it.

## Adding or changing a page

Add the route in `src/App.jsx` and an entry in `src/config/pages.js`. The build creates an HTML file
for each entry, which gives every page its own title and preview when shared on WhatsApp.

## Marathi

English text is the lookup key. After changing any English wording, update the matching entry in
`src/i18n/mr.js`, or that text will appear in English when मराठी is selected. `npm run dev` prints a
console warning for any text without a Marathi entry.

## Day and night sky

`src/components/ThemeSky.jsx` draws the clouds, sun and rainbow (light theme) or stars and moon (dark
theme) behind every page. How strong it looks on each page is set by `level` in that file, and by
`--fixed-strength` and `--top-strength` at the top of `ThemeSky.css`. Visitors who ask their device for
reduced motion see a still sky.

## Background music

Music is off until a visitor presses the speaker button. A soft tune is generated in the browser by
default. To use your own, add a licensed track as `public/audio/ambient.mp3` and rebuild.

## Enquiries and Firebase

Forms call `submitLead()` in `src/services/leadService.js`, which opens WhatsApp. The steps for also
saving enquiries to Firestore are written there. Nothing is stored today.

## Images to replace

| File | Used for |
| --- | --- |
| `public/assets/dr-madhavi-jadhav.jpeg`, `shubham-gholap.jpeg` | Teachers on the Home and Faculty pages, and the founder on About (portrait, about 1100 x 1400 px). Text is in `src/data/faculty.js` |
| `public/images/sanskar/*.webp` | Sanskar Classes pictures (16:10), listed in `src/data/sanskar.js`. They are the images in `assets/01-…08-` with the white edges cropped off |
| `assets/goal-classes-1-4.webp`, `goal-classes-5-10.webp`, `goal-commerce-young-adult.webp` | Class cards, class pages and the demo banner |
| `assets/student-hub-classroom.webp`, `mj-hero-student.webp` | Home page banners |
