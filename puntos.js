// --- SUMAR PUNTOS AUTOMATICO ---
async function sumarPuntos(uid, cantidad, motivo){
  if(!uid || !window.firebaseDB) return;
  try{
    const { doc, getDoc, setDoc, updateDoc, increment } = window.firebaseDB;
    const ref = doc(window.firebaseDB.db, "puntos", uid);
    const snap = await getDoc(ref);
    if(!snap.exists()){
      await setDoc(ref, {
        total: cantidad,
        historial: [{ puntos: cantidad, motivo: motivo, fecha: new Date().toISOString().slice(0,10) }]
      });
    } else {
      const viejo = snap.data().historial || [];
      viejo.push({ puntos: cantidad, motivo: motivo, fecha: new Date().toISOString().slice(0,10) });
      await updateDoc(ref, {
        total: increment(cantidad),
        historial: viejo
      });
    }
  } catch(err){
    console.log("Error sumando puntos:", err);
  }
}
window.sumarPuntos = sumarPuntos;