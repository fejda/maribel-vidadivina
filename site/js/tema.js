// Aplica el tema antes de pintar para evitar parpadeo
(function () {
  var t = null;
  try { t = localStorage.getItem('vd-theme'); } catch (e) {}
  if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = t === 'dark' ? '#1a0a10' : '#fbf6ee';
})();
