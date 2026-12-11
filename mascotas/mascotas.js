// --- MASCOTAS: crear + ver mis mascotas ---
const zona = document.getElementById("zona-agregar");
const form = document.getElementById("form-mascota");
const listaMis = document.getElementById("lista-mis-mascotas");
const seccionMis = document.getElementById("mis-mascotas");

let usuarioActual = null;

// --- Espera a que cargue firebase.js, si no queda en "Cargando..." ---
function esperarFirebase(){
  if(window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
    window.firebaseAuth.onAuthStateChanged((user) => {
      usuarioActual = user;
      if(!user){
        zona.innerHTML = `
          <p class="chico-carrito">Para agregar tu mascota tenés que crear tu cuenta o iniciar sesión.</p>
          <a class="btn-carrito" href="/cuenta/" style="text-align:center;display:block;text-decoration:none">Iniciar Sesión / Crear cuenta</a>
        `;
        form.classList.add("oculto");
      } else {
        zona.innerHTML = `<p class="chico-carrito">Creando como: <strong>${user.email}</strong></p>`;
        form.classList.remove("oculto");
        cargarMisMascotas(user.uid);
      }
    });
  } else {
    setTimeout(esperarFirebase, 300);
  }
}
esperarFirebase();

async function cargarMisMascotas(uid){
  if(!window.firebaseDB) return;
  try{
    const { collection, query, where, getDocs } = window.firebaseDB;
    const q = query(collection(window.firebaseDB.db, "mascotas"), where("duenoUid", "==", uid));
    const snap = await getDocs(q);
    if(snap.empty) return;
    seccionMis.style.display = "block";
    listaMis.innerHTML = "";
    snap.forEach((doc) => {
      const m = doc.data();
      listaMis.innerHTML += `
        <div class="item-carrito">
          <div>
            <strong>${m.nombre}</strong> - ${m.estado === "activa" ? "✅ Activa" : "⏳ En revisión"}<br>
            <span>${m.raza || ""} ${m.edad ? " - " + m.edad : ""}</span>
          </div>
          <a class="btn-login" href="/mascotas/pets/?id=${doc.id}">Ver / Editar</a>
        </div>
      `;
    });
  } catch(err){
    console.log("Error cargando mascotas:", err);
  }
}

// --- GENERAR ID SECUENCIAL 00000001, 00000002, etc ---
async function generarIdMascota(){
  const { doc, getDoc, setDoc } = window.firebaseDB;
  const db = window.firebaseDB.db;
  const refContador = doc(db, "contadores", "mascotas");

  // Si firebase.js tiene runTransaction, lo usamos para que no se repita el numero
  if(window.firebaseDB.runTransaction){
    const nuevoNumero = await window.firebaseDB.runTransaction(db, async (transaction) => {
      const snap = await transaction.get(refContador);
      let actual = 0;
      if(snap.exists()){
        actual = snap.data().ultimo || 0;
      }
      const siguiente = actual + 1;
      transaction.set(refContador, { ultimo: siguiente });
      return siguiente;
    });
    return String(nuevoNumero).padStart(8, "0");
  }

  // Si no tiene runTransaction, lo hacemos simple con get + set
  const snap = await getDoc(refContador);
  let actual = 0;
  if(snap.exists()){
    actual = snap.data().ultimo || 0;
  }
  const siguiente = actual + 1;
  await setDoc(refContador, { ultimo: siguiente });
  return String(siguiente).padStart(8, "0");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if(!usuarioActual){
    alert("Tenés que iniciar sesión primero");
    return;
  }
  if(!window.firebaseDB){
    alert("Falta firebase.js");
    return;
  }
  const { doc, setDoc } = window.firebaseDB;
  const datos = {
    nombre: document.getElementById("m-nombre").value,
    raza: document.getElementById("m-raza").value,
    edad: document.getElementById("m-edad").value,
    color: document.getElementById("m-color").value,
    sexo: document.getElementById("m-sexo").value,
    tamano: document.getElementById("m-tamano").value,
    vacunas: document.getElementById("m-vacunas").value,
    castrado: document.getElementById("m-castrado").value,
    instagram: document.getElementById("m-instagram").value,
    telefono: document.getElementById("m-telefono").value,
    direccion: document.getElementById("m-direccion").value,
    foto: document.getElementById("m-foto").value,
    nota: document.getElementById("m-nota").value,
    emailPago: document.getElementById("m-email-pago").value,
    operacion: document.getElementById("m-operacion").value,
    comprobante: document.getElementById("m-comprobante").value,
    duenoUid: usuarioActual.uid,
    duenoEmail: usuarioActual.email,
    estado: "pendiente",
    creado: new Date().toISOString()
  };
  try{
    const idBonito = await generarIdMascota();
    await setDoc(doc(window.firebaseDB.db, "mascotas", idBonito), datos);
    alert("Listo! Tu mascota quedó creada y en revisión. Cuando verifiquemos tu pago, la activamos.");
    window.location.href = "/mascotas/pets/?id=" + idBonito;
  } catch(err){
    alert("Error: " + err.message);
  }
});