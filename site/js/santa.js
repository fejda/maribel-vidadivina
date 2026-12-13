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
      <g class="leg lb2"><rect x="-4" y="18" width="7" height="30" rx="3" fill="#6b4226"/></g><g class="leg lf2"><rect x="38" y="18" width="7" height="30" rx="3" fill="#6b4226"/></g>
      <path d="M-22 6q-8-6-2-14" fill="none" stroke="#8a5a36" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="22" cy="6" rx="36" ry="19" fill="#9a6a40"/><ellipse cx="22" cy="14" rx="26" ry="9" fill="#c8a173"/>
      <path d="M48-4 62-30" stroke="#9a6a40" stroke-width="15" stroke-linecap="round"/>
      <ellipse cx="72" cy="-34" rx="19" ry="13" transform="rotate(-14 72 -34)" fill="#a57647"/>
      <path d="M64-44q-4-14-14-18M64-44q-12-8-22-6M70-46q0-18 8-24M72-48q10-12 22-12" fill="none" stroke="#e8d3a8" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M58-44q-12-2-16 6q8 4 16-2z" fill="#8a5a36"/>
      <circle cx="78" cy="-38" r="3" fill="#1b0c13"/><circle cx="79" cy="-39" r=".9" fill="#fff"/>
      <circle class="${nose ? 'nose' : ''}" cx="89" cy="-31" r="${nose ? 6.500 : 4}" fill="${nose ? '#ff2a3d' : '#3a2418'}"/>
      <g class="leg lb1"><rect x="6" y="18" width="7" height="30" rx="3" fill="#8a5a36"/></g><g class="leg lf1"><rect x="30" y="18" width="7" height="30" rx="3" fill="#8a5a36"/></g>
    </g>`;
  }
  function art() {
    return `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M205 96 C250 90 280 82 318 74 M205 100 C270 100 330 96 400 92" stroke="#f0d08a" stroke-width="2.200" fill="none"/>
      ${reindeer(280, 104, false, .84)}${reindeer(372, 104, false, .84)}${reindeer(464, 104, true, .84)}
      <g class="sleigh">
        <path d="M26 150h160c22 0 22 20 0 20H44" fill="none" stroke="#e3be6a" stroke-width="7" stroke-linecap="round"/>
        <path d="M18 70h170c0 52-26 82-70 82H66C36 152 18 118 18 70z" fill="#c8102e"/><path d="M18 70h170" stroke="#f0d08a" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 150v18M150 150v18" stroke="#e3be6a" stroke-width="6" stroke-linecap="round"/>
        <g class="sack"><path d="M18 76c-26 4-34-30-12-44 20-12 46-4 44 22z" fill="#a8742f"/><path d="M14 40h30" stroke="#f0d08a" stroke-width="3"/>
          <rect x="30" y="4" width="26" height="24" rx="3" fill="#1f6b4a"/><path d="M43 4v24M30 16h26" stroke="#f0d08a" stroke-width="4"/>
          <rect x="52" y="18" width="22" height="20" rx="3" fill="#2f6fd6" transform="rotate(8 63 28)"/><path d="M63 18v20M52 28h22" stroke="#fff7ef" stroke-width="3.500" transform="rotate(8 63 28)"/></g>
        <g class="santa"><ellipse cx="120" cy="58" rx="30" ry="33" fill="#d71d34"/><rect x="92" y="70" width="56" height="9" rx="4" fill="#1b0c13"/><rect x="113" y="69" width="14" height="11" rx="2" fill="#f0d08a"/>
          <circle cx="120" cy="22" r="19" fill="#f4c9a0"/><path d="M99 30q21 36 42 0q-4 24-21 28q-17-4-21-28z" fill="#fff"/>
          <circle cx="113" cy="20" r="2.600" fill="#1b0c13"/><circle cx="128" cy="20" r="2.600" fill="#1b0c13"/><circle cx="120" cy="27" r="5" fill="#f08a8a"/>
          <path d="M100 14q20-30 42-2v6q-20-8-42 0z" fill="#d71d34"/><rect x="98" y="10" width="46" height="9" rx="4.500" fill="#fff"/><circle cx="148" cy="2" r="7" fill="#fff"/>
          <path class="arm" d="M146 52q26-4 36-26" fill="none" stroke="#d71d34" stroke-width="12" stroke-linecap="round"/><circle cx="184" cy="22" r="7" fill="#fff"/></g>
      </g>
    </svg>`;
  }

  /* ---------- trayectorias ---------- */
  const sm = (a) => (a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a));
  function makeFlight() {
    const kinds = ['olas', 'zigzag', 'rizo', 'picada'], kind = kinds[Math.floor(Math.random() * kinds.length)];
    return { kind, dir: Math.random() < .7 ? 1 : -1, base: H * (.16 + Math.random() * .4), dur: (W < 700 ? 9500 : 13000) + Math.random() * 2500, t0: performance.now(), size: Math.min(300, Math.max(170, W * .24)) };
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
    const w = f.size, h = w * 190 / 560;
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
