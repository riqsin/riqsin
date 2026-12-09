// --- CARRITO CON LINKS FIJOS ---
// --- Cada producto tiene su link con precio fijo, no se puede cambiar ---

// --- EDITA ACA: pone tus links fijos de 【entity-Mercado Pago¦canonical_name=Mercado Pago】 por producto ---
const LINKS_MP = {
  "Collar NFC Mascotas": "EDITA: LINK MP COLLAR",
  "Tarjeta NFC Personal": "EDITA: LINK MP PERSONAL",
  "Placa NFC WiFi": "EDITA: LINK MP WIFI",
  "Tarjeta NFC Invitacion": "EDITA: LINK MP INVITACION",
  "Cartel NFC Menu": "EDITA: LINK MP MENU",
  "Tarjeta NFC Negocios": "EDITA: LINK MP NEGOCIOS",
  "Cartel NFC Reseñas": "EDITA: LINK MP RESENAS",
  "Llavero NFC": "EDITA: LINK MP LLAVERO",
  "Pack Negocio Completo": "EDITA: LINK MP PACK",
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