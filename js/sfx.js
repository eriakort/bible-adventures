/* Procedural Web Audio sound effects (no external audio files needed). */
window.BA_SFX = (() => {
  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem('ba-mute') === '1'; } catch (e) {}

  function ensure() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur = 0.14, type = 'sine', gain = 0.12, delay = 0, slideTo = 0) {
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function noise(dur = 0.3, filterFreq = 800, filterType = 'lowpass', gain = 0.14, delay = 0) {
    const c = ensure();
    if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(filterFreq, c.currentTime + delay);
    const g = c.createGain();
    const t0 = c.currentTime + delay;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(c.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  return {
    isMuted: () => muted,
    setMuted(v) {
      muted = !!v;
      try { localStorage.setItem('ba-mute', muted ? '1' : '0'); } catch (e) {}
      if (!muted) this.tap();
    },
    tap() { tone(520, 0.08, 'triangle', 0.1, 0, 680); },
    step() { tone(240, 0.07, 'triangle', 0.09, 0, 170); },
    sparkle() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.18, 'sine', 0.09, i * 0.055));
    },
    win() {
      [523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, i * 0.08));
    },
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.35, 'triangle', 0.11, i * 0.09));
    },
    oops() {
      tone(240, 0.14, 'triangle', 0.1, 0, 180);
      tone(180, 0.18, 'triangle', 0.09, 0.1, 140);
    },
    splash() {
      noise(0.32, 1100, 'bandpass', 0.16);
      tone(340, 0.16, 'sine', 0.07, 0.02, 140);
    },
    thunder() {
      noise(0.75, 220, 'lowpass', 0.24);
      tone(72, 0.55, 'sawtooth', 0.06, 0.05, 42);
    },
    horn() {
      tone(233.08, 0.55, 'sawtooth', 0.08, 0, 246.94);
      tone(349.23, 0.55, 'triangle', 0.07, 0.04, 369.99);
    },
    crumble() {
      noise(0.7, 360, 'lowpass', 0.22);
      tone(95, 0.45, 'triangle', 0.12, 0.05, 45);
    },
    whoosh() {
      noise(0.28, 1600, 'bandpass', 0.12);
      tone(280, 0.22, 'sine', 0.06, 0, 620);
    },
    wind() {
      noise(0.65, 620, 'bandpass', 0.13);
    },
    animal(kind) {
      if (kind === 'sheep') {
        tone(340, 0.14, 'sawtooth', 0.05, 0, 310);
        tone(330, 0.18, 'sawtooth', 0.05, 0.15, 290);
      } else if (kind === 'lion') {
        tone(110, 0.32, 'sawtooth', 0.07, 0, 70);
      } else if (kind === 'bird' || kind === 'dove') {
        tone(1180, 0.09, 'sine', 0.07, 0, 1560);
        tone(1320, 0.11, 'sine', 0.07, 0.1, 1740);
      } else if (kind === 'camel') {
        tone(185, 0.2, 'triangle', 0.08, 0, 155);
      } else if (kind === 'donkey') {
        tone(420, 0.13, 'sawtooth', 0.055, 0, 620);
        tone(250, 0.2, 'sawtooth', 0.055, 0.14, 170);
      } else if (kind === 'fish') {
        tone(380, 0.08, 'sine', 0.09, 0, 690);
        tone(540, 0.09, 'sine', 0.08, 0.08, 860);
      } else if (kind === 'star') {
        tone(880, 0.14, 'sine', 0.07, 0, 1318);
        tone(1318, 0.18, 'sine', 0.06, 0.07, 1760);
      } else if (kind === 'boat') {
        noise(0.22, 950, 'bandpass', 0.1);
        tone(220, 0.12, 'triangle', 0.07, 0, 160);
      } else if (kind === 'palm' || kind === 'bush') {
        noise(0.18, 1800, 'bandpass', 0.07);
        tone(660, 0.1, 'sine', 0.06, 0.04, 880);
      } else if (kind === 'tent') {
        tone(290, 0.1, 'triangle', 0.08, 0, 220);
      } else {
        this.tap();
      }
    }
  };
})();
