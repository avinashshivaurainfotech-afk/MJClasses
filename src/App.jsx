import { useEffect } from 'react';
import legacyScript from '../script.js?raw';
import siteMarkup from './content/site.html?raw';

function LegacyInteractions() {
  useEffect(() => {
    if (window.__mjClassesLegacyLoaded) return;
    window.__mjClassesLegacyLoaded = true;
    const script = document.createElement('script');
    script.text = legacyScript;
    script.dataset.mjClasses = 'legacy';
    document.body.appendChild(script);
  }, []);

  return null;
}

function SiteMarkup() {
  return <div dangerouslySetInnerHTML={{ __html: siteMarkup }} />;
}

export default function App() {
  return (
    <>
      <SiteMarkup />
      <LegacyInteractions />
    </>
  );
}
