/* Vida Divina · sitio de catálogo (solo vista, sin usuarios, sin guardar datos).
   Todo el contenido sale de data/content.json */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Enlaces seguros: solo http(s), rutas del mismo sitio o "//"; bloquea javascript:, data:, etc.
  const safeUrl = (u) => {
    const raw = String(u ?? '').trim(), s = raw.replace(/[\u0000-\u0020\u007f]+/g, '');
    if (!s) return '';
    if (/^https?:\/\//i.test(s) || s.startsWith('//')) return raw;
    return /^[a-z][a-z0-9+.-]*:/i.test(s) ? '' : raw;
  };
  const url = (u) => esc(safeUrl(u));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  /* ---------- Iconos ---------- */
  const I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 22a10 10 0 0 1-5.1-1.4l-.4-.2-3.700 1 1-3.600-.2-.4A10 10 0 1 1 12 22zm5.500-7.500c-.3-.2-1.800-.9-2.100-1s-.5-.2-.7.200-.8 1-.9 1.200-.3.200-.6.100a8.200 8.200 0 0 1-4.100-3.600c-.3-.5.300-.5.900-1.600.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.400 3.800 3.800 0 0 0-1.200 2.800 6.600 6.600 0 0 0 1.400 3.500c.2.200 2.400 3.700 5.800 5.100 2.100.9 2.900 1 3.900.8.600-.1 1.800-.7 2-1.400s.3-1.300.2-1.400-.3-.2-.6-.4z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.500" y="2.500" width="19" height="19" rx="5.500"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.600" cy="6.400" r="1" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.600 6.800a5.600 5.600 0 0 1-3.400-3.600V3h-3.300v12.700a2.700 2.700 0 1 1-2.700-2.700c.3 0 .5 0 .8.100V9.700a6 6 0 1 0 5.200 5.900V9.300a8.800 8.800 0 0 0 5.100 1.600V7.600a5.700 5.700 0 0 1-1.700-.8z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.500 22v-8.300h2.800l.5-3.300h-3.300V8.300c0-1 .4-1.700 1.800-1.700h1.600V3.700a20 20 0 0 0-2.500-.2c-2.500 0-4.200 1.500-4.200 4.300v2.600H7.400v3.300h2.800V22z"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="currentColor"><path d="M21 13.500A9 9 0 0 1 10.500 3a9 9 0 1 0 10.500 10.500z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.500v15a1 1 0 0 0 1.500.9l12-7.500a1 1 0 0 0 0-1.800l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.200-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.200 6.500L21 11l-6.800 2.500L12 20l-2.200-6.500L3 11l6.800-2.500z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.800 7L4 20l1.200-4.400A8 8 0 1 1 21 12z"/></svg>',
    tree: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l1.800 3.700 4 .6-2.900 2.800.7 4L12 10.200 8.400 12.100l.7-4L6.200 5.300l4-.6z" fill="#f4c542"/><path d="M12 8l5 6h-2.500l4 5H15l3 4H6l3-4H5.500l4-5H7z"/><rect x="10.500" y="20" width="3" height="3" rx=".6" fill="#8a5a2b"/></svg>'
  };
  const HAT = '<svg class="hat" viewBox="0 0 40 30" aria-hidden="true"><path d="M4 25Q7 6 25 3Q31 3 33 9Q35 17 36 25Z" fill="#d62839"/><rect x="1" y="22" width="38" height="8" rx="4" fill="#fff"/><circle cx="33" cy="7" r="4.600" fill="#fff"/></svg>';
  const BOW = '<svg class="bow" viewBox="0 0 84 50" aria-hidden="true"><path d="M42 30C30 6 6 2 4 14c-2 14 22 18 38 16zM42 30C54 6 78 2 80 14c2 14-22 18-38 16z" fill="#f4c542" stroke="#b8862b" stroke-width="2"/><path d="M42 30L26 48M42 30l16 18" stroke="#f4c542" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="28" r="8" fill="#e8b52e" stroke="#b8862b" stroke-width="2"/></svg>';

  /* ---------- Ilustración de producto (se usa si no hay foto) ---------- */
  let uid = 0;
  function art(p) {
    const id = 'g' + (++uid), c1 = esc(p.color1 || '#7a1230'), c2 = esc(p.color2 || '#e0708f'), t = esc(p.etiqueta || p.nombre);
    const defs = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#b8862b"/><stop offset=".5" stop-color="#f0d08a"/><stop offset="1" stop-color="#b8862b"/></linearGradient></defs>`;
    const shadow = '<ellipse cx="100" cy="226" rx="64" ry="9" fill="rgba(0,0,0,.16)"/>';
    const label = (y, h = 84) => `<rect x="56" y="${y}" width="88" height="${h}" rx="10" fill="#fbf6ee"/><text x="100" y="${y + h / 2 - 2}" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="19" fill="${c1}">${t}</text><text x="100" y="${y + h / 2 + 16}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="7" letter-spacing="2.500" fill="#b8862b">VIDA DIVINA</text>`;
    const shine = (x, y, w, h, r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="rgba(255,255,255,.2)"/>`;
    let body;
    switch (p.tipo) {
      case 'botella':
        body = `${shadow}<rect x="84" y="14" width="32" height="22" rx="6" fill="url(#${id}g)"/><path d="M88 36h24v20c0 8 22 14 22 36v114a14 14 0 0 1-14 14H80a14 14 0 0 1-14-14V92c0-22 22-28 22-36z" fill="url(#${id})"/>${shine(72, 90, 22, 120, 11)}${label(110, 76)}`; break;
      case 'taza':
        body = `${shadow}<path d="M40 100h110v62a46 46 0 0 1-46 46h-18a46 46 0 0 1-46-46z" fill="url(#${id})"/><path d="M150 118h12a22 22 0 0 1 0 44h-16" fill="none" stroke="url(#${id})" stroke-width="12" stroke-linecap="round"/><ellipse cx="95" cy="100" rx="55" ry="10" fill="${c1}"/><ellipse cx="95" cy="100" rx="46" ry="6.500" fill="#2b1209"/>${shine(48, 112, 16, 70, 8)}<g fill="none" stroke="rgba(160,120,120,.55)" stroke-width="5" stroke-linecap="round"><path d="M76 82c-10-12 10-20 0-34"/><path d="M98 84c-10-12 10-20 0-38"/><path d="M120 82c-10-12 10-20 0-34"/></g><text x="95" y="170" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="20" fill="#fbf6ee">${t}</text>`; break;
      case 'sobre':
        body = `${shadow}<g transform="rotate(-8 100 120)"><rect x="54" y="26" width="92" height="188" rx="8" fill="url(#${id})"/><path d="M54 40h92M54 200h92" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-dasharray="4 4"/>${shine(60, 46, 18, 140, 9)}<rect x="62" y="76" width="76" height="86" rx="10" fill="#fbf6ee"/><text x="100" y="116" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="19" fill="${c1}">${t}</text><text x="100" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="7" letter-spacing="2.500" fill="#b8862b">VIDA DIVINA</text></g>`; break;
      case 'caja':
        body = `${shadow}<path d="M36 70l64-26 64 26v132l-64 24-64-24z" fill="url(#${id})"/><path d="M36 70l64 24 64-24-64-26z" fill="rgba(255,255,255,.28)"/><path d="M100 94v132" stroke="rgba(0,0,0,.18)" stroke-width="2"/><rect x="52" y="120" width="96" height="70" rx="8" fill="#fbf6ee" transform="skewY(4)"/><text x="100" y="158" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="19" fill="${c1}" transform="skewY(4)">${t}</text>`; break;
      case 'gotero':
        body = `${shadow}<path d="M84 24a16 16 0 0 1 32 0v36H84z" fill="#2b0f18"/><rect x="78" y="58" width="44" height="22" rx="5" fill="url(#${id}g)"/><path d="M70 80h60l8 22v100a22 22 0 0 1-22 22H84a22 22 0 0 1-22-22V102z" fill="url(#${id})"/>${shine(70, 100, 16, 100, 8)}${label(122, 66)}`; break;
      case 'crema':
        body = `${shadow}<rect x="36" y="112" width="128" height="30" rx="11" fill="url(#${id}g)"/><rect x="30" y="138" width="140" height="78" rx="18" fill="url(#${id})"/>${shine(36, 146, 20, 62, 10)}<rect x="52" y="160" width="96" height="40" rx="8" fill="#fbf6ee"/><text x="100" y="185" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="17" fill="${c1}">${t}</text>`; break;
      case 'jabon':
        body = `${shadow}<rect x="36" y="104" width="128" height="104" rx="30" fill="url(#${id})" transform="rotate(-6 100 156)"/><rect x="48" y="116" width="104" height="80" rx="22" fill="rgba(255,255,255,.18)" transform="rotate(-6 100 156)"/><text x="100" y="162" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="21" fill="#fbf6ee" transform="rotate(-6 100 156)">${t}</text>`; break;
      case 'tubo':
        body = `${shadow}<rect x="78" y="16" width="44" height="30" rx="8" fill="url(#${id}g)"/><path d="M70 44h60l10 150H60z" fill="url(#${id})"/><rect x="56" y="190" width="88" height="14" rx="3" fill="rgba(0,0,0,.25)"/>${shine(74, 56, 14, 120, 7)}<rect x="74" y="96" width="52" height="64" rx="8" fill="#fbf6ee"/><text x="100" y="132" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="700" font-size="13" fill="${c1}">${t}</text>`; break;
      default: // bote
        body = `${shadow}<rect x="50" y="36" width="100" height="26" rx="8" fill="url(#${id}g)"/><rect x="42" y="58" width="116" height="158" rx="20" fill="url(#${id})"/>${shine(48, 70, 24, 134, 12)}${label(100, 90)}`;
    }
    return `<svg viewBox="0 0 200 240" role="img" aria-label="${esc(p.nombre)}">${defs}${body}</svg>`;
  }

  /* ---------- Utilidades de contenido ---------- */
  let C, WA;
  const waLink = (text) => `https://wa.me/${String(C.sitio.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(text || '')}`;
  const initial = (s) => (s || '?').trim().charAt(0).toUpperCase();
  const stars = (n) => '★'.repeat(Math.max(0, Math.min(5, n | 0))) + '☆'.repeat(5 - Math.max(0, Math.min(5, n | 0)));

  function embed(url) {
    if (!url) return '';
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (yt) return `<div class="m-video"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video"></iframe></div>`;
    const tk = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
    if (tk) return `<div class="m-video tall"><iframe src="https://www.tiktok.com/embed/v2/${tk[1]}" allow="autoplay; encrypted-media" allowfullscreen title="Video"></iframe></div>`;
    const ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]+)/);
    if (ig) return `<div class="m-video tall ig"><iframe src="https://www.instagram.com/reel/${ig[1]}/embed" allow="autoplay; encrypted-media" allowfullscreen scrolling="no" title="Reel de Instagram"></iframe></div>`;
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return `<div class="m-video"><video src="${esc(safeUrl(url))}" controls controlsList="nodownload noremoteplayback" disablePictureInPicture autoplay playsinline></video></div>`;
    if (!/^https:\/\//i.test(safeUrl(url))) return '';
    return `<div class="m-video"><iframe src="${esc(safeUrl(url))}" allow="autoplay; encrypted-media" allowfullscreen title="Video"></iframe></div>`;
  }

  /* ---------- Render ---------- */
  // Regalos: se muestran solo si "regalos.activo" no es false en content.json
  const giftsOn = () => !!(C.regalos && C.regalos.activo !== false);
  function render() {
    const s = C.sitio, h = C.hero;
    document.title = s.titulo || document.title;
    const dm = $('meta[name="description"]'); if (dm && s.descripcion) dm.content = s.descripcion;

    const sections = [
      ['inicio', 'Inicio'], ['conoce', 'Maribel'], ['productos', 'Productos'], ...(giftsOn() ? [['regalos', 'Regalos']] : []),
      ['videos', 'Videos'], ['testimonios', 'Testimonios'], ['como', 'Ayuda'], ['contacto', 'Contacto']
    ];
    const socials = (cls = '') => `<div class="socials ${cls}">
      ${s.instagram ? `<a href="${url(s.instagram)}" target="_blank" rel="noopener">${I.ig} Instagram</a>` : ''}
      ${s.tiktok ? `<a href="${url(s.tiktok)}" target="_blank" rel="noopener">${I.tt} TikTok</a>` : ''}
      ${s.facebook ? `<a href="${url(s.facebook)}" target="_blank" rel="noopener">${I.fb} Facebook</a>` : ''}
    </div>`;

    $('#nav').innerHTML = `<div class="wrap">
      <a class="logo" href="#inicio" aria-label="${esc(s.marca)}"><span class="logo-mark">${HAT}<img src="img/logo.png" alt="" width="42" height="42"></span><span>${esc(s.nombre)}<small>${esc(s.marca)}</small></span></a>
      <nav class="menu" aria-label="Principal">${sections.map(([id, t]) => `<a href="#${id}" data-spy="${id}">${t}</a>`).join('')}</nav>
      <div class="nav-actions">
        ${C.navidad && C.navidad.activo ? `<button class="icon-btn xmas-btn" id="xmasBtn" aria-pressed="true" aria-label="Activar o quitar efectos navideños" title="Efectos navideños">${I.tree}</button>` : ''}
        <button class="icon-btn theme-btn" id="themeBtn" aria-label="Cambiar entre modo claro y oscuro" title="Modo claro / oscuro">${I.sun}${I.moon}</button>
        <a class="btn btn-wa btn-sm" href="${waLink(s.mensajeGeneral)}" target="_blank" rel="noopener">${I.wa}Escríbeme</a>
        <button class="icon-btn burger" id="burger" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>
      </div></div>`;

    $('#drawer').innerHTML = sections.map(([id, t], i) => `<a class="dl" style="--i:${i}" href="#${id}">${t}</a>`).join('') +
      `<a class="btn btn-wa drawer-cta" href="${waLink(s.mensajeGeneral)}" target="_blank" rel="noopener">${I.wa}Escribir por WhatsApp</a>${socials('drawer-cta')}`;

    const wf = $('#waFloat'); wf.href = waLink(s.mensajeGeneral); wf.innerHTML = I.wa;
    $('#toTop').innerHTML = I.up;
    document.getElementById('socialFab')?.remove();
    if (s.instagram || s.tiktok) {
      const fab = document.createElement('div'); fab.className = 'fab-social'; fab.id = 'socialFab';
      fab.innerHTML = (s.tiktok ? `<a class="fab tt" href="${url(s.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok de Maribel" data-tip="TikTok">${I.tt}</a>` : '') +
        (s.instagram ? `<a class="fab ig" href="${url(s.instagram)}" target="_blank" rel="noopener" aria-label="Instagram de Maribel" data-tip="Instagram">${I.ig}</a>` : '');
      document.body.appendChild(fab);
    }

    // HERO
    const feat = C.productos.filter((p) => p.destacado).concat(C.productos.filter((p) => !p.destacado)).slice(0, 3);
    const petals = Array.from({ length: 16 }, (_, i) => {
      const sz = 10 + Math.random() * 16, left = Math.random() * 100, d = 12 + Math.random() * 14, dl = -Math.random() * 20, x = (Math.random() - .5) * 160;
      const col = ['var(--rose)', 'var(--gold-2)', 'var(--wine)'][i % 3];
      return `<i class="petal" style="--s:${sz}px;left:${left}%;--d:${d}s;--dl:${dl}s;--x:${x}px;--c:${col}"></i>`;
    }).join('');
    const productos = C.productos;
    const statVal = (st) => (st.auto === 'productos' ? C.productos.length : st.auto === 'categorias' ? (C.categorias || []).length : st.valor);
    const statsHtml = h.stats.map((st) => `<div class="stat"><strong><span data-count="${esc(statVal(st))}">0</span>${esc(st.sufijo)}</strong><span>${esc(st.texto)}</span></div>`).join('');

    CATS = (C.categorias && C.categorias.length ? C.categorias : [...new Set(productos.map((p) => p.categoria).filter(Boolean))].map((n) => ({ nombre: n, titulo: n, texto: '', tema: 'esencial', emoji: 'star' })));
    const sb = C.sobre, vd = C.videos, ts = C.testimonios, ps = C.pasos, fq = C.faq, ct = C.contacto;

    $('#app').innerHTML = `
    <section class="hero" id="inicio">
      <div class="blob b1"></div><div class="blob b2"></div><div class="petals">${petals}</div>
      <div class="garland xmas-only" id="garland" aria-hidden="true"></div>
      <div class="ornaments xmas-only">${[['3%',74,'#c8102e','#ff6b81','-1s'],['49%',52,'#1f6b4a','#5fd39a','-2.500s'],['94%',96,'#b8862b','#f4d98a','-.5s']].map((o,i)=>`<button class="orn o${i + 1}" style="left:${o[0]};--len:${o[1]}px;--c1:${o[2]};--c2:${o[3]};--dl:${o[4]}" aria-label="Adorno navideño"><i class="str"></i><i class="cap"></i><i class="ball"></i></button>`).join('')}</div>
      <div class="wrap">
        <div>
          <a class="xmas-pill xmas-only" id="countdown" href="${waLink(s.mensajeNavidad || s.mensajeGeneral)}" target="_blank" rel="noopener"><span class="tree">${I.tree}</span><span class="cd-label">Faltan para Navidad</span><span class="cd"><b data-u="d">00</b><small>d</small><b data-u="h">00</b><small>h</small><b data-u="m">00</b><small>m</small><b data-u="s">00</b><small>s</small></span></a>
          <span class="eyebrow hero-eyebrow">${esc(h.etiqueta)}</span>
          <h1><span class="line"><span>${esc(h.titulo)}</span></span><span class="line"><span><em class="grad-text">${esc(h.resaltado)}</em></span></span></h1>
          <p class="hero-text">${esc(h.texto)} <strong class="rotator" aria-live="off"><span id="rot">${esc(h.palabras[0])}</span></strong></p>
          <div class="hero-cta">
            <a class="btn btn-primary btn-shine magnetic" href="#productos">${esc(h.botonPrincipal)}</a>
            <a class="btn btn-wa magnetic" href="${waLink(s.mensajeGeneral)}" target="_blank" rel="noopener">${I.wa}${esc(h.botonSecundario)}</a>
          </div>
          <div class="stats">${statsHtml}</div>
        </div>
        <div class="hero-art" id="heroArt" aria-hidden="true">
          <div class="ring r2"></div><div class="ring"></div><div class="disc"></div><span class="xcap xmas-only"></span>
          ${feat.map((p, i) => `<div class="prod p${i + 1}${p.id === 'factor' ? ' tall' : ''}">${p.imagen ? `<img src="${url(p.imagen)}" alt="" decoding="async">` : art(p)}</div>`).join('')}
          <span class="chip c1"><i></i>${esc(h.chips[0] || '')}</span>
          <span class="chip c2"><i></i>${esc(h.chips[1] || '')}</span>
        </div>
      </div>
      <span class="scroll-hint" aria-hidden="true"></span>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">${[...C.marquee, ...C.marquee, ...C.marquee, ...C.marquee].map((m) => `<span>${esc(m)}</span>`).join('')}</div></div>

    <section class="about" id="conoce">
      <div class="wrap">
        <div class="about-visual rv l"><div class="outline"></div>
          <div class="frame">${C.maribel && C.maribel.foto ? `<img src="${url(C.maribel.foto)}" alt="${esc(C.maribel.alt || s.nombre)}" style="object-position:${esc(C.maribel.posicion || '50% 22%')}" loading="eager" decoding="async">` : `<span class="mono">${initial(s.nombre)}</span>`}</div>
          <div class="badge"><small>Vida Divina</small><b>Con amor</b></div>
        </div>
        <div class="rv r">
          <span class="eyebrow">${esc(sb.etiqueta)}</span>
          <h2>${esc(sb.titulo)}</h2>
          ${sb.textos.map((t) => `<p class="lead">${esc(t)}</p>`).join('')}
          <div class="points">${sb.puntos.map((pt, i) => `<div class="point rv" style="--d:${i}"><span class="ico">${(Object.prototype.hasOwnProperty.call(I, pt.icono) && I[pt.icono]) || I.spark}</span><div><h3>${esc(pt.titulo)}</h3><p>${esc(pt.texto)}</p></div></div>`).join('')}</div>
        </div>
      </div>
    </section>

    ${C.galeria && C.galeria.fotos && C.galeria.fotos.length ? `<section class="gallery" id="galeria"><div class="wrap">
      <div class="sec-head rv"><span class="eyebrow">${esc(C.galeria.etiqueta)}</span><h2>${esc(C.galeria.titulo)}</h2><p>${esc(C.galeria.texto)}</p></div>
      <div class="bento">${C.galeria.fotos.slice(0, 5).map((f, i) => `<button class="shot s${i + 1} rv z" style="--d:${i};--pos:${esc(f.pos || '50% 30%')}" data-photo="${i}" aria-label="Ver foto: ${esc(f.titulo)}"><img src="${url(f.src)}" alt="${esc(f.alt || f.titulo)}" loading="lazy" decoding="async"><span class="cap"><b>${esc(f.titulo)}</b><small>${esc(f.texto)}</small></span></button>`).join('')}</div>
    </div></section>` : ''}

    ${brindisHtml()}

    <section class="products" id="productos">
      <div class="snow-edge xmas-only"></div>
      <div class="wrap">
        <div class="sec-head rv"><span class="eyebrow">Catálogo</span><h2>Nuestros productos</h2><p>Desliza cada categoría para ver más, o toca «Ver todos». Para pedir, te atiendo directo por WhatsApp.</p></div>
        <div class="chips-row rv" id="filters" role="navigation" aria-label="Categorías">${CATS.map((c) => `<button class="filter" data-jump="${esc(c.nombre)}"><span class="fi">${catIcon(c.emoji)}</span>${esc(c.nombre)}</button>`).join('')}</div>
        <div id="cats"></div>
      </div>
    </section>

    ${giftsOn() ? `<section class="gifts" id="regalos"><div class="wrap">
      <div class="sec-head center rv"><span class="eyebrow">${esc(C.regalos.etiqueta)}</span><h2>${esc(C.regalos.titulo)}</h2><p>${esc(C.regalos.texto)}</p></div>
      <div class="gift-grid">${C.regalos.lista.map((g, i) => `<article class="gift rv" style="--d:${i};--gc:${esc(g.color || '#c8102e')}" tabindex="0" role="button" aria-expanded="false" aria-label="Abrir regalo ${esc(g.titulo)}">
        <div class="gift-lid"><span class="rib"></span>${BOW}</div>
        <div class="gift-body"><h3>${esc(g.titulo)}</h3><p>${esc(g.texto)}</p>
          <div class="gift-items"><div><ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul><a class="btn btn-wa btn-sm" href="${waLink(g.mensaje)}" target="_blank" rel="noopener">${I.wa}Pedir este regalo</a></div></div>
          <span class="gift-hint">Toca para abrir</span></div></article>`).join('')}</div>
    </div></section>` : ''}

    <section id="videos">
      <div class="wrap">
        <div class="sec-head rv"><span class="eyebrow">${esc(vd.etiqueta)}</span><h2>${esc(vd.titulo)}</h2>${vd.lista.length ? '' : `<p>Mira videos, novedades y resultados en mis redes sociales.</p>`}</div>
        <div class="video-grid">
          ${vd.lista.map((v, i) => `<button class="vcard p-${platOf(v.url)} rv z" style="--d:${i}" data-video="${esc(v.url)}" aria-label="Ver video ${esc(v.titulo)}">${v.portada ? `<img src="${url(v.portada)}" alt="" loading="lazy">` : ''}<span class="plat-logo">${platOf(v.url) === 'tt' ? I.tt : platOf(v.url) === 'ig' ? I.ig : ''}</span><span class="play">${I.play}</span><h3>${esc(v.titulo)}</h3><small>${platOf(v.url) === 'tt' ? 'TikTok' : platOf(v.url) === 'ig' ? 'Instagram' : 'Video'}</small></button>`).join('')}
          ${s.tiktok ? `<a class="vcard social-card rv z" href="${url(s.tiktok)}" target="_blank" rel="noopener"><span class="gold-text" style="width:42px;height:42px;display:block;color:var(--wine)">${I.tt}</span><h3>Más videos en TikTok</h3><p>Productos en acción, tips y novedades cada semana.</p></a>` : ''}
          ${s.instagram ? `<a class="vcard social-card rv z" style="--d:1" href="${url(s.instagram)}" target="_blank" rel="noopener"><span style="width:42px;height:42px;display:block;color:var(--wine)">${I.ig}</span><h3>Síguenos en Instagram</h3><p>Fotos, historias y testimonios de la comunidad.</p></a>` : ''}
        </div>
      </div>
    </section>

    <section class="testi" id="testimonios">
      <div class="snow-edge xmas-only"></div>
      <div class="wrap">
        <div class="sec-head rv"><span class="eyebrow">${esc(ts.etiqueta)}</span><h2>${esc(ts.titulo)}</h2><p>${esc(ts.texto)}</p></div>
        <div class="carousel rv${ts.lista.length < 2 ? ' solo' : ''}">
          <div class="track" id="track">${ts.lista.map((t) => `<article class="tcard">${t.ejemplo ? '<span class="demo-badge">Ejemplo</span>' : ''}${t.video ? `<button class="tphoto vid" data-video="${esc(t.video)}" aria-label="Ver el video del testimonio">${t.imagen ? `<img src="${url(t.imagen)}" alt="" loading="lazy">` : ''}<span class="play">${I.play}</span></button>` : `<div class="tphoto">${t.imagen ? `<img src="${url(t.imagen)}" alt="Foto de ${esc(t.nombre)}" loading="lazy">` : ''}</div>`}<div class="tbody">${t.estrellas ? `<div class="stars" aria-label="${Math.max(0, Math.min(5, t.estrellas | 0))} de 5 estrellas">${stars(t.estrellas)}</div>` : ''}<q>${esc(t.texto)}</q><div class="who"><span class="avatar">${t.foto ? `<img src="${url(t.foto)}" alt="" loading="lazy">` : initial(t.nombre)}</span><div><b>${esc(t.nombre)}</b>${t.ciudad ? `<small>${esc(t.ciudad)}</small>` : ''}</div></div>${t.video ? `<button class="btn btn-ghost btn-sm" style="color:inherit;border-color:rgba(255,255,255,.4)" data-video="${esc(t.video)}">${I.play.replace('<svg', '<svg style="width:16px;height:16px"')}Ver video</button>` : ''}</div></article>`).join('')}</div>
          <div class="car-ctrl"><div class="dots" id="dots"></div><div class="arrows"><button id="prev" aria-label="Anterior">${I.left}</button><button id="next" aria-label="Siguiente">${I.right}</button></div></div>
        </div>
      </div>
    </section>

    <section class="steps-sec" id="como">
      <div class="wrap">
        <div class="sec-head center rv"><span class="eyebrow">${esc(ps.etiqueta)}</span><h2>${esc(ps.titulo)}</h2></div>
        <div class="steps">${ps.lista.map((st, i) => `<div class="step rv" style="--d:${i}"><h3>${esc(st.titulo)}</h3><p>${esc(st.texto)}</p></div>`).join('')}</div>
      </div>
    </section>

    <section class="faq" id="ayuda">
      <div class="wrap">
        <div class="sec-head rv"><span class="eyebrow">${esc(fq.etiqueta)}</span><h2>${esc(fq.titulo)}</h2></div>
        <div>${fq.lista.map((q, i) => `<div class="qa rv" style="--d:${i}"><button aria-expanded="false"><span>${esc(q.p)}</span><span class="plus">${I.plus}</span></button><div class="ans"><div><p>${esc(q.r)}</p></div></div></div>`).join('')}</div>
      </div>
    </section>

    <section class="contact" id="contacto">
      <div class="wrap"><div class="box rv z">
        ${C.maribel && C.maribel.foto ? `<img class="avatar-xl" src="${url(C.maribel.foto)}" alt="${esc(s.nombre)}" style="object-position:${esc(C.maribel.posicion || '50% 22%')}" loading="lazy">` : ''}
        <span class="eyebrow">${esc(ct.etiqueta)}</span><h2>${esc(ct.titulo)}</h2><p>${esc(ct.texto)}</p>
        <a class="btn btn-wa btn-shine magnetic" href="${waLink(s.mensajeGeneral)}" target="_blank" rel="noopener">${I.wa}Escribir por WhatsApp</a>
        <span class="wa-number">${esc(s.whatsappMostrar)}</span>
        ${socials()}
        <div class="qr-card">
          <img src="img/qr/qr-maribel-vidadivina.png" alt="Código QR para abrir esta página" width="132" height="132" loading="lazy">
          <div class="qr-txt"><b>Escanea y comparte</b><small>Abre el catálogo desde el celular apuntando la cámara al código.</small>
            <div class="qr-btns"><a class="btn btn-sm btn-light" href="img/qr/qr-poster-maribel.jpg" download="QR-Vida-Divina-Maribel-Albarracin.jpg">Descargar QR</a><button class="btn btn-sm btn-light" type="button" data-share>Compartir enlace</button></div></div>
        </div>
      </div></div>
    </section>

    <footer class="footer"><div class="wrap">
      <p class="xmas-greet xmas-only">${I.tree}<span>${esc((C.navidad && C.navidad.mensajeFinal) || '')}</span></p>
      <a class="logo" href="#inicio"><span class="logo-mark">${HAT}<img src="img/logo.png" alt="" width="42" height="42"></span><span>${esc(s.nombre)}</span></a>
      <p>${esc(s.aviso)}</p>
      <p class="copy">© ${new Date().getFullYear()} ${esc(s.nombre)} · Esta página no pide registro ni guarda datos personales.</p>
    </div></footer>`;

    renderCats(); bindCats();
  }

  let CATS = [];
  const CAT_ICONS = {
    leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19c3-5 6-8 10-10"/>',
    cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 3c-1 1.500 1 2 0 4M12 3c-1 1.500 1 2 0 4"/>',
    drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>',
    mush: '<path d="M3 12a9 8 0 0 1 18 0H3z"/><path d="M10 12v6a2 2 0 0 0 4 0v-6"/><circle cx="8" cy="9" r=".8"/><circle cx="14" cy="7.500" r=".8"/>',
    hex: '<path d="M12 3l7 4v8l-7 4-7-4V7l7-4z"/><path d="M12 8v4l3 2"/>',
    spark: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3z"/><path d="M18 16l.8 2.200L21 19l-2.200.8L18 22l-.8-2.200L15 19l2.200-.8L18 16z"/>',
    star: '<path d="M12 3l2.600 5.600 6 .8-4.400 4.200 1.100 6-5.300-2.900-5.300 2.900 1.100-6L3.400 9.400l6-.8L12 3z"/>'
  };
  const catIcon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAT_ICONS[k] || CAT_ICONS.star}</svg>`;

  function cardHtml(p, i) {
    return `<article class="card tilt" style="--i:${Math.min(i, 10)}" tabindex="0" role="button" aria-label="Ver ${esc(p.nombre)}" data-id="${esc(p.id)}">
      <div class="card-art"><span class="tag">${esc(p.etiqueta || p.categoria)}</span>${p.destacado ? '<span class="tag star">★ Favorito</span>' : ''}${p.imagen ? `<img src="${url(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy">` : art(p)}</div>
      <div class="card-body"><h3>${esc(p.nombre)}</h3><p>${esc(p.resumen)}</p>
        <span class="price${p.precio ? '' : ' ask'}">${p.precio ? esc(p.precio) : 'Precio por WhatsApp'}</span>
        <div class="card-actions"><button class="btn btn-ghost btn-sm" data-open="${esc(p.id)}">Ver detalle</button>
        <a class="btn btn-wa btn-sm" href="${waLink(`Hola Maribel, me interesa ${p.nombre}. ¿Me das más información?`)}" target="_blank" rel="noopener">${I.wa}Pedir</a></div></div>
    </article>`;
  }

  function renderCats() {
    $('#cats').innerHTML = CATS.map((c) => {
      const list = C.productos.filter((p) => p.categoria === c.nombre); if (!list.length) return '';
      const many = list.length > 3, solo = list.length === 1;
      return `<section class="cat t-${esc(c.tema || 'esencial')}${solo ? ' solo' : ''}" id="cat-${esc(slug(c.nombre))}" data-cat="${esc(c.nombre)}">
        <header class="cat-head">
          <span class="cat-ico">${catIcon(c.emoji)}</span>
          <div class="cat-tt"><h3>${esc(c.titulo || c.nombre)}</h3>${c.texto ? `<p>${esc(c.texto)}</p>` : ''}</div>
          <div class="cat-tools"><span class="cat-count">${list.length} ${list.length === 1 ? 'producto' : 'productos'}</span>
            ${many ? `<button class="car-btn" data-dir="-1" aria-label="Anterior">${I.left}</button><button class="car-btn" data-dir="1" aria-label="Siguiente">${I.right}</button><button class="cat-all" data-all aria-expanded="false">Ver todos</button>` : ''}</div>
        </header>
        <div class="track" tabindex="-1">${list.map((p, i) => cardHtml(p, i)).join('')}</div>
      </section>`;
    }).join('');
  }
  const slug = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function bindCats() {
    $$('.cat').forEach((cat) => {
      const tr = $('.track', cat), prev = $('[data-dir="-1"]', cat), next = $('[data-dir="1"]', cat);
      if (!prev) return;
      const upd = () => {
        const open = cat.classList.contains('open');
        prev.disabled = open || tr.scrollLeft < 8; next.disabled = open || tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 8;
      };
      const step = () => { const c = $('.card', tr); return c ? c.offsetWidth + parseFloat(getComputedStyle(tr).columnGap || 16) : tr.clientWidth; };
      prev.onclick = () => tr.scrollBy({ left: -step() * (innerWidth > 960 ? 3 : 1), behavior: 'smooth' });
      next.onclick = () => tr.scrollBy({ left: step() * (innerWidth > 960 ? 3 : 1), behavior: 'smooth' });
      tr.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
      const all = $('[data-all]', cat);
      all.onclick = () => {
        const open = cat.classList.toggle('open'); all.textContent = open ? 'Ver menos' : 'Ver todos'; all.setAttribute('aria-expanded', open);
        tr.scrollTo({ left: 0 }); upd(); if (!open) cat.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      };
    });
    bindTilt();
  }

  /* ---------- Navidad con TeDivina ---------- */
  function wreathSvg() {
    let leaves = '', berries = '';
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, r = 150 + (i % 2 ? 6 : -6), x = 200 + Math.cos(a) * r, y = 200 + Math.sin(a) * r, deg = a * 180 / Math.PI + 90 + (i % 2 ? 28 : -28);
      leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="22" fill="${['#1f6b4a', '#2f8f5f', '#175239', '#4aa56f'][i % 4]}" transform="rotate(${deg.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + .3, x = 200 + Math.cos(a) * 152, y = 200 + Math.sin(a) * 152;
      berries += [[0, 0], [9, 5], [-7, 8]].map(([dx, dy]) => `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="6.500" fill="#d62839"/><circle cx="${(x + dx - 2).toFixed(1)}" cy="${(y + dy - 2).toFixed(1)}" r="1.800" fill="#ff9aa5"/>`).join('');
    }
    const bow = '<g transform="translate(200 352)"><path d="M0 0C-40-34-70-12-52 12 -36 28-12 14 0 0z" fill="#c8102e"/><path d="M0 0C40-34 70-12 52 12 36 28 12 14 0 0z" fill="#e0243f"/><path d="M-4 6L-26 44 -10 40 -2 52 4 8z" fill="#a50d25"/><path d="M4 6L26 44 10 40 2 52-4 8z" fill="#b40f28"/><circle r="10" fill="#f0d08a"/></g>';
    return `<svg class="wreath-svg" viewBox="0 0 400 400" aria-hidden="true">${leaves}${berries}${bow}</svg>`;
  }
  /* ---------- Año nuevo: reloj de las 12 con las 12 uvas ---------- */
  const seasonOn = (c) => !!(c && c.activo && !(c.ocultarDespues && new Date() > new Date(c.ocultarDespues + 'T23:59:59')));
  function clockSvg(year) {
    let marks = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2, x = 200 + Math.cos(a) * 140, y = 200 + Math.sin(a) * 140;
      marks += [[0, 4], [-7, -5], [7, -5], [0, -12]].map(([dx, dy]) => `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="7" fill="${i % 2 ? '#7cbf4e' : '#7b3fa0'}"/><circle cx="${(x + dx - 2.2).toFixed(1)}" cy="${(y + dy - 2.2).toFixed(1)}" r="2" fill="#ffffff" opacity=".55"/>`).join('') +
        `<path d="M${x.toFixed(1)} ${(y - 18).toFixed(1)}q4-7 10-6" stroke="#5a3a22" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }
    const ribbon = `<g transform="translate(200 374)"><path d="M-96-20H96L84 0 96 20H-96L-84 0Z" fill="#7a1230" stroke="#f0d08a" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-weight="700" font-size="26" fill="#f0d08a">¡Feliz ${year}!</text></g>`;
    return `<svg class="wreath-svg" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="gold-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8862b"/><stop offset=".5" stop-color="#f0d08a"/><stop offset="1" stop-color="#b8862b"/></linearGradient></defs>
      <circle cx="200" cy="200" r="140" fill="none" stroke="url(#gold-ring)" stroke-width="12"/><circle cx="200" cy="200" r="118" fill="rgba(255,247,239,.06)" stroke="#f0d08a" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>
      <text x="200" y="104" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="30" fill="#f0d08a">12</text>
      <g stroke="#f0d08a" stroke-linecap="round"><line x1="200" y1="200" x2="200" y2="122" stroke-width="7"/><line x1="200" y1="200" x2="200" y2="146" stroke-width="11"/></g>
      ${marks}${ribbon}</svg>`;
  }
  function brindisHtml() {
    const ny = !seasonOn(C.navidad) && seasonOn(C.anioNuevo) && C.brindisAnioNuevo;
    const b = ny ? C.brindisAnioNuevo : C.brindis; if (!b) return '';
    const p = C.productos.find((x) => x.id === b.productoId);
    const leafCols = ny ? ['#f4c542', '#e0708f', '#fffaf0'] : ['#4aa56f', '#2f8f5f', '#7fc66b'];
    const lv = Array.from({ length: 14 }, (_, i) => `<i class="tealeaf" style="left:${(Math.random() * 100).toFixed(1)}%;--s:${(12 + Math.random() * 14).toFixed(0)}px;--d:${(9 + Math.random() * 9).toFixed(1)}s;--dl:${(-Math.random() * 14).toFixed(1)}s;--x:${((Math.random() - .5) * 140).toFixed(0)}px;--c:${leafCols[i % 3]}"></i>`).join('');
    return `<section class="brindis ${ny ? 'ny-only ny-b' : 'xmas-only'}" id="brindis"><div class="leaves" aria-hidden="true">${lv}</div><div class="wrap brindis-in">
      <div class="brindis-art rv">
        <div class="wreath">${ny ? clockSvg(C.anioNuevo.anio || new Date().getFullYear() + 1) : wreathSvg()}${p && p.imagen ? `<img class="wreath-img" src="${url(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy">` : ''}</div>
        <svg class="cup" viewBox="0 0 120 110" aria-hidden="true"><path class="steam s1" d="M40 36c-8-8 8-12 0-22"/><path class="steam s2" d="M60 38c-8-8 8-12 0-24"/><path class="steam s3" d="M80 36c-8-8 8-12 0-22"/><path d="M18 48h74v14a30 30 0 0 1-30 30H48a30 30 0 0 1-30-30V48z" fill="#fff7ef"/><path d="M92 54h6a10 10 0 0 1 0 20h-9" fill="none" stroke="#fff7ef" stroke-width="7" stroke-linecap="round"/><path d="M18 52h74" stroke="${ny ? '#b02a58' : '#c8102e'}" stroke-width="5"/><ellipse cx="55" cy="100" rx="46" ry="6" fill="#00000030"/><path d="M45 68l10 10 10-10" stroke="#c8102e" stroke-width="0" fill="none"/><path d="M55 80c-12-8-14-16-7-20 4-2 7 1 7 4 0-3 3-6 7-4 7 4 5 12-7 20z" fill="${ny ? '#b02a58' : '#c8102e'}"/></svg>
      </div>
      <div class="brindis-txt rv"><span class="eyebrow">${esc(b.etiqueta)}</span><h2>${esc(b.titulo)}</h2><p>${esc(b.texto)}</p>
        <svg class="ecg" viewBox="0 0 300 40" aria-hidden="true"><path d="M0 22h70l8-8 8 22 10-34 10 28 8-8h186"/></svg>
        <ul class="brindis-pts">${(b.puntos || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="brindis-cta"><a class="btn btn-wa btn-shine" href="${waLink(b.mensaje)}" target="_blank" rel="noopener">${I.wa}${esc(b.boton)}</a>${p ? `<button class="btn btn-light" data-open="${esc(p.id)}">Ver detalle</button>` : ''}</div>
        <p class="brindis-wish">${esc(b.saludo)}</p></div></div></section>`;
  }

  /* ---------- Modal ---------- */
  const modal = () => $('#modal');
  function openModal(html, cls = '') {
    const m = modal(); m.className = 'modal ' + cls;
    m.innerHTML = `<button class="icon-btn modal-x" aria-label="Cerrar" data-close>${I.x}</button>${html}`;
    if (!m.open) m.showModal();
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { const m = modal(); if (m.open) m.close(); }
  function openProduct(id) {
    const p = C.productos.find((x) => x.id === id); if (!p) return;
    openModal(`<div class="m-body"><div class="m-art">${p.imagen ? `<img src="${url(p.imagen)}" alt="${esc(p.nombre)}">` : art(p)}</div>
      <div class="m-info"><span class="eyebrow">${esc(p.categoria)}</span><h2>${esc(p.nombre)}</h2>
      <p class="desc">${esc(p.descripcion)}</p>
      <ul>${(p.beneficios || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      ${p.uso ? `<p class="desc"><b>Modo de uso:</b> ${esc(p.uso)}</p>` : ''}
      <div class="m-meta">${p.presentacion ? `<span>${esc(p.presentacion)}</span>` : ''}<span>${p.precio ? esc(p.precio) : 'Precio por WhatsApp'}</span></div>
      ${p.video ? embed(p.video) : ''}
      <a class="btn btn-wa btn-shine" href="${waLink(`Hola Maribel, me interesa ${p.nombre}. ¿Me das más información y el precio?`)}" target="_blank" rel="noopener">${I.wa}Pedir por WhatsApp</a></div></div>`);
  }
  function openVideo(url) {
    const plat = /tiktok\.com/.test(url) ? 'TikTok' : /instagram\.com/.test(url) ? 'Instagram' : '';
    openModal(embed(url) + (plat ? `<a class="vid-out" href="${esc(safeUrl(url))}" target="_blank" rel="noopener">Abrir en ${plat}</a>` : ''), 'vid');
  }
  const platOf = (u) => (/tiktok\.com/.test(u) ? 'tt' : /instagram\.com/.test(u) ? 'ig' : 'yt');
  function openPhoto(i) {
    const fs = (C.galeria && C.galeria.fotos ? C.galeria.fotos : []).slice(0, 5); if (!fs.length) return;
    const n = (i + fs.length) % fs.length, f = fs[n];
    const html = `<figure class="lb"><img src="${url(f.src)}" alt="${esc(f.alt || f.titulo)}"><figcaption><b>${esc(f.titulo)}</b><span>${esc(f.texto)}</span></figcaption>
      <button class="lb-nav prev" data-lb="${n - 1}" aria-label="Foto anterior">${I.left}</button><button class="lb-nav next" data-lb="${n + 1}" aria-label="Foto siguiente">${I.right}</button></figure>`;
    const m = modal();
    if (m.open && m.classList.contains('lightbox')) { m.querySelector('.lb').outerHTML = html; } else openModal(html, 'lightbox');
  }
  /* ---------- Tema (claro / oscuro) ---------- */
  function setTheme(t, x, y) {
    const apply = () => {
      root.dataset.theme = t;
      const m = $('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#1a0a10' : '#fbf6ee';
      try { localStorage.setItem('vd-theme', t); } catch (e) { /* sin almacenamiento: no pasa nada */ }
    };
    if (document.startViewTransition && !reduce) {
      root.style.setProperty('--tx', x + 'px'); root.style.setProperty('--ty', y + 'px');
      document.startViewTransition(apply);
    } else apply();
  }

  /* ---------- Interacciones ---------- */
  function bind() {
    // Regalos: tocar uno lo abre y muestra qué incluye
    const toggleGift = (g) => {
      const open = !g.classList.contains('open');
      $$('.gift.open').forEach((x) => { if (x !== g) { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); } });
      g.classList.toggle('open', open); g.setAttribute('aria-expanded', open);
    };
    document.addEventListener('click', (e) => {
      const gift = e.target.closest('.gift');
      if (gift && !e.target.closest('a')) toggleGift(gift);
    });
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.gift')) { e.preventDefault(); toggleGift(e.target); }
    });

    // Splash
    const hide = () => $('#splash').classList.add('hide');
    setTimeout(hide, reduce ? 0 : 900);

    // Tema
    $('#themeBtn').addEventListener('click', (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', r.left + r.width / 2, r.top + r.height / 2);
    });

    // Menú móvil
    const burger = $('#burger'), drawer = $('#drawer');
    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open); burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open); drawer.setAttribute('aria-hidden', !open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => toggleDrawer(!drawer.classList.contains('open')));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) toggleDrawer(false); });

    // Scroll: barra, nav, volver arriba
    const nav = $('#nav'), prog = $('#progress'), top = $('#toTop');
    let ticking = false;
    const onScroll = () => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav.classList.toggle('scrolled', y > 24);
      top.classList.toggle('show', y > 700);
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

    // Scroll-spy: resalta la sección que está en pantalla (por posición, siempre coincide con el orden de la página)
    const links = $$('[data-spy]');
    const spyIds = ['inicio', 'conoce', 'galeria', 'brindis', 'productos', 'regalos', 'videos', 'testimonios', 'como', 'ayuda', 'contacto'];
    const spyMap = { galeria: 'conoce', brindis: 'productos', ayuda: 'como' };
    let spyTick = false;
    const spyUpdate = () => {
      spyTick = false;
      const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76) + innerHeight * .22;
      let cur = 'inicio';
      spyIds.forEach((id) => { const el = document.getElementById(id); if (el && el.offsetParent !== null && el.getBoundingClientRect().top <= line) cur = id; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = 'contacto';
      const key = spyMap[cur] || cur;
      links.forEach((l) => { const on = l.dataset.spy === key; l.classList.toggle('active', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', () => { if (!spyTick) { spyTick = true; requestAnimationFrame(spyUpdate); } }, { passive: true });
    addEventListener('resize', spyUpdate); spyUpdate();

    // Reveal
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
    $$('.rv').forEach((el) => io.observe(el));

    // Contadores
    const cio = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; cio.unobserve(en.target);
      const end = +en.target.dataset.count; if (reduce) { en.target.textContent = end; return; }
      const t0 = performance.now(), dur = 1400;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur); en.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    $$('[data-count]').forEach((el) => cio.observe(el));

    // Palabra rotativa
    const rot = $('#rot'), words = C.hero.palabras; let wi = 0;
    if (rot && words.length > 1 && !reduce) setInterval(() => {
      rot.classList.add('out');
      setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 450);
    }, 2400);

    // Saltar a una categoría
    $('#filters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-jump]'); if (!b) return;
      const t = document.getElementById('cat-' + slug(b.dataset.jump)); if (!t) return;
      $$('.filter').forEach((x) => x.classList.toggle('active', x === b));
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });

    // Productos / videos / modal (delegado)
    document.addEventListener('click', (e) => {
      const v = e.target.closest('[data-video]'); if (v) { e.preventDefault(); openVideo(v.dataset.video); return; }
      const sh = e.target.closest('[data-share]');
      if (sh) {
        const url = location.origin + location.pathname.replace(/index\.html$/, ''), txt = sh.textContent;
        if (navigator.share) navigator.share({ title: document.title, url }).catch(() => {});
        else (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => { sh.textContent = '¡Enlace copiado!'; setTimeout(() => (sh.textContent = txt), 2000); }).catch(() => prompt('Copia el enlace:', url));
        return;
      }
      const ph = e.target.closest('[data-photo]'); if (ph) { openPhoto(+ph.dataset.photo); return; }
      const nav = e.target.closest('[data-lb]'); if (nav) { openPhoto(+nav.dataset.lb); return; }
      if (e.target.closest('a')) { /* enlaces normales (WhatsApp) siguen su curso */ } else {
        const op = e.target.closest('[data-open]'); const card = e.target.closest('.card');
        if (op) { openProduct(op.dataset.open); return; }
        if (card) { openProduct(card.dataset.id); return; }
      }
      if (e.target.closest('[data-close]') || e.target === modal()) closeModal();
      // ripple
      const b = e.target.closest('.btn');
      if (b && !reduce) {
        const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), sp = document.createElement('span');
        sp.className = 'ripple'; sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
        b.appendChild(sp); setTimeout(() => sp.remove(), 700);
      }
    });
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card')) { e.preventDefault(); openProduct(e.target.dataset.id); }
    });
    modal().addEventListener('close', () => { modal().innerHTML = ''; document.body.style.overflow = ''; });

    // FAQ
    $$('.qa button').forEach((b) => b.addEventListener('click', () => {
      const qa = b.parentElement, open = !qa.classList.contains('open');
      $$('.qa').forEach((x) => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
      qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    }));

    // Carrusel
    const track = $('#track'), dots = $('#dots'), cards = $$('.tcard', track);
    dots.innerHTML = cards.map((_, i) => `<button aria-label="Testimonio ${i + 1}"></button>`).join('');
    const setDots = () => {
      const i = Math.round(track.scrollLeft / (cards[0].offsetWidth + 20)); $$('button', dots).forEach((d, k) => d.classList.toggle('on', k === Math.min(i, cards.length - 1)));
    };
    const go = (dir) => {
      const w = cards[0].offsetWidth + 20, atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      if (dir > 0 && atEnd) track.scrollTo({ left: 0 }); else track.scrollBy({ left: dir * w });
    };
    track.addEventListener('scroll', setDots, { passive: true }); setDots();
    $('#prev').onclick = () => go(-1); $('#next').onclick = () => go(1);
    $$('button', dots).forEach((d, i) => d.onclick = () => track.scrollTo({ left: i * (cards[0].offsetWidth + 20) }));
    let auto; const startAuto = () => { if (!reduce) { clearInterval(auto); auto = setInterval(() => go(1), 5500); } };
    ['pointerenter', 'touchstart', 'focusin'].forEach((ev) => track.addEventListener(ev, () => clearInterval(auto), { passive: true }));
    ['pointerleave', 'touchend'].forEach((ev) => track.addEventListener(ev, startAuto, { passive: true }));
    startAuto();

    // Cursor glow + parallax del hero + botones magnéticos
    if (finePointer && !reduce) {
      const glow = $('#cursorGlow'), art = $('#heroArt');
      addEventListener('pointermove', (e) => {
        glow.style.opacity = 1; glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
        if (art) { art.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); art.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }
      }, { passive: true });
      $$('.magnetic').forEach((m) => {
        m.addEventListener('pointermove', (e) => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25 - 3}px)`; });
        m.addEventListener('pointerleave', () => { m.style.transform = ''; });
      });
    }
    bindTilt();
  }

  function bindTilt() {
    if (!finePointer || reduce) return;
    $$('.tilt').forEach((c) => {
      if (c._t) return; c._t = 1;
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 10).toFixed(2) + 'deg');
        c.style.setProperty('--gx', (x * 100) + '%'); c.style.setProperty('--gy', (y * 100) + '%');
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- Arranque ---------- */
  async function init() {
    try {
      const r = await fetch('data/content.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      C = await r.json();
    } catch (err) {
      $('#splash').classList.add('hide');
      $('#app').innerHTML = `<section style="padding:8rem 1.5rem;text-align:center"><h2>No se pudo cargar el contenido</h2><p style="margin-top:1rem;color:var(--ink-soft)">Revisa que <code>data/content.json</code> exista y no tenga errores de formato (comas, comillas).</p></section>`;
      console.error('content.json:', err); return;
    }
    render(); bind();
    // Efectos de temporada: si alguno falla, el catálogo sigue funcionando igual.
    try { if (window.VDXmas) window.VDXmas.init(C); } catch (e) { console.error('navidad:', e); }
    try { if (window.VDMusic) window.VDMusic.init(); } catch (e) { console.error('música:', e); }
    try { if (window.VDNy) window.VDNy.init(C); } catch (e) { console.error('año nuevo:', e); }
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
  init();
})();
