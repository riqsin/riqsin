// --- CARRITO: el Worker crea el pago y pone el precio posta ---
const WORKER_PAGO =
  "https://riqsin-mp-webhook.metodoriqsin.workers.dev/crear-pago";
const MI_WHATSAPP = "5491125310268";

function traerCarrito(){
  return JSON.parse(localStorage.getItem("riqsin_carrito") || "[]");
}
function guardarCarrito(carrito){
  localStorage.setItem("riqsin_carrito", JSON.stringify(carrito));
  actualizarNumerito();
}
// --- detalle y seleccion son para productos con variantes, como el collar ---
function agregarAlCarrito(nombre, precio, id, detalle, seleccion){
  const carrito = traerCarrito();
  carrito.push({
    id:id || "", nombre:nombre.trim(), precio:Number(precio),
    detalle:detalle || "", seleccion:seleccion || null
  });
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
let usuarioActual = null;
async function pagarConMP(){
  const btn = document.getElementById("btn-pagar-mp");
  const msg = document.getElementById("msg-pago");
  const codigo = document.getElementById("codigo-descuento").value.trim();
  if(!usuarioActual) return;
  btn.disabled = true;
  btn.textContent = "Creando tu pago...";
  msg.textContent = "";
  try{
    const res = await fetch(WORKER_PAGO, {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({
        uid:usuarioActual.uid,
        email:usuarioActual.email,
        codigo:codigo,
        items:traerCarrito().map(i => ({
          id:i.id, nombre:i.nombre, seleccion:i.seleccion
        }))
      })
    });
    const data = await res.json();
    if(!res.ok || !data.url){
      throw new Error(data.error || "No se pudo crear el pago");
    }
    window.location.href = data.url;
  }catch(e){
    btn.disabled = false;
    btn.textContent = "Pagar con 【entity-Mercado Pago¦canonical_name=Mercado Pago】";
    msg.textContent = e.message;
  }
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
        ${item.detalle ? `<p class="detalle-carrito">${item.detalle.split(" | ").join("<br>")}</p>` : ""}
        ${item.nombre.includes("Collar") ? "<br><small>+ $5.000/mes por perfil activo</small>" : ""}
      </div>
      <button onclick="quitarDelCarrito(${i})">✕</button>
    </div>`).join("");
  const total = carrito.reduce((sum, item) => sum + Number(item.precio), 0);
  if(totalEl) totalEl.innerHTML = "<b>Total: $" + total.toLocaleString("es-AR") + "</b>";
  if(!zonaPago) return;
  zonaPago.innerHTML = "<p class='chico-carrito'>Cargando...</p>";
  function esperarFirebase(){
    if(window.firebaseAuth?.onAuthStateChanged){
      window.firebaseAuth.onAuthStateChanged((user) => {
        usuarioActual = user;
        if(!user){
          zonaPago.innerHTML = `
            <p class="chico-carrito">Para comprar tenés que crear tu cuenta o iniciar sesión. Así sabemos a quién le vendemos.</p>
            <a class="btn-mp" href="/cuenta/">Iniciar Sesión / Crear cuenta</a>`;
          return;
        }
        const textoWA = "Hola Riqsin! Soy " + user.email + ". Mi pedido: " +
          carrito.map(c => c.nombre + (c.detalle ? " (" + c.detalle + ")" : "") + " $" + c.precio).join(", ") +
          " Total: $" + total;
        zonaPago.innerHTML = `
          <p class="chico-carrito">Comprando como: <strong>${user.email}</strong></p>
          <label>Código de descuento
            <input id="codigo-descuento" type="text" placeholder="Ej: RIQSIN10"
              style="width:100%;padding:10px;border-radius:8px;margin:4px 0 10px 0;text-transform:uppercase">
          </label>
          <button id="btn-pagar-mp" class="btn-mp" onclick="pagarConMP()"
            style="width:100%;border:0;cursor:pointer">
            Pagar $${total.toLocaleString("es-AR")} con Mercado Pago
          </button>
          <p id="msg-pago" class="chico-carrito"></p>
          <p class="chico-carrito">Si tenés código, el descuento se aplica antes de pagar. Usá el mismo email de tu cuenta.</p>
          <a class="btn-wa" target="_blank"
            href="https://wa.me/${MI_WHATSAPP}?text=${encodeURIComponent(textoWA)}">Pedir por WhatsApp</a>`;
      });
    }else{ setTimeout(esperarFirebase, 300); }
  }
  esperarFirebase();
}
document.addEventListener("DOMContentLoaded", () => {
  actualizarNumerito();
  mostrarCarrito();
});