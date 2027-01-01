import { t } from '../i18n/index.js';
import { toggleMusic, useMusic } from '../lib/ambientMusic.js';
import Icon from './Icon.jsx';

export default function AudioToggle({ className = '' }) {
  const status = useMusic();
  const label = t({ on: 'Turn soft music off', waiting: 'Tap anywhere to hear soft music', off: 'Turn soft music on' }[status]);
  return (
    <button type="button" className={`icon-btn audio-toggle is-${status} ${className}`} data-music-toggle aria-pressed={status === 'on'} aria-label={label} title={label} onClick={toggleMusic}>
      <Icon name={status === 'off' ? 'soundOff' : 'soundOn'} />
    </button>
  );
}
