/* Santa Claus con su trineo, regalos y renos cruzando la pantalla.
   - Vuela solo cada ratito con un recorrido distinto (olas, zigzag, rizo, picada).
   - Toca a Santa: hace un rizo, dice "¡Jo, jo, jo!" y suelta regalos.
   - Toca los regalos que caen: explotan en destellos (y los cuenta).
   - Botón 🎅 junto a WhatsApp para llamarlo cuando quieras.
   Solo aparece en modo Navidad y respeta "reducir movimiento". */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SAY = ['¡Jo, jo, jo!', '¡Feliz Navidad!', '¡Mira cuántos regalos!', '¡Salud y bienestar para todos!', '¡Vamos, Rodolfo!', '¡Cuidado con las nubes!'];
  const GIFT_COLORS = [['#c8102e', '#f0d08a'], ['#1f6b4a', '#f4f0e0'], ['#b8862b', '#c8102e'], ['#2f6fd6', '#f0d08a'], ['#d6249f', '#fff7ef']];
  let el, bubble, counter, flying = false, raf = 0, timer = 0, caught = 0, gifts = [], dropT = 0, loopStart = -1, flight = null, sayUntil = 0, W = 0, H = 0, started = false;

  function reindeer(x, y, nose, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})">
      <g class="leg lb2"><path d="M-8 14l9 0 -2 32 -7 0z" fill="url(#rdD)"/><path d="M-9 44h11l1 7h-14z" fill="#2a1710"/></g>
      <g class="leg lf2"><path d="M38 14l9 0 -2 32 -7 0z" fill="url(#rdD)"/><path d="M36 44h11l1 7h-14z" fill="#2a1710"/></g>
      <path d="M-26 -2q-14-4-10 10 4 8 12 4z" fill="#fff7ef"/>
      <path d="M-30 2c2-14 22-22 50-22s52 8 56 24c2 12-16 24-52 24S-32 18-30 2z" fill="url(#rdB)"/>
      <path d="M-4 18c20 10 54 12 72-2-10 14-30 22-50 20-12-1-20-8-22-18z" fill="#e8cfa4" opacity=".85"/>
      <path d="M52-12c10-6 16-14 20-26l16 6c-4 14-12 26-24 34z" fill="url(#rdB)"/>
      <path d="M58-6c8 4 14 6 24 0l-6 12c-8 2-14 0-20-4z" fill="#fff7ef" opacity=".92"/>
      <path d="M78-42c12-6 30-2 36 8 4 8-2 16-12 18-12 2-24-4-28-12-2-6-2-10 4-14z" fill="url(#rdB)"/>
      <path d="M98-30c8 2 14 8 14 14-6 6-18 6-26 2z" fill="#e8cfa4"/>
      <path d="M72-44c-10-4-18 2-16 10 6 2 14-2 18-6z" fill="#7a4d2c"/><path d="M71-41c-5-2-9 0-9 4 3 1 7-1 9-4z" fill="#d89a7a"/>
      <path d="M86-52q-4-16-18-22M86-52q-8-6-20-4M92-54q2-18 14-28M92-54q14-8 28-4M104-58q8-10 20-10M68-74q-6-6-14-4" fill="none" stroke="#e8d3a8" stroke-width="4.500" stroke-linecap="round"/>
      <path d="M86-54q-2-3-1-6M92-56q0-4 2-6" stroke="#cdb482" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="96" cy="-34" r="4.200" fill="#1b0c13"/><circle cx="97.500" cy="-35.500" r="1.400" fill="#fff"/>
      <path d="M92-41q5-3 9 0" stroke="#4a2c18" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle class="${nose ? 'nose' : ''}" cx="112" cy="-26" r="${nose ? 8 : 5.500}" fill="${nose ? '#ff2a3d' : '#3a2418'}"/>
      ${nose ? '<circle cx="110" cy="-28.500" r="2.200" fill="#ffd0d4"/>' : ''}
      <path d="M44-6c14 6 28 8 40 0" fill="none" stroke="#c8102e" stroke-width="6" stroke-linecap="round"/>
      <circle cx="64" cy="3" r="5" fill="#f0d08a"/><path d="M64 0v6" stroke="#b8862b" stroke-width="1.200"/>
      <path d="M6-12c0 12 2 22 2 30" stroke="#c8102e" stroke-width="5" fill="none"/>
      <g class="leg lb1"><path d="M6 14l10 0 -1 32 -8 0z" fill="url(#rdB)"/><path d="M4 44h12l1 7h-15z" fill="#2a1710"/></g>
      <g class="leg lf1"><path d="M30 14l10 0 -1 32 -8 0z" fill="url(#rdB)"/><path d="M28 44h12l1 7h-15z" fill="#2a1710"/></g>
    </g>`;
  }
  function art() {
    return `<svg viewBox="-40 -60 620 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="rdB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98254"/><stop offset="1" stop-color="#8a5a36"/></linearGradient>
        <linearGradient id="rdD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4d2c"/><stop offset="1" stop-color="#5a371e"/></linearGradient>
        <linearGradient id="slR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8283f"/><stop offset="1" stop-color="#9b0c24"/></linearGradient>
        <linearGradient id="slG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8862b"/><stop offset=".5" stop-color="#f6dc8e"/><stop offset="1" stop-color="#b8862b"/></linearGradient>
        <linearGradient id="suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ee2b43"/><stop offset="1" stop-color="#a50f27"/></linearGradient>
        <radialGradient id="face" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffd9b8"/><stop offset="1" stop-color="#eaa47a"/></radialGradient>
        <radialGradient id="fur" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe6ee"/></radialGradient>
      </defs>
      <path d="M196 98C240 92 262 88 296 80M196 102C262 106 320 100 372 94M196 106C290 116 380 108 450 100" stroke="#f0d08a" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      ${reindeer(262, 100, false, .8)}${reindeer(358, 100, false, .8)}${reindeer(454, 100, true, .8)}
      <g class="sleigh">
        <path d="M22 160h158c26 0 30-14 24-30-4-10-16-12-20-4" fill="none" stroke="url(#slG)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M52 154v-14M128 154v-14" stroke="url(#slG)" stroke-width="7" stroke-linecap="round"/>
        <path d="M14 66h172c10 0 14 8 12 16-6 34-28 62-70 62H60C32 144 14 112 14 66z" fill="url(#slR)"/>
        <path d="M14 66h184" stroke="url(#slG)" stroke-width="9" stroke-linecap="round"/>
        <path d="M30 100q30 14 70 0t80-6M36 122q34 12 64 2" fill="none" stroke="#f6dc8e" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <circle cx="104" cy="118" r="5" fill="#f6dc8e"/><circle cx="104" cy="118" r="2" fill="#b8862b"/>
        <g class="sack"><path d="M16 74C-18 76-26 34 0 20c18-8 40-2 52 6-2 20 0 40-6 48z" fill="#b57a35"/><path d="M-2 28c14 6 36 6 52-2" stroke="#7a4d1c" stroke-width="3" fill="none"/>
          <path d="M6 24q10-10 24-8t18 10" fill="none" stroke="#f6dc8e" stroke-width="4" stroke-linecap="round"/>
          <rect x="14" y="-6" width="30" height="28" rx="3" fill="#1f8a5a"/><path d="M29-6v28M14 8h30" stroke="#f6dc8e" stroke-width="5"/><path d="M29-6q-12-14-18-6t18 6q12-14 18-6t-18 6z" fill="#f6dc8e"/>
          <rect x="42" y="6" width="24" height="22" rx="3" fill="#2f6fd6" transform="rotate(10 54 17)"/><path d="M54 6v22M42 17h24" stroke="#fff7ef" stroke-width="4" transform="rotate(10 54 17)"/>
          <rect x="-8" y="-2" width="22" height="20" rx="3" fill="#d6249f" transform="rotate(-12 3 8)"/><path d="M3-2v20M-8 8h22" stroke="#fff7ef" stroke-width="3.500" transform="rotate(-12 3 8)"/></g>
        <g class="santa">
          <path d="M82 92c-6-30 4-54 38-56 30-2 46 18 38 56-2 10-72 10-76 0z" fill="url(#suit)"/>
          <path d="M82 92c-3-8 76-8 76 0" fill="none" stroke="url(#fur)" stroke-width="9" stroke-linecap="round"/>
          <path d="M120 40v50" stroke="url(#fur)" stroke-width="9" stroke-linecap="round"/>
          <rect x="84" y="70" width="72" height="9" fill="#1b0c13"/><rect x="108" y="67" width="24" height="15" rx="3" fill="url(#slG)"/><rect x="114" y="71" width="12" height="7" rx="1.500" fill="#1b0c13"/>
          <circle cx="120" cy="20" r="23" fill="url(#face)"/>
          <ellipse cx="104" cy="25" rx="6" ry="4" fill="#ff8f9a" opacity=".65"/><ellipse cx="137" cy="25" rx="6" ry="4" fill="#ff8f9a" opacity=".65"/>
          <path d="M97 33c-4 24 12 34 23 34s27-10 23-34c-6 8-14 10-23 10s-17-2-23-10z" fill="url(#fur)"/>
          <path d="M102 34c8-4 12-2 18 2 6-4 10-6 18-2-4 10-12 12-18 10-6 2-14 0-18-10z" fill="#fff" stroke="#d5dde6" stroke-width="1.200"/>
          <ellipse cx="120" cy="29" rx="5.500" ry="4.200" fill="#f08a78"/>
          <path d="M108 17q4-4 8 0M126 17q4-4 8 0" stroke="#1b0c13" stroke-width="2.600" fill="none" stroke-linecap="round"/>
          <path d="M106 12q5-5 11-2M123 10q6-3 11 2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M96 12c2-24 26-34 44-22 6 4 8 12 6 20-10-6-30-8-50 2z" fill="url(#suit)"/>
          <path d="M94 10q26-10 52 0" stroke="url(#fur)" stroke-width="10" fill="none" stroke-linecap="round"/>
          <path d="M138-6q16-4 20 12 2 8-6 12" fill="none" stroke="#d71d34" stroke-width="12" stroke-linecap="round"/><circle cx="156" cy="20" r="8.500" fill="url(#fur)"/>
          <path class="arm" d="M148 56q28-2 38-28" fill="none" stroke="url(#suit)" stroke-width="15" stroke-linecap="round"/><circle cx="189" cy="22" r="9" fill="url(#fur)"/><rect x="178" y="30" width="20" height="8" rx="4" fill="url(#fur)" transform="rotate(-28 188 34)"/>
          <path d="M150 74q18-2 26 8" fill="none" stroke="url(#suit)" stroke-width="13" stroke-linecap="round"/><circle cx="180" cy="86" r="7.500" fill="url(#fur)"/>
        </g>
      </g>
    </svg>`;
  }

  /* ---------- trayectorias ---------- */
  const sm = (a) => (a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a));
  function makeFlight() {
    const kinds = ['olas', 'zigzag', 'rizo', 'picada'], kind = kinds[Math.floor(Math.random() * kinds.length)];
    return { kind, dir: Math.random() < .7 ? 1 : -1, base: H * (.16 + Math.random() * .4), dur: (W < 700 ? 9500 : 13000) + Math.random() * 2500, t0: performance.now(), size: Math.min(340, Math.max(190, W * .27)) };
  }
  function pos(f, now) {
    const t = (now - f.t0) / f.dur, span = W + f.size * 2.2, lin = -f.size * 1.1 + t * span, x0 = f.dir === 1 ? lin : W - lin;
    let ox = 0, oy = 0; const A = H * .07;
    if (f.kind === 'olas') oy = A * 1.1 * Math.sin(t * Math.PI * 6);
    if (f.kind === 'zigzag') oy = A * 1.2 * (Math.sin(t * Math.PI * 8) + .25 * Math.sin(t * Math.PI * 21));
    if (f.kind === 'picada') oy = H * .36 * Math.pow(Math.sin(sm(t * 1.1) * Math.PI), 2) + A * .5 * Math.sin(t * Math.PI * 5);
    if (f.kind === 'rizo') { const ph = sm((t - .42) / .22) * Math.PI * 2, R = Math.min(H * .16, 130); ox = f.dir * R * Math.sin(ph); oy = -R * (1 - Math.cos(ph)) + A * .5 * Math.sin(t * Math.PI * 4); }
    if (loopStart > 0) { const u = (now - loopStart) / 1300; if (u >= 1) loopStart = -1; else { const ph = sm(u) * Math.PI * 2, R = Math.min(H * .13, 110); ox += f.dir * R * Math.sin(ph); oy += -R * (1 - Math.cos(ph)); } }
    return [x0 + ox, f.base + oy, t];
  }

  /* ---------- bucle ---------- */
  function frame(now) {
    if (!flying) return;
    const [x, y, t] = pos(flight, now), [x2, y2] = pos(flight, now + 30), f = flight;
    const a = Math.atan2(y2 - y, (x2 - x) * f.dir) * 180 / Math.PI;
    const w = f.size, h = w * 250 / 620;
    el.style.width = w + 'px';
    el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) scale(${f.dir}, 1) rotate(${a.toFixed(1)}deg)`;
    if (now < sayUntil) { bubble.style.transform = `translate3d(${(x - 60).toFixed(0)}px, ${(y - h / 2 - 54).toFixed(0)}px, 0)`; bubble.classList.add('on'); } else bubble.classList.remove('on');
    if (now - dropT > (W < 700 ? 1300 : 950) && x > 0 && x < W) { dropT = now; drop(x - f.dir * w * .3, y + h * .2, f.dir); }
    if (t >= 1) return land();
    tickGifts(now); raf = requestAnimationFrame(frame);
  }
  function tickGifts(now) {
    for (let i = gifts.length - 1; i >= 0; i--) {
      const g = gifts[i]; g.vy += .42; g.x += g.vx; g.y += g.vy; g.r += g.vr;
      const floor = H - 40;
      if (g.y > floor) { g.y = floor; g.vy *= -.45; g.vx *= .6; g.vr *= .5; g.bounces++; if (g.bounces > 2) { g.vy = 0; g.vx = 0; g.vr = 0; } }
      g.el.style.transform = `translate3d(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px, 0) rotate(${g.r.toFixed(0)}deg)`;
      if (now - g.born > 7000) { g.el.remove(); gifts.splice(i, 1); }
    }
  }
  function gift() { const c = GIFT_COLORS[Math.floor(Math.random() * GIFT_COLORS.length)], b = document.createElement('button'); b.className = 'sgift'; b.setAttribute('aria-label', 'Regalo de Santa'); b.style.setProperty('--g1', c[0]); b.style.setProperty('--g2', c[1]); document.body.appendChild(b); return b; }
  function drop(x, y, dir) {
    const b = gift(), g = { el: b, x, y, vx: -dir * (1 + Math.random() * 2), vy: -2 - Math.random() * 3, r: 0, vr: (Math.random() - .5) * 14, bounces: 0, born: performance.now() };
    gifts.push(g); b.addEventListener('click', (e) => { e.stopPropagation(); pop(g); });
  }
  function pop(g) {
    const cx = g.x + 17, cy = g.y + 17; g.el.remove(); gifts.splice(gifts.indexOf(g), 1);
    for (let i = 0; i < 12; i++) { const s = document.createElement('i'); s.className = 'spark'; const an = Math.random() * 6.28, d = 40 + Math.random() * 60; s.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(an) * d}px;--dy:${Math.sin(an) * d}px;--c:${['#ffd166', '#ff5a6e', '#5fd39a', '#8fd3ff', '#fff'][i % 5]}`; document.body.appendChild(s); setTimeout(() => s.remove(), 900); }
    caught++; counter.textContent = `🎁 ${caught} ${caught === 1 ? 'regalo atrapado' : 'regalos atrapados'}`; counter.classList.add('on'); clearTimeout(counter._t); counter._t = setTimeout(() => counter.classList.remove('on'), 2600);
    if (caught % 5 === 0) say('¡Qué buena puntería! 🎉');
  }
  function say(txt) { bubble.textContent = txt || SAY[Math.floor(Math.random() * SAY.length)]; sayUntil = performance.now() + 2200; }

  function fly() {
    if (flying || reduce || document.hidden || !root.classList.contains('xmas')) return false;
    W = innerWidth; H = innerHeight; flight = makeFlight(); flying = true; loopStart = -1; dropT = performance.now() + 500;
    el.hidden = false; el.classList.add('flying'); say(SAY[Math.floor(Math.random() * 3)]); raf = requestAnimationFrame(frame); return true;
  }
  function land() { flying = false; el.hidden = true; el.classList.remove('flying'); bubble.classList.remove('on'); cancelAnimationFrame(raf); settle(); schedule(18000 + Math.random() * 14000); }
  function settle() { const run = () => { if (!gifts.length) return; tickGifts(performance.now()); requestAnimationFrame(run); }; run(); }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(() => { if (!fly()) schedule(6000); }, ms); }
  function stopAll() { flying = false; cancelAnimationFrame(raf); clearTimeout(timer); if (el) { el.hidden = true; } gifts.splice(0).forEach((g) => g.el.remove()); if (bubble) bubble.classList.remove('on'); }

  function init() {
    if (started || !root.classList.contains('xmas') && !document.getElementById('xmasBtn')) return; started = true;
    el = document.createElement('div'); el.id = 'santa'; el.className = 'santa'; el.hidden = true; el.innerHTML = art(); el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Santa Claus en su trineo. Tócalo para ver una sorpresa');
    bubble = document.createElement('div'); bubble.className = 'santa-say'; bubble.setAttribute('aria-hidden', 'true');
    counter = document.createElement('div'); counter.className = 'santa-count'; counter.setAttribute('aria-live', 'polite');
    document.body.append(el, bubble, counter);
    el.addEventListener('pointerdown', () => { if (!flying) return; loopStart = performance.now(); say(); for (let i = 0; i < 3; i++) setTimeout(() => { if (flying) { const [x, y] = pos(flight, performance.now()); drop(x - flight.dir * 30 + i * 12, y, flight.dir); } }, i * 160); });
    const stack = document.getElementById('socialFab');
    if (stack) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'fab santa-call'; b.setAttribute('aria-label', 'Llamar a Santa'); b.dataset.tip = 'Llamar a Santa';
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18c1-7 5-12 12-12 0 3 2 4 3 5 1 1 3 1 3 7z" fill="#fff"/><path d="M4 18c1-7 5-12 11-12 .4 2 1.800 3.400 3 4.600" fill="none" stroke="#c8102e" stroke-width="0"/><rect x="2" y="16" width="20" height="5" rx="2.500" fill="#fff"/><circle cx="19.500" cy="5" r="2.500" fill="#fff"/></svg>';
      b.addEventListener('click', () => { if (!fly()) say('¡Ya voy, ya voy!'); });
      stack.prepend(b);
    }
    if (!reduce) schedule(4500);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); else if (root.classList.contains('xmas') && !reduce) schedule(3000); });
    new MutationObserver(() => { if (!root.classList.contains('xmas')) stopAll(); else if (!flying && !reduce) schedule(3000); }).observe(root, { attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', () => { W = innerWidth; H = innerHeight; });
  }
  window.VDSanta = { init, fly };
})();
