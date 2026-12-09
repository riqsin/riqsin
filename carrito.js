// --- CARRITO CON LINKS FIJOS ---
// --- Cada producto tiene su link con precio fijo, no se puede cambiar ---

// --- EDITA ACA: pone tus links fijos de Mercado Pago por producto ---
// --- EDITA: cambia el nombre exacto del producto y su link ---
const LINKS_MP = {
  "EDITA: Nombre producto 1": "EDITA: LINK MP DE PRODUCTO 1",
  "EDITA: Nombre producto 2": "EDITA: LINK MP DE PRODUCTO 2",
  "EDITA: Nombre producto 3": "EDITA: LINK MP DE PRODUCTO 3",
  "EDITA: Nombre producto 4": "EDITA: LINK MP DE PRODUCTO 4",
  "EDITA: Nombre producto 5": "EDITA: LINK MP DE PRODUCTO 5",
  "EDITA: Nombre producto 6": "EDITA: LINK MP DE PRODUCTO 6",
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