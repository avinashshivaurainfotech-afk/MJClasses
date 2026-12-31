// Optional background music. It is off until the visitor presses the speaker button.
//
// To use your own track, add it as public/audio/ambient.mp3. Without that file a soft
// chime-and-pad loop is generated in the browser, so nothing extra is downloaded.
import { createStore, readSaved, save } from './store.js';

const STORAGE_KEY = 'mjclasses-music';
const TRACK = '/audio/ambient.mp3';
const TRACK_VOLUME = 0.18;
const SYNTH_VOLUME = 0.09;
const CHORD_SECONDS = 8;

// C, A minor, F and G, voiced low and open. The chimes use the matching pentatonic scale.
const CHORDS = [
  [130.81, 196, 329.63],
  [110, 164.81, 261.63],
  [87.31, 174.61, 261.63],
  [98, 146.83, 246.94],
];
const CHIMES = [523.25, 587.33, 659.25, 783.99, 880];

const music = createStore(readSaved(STORAGE_KEY) === 'on');
export const useMusic = music.use;

let player = null;

function playNote(context, output, { frequency, start, length, peak, attack, type = 'sine' }) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length);
}

function createSynth() {
  const context = new AudioContext();
  const output = context.createGain();
  const filter = context.createBiquadFilter();
  output.gain.value = SYNTH_VOLUME;
  filter.type = 'lowpass';
  filter.frequency.value = 1800;
  output.connect(filter).connect(context.destination);

  let chord = 0;
  let nextStart = context.currentTime + 0.1;
  const schedule = () => {
    if (nextStart > context.currentTime + 2) return;
    CHORDS[chord % CHORDS.length].forEach((frequency) => playNote(context, output, {
      frequency, start: nextStart, length: CHORD_SECONDS + 3, peak: 0.3, attack: 2.5, type: 'triangle',
    }));
    [1, 3.5, 6].forEach((offset) => playNote(context, output, {
      frequency: CHIMES[Math.floor(Math.random() * CHIMES.length)],
      start: nextStart + offset, length: 3.5, peak: 0.2, attack: 0.02,
    }));
    chord += 1;
    nextStart += CHORD_SECONDS;
  };
  schedule();
  const timer = setInterval(schedule, 500);
  return {
    play: () => context.resume(),
    pause: () => context.suspend(),
    stop: () => { clearInterval(timer); context.close(); },
  };
}

function createTrack() {
  const audio = new Audio(TRACK);
  audio.loop = true;
  audio.volume = TRACK_VOLUME;
  return { play: () => audio.play().catch(() => {}), pause: () => audio.pause(), stop: () => audio.pause() };
}

/** The host answers unknown addresses with the home page, so check the type as well as the status. */
async function hasTrack() {
  try {
    const response = await fetch(TRACK, { method: 'HEAD' });
    return response.ok && response.headers.get('content-type')?.startsWith('audio/');
  } catch {
    return false;
  }
}

async function start() {
  const useTrack = await hasTrack();
  // It may have been switched off again, or started twice, while the check was running.
  if (!music.get() || player) return;
  player = useTrack ? createTrack() : createSynth();
  if (!document.hidden) player.play();
}

export function toggleMusic() {
  music.set(!music.get());
  save(STORAGE_KEY, music.get() ? 'on' : 'off');
  if (music.get()) {
    start();
  } else {
    player?.stop();
    player = null;
  }
}

// Never leave music running behind another tab or a locked phone.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) player?.pause();
  else player?.play();
});

// Someone who left it on hears it again only after they tap or press a key, never on page load.
if (music.get()) {
  const resume = (event) => {
    window.removeEventListener('click', resume);
    window.removeEventListener('keydown', resume);
    if (!event.target.closest?.('[data-music-toggle]')) start();
  };
  window.addEventListener('click', resume);
  window.addEventListener('keydown', resume);
}
