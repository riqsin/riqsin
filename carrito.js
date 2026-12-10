// --- CARRITO CON LINKS FIJOS ---
// --- Cada producto tiene su link con precio fijo, no se puede cambiar ---

// --- EDITA ACA: pone tus links fijos de 【entity-Mercado Pago¦canonical_name=Mercado Pago】 por producto ---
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
}

function actualizarNumerito(){
  const num = document.getElementById("num-carrito");
  if(num) num.textContent = traerCarrito().length;
}

function vaciarCarrito(){
  localStorage.removeItem("riqsin_carrito");
  location.reload();
}

document.addEventListener("DOMContentLoaded", actualizarNumerito);