import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { initLang } from './i18n/index.js';
import './lib/theme.js';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/logo-intro.css';

// Links shared before the site had separate pages looked like /#courses. Send them to the new page.
const oldLinks = {
  '#about': '/about',
  '#courses': '/courses',
  '#sanskar': '/sanskar-classes',
  '#faculty': '/faculty',
  '#contact': '/contact',
  '#admission': '/admission',
  '#faq': '/admission',
};
if (location.pathname === '/' && location.hash) {
  history.replaceState(null, '', oldLinks[location.hash] ?? '/');
}
// Each page opens at the top; App.jsx scrolls there after the page transition.
history.scrollRestoration = 'manual';

await initLang();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
