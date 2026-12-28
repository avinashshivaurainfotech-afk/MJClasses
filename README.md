# MJ Classes website

Responsive MJ Classes website built with React, Vite, JavaScript, HTML and CSS.

## Project layout

```text
index.html              Vite HTML entry point
src/
  App.jsx               React app and legacy interaction mount
  main.jsx              React entry point and stylesheet import
  content/site.html     Website page markup
script.js               Website and demo admin interactions
styles.css              Site styling and responsive layout
assets/                 Static images and other assets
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

## Logo

Place the original logo image at `assets/mj-classes-logo.png`.
