// Soft background music, on unless the visitor has switched it off.
//
// Browsers usually block sound until the visitor taps, clicks or presses a key. So it is tried when
// the page opens and, if that is blocked, starts with the first of those. Until then the music is
// "waiting": the speaker button looks switched on, and pressing it starts the sound.
//
// To use your own track, add it as public/audio/ambient.mp3. Without that file the piano in
// piano.js is played.
import { createPiano, SAMPLE_RATE } from './piano.js';
import { createStore, readSaved, save } from './store.js';

const STORAGE_KEY = 'mjclasses-music';
const TRACK = '/audio/ambient.mp3';
const VOLUME = 0.16;
const FADE_OUT_MS = 500;
// On phones a touch only counts once the finger lifts, so both ends of it are listened for.
const GESTURES = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'];

let wanted = readSaved(STORAGE_KEY) !== 'off';
let player = null;
/** 'on' (playing), 'waiting' (for the first tap) or 'off'. */
const status = createStore(wanted ? 'waiting' : 'off');
export const useMusic = status.use;

const onSpeakerButton = (event) => Boolean(event.target.closest?.('[data-music-toggle]'));

function onFirstGesture(event) {
  // The speaker button does its own starting and stopping.
  if (!onSpeakerButton(event)) play();
}
const listen = () => GESTURES.forEach((name) => window.addEventListener(name, onFirstGesture, { passive: true }));
const stopListening = () => GESTURES.forEach((name) => window.removeEventListener(name, onFirstGesture));

/** Players call this whenever sound really starts or stops. */
function report(running) {
  if (!wanted) status.set('off');
  else status.set(running ? 'on' : 'waiting');
  if (running || !wanted) stopListening();
  else listen();
}

function createPianoPlayer() {
  const context = new AudioContext({ sampleRate: SAMPLE_RATE });
  const output = context.createGain();
  output.gain.value = 0;
  output.connect(context.destination);
  const writeUntil = createPiano(context, output);
  let timer;
  let suspending;

  const fadeTo = (level, seconds) => {
    const { gain } = output;
    const { value } = gain;
    gain.cancelScheduledValues(context.currentTime);
    gain.setValueAtTime(value, context.currentTime);
    gain.setTargetAtTime(level, context.currentTime, seconds / 3);
  };
  const begin = () => {
    clearInterval(timer);
    const write = () => writeUntil(context.currentTime + 2);
    write();
    timer = setInterval(write, 500);
    fadeTo(VOLUME, 2.5);
    report(true);
  };
  context.onstatechange = () => {
    if (context.state === 'running') begin();
    else report(false);
  };

  return {
    play() {
      clearTimeout(suspending);
      if (context.state === 'running') begin();
      else context.resume().catch(() => {});
    },
    pause() {
      clearTimeout(suspending);
      clearInterval(timer);
      fadeTo(0, FADE_OUT_MS / 1000);
      suspending = setTimeout(() => context.suspend(), FADE_OUT_MS);
    },
  };
}

function createTrackPlayer() {
  const audio = new Audio(TRACK);
  audio.loop = true;
  audio.volume = VOLUME;
  audio.addEventListener('playing', () => report(true));
  audio.addEventListener('pause', () => report(false));
  return { play: () => audio.play().catch(() => {}), pause: () => audio.pause() };
}

/** The host answers unknown addresses with the home page, so check the type as well as the status. */
async function hasTrack() {
  try {
    const response = await fetch(TRACK, { method: 'HEAD' });
    return response.ok && Boolean(response.headers.get('content-type')?.startsWith('audio/'));
  } catch {
    return false;
  }
}

// Undefined until the check is back. Asked once, early, so a tap can start the sound at once: Safari
// ignores a start that comes later than the tap.
let trackFound;

function play() {
  if (!wanted || document.hidden || trackFound === undefined) return;
  try {
    player ??= trackFound ? createTrackPlayer() : createPianoPlayer();
    player.play();
  } catch {
    // No sound in this browser; the site works the same without it.
    stopListening();
    status.set('off');
  }
}

// Chrome can start the waiting sound by itself as the speaker button is pressed, before the click
// arrives. So the click goes by what the button showed when it was pressed.
let shownWhenPressed = null;
['pointerdown', 'keydown'].forEach((name) => window.addEventListener(name, (event) => {
  shownWhenPressed = onSpeakerButton(event) ? status.get() : null;
}, { capture: true, passive: true }));

export function toggleMusic() {
  wanted = (shownWhenPressed ?? status.get()) !== 'on';
  shownWhenPressed = null;
  save(STORAGE_KEY, wanted ? 'on' : 'off');
  if (wanted) {
    if (status.get() === 'off') status.set('waiting');
    play();
  } else {
    report(false);
    player?.pause();
  }
}

// Never leave music running behind another tab or a locked phone.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) player?.pause();
  else play();
});

if (wanted) listen();
hasTrack().then((found) => {
  trackFound = found;
  play();
});
