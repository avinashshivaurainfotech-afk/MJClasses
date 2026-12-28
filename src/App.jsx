import { useEffect } from 'react';
import legacyScript from '../script.js?raw';
import { siteMarkup } from './siteMarkup.js';

export default function App() {
  useEffect(() => {
    if (window.__mjClassesLegacyLoaded) return;
    window.__mjClassesLegacyLoaded = true;
    const script = document.createElement('script');
    script.text = legacyScript;
    script.dataset.mjClasses = 'legacy';
    document.body.appendChild(script);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: siteMarkup }} />;
}
