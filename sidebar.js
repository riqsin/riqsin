// --------------------------------------------------
// --- 1. CREAR LA BARRA ---
// --- Esto crea el boton ☰, el fondo oscuro y la barra, y los mete solos en la pagina ---
// --- No tenes que poner ningun div en tus paginas, aparece sola ---
// --------------------------------------------------

document.body.insertAdjacentHTML("afterbegin", `

  <!-- --- BOTON PARA ABRIR LA BARRA --- -->
  <!-- --- Es el boton con las 3 rayitas que esta arriba a la izquierda --- -->
  <button id="btn-menu" class="btn-menu">☰</button>

  <!-- --- FONDO OSCURO --- -->
  <!-- --- Cuando la barra esta abierta, esto oscurece el resto de la pagina --- -->
  <!-- --- Si tocas aca afuera, la barra se cierra --- -->
  <div id="overlay" class="overlay"></div>

  <!-- --- LA BARRA LATERAL --- -->
  <aside id="sidebar" class="sidebar">

    <!-- --- PARTE DE ARRIBA: LOGO Y BOTON PARA CERRAR --- -->
    <div class="sidebar-top">
      <span class="logo">RIQSIN</span>
      <button id="btn-close" class="btn-close">✕</button>
    </div>

    <!-- --- TEXTITO ABAJO DEL LOGO --- -->
    <p class="sidebar-sub">Tecnologia para conectar</p>

    <!-- --- LINKS DE LA BARRA --- -->
    <!-- --- ACA CAMBIAS LAS PAGINAS --- -->
    <!-- --- Para agregar una pagina, copia una linea y cambia el emoji, el nombre y el link --- -->
    <!-- --- Para borrar una, borra toda su linea --- -->
    <nav class="sidebar-nav">
      <a class="nav-link" href="/">🏠 Inicio</a>
      <a class="nav-link" href="/cuenta/">👤 Mi Cuenta</a>
      <a class="nav-link" href="/productos/">🛍️ Productos</a>
      <a class="nav-link" href="/carrito/">🛒 Carrito (<span id="num-carrito">0</span>)</a>
      <a class="nav-link" href="/contacto/">💬 Contacto</a>
    </nav>

    <!-- --- PARTE DE ABAJO: BOTONES --- -->
    <!-- --- BOTON DE WHATSAPP: toca y abre el chat con tu numero --- -->
    <!-- --- Para cambiar tu numero, cambia solo los numeros de aca: 5491100000000 --- -->
    <div class="sidebar-bottom">
      <a class="btn-primary" href="https://wa.me/5491100000000?text=Hola%20Riqsin!%20Quiero%20mi%20nfc" target="_blank">Pedir el mío →</a>

      <!-- --- BOTON DE IG: toca y va directo a tu perfil --- -->
      <!-- --- Para cambiar tu usuario, cambia solo lo de aca: riqsin --- -->
      <a class="link-simple" href="https://instagram.com/nfc.riqsin" target="_blank">IG @nfc.riqsin</a>

      <!-- --- TU DOMINIO --- -->
      <p>riqsin.com.ar</p>
    </div>

  </aside>
`);

// --------------------------------------------------
// --- 2. ABRIR Y CERRAR LA BARRA ---
// --- Esto hace que funcione el boton ☰, la ✕ y tocar afuera ---
// --------------------------------------------------

// --- Agarra la barra y el fondo oscuro para poder abrirlos y cerrarlos ---
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

// --- ABRIR: cuando tocas el boton ☰, le agrega la clase "open" y se muestra ---
document.getElementById("btn-menu").onclick = () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
};

// --- CERRAR: esta funcion saca la clase "open" y la esconde ---
const cerrarBarra = () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
};

// --- CERRAR cuando tocas la ✕ ---
document.getElementById("btn-close").onclick = cerrarBarra;

// --- CERRAR cuando tocas afuera, en el fondo oscuro ---
overlay.onclick = cerrarBarra;

// --------------------------------------------------
// --- 3. MARCAR EN NARANJA EN QUE PAGINA ESTAS ---
// --- Si estas en Productos, el boton de Productos queda naranja ---
// --------------------------------------------------

// --- Se fija en que pagina estas ahora ---
const paginaActual = window.location.pathname;

// --- Recorre todos los links y al que coincide lo pinta ---
document.querySelectorAll(".sidebar-nav a").forEach((a) => {
  if (a.getAttribute("href") === paginaActual || a.getAttribute("href") === paginaActual + "/") {
    a.classList.add("active");
  }
});