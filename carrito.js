// --- CARRITO CON LINKS FIJOS ---
// --- Cada producto tiene su link con precio fijo, no se puede cambiar ---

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

// --- CAMBIA ACA TU NUMERO DE WHATSAPP ---
const MI_WHATSAPP = "5491125310268";

function traerCarrito(){
  return JSON.parse(localStorage.getItem("riqsin_carrito") || "[]");
}

function guardarCarrito(carrito){
  localStorage.setItem("riqsin_carrito", JSON.stringify(carrito));
  actualizarNumerito();
}

function agregarAlCarrito(nombre, precio, link){
  const carrito = traerCarrito();
  carrito.push({ nombre, precio: Number(precio), link });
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
    lista.innerHTML = "<p>Tu carrito está vacío.</p>";
    if(totalEl) totalEl.textContent = "";
    if(zonaPago) zonaPago.innerHTML = "";
    return;
  }

  // --- Lista de productos ---
  lista.innerHTML = carrito.map((item, i) => `
    <div class="item-carrito">
      <div>
        <strong>${item.nombre}</strong><br>
        <span>$${item.precio.toLocaleString("es-AR")}</span>
      </div>
      <button onclick="quitarDelCarrito(${i})">✕</button>
    </div>
  `).join("");

  // --- Total ---
  const total = carrito.reduce((sum, item) => sum + Number(item.precio), 0);
  if(totalEl) totalEl.textContent = "Total: $" + total.toLocaleString("es-AR");

  // --- Botones: 1 producto = MP + WhatsApp, varios = solo WhatsApp ---
  if(!zonaPago) return;

  if(carrito.length === 1){
    const item = carrito[0];
    const linkMP = LINKS_MP[item.nombre];
    zonaPago.innerHTML = `
      <a class="btn-mp" href="${linkMP}" target="_blank">Pagar con Mercado Pago - $${item.precio.toLocaleString("es-AR")}</a>
      <a class="btn-wa" href="https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent("Hola, quiero comprar " + item.nombre)}" target="_blank">Pedir por WhatsApp</a>
    `;
  } else {
    const texto = "Hola, quiero comprar: " + carrito.map(c => c.nombre + " ($" + c.precio + ")").join(", ") + " - Total $" + total;
    zonaPago.innerHTML = `
      <p class="chico-carrito">Por varios productos distintos, completamos tu pedido por WhatsApp y te pasamos el total.</p>
      <a class="btn-wa" href="https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(texto)}" target="_blank">Pedir por WhatsApp - Total $${total.toLocaleString("es-AR")}</a>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarNumerito();
  mostrarCarrito();
});