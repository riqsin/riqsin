const zona = document.getElementById("zona-agregar");
const form = document.getElementById("form-mascota");
const listaMis = document.getElementById("lista-mis-mascotas");
const seccionMis = document.getElementById("mis-mascotas");
let usuarioActual = null;

function esperarFirebase(){
  if(window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
    window.firebaseAuth.onAuthStateChanged((user) => {
      usuarioActual = user;
      if(!user){
        zona.innerHTML = '<p class="chico-carrito">Para agregar tu mascota tenes que crear tu cuenta o iniciar sesion.</p><a class="btn-carrito" href="/cuenta/" style="text-align:center;display:block;text-decoration:none">Iniciar Sesion / Crear cuenta</a>';
        form.classList.add("oculto");
      } else {
        zona.innerHTML = '<p class="chico-carrito">Creando como: <strong>' + user.email + '</strong></p>';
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
      let sus = "Pendiente";
      if(m.suscripcion === "al dia") sus = "Al dia";
      if(m.suscripcion === "vencida") sus = "Vencida";
      listaMis.innerHTML += '<div class="item-carrito"><div><strong>' + m.nombre + '</strong> - ' + (m.estado === "activa" ? "Activa" : "En revision") + '<br><span>' + (m.raza || "") + '</span><br><span class="chico">Suscripcion: ' + sus + (m.proximoPago ? ' - Proximo pago: ' + m.proximoPago : '') + '</span></div><a class="btn-login" href="/mascotas/pets/?id=' + doc.id + '">Ver / Editar</a></div>';
    });
  } catch(err){
    console.log("Error cargando mascotas:", err);
  }
}

async function generarIdMascota(){
  const { doc, getDoc, setDoc } = window.firebaseDB;
  const db = window.firebaseDB.db;
  const refContador = doc(db, "contadores", "mascotas");
  if(window.firebaseDB.runTransaction){
    const nuevoNumero = await window.firebaseDB.runTransaction(db, async (transaction) => {
      const snap = await transaction.get(refContador);
      let actual = 0;
      if(snap.exists()){ actual = snap.data().ultimo || 0; }
      const siguiente = actual + 1;
      transaction.set(refContador, { ultimo: siguiente });
      return siguiente;
    });
    return String(nuevoNumero).padStart(8, "0");
  }
  const snap = await getDoc(refContador);
  let actual = 0;
  if(snap.exists()){ actual = snap.data().ultimo || 0; }
  const siguiente = actual + 1;
  await setDoc(refContador, { ultimo: siguiente });
  return String(siguiente).padStart(8, "0");
}

// --- Lee un campo sin explotar si no existe ---
function valor(id){
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const boton = form.querySelector('button[type="submit"]');
  try{
    if(!usuarioActual){ alert("Tenes que iniciar sesion primero"); return; }
    if(!window.firebaseDB){ alert("Falta firebase.js"); return; }
    boton.disabled = true;
    boton.textContent = "Creando...";

    const { doc, setDoc, collection, query, where, getDocs } = window.firebaseDB;
    const emailPagoLimpio = valor("m-email-pago").toLowerCase();
    const operacionLimpia = valor("m-operacion");
    const datos = {
      nombre: valor("m-nombre"),
      raza: valor("m-raza"),
      edad: valor("m-edad"),
      color: valor("m-color"),
      sexo: valor("m-sexo"),
      tamano: valor("m-tamano"),
      vacunas: valor("m-vacunas"),
      castrado: valor("m-castrado"),
      ig: valor("m-IG"),
      telefono: valor("m-telefono"),
      direccion: valor("m-direccion"),
      foto: valor("m-foto"),
      nota: valor("m-nota"),
      emailPago: emailPagoLimpio,
      operacion: operacionLimpia,
      comprobante: valor("m-comprobante"),
      duenoUid: usuarioActual.uid,
      duenoEmail: usuarioActual.email,
      estado: "pendiente",
      suscripcion: "pendiente",
      suscripcionDesde: "",
      ultimoPago: "",
      proximoPago: "",
      creado: new Date().toISOString()
    };

    // --- LIMITE 1 COLLAR = 1 MASCOTA ---
    const qMis = query(collection(window.firebaseDB.db, "mascotas"), where("duenoUid", "==", usuarioActual.uid));
    const snapMis = await getDocs(qMis);
    const cantMascotas = snapMis.size;
    let cantCollares = 0;
    try{
      const qPagos = query(collection(window.firebaseDB.db, "reclamos"), where("uid", "==", usuarioActual.uid));
      const snapPagos = await getDocs(qPagos);
      snapPagos.forEach((d) => {
        if(Number(d.data().monto) === 20000) cantCollares++;
      });
      if(emailPagoLimpio){
        const qEmailPago = query(collection(window.firebaseDB.db, "reclamos"), where("email", "==", emailPagoLimpio));
        const snapEmailPago = await getDocs(qEmailPago);
        snapEmailPago.forEach((d) => {
          if(Number(d.data().monto) === 20000 && d.data().uid !== usuarioActual.uid) cantCollares++;
        });
      }
    } catch(e){
      console.log("No se pudo contar collares:", e);
    }
    let permitidas = cantCollares;
    if(permitidas < 1) permitidas = 1;
    if(cantMascotas >= permitidas){
      alert("Ya tenés " + cantMascotas + " mascota(s) y " + cantCollares + " collar(es) comprado(s). Para agregar otra mascota tenés que comprar otro collar.");
      window.location.href = "/productos/collar-nfc/";
      return;
    }

    const idBonito = await generarIdMascota();

    // --- REVISAR SI YA PAGO ANTES DE CREAR LA MASCOTA ---
    let yaPago = false;
    let fechaPago = "";
    try{
      if(operacionLimpia){
        const qOp = query(collection(window.firebaseDB.db, "reclamos"), where("operacion", "==", operacionLimpia));
        const snapOp = await getDocs(qOp);
        if(!snapOp.empty){
          yaPago = true;
          snapOp.forEach((d) => { fechaPago = d.data().fecha || ""; });
        }
      }
      if(!yaPago && emailPagoLimpio){
        const qEmail = query(collection(window.firebaseDB.db, "reclamos"), where("email", "==", emailPagoLimpio));
        const snapEmail = await getDocs(qEmail);
        if(!snapEmail.empty){
          yaPago = true;
          snapEmail.forEach((d) => { fechaPago = d.data().fecha || ""; });
        }
      }
    } catch(e){
      console.log("No se pudo revisar pago:", e);
    }

    if(yaPago){
      datos.estado = "activa";
      datos.suscripcion = "al dia";
      datos.ultimoPago = fechaPago;
      // --- PREVENTA: si pago antes del 1/2/2027, la suscripcion arranca el 1/2/2027 ---
      const inicioPreventa = new Date("2027-02-01T00:00:00");
      if(new Date() < inicioPreventa){
        datos.suscripcionDesde = "2027-02-01";
        datos.proximoPago = "2027-03-01";
      } else {
        datos.suscripcionDesde = new Date().toISOString().slice(0,10);
        const prox = new Date(Date.now() + 30*24*60*60*1000);
        datos.proximoPago = prox.toISOString().slice(0,10);
      }
    }

    await setDoc(doc(window.firebaseDB.db, "mascotas", idBonito), datos);

    if(yaPago){
      alert("Listo! Como ya habias pagado, tu mascota quedo activada al toque.");
    } else {
      alert("Listo! Tu mascota quedo creada y en revision.");
    }
    window.location.href = "/mascotas/pets/?id=" + idBonito;
  } catch(err){
    alert("Error: " + err.message);
    boton.disabled = false;
    boton.textContent = "Crear página de mi mascota";
  }
});