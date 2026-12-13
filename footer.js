// --------------------------------------------------
// --- 1. CREAR EL FOOTER ---
// --- Esto crea el pie de pagina de abajo y lo mete solo al final de la pagina ---
// --- No tenes que poner ningun div en tus paginas, aparece solo ---
// --------------------------------------------------

document.body.insertAdjacentHTML("beforeend", `

  <!-- --- TODO EL FOOTER --- -->
  <footer class="footer">

    <!-- --- PARTE DE ARRIBA: 4 COLUMNAS --- -->
    <div class="footer-grid">

      <!-- --- COLUMNA 1: TU MARCA --- -->
      <!-- --- Aca va tu logo y una frase cortita --- -->
      <div>
        <span class="logo">RIQSIN</span>
        <p>Tecnologia para conectar.<br>Hecho en Argentina.</p>
      </div>

      <!-- --- COLUMNA 2: TIENDA --- -->
      <!-- --- ACA CAMBIAS LAS PAGINAS DE LA TIENDA --- -->
      <!-- --- Para agregar una, copia una linea <a> y cambia el nombre y el link --- -->
      <!-- --- Para borrar una, borra toda su linea --- -->
      <div>
        <h4>Tienda</h4>
        <a href="/productos/">Productos</a>
        <a href="/contacto/">Contacto</a>
      </div>

      <!-- --- COLUMNA 3: AYUDA / LEGAL --- -->
      <!-- --- ACA VAN SOLO TERMINOS, PRIVACIDAD Y LEGAL --- -->
      <!-- --- Si queres agregar otra, copia una linea --- -->
      <div>
        <h4>Ayuda</h4>
        <a href="/terminos/">Términos y Condiciones</a>
        <a href="/privacidad/">Política de Privacidad</a>
        <a href="/legal/">Aviso Legal</a>
      </div>

      <!-- --- COLUMNA 4: SEGUINOS / CONTACTO --- -->
      <!-- --- ACA VAN TUS REDES Y TU MAIL --- -->
      <!-- --- Para cambiar tu IG, cambia solo lo de aca: riqsin --- -->
      <!-- --- Para cambiar tu WhatsApp, cambia solo los numeros: 5491100000000 --- -->
      <!-- --- Para cambiar tu mail, cambia solo: hola@riqsin.com.ar --- -->
      <div>
        <h4>Seguinos</h4>
        <a href="https://instagram.com/nfc.riqsin" target="_blank">IG @nfc.riqsin</a>
        <a href="https://wa.me/5491100000000" target="_blank">WhatsApp</a>
      </div>

    </div>

    <!-- --- PARTE DE ABAJO: COPYRIGHT --- -->
    <!-- --- Aca va el texto chiquito de abajo de todo --- -->
    <div class="footer-bottom">
      <p>© 2026 Riqsin • riqsin.com.ar • Todos los derechos reservados</p>
      <p>Hecho en Buenos Aires</p>
    </div>

    // --- BOTON FLOTANTE WHATSAPP ---
if(!document.getElementById("btn-wa-flotante")){
  const btnWA = document.createElement("a");
  btnWA.id = "btn-wa-flotante";
  btnWA.href = "https://wa.me/5491125310268?text=Hola Riqsin! Quiero preguntar por un producto";
  btnWA.target = "_blank";
  btnWA.textContent = "💬";
  btnWA.style.cssText = "position:fixed; bottom:20px; right:20px; z-index:9999; background:#25D366; color:#fff; width:56px; height:56px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:28px; text-decoration:none; box-shadow:0 4px 12px rgba(0,0,0,0.3);";
  document.body.appendChild(btnWA);
}

  </footer>
`);

// --------------------------------------------------
// --- 2. NO HACE FALTA NADA MAS ---
// --- El footer no tiene botones para abrir o cerrar como la barra ---
// --- Solo se crea arriba y ya queda fijo abajo en todas las paginas ---
// --------------------------------------------------