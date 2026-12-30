import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initLang } from './i18n/index.js';
import '../styles.css';
import './student-hub.css';
import './site-refresh.css';
import './home-sections.css';

await initLang();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
