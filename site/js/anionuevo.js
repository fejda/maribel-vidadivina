/* Efectos de año nuevo: muñecos de año viejo, confeti, banderines y cuenta regresiva.
   Todo está dibujado aquí mismo (sin imágenes ni librerías) para que cargue rápido.
   Se controla desde data/content.json → "anioNuevo": { "activo": true/false, ... }
   Para quitarlo, pon "activo": false (o deja que pase la fecha de "ocultarDespues"). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#f4c542', '#e3be6a', '#b02a58', '#e0708f', '#ffffff', '#7a1230', '#4cc9f0'];
  const KEY = 'vd-ny';

  let cfg, C, on = false, canvas, ctx, raf = 0, bits = [], W = 0, H = 0, dpr = 1;

  const isActive = (c) => !!(c && c.activo && !(c.ocultarDespues && new Date() > new Date(c.ocultarDespues + 'T23:59:59')));
  const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* sin almacenamiento */ } };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const year = () => {
    if (cfg.anio) return +cfg.anio;
    const d = new Date(); return d.getMonth() >= 6 ? d.getFullYear() + 1 : d.getFullYear();
  };

  const POPPER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l5.5-14 8.5 8.5z" fill="#f4c542"/><path d="M5.2 15.4l3.4 3.4M6.9 11.1l6 6" stroke="#b02a58" stroke-width="1.6"/><circle cx="15" cy="4" r="1.4" fill="#e0708f"/><circle cx="20" cy="9" r="1.4" fill="#4cc9f0"/><circle cx="19" cy="3" r="1" fill="#fff"/><path d="M12 7c1-2 3-2 3-4M17 12c2-1 2-3 4-3" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';
  const PARTY_HAT = '<svg class="nyhat" viewBox="0 0 30 36" aria-hidden="true"><path d="M15 3L27 33H3z" fill="#b02a58"/><path d="M12.2 10h5.6l1.6 4H10.6zM8.6 19h12.8l1.6 4H7z" fill="#f4c542"/><circle cx="15" cy="3.5" r="3.5" fill="#fff"/><rect x="1" y="31" width="28" height="4" rx="2" fill="#f4c542"/></svg>';

  /* ---------- Muñeco de año viejo (SVG dibujado aquí) ---------- */
  function doll(o, i) {
    const straw = (x, y, a) => `<path d="M${x} ${y}l${-3 * a} 5M${x + 2} ${y}l0 6M${x + 4} ${y}l${3 * a} 5" stroke="#e8b93c" stroke-width="1.6" stroke-linecap="round"/>`;
    const face = o.bigote
      ? '<path d="M40 61q5-5 10-1q5-4 10 1q-5 3-10 1.5q-5 1.5-10-1.5z" fill="#5a3a22"/><path d="M43 66q7 6 14 0" stroke="#7a1230" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      : '<path d="M41 62q9 11 18 0q-9 4-18 0z" fill="#7a1230"/><path d="M45 64.5q5 3 10 0" stroke="#ff8fa3" stroke-width="1.6" fill="none"/>';
    const extra = o.trenzas
      ? '<path d="M31 50q-8 6-6 18M69 50q8 6 6 18" stroke="#e8b93c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="25" cy="69" r="3" fill="#e0708f"/><circle cx="75" cy="69" r="3" fill="#e0708f"/>'
      : '';
    return `<svg viewBox="0 0 100 170" aria-hidden="true">
      <defs><pattern id="ny-pl${i}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${o.camisa}"/><path d="M0 5H10M5 0V10" stroke="${o.cuadros}" stroke-width="2.6" opacity=".55"/></pattern></defs>
      ${extra}
      <path d="M30 116H70L72 152H54L50 130L46 152H28Z" fill="${o.pantalon}"/>
      <rect x="33" y="133" width="9" height="9" rx="1.5" fill="${o.cuadros}" stroke="#fff" stroke-width=".9" stroke-dasharray="2 1.5" transform="rotate(-8 37 137)"/>
      <rect x="29" y="113" width="42" height="5" rx="2" fill="#3b2416"/>
      ${straw(34, 152, 1)}${straw(56, 152, 1)}
      <ellipse cx="37" cy="159" rx="10" ry="5" fill="#3b2416"/><ellipse cx="63" cy="159" rx="10" ry="5" fill="#3b2416"/>
      <path d="M32 79Q50 72 68 79L71 115H29Z" fill="url(#ny-pl${i})"/>
      <circle cx="50" cy="90" r="1.8" fill="#fff"/><circle cx="50" cy="100" r="1.8" fill="#fff"/>
      ${straw(46, 73, 1)}
      <circle cx="50" cy="56" r="19" fill="#f6d2ae" stroke="#d9a77c" stroke-width="1.5"/>
      <ellipse cx="43" cy="53" rx="2.5" ry="3.1" fill="#2b0f18"/><ellipse cx="57" cy="53" rx="2.5" ry="3.1" fill="#2b0f18"/>
      <circle cx="43.8" cy="51.8" r=".9" fill="#fff"/><circle cx="57.8" cy="51.8" r=".9" fill="#fff"/>
      <circle cx="37" cy="61" r="3.6" fill="#f29aa8" opacity=".75"/><circle cx="63" cy="61" r="3.6" fill="#f29aa8" opacity=".75"/>
      ${face}
      <g class="mu-hat"><path d="M50 3L66 40H34Z" fill="${o.gorro}"/><path d="M45 15H55L57.5 21H42.5ZM40 28H60L62.5 34H37.5Z" fill="${o.franjas}"/><circle cx="50" cy="4" r="5" fill="#fff"/></g>
      <path d="M33 80L25 83L7 106L16 111Z" fill="url(#ny-pl${i})"/><path d="M67 80L75 83L93 106L84 111Z" fill="url(#ny-pl${i})"/>
      <rect x="8" y="100" width="84" height="26" rx="5" fill="#fffaf0" stroke="#b8862b" stroke-width="2"/>
      <text x="50" y="117.5" text-anchor="middle" font-family="Manrope, system-ui, sans-serif" font-weight="800" font-size="12" textLength="62" lengthAdjust="spacingAndGlyphs" fill="#7a1230">${esc(o.letrero)}</text>
      <circle cx="10" cy="111" r="5.5" fill="#f6d2ae" stroke="#d9a77c" stroke-width="1"/><circle cx="90" cy="111" r="5.5" fill="#f6d2ae" stroke="#d9a77c" stroke-width="1"/>
    </svg>`;
  }

  /* ---------- Banderines (estáticos, muy livianos) ---------- */
  function buildBunting() {
    const g = $('#nyBunting'); if (!g) return;
    const Wd = innerWidth, small = Wd < 600;
    const seg = small ? 130 : 200, sag = small ? 10 : 16, y0 = 4, n = Math.ceil(Wd / seg) + 1;
    const cols = ['#7a1230', '#f4c542', '#e0708f', '#fffaf0', '#b02a58'];
    let d = `M0 ${y0}`, flags = '', k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, cx = x0 + seg / 2, cy = y0 + 2 * sag, x1 = x0 + seg;
      d += ` Q ${cx} ${cy} ${x1} ${y0}`;
      [0.17, 0.39, 0.61, 0.83].forEach((t) => {
        const u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y0;
        const w = small ? 9 : 12, h = small ? 16 : 22;
        flags += `<polygon points="${(x - w).toFixed(1)},${y.toFixed(1)} ${(x + w).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${(y + h).toFixed(1)}" fill="${cols[k % cols.length]}"/>`;
        k++;
      });
    }
    g.innerHTML = `<svg viewBox="0 0 ${Wd} 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/>${flags}</svg>`;
  }

  /* ---------- Chispas al tocar ---------- */
  function sparks(x, y, n = 10) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const el = document.createElement('i');
      const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 60;
      el.className = 'spark';
      el.style.cssText = `--x:${x}px;--y:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 20}px;--c:${COLORS[(Math.random() * COLORS.length) | 0]};width:${6 + Math.random() * 8}px;height:${6 + Math.random() * 8}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  }

  /* ---------- Confeti (un solo canvas, pocas piezas) ---------- */
  function piece(init) {
    return { x: Math.random() * W, y: init ? Math.random() * H : -12 - Math.random() * 40, w: 5 + Math.random() * 5, h: 8 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.4, vy: 0.6 + Math.random() * 0.9, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.08,
      ph: Math.random() * 6.28, vp: 0.04 + Math.random() * 0.06, c: COLORS[(Math.random() * COLORS.length) | 0], round: Math.random() < 0.25 };
  }
  function resize() {
    if (!canvas) return;
    dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    const n = Math.round(Math.min(60, (W * H) / 20000));
    const base = bits.filter((b) => !b.pop);
    while (base.length < n) base.push(piece(true));
    base.length = n;
    bits = base.concat(bits.filter((b) => b.pop));
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      if (b.pop) { b.vy += 0.12; b.vx *= 0.985; }
      b.x += b.vx + (b.pop ? 0 : Math.sin(b.ph) * 0.35); b.y += b.vy; b.r += b.vr; b.ph += b.vp;
      if (b.y > H + 20) {
        if (b.pop) { bits.splice(i, 1); continue; }
        Object.assign(b, piece(false));
      }
      if (b.x > W + 12) b.x = -12; else if (b.x < -12) b.x = W + 12;
      const cr = Math.cos(b.r), sr = Math.sin(b.r), f = Math.cos(b.ph);
      ctx.setTransform(cr * dpr, sr * dpr, -sr * f * dpr, cr * f * dpr, b.x * dpr, b.y * dpr);
      ctx.fillStyle = b.c;
      if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.w / 2, 0, 6.2832); ctx.fill(); } else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    }
  }
  function popAt(x, y, n = 26) {
    if (reduce || !canvas || !on) return;
    for (let i = 0; i < n; i++) {
      const b = piece(false), a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, sp = 3 + Math.random() * 4.5;
      Object.assign(b, { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, pop: true });
      bits.push(b);
    }
  }
  function startConfetti() {
    if (reduce) return;
    if (!canvas) {
      canvas = document.createElement('canvas'); canvas.className = 'confetti'; canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas); ctx = canvas.getContext('2d'); resize();
      let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
      document.addEventListener('visibilitychange', () => { if (document.hidden) stopConfetti(true); else if (on) startConfetti(); });
    }
    if (!raf && !document.hidden) loop();
  }
  function stopConfetti(keep) {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (!keep && ctx) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); bits = bits.filter((b) => !b.pop); }
  }

  /* ---------- Cuenta regresiva ---------- */
  function countdown(el) {
    const num = (u) => $(`[data-u="${u}"]`, el);
    const target = new Date(`${year()}-01-01T00:00:00`);
    let timer;
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) {
        if (!el.classList.contains('done')) {
          el.classList.add('done'); $('.cd-label', el).textContent = cfg.saludo || `¡Feliz ${year()}!`; $('.cd', el).hidden = true;
          if (timer) { const r = el.getBoundingClientRect(); popAt(r.left + r.width / 2, r.top + r.height / 2, 40); }
        }
        clearInterval(timer); return;
      }
      const s = Math.floor(diff / 1000), pad = (v) => String(v).padStart(2, '0');
      num('d').textContent = pad(Math.floor(s / 86400)); num('h').textContent = pad(Math.floor((s % 86400) / 3600));
      num('m').textContent = pad(Math.floor((s % 3600) / 60)); num('s').textContent = pad(s % 60);
    };
    tick(); if (!el.classList.contains('done')) timer = setInterval(tick, 1000);
  }

  /* ---------- Poner todo en la página ---------- */
  function mount() {
    const Y = year();
    const s = C.sitio || {};
    const msg = s.mensajeAnioNuevo || s.mensajeGeneral || '';
    const wa = s.whatsapp ? `https://wa.me/${String(s.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : '#contacto';

    // Botón para prender / apagar los efectos
    const actions = $('.nav-actions'), theme = $('#themeBtn');
    if (actions && !$('#nyBtn')) {
      const b = document.createElement('button');
      b.className = 'icon-btn ny-btn'; b.id = 'nyBtn'; b.type = 'button';
      b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', 'Activar o quitar los efectos de año nuevo'); b.title = 'Efectos de año nuevo';
      b.innerHTML = POPPER;
      actions.insertBefore(b, theme || actions.firstChild);
    }

    // Gorro de fiesta en el logo
    $$('.logo-mark').forEach((m) => { if (!$('.nyhat', m)) m.insertAdjacentHTML('afterbegin', PARTY_HAT); });

    const hero = $('.hero');
    if (hero && !$('#nyBunting')) {
      const g = document.createElement('div'); g.className = 'ny-bunting ny-only'; g.id = 'nyBunting'; g.setAttribute('aria-hidden', 'true');
      hero.insertBefore(g, $('.wrap', hero));
    }

    // Cuenta regresiva
    const eyebrow = $('.hero-eyebrow');
    if (eyebrow && !$('#nyCountdown')) {
      eyebrow.insertAdjacentHTML('beforebegin', `<a class="ny-pill ny-only" id="nyCountdown" href="${esc(wa)}" target="_blank" rel="noopener"><span class="pop">${POPPER}</span><span class="cd-label">Faltan para el ${Y}</span><span class="cd"><b data-u="d">00</b><small>d</small><b data-u="h">00</b><small>h</small><b data-u="m">00</b><small>m</small><b data-u="s">00</b><small>s</small></span></a>`);
    }

    // Muñecos de año viejo
    const art = $('#heroArt');
    if (art && !$('.ny-dolls', art)) {
      const dolls = [
        { camisa: '#2f6f9f', cuadros: '#f4c542', pantalon: '#4a3b2a', gorro: '#b02a58', franjas: '#f4c542', bigote: true, letrero: `Adiós ${Y - 1}` },
        { camisa: '#e0708f', cuadros: '#ffffff', pantalon: '#5b2a86', gorro: '#f4c542', franjas: '#7a1230', trenzas: true, letrero: `¡Hola ${Y}!` },
      ];
      art.insertAdjacentHTML('beforeend', `<div class="ny-dolls ny-only">${dolls.map((o, i) => `<button class="mu m${i + 1}" type="button" tabindex="-1" aria-label="Muñeco de año nuevo">${doll(o, i + 1)}</button>`).join('')}</div>`);
    }

    // Saludo en el pie de página
    const foot = $('.footer .wrap');
    if (foot && !$('.ny-greet', foot) && cfg.mensajeFinal) {
      foot.insertAdjacentHTML('afterbegin', `<p class="ny-greet ny-only"><span class="pop">${POPPER}</span><span>${esc(cfg.mensajeFinal)}</span></p>`);
    }
  }

  /* ---------- Activar / desactivar ---------- */
  function set(v) {
    on = v; root.classList.toggle('ny', v); save(v);
    const b = $('#nyBtn'); if (b) b.setAttribute('aria-pressed', v);
    v ? startConfetti() : stopConfetti();
  }

  function init(content) {
    C = content || {}; cfg = C.anioNuevo;
    if (!isActive(cfg)) { root.classList.remove('ny'); return; }
    mount();
    buildBunting();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildBunting, 200); });
    const cd = $('#nyCountdown'); if (cd) countdown(cd);

    document.addEventListener('click', (e) => {
      const m = e.target.closest('.mu');
      if (m) {
        m.classList.remove('jump'); void m.offsetWidth; m.classList.add('jump');
        const r = m.getBoundingClientRect(); popAt(r.left + r.width / 2, r.top + r.height * 0.3, 24); sparks(r.left + r.width / 2, r.top + 10, 10);
        return;
      }
      const b = e.target.closest('#nyBtn');
      if (b) { set(!on); if (on) { const r = b.getBoundingClientRect(); popAt(r.left + r.width / 2, r.bottom, 20); } }
    });
    document.addEventListener('animationend', (e) => { if (e.target.classList && e.target.classList.contains('mu')) e.target.classList.remove('jump'); });

    const s = saved(); set(s === null ? true : s === '1');
  }

  window.VDNy = { init };
})();
