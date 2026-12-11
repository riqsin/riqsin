// --- CARRITO CON LINKS FIJOS + SOLO CON CUENTA ---

const LINKS_MP = {
  "Collar NFC Mascotas": "https://mpago.la/2Atnq8h",
  "Tarjeta NFC Personal": "https://mpago.la/1RKxCxs",
  "Placa NFC WiFi": "https://mpago.la/1K7dRe7",
  "Tarjeta NFC Invitacion": "https://mpago.la/1cw6j7Y",
  "Cartel NFC Menu": "https://mpago.la/1e2bfAC",
  "Tarjeta NFC Negocios": "https://mpago.la/1rJ7td6",
  "Cartel NFC Reseñas": "https://mpago.la/1q6sjzp",
  "Llavero NFC": "https://mpago.la/15atMMp",
};

const MI_WHATSAPP = "5491125310268";

// --- Busca el link aunque el nombre venga con otro formato ---
function buscarLinkMP(nombre){
  if(!nombre) return null;
  if(LINKS_MP[nombre]) return LINKS_MP[nombre];
  const limpio = nombre.trim().toLowerCase();
  for(const clave in LINKS_MP){
    if(clave.trim().toLowerCase() === limpio){
      return LINKS_MP[clave];
    }
  }
  return null;
}

function traerCarrito(){
  return JSON.parse(localStorage.getItem("riqsin_carrito") || "[]");
}
function guardarCarrito(carrito){
  localStorage.setItem("riqsin_carrito", JSON.stringify(carrito));
  actualizarNumerito();
}
function agregarAlCarrito(nombre, precio, link){
  const carrito = traerCarrito();
  carrito.push({ nombre: nombre.trim(), precio: Number(precio), link });
  guardarCarrito(carrito);
  alert(nombre + " agregado al carrito");
  window.location.href = "/carrito/";
}
function actualizarNumerito(){
  const num = document.getElementById("num-carrito");
  if(num) num.textContent = traerCarrito().length;
}
function vaciarCarrito(){
  localStorage.removeItem("riqsin_carrito");
  location.reload();
}
function quitarDelCarrito(index){
  const carrito = traerCarrito();
  carrito.splice(index, 1);
  guardarCarrito(carrito);
  mostrarCarrito();
}

function mostrarCarrito(){
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total-carrito");
  const zonaPago = document.getElementById("zona-pago");
  if(!lista) return;

  const carrito = traerCarrito();

  if(carrito.length === 0){
    lista.innerHTML = "<p>Tu carrito está vacío. <a href='/productos/'>Ver productos</a></p>";
    if(totalEl) totalEl.textContent = "";
    if(zonaPago) zonaPago.innerHTML = "";
    return;
  }

  lista.innerHTML = carrito.map((item, i) => `
    <div class="item-carrito">
      <div>
        <b>${item.nombre}</b><br>
        <span>$${Number(item.precio).toLocaleString("es-AR")}</span>
        ${item.nombre === "Collar NFC Mascotas" ? "<br><small>+ $5.000/mes por perfil activo</small>" : ""}
      </div>
      <button onclick="quitarDelCarrito(${i})">✕</button>
    </div>
  `).join("");

  const total = carrito.reduce((sum, item) => sum + Number(item.precio), 0);
  if(totalEl) totalEl.innerHTML = "<b>Total: $" + total.toLocaleString("es-AR") + "</b>";

  if(!zonaPago) return;
  zonaPago.innerHTML = "<p class='chico-carrito'>Cargando...</p>";

  // --- Espera a que cargue firebase.js, si no queda en "Cargando..." ---
  function esperarFirebase(){
    if(window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
      window.firebaseAuth.onAuthStateChanged((user) => {
        if(!user){
          zonaPago.innerHTML = `
            <p class="chico-carrito">Para comprar tenés que crear tu cuenta o iniciar sesión. Así sabemos a quién le vendemos.</p>
            <a class="btn-mp" href="/cuenta/">Iniciar Sesión / Crear cuenta</a>
          `;
          return;
        }

        // --- Logueado: muestra botones ---
        if(carrito.length === 1){
          const item = carrito[0];
          const linkMP = buscarLinkMP(item.nombre);
          let botonMP = "";
          if(linkMP){
            botonMP = `<a class="btn-mp" href="${linkMP}" target="_blank">Pagar $${Number(item.precio).toLocaleString("es-AR")} con Mercado Pago</a><p class="chico-carrito">Precio fijo, no se puede cambiar.</p>`;
          } else {
            botonMP = `<p class="chico-carrito">No encontramos el link de Mercado Pago para este producto. Pedilo por WhatsApp y te lo pasamos.</p>`;
          }
          zonaPago.innerHTML = `
            <p class="chico-carrito">Comprando como: <strong>${user.email}</strong></p>
            ${botonMP}
            <a class="btn-wa" href="https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent("Hola Riqsin! Soy " + user.email + ", quiero comprar " + item.nombre)}" target="_blank">Pedir por WhatsApp</a>
          `;
        } else {
          const texto = "Hola Riqsin! Soy " + user.email + ". Mi pedido: " + carrito.map(c => c.nombre + " $" + c.precio).join(", ") + " Total: $" + total + ". Quiero el link de pago con este total.";
          zonaPago.innerHTML = `
            <p class="chico-carrito">Comprando como: <strong>${user.email}</strong></p>
            <a class="btn-wa" href="https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(texto)}" target="_blank">Pedir link de pago por 【entity-WhatsApp¦canonical_name=WhatsApp】</a>
            <p class="chico-carrito">Como son ${carrito.length} productos, te armamos el link con el total exacto para que no se pueda cambiar.</p>
          `;
        }
      });
    } else {
      setTimeout(esperarFirebase, 300);
    }
  }
  esperarFirebase();
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarNumerito();
  mostrarCarrito();
});