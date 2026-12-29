/**
 * Small sounds made in the browser, except the net, which is a recording. Every one
 * answers a click, and the radio on the desk turns them all off.
 */

let context: AudioContext | undefined;
let output: GainNode;
let enabled = true;
const listeners = new Set<() => void>();

export const soundStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  get: () => enabled,
  toggle() {
    enabled = !enabled;
    if (context) output.gain.value = enabled ? 0.5 : 0;
    listeners.forEach((l) => l());
  },
};

function audio() {
  if (!enabled) return null;
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = 0.5;
    output.connect(context.destination);
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

function tone(from: number, to: number, seconds: number, volume: number, type: OscillatorType = "sine", delay = 0) {
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + seconds);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain).connect(output);
  osc.start(start);
  osc.stop(start + seconds);
}

/** Plays samples from a function of time through a filter. */
function noise(seconds: number, sample: (t: number) => number, type: BiquadFilterType, frequency: number, delay = 0) {
  const ctx = audio();
  if (!ctx) return;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = sample(i / ctx.sampleRate);
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  source.buffer = buffer;
  filter.type = type;
  filter.frequency.value = frequency;
  source.connect(filter).connect(output);
  source.start(ctx.currentTime + delay);
}

const hiss = () => Math.random() * 2 - 1;

/**
 * A real ball through a real net, cut from "basketball through hoop" by 21100495 (CC0):
 * https://freesound.org/people/21100495/sounds/655323/
 */
let net: Promise<AudioBuffer | null> | undefined;

function loadNet(ctx: AudioContext) {
  net ??= fetch("/sounds/swish.m4a")
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((data) => ctx.decodeAudioData(data))
    .catch(() => {
      net = undefined; // the next shot tries again
      return null;
    });
  return net;
}

/** Karplus–Strong: a burst of noise in a short loop sounds like a plucked string. */
function pluck(frequency: number, delay: number) {
  const ctx = audio();
  if (!ctx) return;
  const loop = Math.round(ctx.sampleRate / frequency);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.8, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = i < loop ? hiss() * 0.35 : (data[i - loop] + data[Math.max(0, i - loop - 1)]) * 0.498;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(output);
  source.start(ctx.currentTime + delay);
}

const CHORDS = [
  [98, 123.5, 146.8, 196, 246.9, 392],
  [130.8, 164.8, 196, 261.6, 329.6],
  [146.8, 220, 293.7, 370],
];
let chord = 0;

const SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19];

export const sound = {
  strum() {
    CHORDS[chord++ % CHORDS.length].forEach((f, i) => pluck(f, i * 0.035));
  },
  key(i: number) {
    const f = 261.6 * 2 ** (SCALE[i] / 12);
    tone(f, f, 1, 0.4, "triangle");
    tone(f * 2, f * 2, 0.5, 0.08);
  },
  drums() {
    [0, 0.13, 0.26, 0.33, 0.4].forEach((d, i) => {
      noise(0.12, (t) => hiss() * Math.exp(-t * 38) * 0.5, "bandpass", 1500, d);
      tone(i === 4 ? 150 : 210, 90, 0.14, 0.5, "sine", d);
    });
  },
  bounce(volume = 0.7) {
    tone(150, 55, 0.14, volume);
  },
  rim() {
    tone(420, 380, 0.18, 0.25, "square");
  },
  /** Fetches the net sound while the ball is still in the air. */
  aim() {
    const ctx = audio();
    if (ctx) void loadNet(ctx);
  },
  async swish() {
    const ctx = audio();
    if (!ctx) return;
    const asked = performance.now();
    const buffer = await loadNet(ctx);
    // On a slow connection, silence beats a swish after the ball has landed.
    if (!buffer || performance.now() - asked > 400) return;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    gain.gain.value = 1.5;
    source.connect(gain).connect(output);
    source.start();
  },
  block() {
    tone(280, 150, 0.09, 0.5, "triangle");
    noise(0.05, (t) => hiss() * Math.exp(-t * 70) * 0.4, "lowpass", 1800);
  },
  cheer() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.3, 0.22, "triangle", i * 0.09));
  },
  purr() {
    noise(1.5, (t) => hiss() * (0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 24)) * Math.sin((Math.PI * t) / 1.5) * 1.6, "lowpass", 190);
  },
  whoosh() {
    tone(190, 420, 0.35, 0.07, "sawtooth");
    tone(420, 160, 0.9, 0.05, "sawtooth", 0.35);
  },
  needle() {
    noise(1.1, (t) => (Math.random() < 0.0009 ? hiss() * 1.6 : hiss() * 0.012) * (1.1 - t), "highpass", 900);
  },
};
