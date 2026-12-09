// --- CARRITO ---
// --- Guarda lo que agregas en el navegador ---

// --- Traer carrito o empezar vacio ---
function traerCarrito(){
  return JSON.parse(localStorage.getItem("riqsin_carrito") || "[]");
}

function guardarCarrito(carrito){
  localStorage.setItem("riqsin_carrito", JSON.stringify(carrito));
  actualizarNumerito();
}

// --- Agregar un producto ---
// --- EDITA ACA: lo llamamos desde cada prod-01 con nombre y precio ---
function agregarAlCarrito(nombre, precio, link){
  const carrito = traerCarrito();
  carrito.push({ nombre, precio: Number(precio), link });
  guardarCarrito(carrito);
  alert(nombre + " agregado al carrito");
}

// --- Actualizar numerito del carrito ---
function actualizarNumerito(){
  const num = document.getElementById("num-carrito");
  if(num) num.textContent = traerCarrito().length;
}

// --- Borrar todo ---
function vaciarCarrito(){
  localStorage.removeItem("riqsin_carrito");
  location.reload();
}

// --- Cuando carga la pagina, actualiza el numerito ---
document.addEventListener("DOMContentLoaded", actualizarNumerito);