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
 * Real recordings, both CC0:
 * swish — cut from "basketball through hoop" by 21100495, https://freesound.org/people/21100495/sounds/655323/
 * rotor — "Helicopter Rotor Loop" by qubodup, https://freesound.org/people/qubodup/sounds/187681/
 */
const clips: Partial<Record<"swish" | "rotor", Promise<AudioBuffer | null>>> = {};

function load(ctx: AudioContext, name: keyof typeof clips) {
  return (clips[name] ??= fetch(`/sounds/${name}.m4a`)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((data) => ctx.decodeAudioData(data))
    .catch(() => {
      delete clips[name]; // the next click tries again
      return null;
    }));
}

/** The rotor clip repeats every 303286 samples at 48 kHz, with 0.15 s of the same loop spare at each end. */
const LOOP_FROM = 0.1;
const LOOP = 303286 / 48000;

let rotor: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
let trip = 0;

/** Slides a value from wherever it is now. */
function slide(param: AudioParam, to: number, seconds: number, now: number) {
  const from = param.value;
  param.cancelScheduledValues(now);
  param.setValueAtTime(from, now);
  param.linearRampToValueAtTime(to, now + seconds);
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
    if (ctx) void load(ctx, "swish");
  },
  async swish() {
    const ctx = audio();
    if (!ctx) return;
    const asked = performance.now();
    const buffer = await load(ctx, "swish");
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
  /** Fetches the rotor during the click, before the drone sets off. */
  readyRotor() {
    const ctx = audio();
    if (ctx) void load(ctx, "rotor");
  },
  /** Spins up and keeps turning until `stopRotor`. */
  async startRotor() {
    const ctx = audio();
    if (!ctx) return;
    const mine = ++trip;
    const buffer = await load(ctx, "rotor");
    if (!buffer || mine !== trip) return;
    rotor?.source.stop();
    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = LOOP_FROM;
    source.loopEnd = LOOP_FROM + LOOP;
    source.playbackRate.setValueAtTime(0.5, now);
    source.playbackRate.linearRampToValueAtTime(1, now + 1.2);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + 1);
    source.connect(gain).connect(output);
    source.start(now, LOOP_FROM);
    rotor = { source, gain };
  },
  /** Revs hard for a moment, to get away from the cat. */
  revRotor() {
    if (!rotor || !context) return;
    const now = context.currentTime;
    slide(rotor.source.playbackRate, 1.4, 0.12, now);
    rotor.source.playbackRate.linearRampToValueAtTime(1, now + 0.5);
  },
  /** Winds down as the drone lands. */
  stopRotor(seconds = 1.7) {
    trip++;
    if (!rotor || !context) return;
    const now = context.currentTime;
    slide(rotor.source.playbackRate, 0.45, seconds, now);
    slide(rotor.gain.gain, 0, seconds, now);
    rotor.source.stop(now + seconds);
    rotor = null;
  },
  needle() {
    noise(1.1, (t) => (Math.random() < 0.0009 ? hiss() * 1.6 : hiss() * 0.012) * (1.1 - t), "highpass", 900);
  },
};
