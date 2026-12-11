const cargando = document.getElementById("cargando-mascota");
const contenido = document.getElementById("contenido-mascota");
const zonaEditar = document.getElementById("zona-editar");
const formEditar = document.getElementById("form-editar");
const btnEliminar = document.getElementById("btn-eliminar");
const params = new URLSearchParams(window.location.search);
const idMascota = params.get("id");
let datosMascota = null;
let usuarioActual = null;

if(!idMascota){ cargando.innerHTML = "<p>No se encontro la mascota. <a href='/mascotas/'>Volver</a></p>"; }

function esperarFirebase(){
  if(window.firebaseDB && window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
    window.firebaseAuth.onAuthStateChanged((user) => { usuarioActual = user; cargarMascota(); });
  } else { setTimeout(esperarFirebase, 300); }
}
esperarFirebase();

async function cargarMascota(){
  if(!idMascota) return;
  try{
    const { doc, getDoc } = window.firebaseDB;
    const snap = await getDoc(doc(window.firebaseDB.db, "mascotas", idMascota));
    if(!snap.exists()){ cargando.innerHTML = "<p>Esta mascota no existe o fue borrada.</p>"; return; }
    datosMascota = snap.data();
    mostrarMascota();
  } catch(err){ cargando.innerHTML = "<p>Error: " + err.message + "</p>"; }
}

function mostrarMascota(){
  cargando.style.display = "none";
  contenido.style.display = "block";
  document.getElementById("nombre-mascota").textContent = datosMascota.nombre || "Sin nombre";
  document.getElementById("raza-mascota").textContent = datosMascota.raza || "";
  document.getElementById("nota-mascota").textContent = datosMascota.nota || "";
  document.getElementById("telefono-mascota").textContent = datosMascota.telefono || "";
  document.getElementById("direccion-mascota").textContent = datosMascota.direccion || "";
  document.getElementById("edad-mascota").textContent = datosMascota.edad || "No dice";
  document.getElementById("color-mascota").textContent = datosMascota.color || "No dice";
  document.getElementById("sexo-mascota").textContent = datosMascota.sexo || "No dice";
  document.getElementById("tamano-mascota").textContent = datosMascota.tamano || "No dice";
  document.getElementById("vacunas-mascota").textContent = datosMascota.vacunas || "No dice";
  document.getElementById("castrado-mascota").textContent = datosMascota.castrado || "No dice";
  const igEl = document.getElementById("ig-mascota");
  const igVal = datosMascota.ig || datosMascota.instagram || "";
  if(igVal){
    const igLimpio = String(igVal).replace("@", "").trim();
    igEl.textContent = "@" + igLimpio;
    igEl.href = "https://instagram.com/" + igLimpio;
  } else {
    igEl.textContent = "No dice";
    igEl.removeAttribute("href");
  }
  const estadoEl = document.getElementById("estado-mascota");
  estadoEl.textContent = datosMascota.estado === "activa" ? "ACTIVA" : "EN REVISION - Todavia no verificamos el pago";
  const perdidaEl = document.getElementById("perdida-mascota");
  if(datosMascota.perdida === "si"){ perdidaEl.textContent = "ESTA PERDIDA - Si la ves, contacta al dueno"; perdidaEl.style.color = "#ff4444"; } else { perdidaEl.textContent = ""; }
  const susEl = document.getElementById("suscripcion-mascota");
  if(datosMascota.suscripcion === "al dia"){ susEl.textContent = "AL DIA"; susEl.style.color = "#00ff88"; }
  else if(datosMascota.suscripcion === "vencida"){ susEl.textContent = "VENCIDA"; susEl.style.color = "#ff4444"; }
  else { susEl.textContent = "PENDIENTE"; susEl.style.color = "#ffaa00"; }
  document.getElementById("ultimo-pago-mascota").textContent = datosMascota.ultimoPago || "Sin pago todavia";
  document.getElementById("proximo-pago-mascota").textContent = datosMascota.proximoPago || "A confirmar";
  const fotoEl = document.getElementById("foto-mascota");
  if(datosMascota.foto){ fotoEl.innerHTML = '<img src="' + datosMascota.foto + '" style="width:100%;height:100%;object-fit:cover;border-radius:14px" onerror="this.parentElement.innerHTML=\'🐶\'">'; }
  const btnLlamar = document.getElementById("btn-llamar");
  const numeroLimpio = String(datosMascota.telefono || "").replace(/[^0-9]/g, "");
  if(numeroLimpio){ btnLlamar.href = "https://wa.me/549" + numeroLimpio + "?text=" + encodeURIComponent("Hola! Encontre a " + datosMascota.nombre + ", vi su pagina de Riqsin"); } else { btnLlamar.style.display = "none"; }
  if(usuarioActual && usuarioActual.uid === datosMascota.duenoUid){
    zonaEditar.style.display = "block";
    document.getElementById("e-nombre").value = datosMascota.nombre || "";
    document.getElementById("e-raza").value = datosMascota.raza || "";
    document.getElementById("e-edad").value = datosMascota.edad || "";
    document.getElementById("e-color").value = datosMascota.color || "";
    document.getElementById("e-sexo").value = datosMascota.sexo || "";
    document.getElementById("e-tamano").value = datosMascota.tamano || "";
    document.getElementById("e-vacunas").value = datosMascota.vacunas || "";
    document.getElementById("e-castrado").value = datosMascota.castrado || "";
    document.getElementById("e-ig").value = igVal;
    document.getElementById("e-telefono").value = datosMascota.telefono || "";
    document.getElementById("e-direccion").value = datosMascota.direccion || "";
    document.getElementById("e-foto").value = datosMascota.foto || "";
    document.getElementById("e-nota").value = datosMascota.nota || "";
    document.getElementById("e-perdida").value = datosMascota.perdida || "no";
  }
}

