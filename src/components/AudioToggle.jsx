import { t } from '../i18n/index.js';
import { toggleMusic, useMusic } from '../lib/ambientMusic.js';
import Icon from './Icon.jsx';

export default function AudioToggle({ className = '' }) {
  const on = useMusic();
  const label = t(on ? 'Turn soft music off' : 'Turn soft music on');
  return (
    <button type="button" className={`icon-btn audio-toggle ${className}`} data-music-toggle aria-pressed={on} aria-label={label} title={label} onClick={toggleMusic}>
      <Icon name={on ? 'soundOn' : 'soundOff'} />
    </button>
  );
}
