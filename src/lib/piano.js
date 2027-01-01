// A soft felt piano, played note by note with the Web Audio API, so there is nothing to download.
// Sixteen slow bars (about a minute) that repeat, with small differences in touch each time.

const BEAT = 60 / 66;
const BAR = BEAT * 4;

// Left hand: each chord is spread out, low to high, as MIDI note numbers (60 is middle C).
const C = [48, 55, 60, 64, 67];
const G = [43, 50, 55, 59, 62];
const Am = [45, 52, 57, 60, 64];
const Em = [40, 47, 52, 55, 59];
const F = [41, 48, 53, 57, 60];
const Dm = [38, 45, 50, 53, 57];
// Which note of the chord falls on each half beat. The last half beat is left to ring.
const ARPEGGIO = [0, 1, 2, 3, 4, 3, 2];

// Right hand: [beat, note] pairs over each chord.
const BARS = [
  [C, [[0, 76], [2, 79], [3, 76]]],
  [G, [[0, 74], [2.5, 71]]],
  [Am, [[0, 72], [2, 76], [3, 74]]],
  [Em, [[0, 71], [2, 67]]],
  [F, [[0, 69], [1.5, 72], [3, 77]]],
  [C, [[0, 76], [2, 72]]],
  [Dm, [[0, 74], [1.5, 77], [3, 76]]],
  [G, [[0, 74], [2, 79]]],
  [Am, [[0, 81], [2, 79], [3, 76]]],
  [F, [[0, 77], [2, 76], [3, 72]]],
  [C, [[0, 79], [2, 76]]],
  [G, [[0, 74]]],
  [Am, [[0, 72], [1, 74], [2, 76]]],
  [F, [[0, 81], [2, 77]]],
  [Dm, [[0, 77], [1.5, 76], [3, 74]]],
  [G, [[0, 71], [2, 74]]],
];

// How loud each overtone is. Felt hammers leave the high ones quiet.
const OVERTONES = [1, 0.4, 0.17, 0.08, 0.035];
// Nothing in the sound is above 5 kHz, so this rate loses nothing and halves the work, most of which
// is the room echo.
export const SAMPLE_RATE = 24000;
const ATTACK_SECONDS = 0.014;

/**
 * The sound of one key, worked out once and then replayed. That is far lighter on a phone than
 * running a dozen oscillators for every note. Each overtone is a sine wave advanced by rotation, so
 * there is no Math.sin in the loop.
 */
function strikeKey(context, note) {
  const frequency = 440 * 2 ** ((note - 69) / 12);
  // Low strings ring longer than high ones.
  const ring = Math.max(1.8, 6.5 * 2 ** ((40 - note) / 20));
  const length = Math.floor(SAMPLE_RATE * Math.min(5.5, ring * 1.3));
  const buffer = context.createBuffer(1, length, SAMPLE_RATE);
  const data = buffer.getChannelData(0);

  OVERTONES.forEach((level, index) => {
    const number = index + 1;
    const pitch = frequency * number * Math.sqrt(1 + 0.0004 * number * number);
    if (pitch > 5000) return;
    // A quick settling, then a long fade: the shape of a struck string.
    const settle = Math.exp(-1 / (SAMPLE_RATE * 0.18));
    const fade = Math.exp(-1 / (SAMPLE_RATE * (ring / (1 + index * 0.7) / 3.5)));
    // Real pianos have two or three strings a key, never in perfect tune with each other.
    const strings = index === 0 ? [0.9995, 1.0005] : [1];
    strings.forEach((detune) => {
      const turn = (2 * Math.PI * pitch * detune) / SAMPLE_RATE;
      const turnCos = Math.cos(turn);
      const turnSin = Math.sin(turn);
      let sine = 0;
      let cosine = 1;
      let quick = (0.55 * level) / strings.length;
      let slow = (0.45 * level) / strings.length;
      for (let position = 0; position < length; position += 1) {
        data[position] += sine * (quick + slow);
        const next = sine * turnCos + cosine * turnSin;
        cosine = cosine * turnCos - sine * turnSin;
        sine = next;
        quick *= settle;
        slow *= fade;
      }
    });
  });

  // Rounded at both ends, so no note starts or stops with a click.
  const attack = Math.floor(SAMPLE_RATE * ATTACK_SECONDS);
  const release = Math.floor(SAMPLE_RATE * 0.25);
  for (let position = 0; position < attack; position += 1) data[position] *= 0.5 - 0.5 * Math.cos((Math.PI * position) / attack);
  for (let position = 0; position < release; position += 1) data[length - 1 - position] *= position / release;
  return buffer;
}

const around = (value, spread) => value + (Math.random() - 0.5) * 2 * spread;

/** The echo of a small, soft room: noise that fades away and loses its brightness as it goes. */
function createRoom(context) {
  const seconds = 2.1;
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    let smooth = 0;
    for (let index = 0; index < length; index += 1) {
      const progress = index / length;
      smooth += (Math.random() * 2 - 1 - smooth) * (0.35 - progress * 0.27);
      data[index] = smooth * (1 - progress) ** 3;
    }
  }
  const room = context.createConvolver();
  room.buffer = buffer;
  return room;
}

/**
 * @param {BaseAudioContext} context
 * @param {AudioNode} destination
 * @returns {(until: number) => void} Writes the music ahead, up to `until` on the context's clock.
 */
export function createPiano(context, destination) {
  const keys = context.createGain();
  const warmth = context.createBiquadFilter();
  const room = createRoom(context);
  const roomLevel = context.createGain();
  const echo = context.createDelay(1);
  const echoLevel = context.createGain();
  warmth.type = 'lowpass';
  warmth.frequency.value = 2400;
  warmth.Q.value = 0.3;
  roomLevel.gain.value = 0.5;
  echo.delayTime.value = BEAT / 2;
  echoLevel.gain.value = 0.16;
  keys.connect(warmth);
  warmth.connect(destination);
  warmth.connect(room).connect(roomLevel).connect(destination);
  // The echo only goes through the room, so it is felt more than heard.
  warmth.connect(echo).connect(echoLevel).connect(room);

  const samples = new Map();
  const play = (note, start, touch) => {
    if (!samples.has(note)) samples.set(note, strikeKey(context, note));
    const key = context.createBufferSource();
    const gain = context.createGain();
    const pan = context.createStereoPanner();
    key.buffer = samples.get(note);
    gain.gain.value = touch;
    pan.pan.value = Math.max(-0.35, Math.min(0.35, (note - 62) / 60));
    key.connect(gain).connect(pan).connect(keys);
    key.start(start);
  };

  let bar = 0;
  let nextBar = context.currentTime + 0.15;
  return (until) => {
    while (nextBar < until) {
      const [chord, melody] = BARS[bar % BARS.length];
      const at = (beat) => Math.max(nextBar + beat * BEAT + around(0.012, 0.012), context.currentTime);
      ARPEGGIO.forEach((step, half) => play(chord[step], at(half / 2), around(half === 0 ? 0.45 : 0.26, 0.035)));
      melody.forEach(([beat, note]) => play(note, at(beat), around(beat === 0 ? 0.57 : 0.47, 0.04)));
      bar += 1;
      nextBar += BAR;
    }
  };
}