formEditar.addEventListener("submit", async (e) => {
  e.preventDefault();
  if(!usuarioActual || usuarioActual.uid !== datosMascota.duenoUid){ alert("Solo el dueno puede editar"); return; }
  try{
    const { doc, updateDoc } = window.firebaseDB;
    await updateDoc(doc(window.firebaseDB.db, "mascotas", idMascota), {
      nombre: document.getElementById("e-nombre").value,
      raza: document.getElementById("e-raza").value,
      edad: document.getElementById("e-edad").value,
      color: document.getElementById("e-color").value,
      sexo: document.getElementById("e-sexo").value,
      tamano: document.getElementById("e-tamano").value,
      vacunas: document.getElementById("e-vacunas").value,
      castrado: document.getElementById("e-castrado").value,
      ig: document.getElementById("e-ig").value,
      telefono: document.getElementById("e-telefono").value,
      direccion: document.getElementById("e-direccion").value,
      foto: document.getElementById("e-foto").value,
      nota: document.getElementById("e-nota").value,
      perdida: document.getElementById("e-perdida").value
    });
    document.getElementById("msg-editar").textContent = "Guardado!";
    setTimeout(() => location.reload(), 800);
  } catch(err){ alert("Error: " + err.message); }
});

if(btnEliminar){
  btnEliminar.addEventListener("click", async () => {
    if(!usuarioActual || !datosMascota || usuarioActual.uid !== datosMascota.duenoUid){ alert("Solo el dueno puede eliminar"); return; }
    const confirmar = confirm("Seguro que queres eliminar a " + datosMascota.nombre + "? No se puede recuperar.");
    if(!confirmar) return;
    try{
      const { doc, deleteDoc } = window.firebaseDB;
      await deleteDoc(doc(window.firebaseDB.db, "mascotas", idMascota));
      alert("Mascota eliminada");
      window.location.href = "/mascotas/";
    } catch(err){ alert("Error: " + err.message); }
  });
}