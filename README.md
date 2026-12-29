# MJ Classes website

Responsive MJ Classes website built with React, Vite, JavaScript, HTML and CSS.

## Project layout

```text
index.html              Vite HTML entry point
src/
  App.jsx               React app and legacy interaction mount
  main.jsx              React entry point and stylesheet import
  student-hub.css       Student Hub layout, cards and responsive styling
  content/site.html     Website page markup
script.js               Website and demo admin interactions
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

## Demo admin

- Email: `demo@mjclasses.in`
- Password: `MJClasses123`

The admin interface is a browser-only demonstration. Content is stored in this browser's local storage; it is not sent to MJ Classes and is not secure storage for sensitive student information. Initial student rows are fictional examples.

The Student Hub is also a front-end preview. Attendance, personal progress, schedules and notices are not connected to a student account or institute backend. Practice test scores are calculated in the browser and are not saved. Downloadable study sheets are independent sample materials, not official MJ Classes handouts; run `python scripts/generate_study_materials.py` to regenerate them.

## Logo

Place the original logo image at `assets/mj-classes-logo.png`.
