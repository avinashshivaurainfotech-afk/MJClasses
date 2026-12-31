# MJ Classes website

Responsive MJ Classes website built with React, Vite, JavaScript, HTML and CSS.

## Project layout

```text
index.html              Vite HTML entry point
src/
  App.jsx               React app and legacy interaction mount
  main.jsx              React entry point and stylesheet import
  config/site.js        Contact details and site address (single source)
  components/           Banner, counters, FAQ and quick enquiry
  i18n/                 English / Marathi switch and Marathi text
  content/site.html     Website page markup
script.js               Page switching, theme, course cards and enquiry form
styles.css              Site styling and responsive layout
assets/                 Static images and other assets
public/materials/       Sample revision PDFs available for download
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

To move to the owner's domain, change `SITE_URL` in the same file and rebuild. The canonical link,
sharing tags, structured data, `robots.txt` and `sitemap.xml` are generated from it.

## Marathi

English text is the lookup key. After changing any English wording, update the matching entry in
`src/i18n/mr.js`, or that text will appear in English when मराठी is selected.

## Images to replace

| File | Used for |
| --- | --- |
| `public/assets/dr-madhavi-jadhav.jpeg` | Dr. Madhavi Jadhav on the Faculty and About pages (portrait, about 1100 x 1400 px) |
| `public/images/sanskar/*.svg` | Sanskar Classes artwork. For a real photo, add the file here and change its `src` in `src/content/site.html` (hero slide: `src/components/HeroCarousel.jsx`) |
| `assets/goal-classes-1-4.webp`, `goal-classes-5-10.webp`, `goal-commerce-young-adult.webp` | Class cards on the home page |
| `assets/student-hub-classroom.webp`, `mj-hero-student.webp` | Home page banners |
