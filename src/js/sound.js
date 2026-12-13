// Music and sound effects, all made live in the browser (no audio files).
(() => {
const $ = id => document.getElementById(id);
const store = window.CattleSound = window.CattleSound || {sound: true};
const D = {music: {on: true, volume: 0.35, bpm: 104}};
/* ---------- sound ---------- */
let ac;
function tone(f1, f2, dur, type = 'sine', vol = .15) {
  if (!store.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur);
  } catch(e) {}
}
const moo = () => { tone(180, 120, .9, 'sawtooth', .08); tone(184, 118, .9, 'triangle', .1); };
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch(e) {} };

/* ---------- background music: a little Old West loop, made live (no audio files) ----------
   boom-chick bass + plucked chords, a whistled tune, then the tune on "harmonica",
   then 8 bars of just the rhythm. 24 bars, loops forever. The sound button mutes it. */
const Music = (() => {
  const CFG = Object.assign({on: true, volume: .35, bpm: 104}, D.music || {});
  const BEAT = 60 / CFG.bpm, hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const VOICE = {G: [55, 59, 62], C: [55, 60, 64], D: [54, 57, 62]};
  const BASS = {G: [43, 38], C: [48, 43], D: [50, 45]};
  const PROG = 'GGCGDDGGGGCCDDGGGGCGDDGG'.split('');
  // [beat, midi note, length in beats] for each bar of the tune (G major, mostly pentatonic)
  const TUNE = [
    [[0, 67, 1], [1, 71, 1], [2, 74, 1.5], [3.5, 76, .5]],
    [[0, 74, 2], [2, 71, 1], [3, 69, 1]],
    [[0, 72, 1], [1, 76, 1], [2, 74, 1], [3, 72, 1]],
    [[0, 71, 3]],
    [[0, 69, 1], [1, 74, 1], [2, 78, 1.5], [3.5, 76, .5]],
    [[0, 74, 2], [2, 72, 1], [3, 69, 1]],
    [[0, 67, 1], [1, 71, 1], [2, 69, 1], [3, 66, 1]],
    [[0, 67, 3]]
  ];
  let master = null, timer = null, nextBar = 0, bar = 0;
  function note(t, freq, dur, type, vol, cut, attack = .006) {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = cut;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + dur + .03);
    return o;
  }
  function whistle(t, m, dur, vol) {
    const o = note(t, hz(m + 12), dur, 'sine', vol, 6000, .05);
    const lfo = ac.createOscillator(), depth = ac.createGain();       // vibrato
    lfo.frequency.value = 5.5; depth.gain.value = hz(m + 12) * .012;
    lfo.connect(depth).connect(o.frequency); lfo.start(t); lfo.stop(t + dur + .03);
  }
  function scheduleBar(t, i) {
    const k = i % PROG.length, ch = PROG[k], v = VOICE[ch], b = BASS[ch];
    note(t, hz(b[0]), BEAT * .9, 'triangle', .55, 900);                   // boom
    note(t + 2 * BEAT, hz(b[1]), BEAT * .9, 'triangle', .5, 900);
    for (const beat of [1, 3]) v.forEach((m, j) =>                        // chick (strummed)
      note(t + beat * BEAT + j * .014, hz(m), .2, 'sawtooth', .05, 1900));
    if (k < 16) for (const [at, m, len] of TUNE[k % 8]) {
      const tt = t + at * BEAT + (at % 1 ? .08 * BEAT : 0);               // a little swing
      if (k < 8) whistle(tt, m, len * BEAT * .95, .16);
      else note(tt, hz(m), len * BEAT * .95, 'sawtooth', .07, 1300, .04); // harmonica-ish
    }
  }
  function tick() { while (nextBar < ac.currentTime + .6) { scheduleBar(nextBar, bar++); nextBar += 4 * BEAT; } }
  return {
    start() {
      if (!CFG.on || !store.sound || timer) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        if (!master) { master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination); }
        master.gain.cancelScheduledValues(ac.currentTime);
        master.gain.setTargetAtTime(CFG.volume, ac.currentTime, .6);       // fade in
        nextBar = ac.currentTime + .1; tick(); timer = setInterval(tick, 100);
        SFX.wind(true);
      } catch(e) {}
    },
    stop() {
      clearInterval(timer); timer = null;
      if (master) master.gain.setTargetAtTime(0, ac.currentTime, .1);
      SFX.wind(false);
    },
    get playing() { return !!timer; }
  };
})();
/* ---------- sound effects (all made live, all muted by the sound button) ---------- */
const SFX = (() => {
  let noiseBuf = null, wind = null;
  const ok = () => store.sound && ac && ac.state !== 'closed';
  const out = () => ac.destination;
  function noise() {
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const n = ac.createBufferSource(); n.buffer = noiseBuf; return n;
  }
  function burst(t, dur, vol, type, freq, q = 1, freq2) {        // filtered noise hit
    const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = type; f.frequency.setValueAtTime(freq, t); if (freq2) f.frequency.exponentialRampToValueAtTime(freq2, t + dur); f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    n.connect(f).connect(g).connect(out()); n.start(t, Math.random()); n.stop(t + dur + .02);
  }
  function osc(t, f1, f2, dur, type, vol, attack = .004) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(out()); o.start(t); o.stop(t + dur + .02); return o;
  }
  const now = () => ac.currentTime;
  return {
    click() { if (!ok()) return; const t = now(); osc(t, 720, 380, .05, 'triangle', .09); burst(t, .03, .05, 'bandpass', 2500, 2); },
    key() { if (!ok()) return; burst(now(), .025, .035, 'highpass', 2800 + Math.random() * 1500); },
    whip() { if (!ok()) return; const t = now(); burst(t, .09, .12, 'highpass', 900, .7, 5000); burst(t + .09, .05, .35, 'highpass', 2500); osc(t + .09, 2400, 300, .05, 'square', .05); },
    hooves(n) {                                                   // cattle galloping off, fading away
      if (!ok()) return; const t0 = now();
      for (let i = 0; i < n; i++) {
        const t = t0 + i * .085 + (i % 2 ? .03 : 0), v = .32 * (1 - i / (n + 2));
        burst(t, .07, v, 'lowpass', 260); osc(t, 110, 55, .07, 'triangle', v * .8);
      }
    },
    trombone() {                                                  // wah wah wah waaah
      if (!ok()) return; const t0 = now() + .05;
      [[311, .3], [294, .3], [277, .3], [262, 1]].forEach(([f, d], i) => {
        const t = t0 + i * .32, o = osc(t, f, f * (i === 3 ? .94 : .99), d, 'sawtooth', .08, .03);
        if (i === 3) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6; lg.gain.value = 7; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d); }
      });
    },
    pop(i) { if (!ok()) return; const t = now(); osc(t, 420 + i * 110, 900 + i * 160, .09, 'sine', .14); },
    ding() { if (!ok()) return; const t = now(); osc(t, 1318, 1310, 1.4, 'sine', .12); osc(t, 1976, 1970, 1, 'sine', .06); osc(t + .12, 1568, 1560, 1.2, 'sine', .08); },
    coin() { if (!ok()) return; const t = now(); osc(t, 988, 988, .08, 'square', .06); osc(t + .08, 1319, 1319, .35, 'square', .06); },
    distantMoo() {
      if (!ok()) return; const t = now(), p = .85 + Math.random() * .35, f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = .5; f.connect(g).connect(out());
      for (const [type, v] of [['sawtooth', .035], ['triangle', .05]]) {
        const o = ac.createOscillator(), og = ac.createGain();
        o.type = type; o.frequency.setValueAtTime(170 * p, t); o.frequency.exponentialRampToValueAtTime(115 * p, t + 1.1);
        og.gain.setValueAtTime(.0001, t); og.gain.exponentialRampToValueAtTime(v, t + .15); og.gain.exponentialRampToValueAtTime(.0001, t + 1.2);
        o.connect(og).connect(f); o.start(t); o.stop(t + 1.25);
      }
    },
    wind(on) {                                                    // soft prairie wind under everything
      if (!ac) return;
      if (on && !wind && store.sound) {
        const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
        n.loop = true; f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = .8;
        l.frequency.value = .07; lg.gain.value = 260; l.connect(lg).connect(f.frequency);
        g.gain.value = 0; g.gain.setTargetAtTime(.045, ac.currentTime, 1.5);
        n.connect(f).connect(g).connect(out()); n.start(); l.start();
        wind = {n, l, g};
      } else if (!on && wind) {
        const w = wind; wind = null; w.g.gain.setTargetAtTime(0, ac.currentTime, .2);
        setTimeout(() => { try { w.n.stop(); w.l.stop(); } catch(e) {} }, 800);
      }
    }
  };
})();
// distant moos now and then while the herd is out
setInterval(() => { if (!document.hidden && !$('stage').hidden && Math.random() < 1 / 14) SFX.distantMoo(); }, 1000);
// a click for every button, a tick for every key typed into the answer box
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('button, .btn, a.icon')) SFX.click(); }, true);
// the intro's "Get in": whip crack and a moo
{ const it = document.getElementById('intro');
  if (it) {
    let fired = false;
    const go = () => { if (fired) return; fired = true; setTimeout(() => { SFX.whip(); setTimeout(moo, 260); }, 30); };
    it.addEventListener('click', go);
    addEventListener('keydown', e => { if (document.getElementById('intro') && ['Enter', ' ', 'Escape'].includes(e.key)) go(); });
  } }
// browsers only allow sound after a tap or key press: start on the first one (the intro's "Get in")
addEventListener('pointerdown', () => Music.start());
addEventListener('keydown', () => Music.start());
document.addEventListener('visibilitychange', () => {
  if (!ac) return;
  if (document.hidden) ac.suspend(); else if (store.sound) ac.resume();
});

window.moo = moo; window.tone = tone; window.Music = Music; window.SFX = SFX; window.buzz = buzz;
})();
