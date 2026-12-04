// FOOTER - aparece abajo en todas las páginas que tengan <div id="footer-container">
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('footer-container');
  if (!container) return;

  container.innerHTML = `
    <footer class="footer">
      <div class="footer-grid">
        <div>
          <span class="logo">RIQ<span>SIN</span></span>
          <p>Carteles personalizados con NFC.<br>Hecho en Argentina.</p>
        </div>
        <div>
          <h4>Tienda</h4>
          <a href="productos.html">Productos</a>
          <a href="personalizar.html">Personalizar</a>
          <a href="contacto.html">Contacto</a>
        </div>
        <div>
          <h4>Ayuda</h4>
          <a href="terminos.html">Términos y Condiciones</a>
          <a href="privacidad.html">Política de Privacidad</a>
          <a href="envios.html">Envíos y Devoluciones</a>
        </div>
        <div>
          <h4>Seguinos</h4>
          <a href="https://instagram.com/riqsin" target="_blank">Instagram @riqsin</a>
          <a href="https://wa.me/5491100000000" target="_blank">WhatsApp</a>
          <a href="mailto:hola@riqsin.com.ar">hola@riqsin.com.ar</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Riqsin • riqsin.com.ar • Todos los derechos reservados</p>
        <p>Hecho con ♥ en Buenos Aires</p>
      </div>
    </footer>
  `;
});