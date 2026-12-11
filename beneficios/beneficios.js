const zona = document.getElementById("zona-puntos");
function esperarFirebase(){
  if(window.firebaseAuth && window.firebaseAuth.onAuthStateChanged){
    window.firebaseAuth.onAuthStateChanged(async (user) => {
      if(!user){ zona.innerHTML = '<p>Para ver tus puntos, <a href="/cuenta/">inicia sesion</a>.</p>'; return; }
      try{
        const { doc, getDoc } = window.firebaseDB;
        const snap = await getDoc(doc(window.firebaseDB.db, "puntos", user.uid));
        let total = 0;
        let historial = [];
        if(snap.exists()){ total = snap.data().total || 0; historial = snap.data().historial || []; }
        let html = '<p style="font-size:32px; font-weight:bold">' + total + ' puntos</p>';
        html += '<p class="chico">Te faltan ' + Math.max(0, 500 - total) + ' puntos para $1.000 de descuento.</p>';
        if(historial.length > 0){
          html += '<p><strong>Ultimos movimientos:</strong></p>';
          historial.slice(-5).reverse().forEach((h) => { html += '<p class="chico">+' + h.puntos + ' - ' + h.motivo + ' - ' + (h.fecha || "") + '</p>'; });
        } else {
          html += '<p class="chico">Todavia no tenes movimientos.</p>';
        }
        zona.innerHTML = html;
      } catch(err){ zona.innerHTML = "<p>Error: " + err.message + "</p>"; }
    });
  } else { setTimeout(esperarFirebase, 300); }
}
esperarFirebase();