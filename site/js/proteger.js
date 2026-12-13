/* Protección básica de imágenes y videos: evita clic derecho, arrastrar, mantener presionado
   y guardar desde el menú del navegador. (Nada en una web pública es 100% imposible de copiar,
   pero esto bloquea los métodos comunes.) */
(function () {
  const media = (t) => t && t.closest && t.closest('img, video, picture, .tphoto, .gal, .lb, .m-video');
  const stop = (e) => { if (media(e.target)) { e.preventDefault(); return false; } };
  ['contextmenu', 'dragstart', 'selectstart', 'copy', 'cut'].forEach((ev) =>
    document.addEventListener(ev, (e) => { if (ev === 'copy' || ev === 'cut') return; stop(e); }, true));
  document.addEventListener('dragstart', (e) => { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); }, true);
  // Atajos: Ctrl/Cmd+S (guardar) y Ctrl/Cmd+U (ver código)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['s', 'u', 'p'].includes(e.key.toLowerCase())) e.preventDefault();
  }, true);
  const css = document.createElement('style');
  css.textContent = `
    img, video, picture { -webkit-user-drag: none; user-drag: none; -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
    img { pointer-events: none; }
    @media print { img, video, picture { display: none !important; } }`;
  document.head.appendChild(css);
})();
