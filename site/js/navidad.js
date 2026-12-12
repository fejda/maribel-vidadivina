/* Efectos navideños: nieve, luces, adornos, regalos, cuenta regresiva.
   Se controlan desde data/content.json → "navidad": { "activo": true/false, ... } */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COLORS = ['#c8102e', '#f4c542', '#2fbf71', '#ff7eb6', '#ffffff', '#4cc9f0'];

  let cfg, on = false, canvas, ctx, raf = 0, flakes = [], W = 0, H = 0, wind = 0, lastY = 0;
  const ptr = { x: -999, y: -999 };

  const isActive = (c) => !!(c && c.activo && !(c.ocultarDespues && new Date() > new Date(c.ocultarDespues + 'T23:59:59')));
  const saved = () => { try { return localStorage.getItem('vd-xmas'); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem('vd-xmas', v ? '1' : '0'); } catch (e) { /* ok */ } };

  /* ---------- Chispas al tocar ---------- */
  function burst(x, y, n = 10) {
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
  const burstAt = (el, n) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); };

  /* ---------- Guirnalda de luces ---------- */
  function buildGarland() {
    const g = $('#garland'); if (!g) return;
    const Wd = innerWidth, small = Wd < 600;
    const seg = small ? 120 : 190, sag = small ? 12 : 18, y0 = 4, n = Math.ceil(Wd / seg) + 1;
    let d = `M0 ${y0}`, bulbs = '', k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, cx = x0 + seg / 2, cy = y0 + 2 * sag, x1 = x0 + seg;
      d += ` Q ${cx} ${cy} ${x1} ${y0}`;
      [0.14, 0.32, 0.5, 0.68, 0.86].forEach((t) => {
        const u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y0;
        bulbs += `<button class="bulb" style="left:${x.toFixed(1)}px;top:${(y - 1).toFixed(1)}px;--c:${COLORS[k % 5]};--d:${((k * 0.37) % 2.4).toFixed(2)}s" aria-label="Luz navideña"></button>`;
        k++;
      });
    }
    g.innerHTML = `<svg viewBox="0 0 ${Wd} 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>${bulbs}`;
  }

  /* ---------- Nieve ---------- */
  function mk(init) { return { x: Math.random() * W, y: init ? Math.random() * H : -10, r: 1.3 + Math.random() * 3.1, vy: 0.4 + Math.random() * 1.0, ph: Math.random() * 6.28, sw: 0.3 + Math.random() * 0.8, vx: 0 }; }
  function resize() {
    if (!canvas) return;
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(95, (W * H) / 15000));
    while (flakes.length < n) flakes.push(mk(true));
    flakes.length = n;
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, W, H);
    const dark = root.dataset.theme === 'dark';
    wind *= 0.95;
    ctx.fillStyle = 'rgba(255,255,255,.94)';
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0)' : 'rgba(110,140,185,.5)';
    ctx.lineWidth = 0.9;
    for (const f of flakes) {
      f.ph += 0.02;
      const dx = f.x - ptr.x, dy = f.y - ptr.y, d2 = dx * dx + dy * dy;
      if (d2 < 10000) { const d = Math.sqrt(d2) || 1, force = (100 - d) / 100; f.vx += (dx / d) * force * 1.3; f.y += (dy / d) * force * 1.6; }
      f.vx *= 0.94;
      f.x += Math.sin(f.ph) * f.sw * 0.5 + wind + f.vx;
      f.y += f.vy;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); if (!dark) ctx.stroke();
    }
  }
  function startSnow() {
    if (reduce) return;
    if (!canvas) {
      canvas = document.createElement('canvas'); canvas.className = 'snow'; canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas); ctx = canvas.getContext('2d'); resize();
      addEventListener('resize', resize);
      addEventListener('pointermove', (e) => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
      addEventListener('pointerleave', () => { ptr.x = ptr.y = -999; });
      addEventListener('pointerup', () => { if (!fine) ptr.x = ptr.y = -999; }, { passive: true });
      addEventListener('scroll', () => { const y = scrollY; wind = Math.max(-3, Math.min(3, wind + (y - lastY) * 0.015)); lastY = y; }, { passive: true });
    }
    if (!raf) loop();
  }
  function stopSnow() { if (raf) { cancelAnimationFrame(raf); raf = 0; } if (ctx) ctx.clearRect(0, 0, W, H); }

  /* ---------- Cuenta regresiva ---------- */
  function countdown() {
    const el = $('#countdown'); if (!el) return;
    const num = (u) => $(`[data-u="${u}"]`, el);
    let timer;
    const tick = () => {
      const now = new Date(), y = now.getFullYear();
      const target = new Date((cfg.fechaNavidad || `${y}-12-25`) + 'T00:00:00');
      const diff = target - now;
      if (diff <= 0) {
        el.classList.add('done'); $('.cd-label', el).textContent = cfg.saludo || '¡Feliz Navidad!'; $('.cd', el).hidden = true; clearInterval(timer); return;
      }
      const s = Math.floor(diff / 1000), pad = (v) => String(v).padStart(2, '0');
      num('d').textContent = pad(Math.floor(s / 86400)); num('h').textContent = pad(Math.floor((s % 86400) / 3600));
      num('m').textContent = pad(Math.floor((s % 3600) / 60)); num('s').textContent = pad(s % 60);
    };
    tick(); timer = setInterval(tick, 1000);
  }

  /* ---------- Activar / desactivar ---------- */
  function set(v) {
    on = v; root.classList.toggle('xmas', v); save(v);
    const b = $('#xmasBtn'); if (b) b.setAttribute('aria-pressed', v);
    v ? startSnow() : stopSnow();
  }

  function init(C) {
    cfg = C.navidad;
    if (!isActive(cfg)) { root.classList.remove('xmas'); const b = $('#xmasBtn'); if (b) b.remove(); return; }

    buildGarland();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildGarland, 200); });
    countdown();

    // Luces: tocar una la hace parpadear rápido
    document.addEventListener('click', (e) => {
      const b = e.target.closest('.bulb');
      if (b) { b.classList.add('fast'); burstAt(b, 6); setTimeout(() => b.classList.remove('fast'), 1600); return; }
      // Adornos: se balancean
      const o = e.target.closest('.orn');
      if (o) { o.classList.remove('swing'); void o.offsetWidth; o.classList.add('swing'); burstAt(o.querySelector('.ball'), 14); o.addEventListener('animationend', () => o.classList.remove('swing'), { once: true }); return; }
      // Regalos: se abren
      const gift = e.target.closest('.gift');
      if (gift && !e.target.closest('a')) toggleGift(gift);
    });
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.gift')) { e.preventDefault(); toggleGift(e.target); }
    });
    // Chispas en cualquier toque (sin molestar a los controles de texto)
    document.addEventListener('pointerdown', (e) => {
      if (!on || e.target.closest('.bulb,.orn,input,textarea,dialog')) return;
      burst(e.clientX, e.clientY, 8);
    }, { passive: true });
    // Estela de estrellitas con el mouse
    if (fine && !reduce) {
      let last = 0;
      addEventListener('pointermove', (e) => {
        if (!on) return; const t = performance.now(); if (t - last < 70) return; last = t;
        const el = document.createElement('i'); el.className = 'spark trail';
        el.style.cssText = `--x:${e.clientX - 5}px;--y:${e.clientY - 5}px;--dx:${(Math.random() - .5) * 20}px;--dy:${14 + Math.random() * 18}px;--c:${COLORS[(Math.random() * 3) | 0 ? 1 : 4]}`;
        document.body.appendChild(el); setTimeout(() => el.remove(), 950);
      }, { passive: true });
    }

    const btn = $('#xmasBtn'); if (btn) btn.addEventListener('click', () => { set(!on); if (on) burstAt(btn, 12); });
    const s = saved(); set(s === null ? true : s === '1');
  }

  function toggleGift(g) {
    const open = !g.classList.contains('open');
    $$('.gift.open').forEach((x) => { if (x !== g) { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); } });
    g.classList.toggle('open', open); g.setAttribute('aria-expanded', open);
    if (open) { const r = g.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, 16); }
  }

  window.VDXmas = { init };
})();
