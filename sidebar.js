// --- SIDEBAR + BARRA ARRIBA ---
const topbar = document.createElement("header");
topbar.className = "topbar";
topbar.innerHTML = `
  <button class="btn-menu-top" onclick="toggleMenu()">☰</button>
  <span class="topbar-spacer"></span>
  <a class="topbar-link" href="/productos/">🛍 Productos</a>
  <a class="topbar-link" href="/club/">⭐ Riqsin Club</a>
  <a class="topbar-link" href="/carrito/">🛒 Carrito <span id="num-carrito">0</span></a>
  <span id="zona-login"></span>
`;
document.body.prepend(topbar);

const overlay = document.createElement("div");
overlay.className = "overlay";
overlay.onclick = cerrarMenu;
document.body.appendChild(overlay);

const sidebar = document.createElement("aside");
sidebar.className = "sidebar";
sidebar.innerHTML = `
  <div class="sidebar-top">
    <img class="sidebar-logo" src="/logo-blanco.png" alt="Riqsin">
  </div>
  <p class="sidebar-sub">Tecnologia para conectar</p>
  <nav class="sidebar-nav">
    <a class="nav-link" href="/">🏠 Inicio</a>
    <a class="nav-link" href="/productos/">🛍 Productos</a>
    <a class="nav-link" href="/mascotas/">🐾 Mascotas</a>
    <a class="nav-link" href="/club/">⭐ Riqsin Club</a>
    <a class="nav-link" href="/carrito/">🛒 Carrito</a>
    <a class="nav-link" href="/contacto/">📞 Contacto</a>
  </nav>
  <div class="sidebar-bottom">
    <a class="link-simple" href="/perfil/">👤 Mi Perfil</a>
    <a class="link-simple" href="/terminos/">📄 Terminos</a>
    <a class="link-simple" href="/privacidad/">🔒 Privacidad</a>
    <a class="link-simple" href="/legal/">⚖ Legal</a>
    <a class="link-simple" href="/admin/">🔧 Panel del Admin</a>
    <p>Riqsin - 2026</p>
  </div>
`;
document.body.appendChild(sidebar);

function toggleMenu(){
  const abierto = sidebar.classList.contains("open");
  if(abierto){
    cerrarMenu();
  } else {
    abrirMenu();
  }
}
function abrirMenu(){
  sidebar.classList.add("open");
  overlay.classList.add("show");
}
function cerrarMenu(){
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

function actualizarNumerito(){
  const num = document.getElementById("num-carrito");
  if(!num) return;
  const carrito = JSON.parse(localStorage.getItem("riqsin_carrito") || "[]");
  num.textContent = carrito.length;
}
actualizarNumerito();

function actualizarLogin(){
  const zona = document.getElementById("zona-login");
  if(!zona) return;
  zona.innerHTML = '<a class="btn-login" href="/cuenta/">👤 Iniciar Sesion</a>';
  setTimeout(() => {
    if(window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
      window.firebaseAuth.onAuthStateChanged((user) => {
        if(user){
          zona.innerHTML = '<a class="btn-login logueado" href="/perfil/">👤 Mi Perfil</a>';
        } else {
          zona.innerHTML = '<a class="btn-login" href="/cuenta/">👤 Iniciar Sesion</a>';
        }
      });
    }
  }, 500);
}
actualizarLogin();

// --- CARTEL PREVENTA: aparece en todas las paginas ---
if(!sessionStorage.getItem("preventa-cerrada")){
  const cartel = document.createElement("div");
  cartel.id = "cartel-preventa";
  cartel.innerHTML = `
    <a href="/productos/collar-nfc/" style="color:#000; text-decoration:none; flex:1">
      🔥 <b>PREVENTA primera tanda</b> - Comprás en enero, envíos desde el 15 de febrero
    </a>
    <button id="cerrar-preventa" style="background:none; border:none; font-size:18px; font-weight:bold; cursor:pointer; color:#000">✕</button>
  `;
  cartel.style.cssText = "position:fixed; bottom:0; left:0; right:0; z-index:9998; background:#ff6a00; color:#000; padding:12px 16px; display:flex; align-items:center; gap:10px; font-size:15px; box-shadow:0 -4px 12px rgba(0,0,0,0.3)";
  document.body.appendChild(cartel);
  document.getElementById("cerrar-preventa").onclick = () => {
    cartel.remove();
    sessionStorage.setItem("preventa-cerrada", "1");
  };
}