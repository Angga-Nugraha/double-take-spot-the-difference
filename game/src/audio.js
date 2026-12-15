// Procedural WebAudio sound: no audio files, every effect is synthesised.

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, when, slideTo) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const t0 = ac.currentTime + (when || 0);
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain || 0.12, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  unlock() { ensureCtx(); },
  toggleMute() { muted = !muted; return muted; },
  isMuted() { return muted; },
  found(combo) {
    const base = 660 + Math.min(combo, 8) * 45;
    tone(base, 0.16, 'sine', 0.14, 0);
    tone(base * 1.5, 0.22, 'sine', 0.11, 0.07);
    tone(base * 2, 0.3, 'triangle', 0.07, 0.14);
  },
  wrong() {
    tone(190, 0.2, 'square', 0.05, 0, 130);
    tone(140, 0.24, 'square', 0.04, 0.05, 95);
  },
  hint() {
    tone(1180, 0.35, 'sine', 0.08, 0, 1760);
    tone(1760, 0.4, 'sine', 0.05, 0.12, 2340);
  },
  tick() { tone(980, 0.05, 'square', 0.03, 0); },
  click() { tone(520, 0.07, 'triangle', 0.08, 0); },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
      tone(f, 0.34, 'triangle', 0.12, i * 0.13));
  },
  lose() {
    [392, 370, 349, 311].forEach((f, i) =>
      tone(f, 0.4, 'sawtooth', 0.05, i * 0.2));
  },
};
