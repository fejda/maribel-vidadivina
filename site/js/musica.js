/* Música de ambiente navideña, generada en el navegador (sin archivos de audio, sin derechos de autor).
   Melodías de dominio público: "Noche de paz" y "Jingle Bells", con sonido de caja de música.
   Los navegadores NO permiten sonido automático: empieza cuando el visitante toca el botón 🎵. */
(function () {
  'use strict';
  const KEY = 'vd-music';
  const NOTE = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  // [nota, duración en pulsos]
  const SILENT = [['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['D5', 4], ['D5', 2], ['B4', 6], ['C5', 4], ['C5', 2], ['G4', 6],
    ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
    ['D5', 4], ['D5', 2], ['F5', 3], ['D5', 1], ['B4', 2], ['C5', 6], ['E5', 6], ['C5', 3], ['G4', 1], ['E4', 2], ['G4', 3], ['F4', 1], ['D4', 2], ['C4', 12]];
  const JINGLE = [['E4', 2], ['E4', 2], ['E4', 4], ['E4', 2], ['E4', 2], ['E4', 4], ['E4', 2], ['G4', 2], ['C4', 3], ['D4', 1], ['E4', 8],
    ['F4', 2], ['F4', 2], ['F4', 3], ['F4', 1], ['F4', 2], ['E4', 2], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2], ['D4', 2], ['D4', 2], ['E4', 2], ['D4', 4], ['G4', 4],
    ['E4', 2], ['E4', 2], ['E4', 4], ['E4', 2], ['E4', 2], ['E4', 4], ['E4', 2], ['G4', 2], ['C4', 3], ['D4', 1], ['E4', 8],
    ['F4', 2], ['F4', 2], ['F4', 2], ['F4', 2], ['F4', 2], ['E4', 2], ['E4', 2], ['E4', 1], ['E4', 1], ['G4', 2], ['G4', 2], ['F4', 2], ['D4', 2], ['C4', 8]];
  const SONGS = [{ n: SILENT, beat: .34, pad: [130.81, 196, 261.63] }, { n: JINGLE, beat: .2, pad: [130.81, 196, 329.63] }];

  let ctx, master, verb, timer, playing = false, songIdx = 0, noteIdx = 0, nextT = 0, btn;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* sin almacenamiento */ } } };

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // reverb sencilla (cola de ruido)
    const len = ctx.sampleRate * 2.2, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    verb = ctx.createConvolver(); verb.buffer = buf; const vg = ctx.createGain(); vg.gain.value = .55; verb.connect(vg); vg.connect(master);
    return true;
  }
  function bell(freq, t, dur, vol) {
    [[1, 1], [2, .28], [3.01, .1]].forEach(([m, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = freq * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(master); g.connect(verb); o.start(t); o.stop(t + dur + .05);
    });
  }
  function pad(freqs, t, dur) {
    freqs.forEach((f) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.022, t + dur * .3); g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g); g.connect(master); g.connect(verb); o.start(t); o.stop(t + dur + .05);
    });
  }
  function schedule() {
    if (!playing) return;
    while (nextT < ctx.currentTime + .6) {
      const s = SONGS[songIdx];
      if (noteIdx === 0) pad(s.pad, nextT, s.beat * s.n.reduce((a, x) => a + x[1], 0));
      const [name, beats] = s.n[noteIdx], dur = beats * s.beat;
      bell(NOTE[name], nextT, Math.min(2.4, dur * 1.6 + .5), .2);
      nextT += dur; noteIdx++;
      if (noteIdx >= s.n.length) { noteIdx = 0; nextT += s.beat * 4; songIdx = (songIdx + 1) % SONGS.length; }
    }
    timer = setTimeout(schedule, 150);
  }
  function ui(on) {
    if (!btn) return; btn.setAttribute('aria-pressed', on); btn.classList.toggle('on', on);
    btn.title = on ? 'Quitar la música de ambiente' : 'Activar la música de ambiente';
    btn.setAttribute('aria-label', btn.title);
  }
  async function start() {
    if (!ctx && !build()) { if (btn) btn.remove(); return; }
    try { await ctx.resume(); } catch (e) { return; }
    if (playing) return; playing = true; noteIdx = 0; nextT = ctx.currentTime + .2;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(.8, ctx.currentTime + 1.2);
    schedule(); ui(true); store.set('1');
  }
  function stop(remember) {
    if (!ctx) { ui(false); if (remember) store.set('0'); return; }
    playing = false; clearTimeout(timer);
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
    setTimeout(() => { if (!playing && ctx.state === 'running') ctx.suspend(); }, 800);
    ui(false); if (remember) store.set('0');
  }

  function init() {
    const x = document.getElementById('xmasBtn'); if (!x || document.getElementById('musicBtn')) return;
    btn = document.createElement('button');
    btn.className = 'icon-btn music-btn'; btn.id = 'musicBtn'; btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/></svg><i class="slash"></i><span class="eq" aria-hidden="true"><b></b><b></b><b></b></span>';
    x.parentNode.insertBefore(btn, x); ui(false);
    if (store.get() === null && !reduce) btn.classList.add('hint');
    btn.addEventListener('click', () => { btn.classList.remove('hint'); playing ? stop(true) : start(); });
    // si antes la dejó activada, arranca con el primer toque (el navegador no deja sonar solo)
    if (store.get() === '1') {
      const go = () => { removeEventListener('pointerdown', go); removeEventListener('keydown', go); if (store.get() === '1' && !playing) start(); };
      addEventListener('pointerdown', go, { once: false }); addEventListener('keydown', go);
    }
    // si se quitan los efectos navideños, se calla
    new MutationObserver(() => { if (!document.documentElement.classList.contains('xmas') && playing) stop(false); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stop(false); });
  }
  window.VDMusic = { init };
})();
