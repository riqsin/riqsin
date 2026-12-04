// BARRA LATERAL - aparece en todas las páginas que tengan <div id="sidebar-container">
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  container.innerHTML = `
    <button id="btn-menu" class="btn-menu">☰</button>
    <div id="overlay" class="overlay"></div>
    <aside id="sidebar" class="sidebar">
      <div class="sidebar-top">
        <span class="logo">RIQ<span>SIN</span></span>
        <button id="btn-close" class="btn-close">✕</button>
      </div>
      <p class="sidebar-sub">Carteles NFC personalizados</p>
      <nav class="sidebar-nav">
        <a class="nav-link" href="index.html">🏠 Inicio</a>
        <a class="nav-link" href="productos.html">🛍️ Productos</a>
        <a class="nav-link" href="como-funciona.html">📱 Cómo funciona</a>
        <a class="nav-link" href="personalizar.html">✨ Personalizar</a>
        <a class="nav-link" href="contacto.html">💬 Contacto</a>
      </nav>
      <div class="sidebar-bottom">
        <a class="btn-primary" href="https://wa.me/5491100000000?text=Hola%20Riqsin!%20Quiero%20mi%20cartel" target="_blank">Pedir el mío →</a>
        <p>riqsin.com.ar<br>Instagram @riqsin</p>
      </div>
    </aside>
  `;

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  document.getElementById('btn-menu').onclick = () => { sidebar.classList.add('open'); overlay.classList.add('show'); };
  const close = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  document.getElementById('btn-close').onclick = close;
  overlay.onclick = close;

  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
});