// --- AVISO PREVENTA ---
// --- Aparece cuando entras a la pagina ---
// --- Preventa: abre 1/1/27 y cierra 1/2/27 ---

document.body.insertAdjacentHTML("beforeend", `
  <div id="aviso" class="aviso">
    <div class="aviso-caja">
      <p class="aviso-emoji">🔥</p>
      <h2 id="aviso-titulo">Preventa Riqsin</h2>
      <p class="aviso-texto" id="aviso-texto"></p>

      <!-- --- CONTADOR: CUANDO ABRE --- -->
      <p class="aviso-chico"><b>La preventa abre el 1 de enero de 2027</b></p>
      <div class="contador">
        <div><span id="a-dias">00</span><small>Días</small></div>
        <div><span id="a-horas">00</span><small>Horas</small></div>
        <div><span id="a-min">00</span><small>Min</small></div>
        <div><span id="a-seg">00</span><small>Seg</small></div>
      </div>

      <!-- --- CONTADOR: CUANDO CIERRA --- -->
      <p class="aviso-chico"><b>La preventa cierra el 1 de febrero de 2027</b></p>
      <div class="contador">
        <div><span id="c-dias">00</span><small>Días</small></div>
        <div><span id="c-horas">00</span><small>Horas</small></div>
        <div><span id="c-min">00</span><small>Min</small></div>
        <div><span id="c-seg">00</span><small>Seg</small></div>
      </div>

      <button id="aviso-btn" class="aviso-btn">Entrar igual</button>
      <p class="aviso-chico">Comprás en enero, fabricamos en febrero y los envíos salen desde el 15 de febrero. Seguinos en IG @riqsin.ar</p>
    </div>
  </div>
`);

// --- CERRAR CUANDO TOCAS EL BOTON ---
document.getElementById("aviso-btn").onclick = () => {
  document.getElementById("aviso").style.display = "none";
};

// --- FECHAS DE LA PREVENTA ---
const fechaAbre = new Date("2027-01-01T00:00:00").getTime();
const fechaCierra = new Date("2027-02-01T00:00:00").getTime();

// --- Pone un contador en pantalla ---
function ponerContador(prefijo, falta){
  if(falta < 0) falta = 0;
  const dias = Math.floor(falta / (1000 * 60 * 60 * 24));
  const horas = Math.floor((falta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const min = Math.floor((falta % (1000 * 60 * 60)) / (1000 * 60));
  const seg = Math.floor((falta % (1000 * 60)) / 1000);
  document.getElementById(prefijo + "-dias").textContent = dias;
  document.getElementById(prefijo + "-horas").textContent = horas;
  document.getElementById(prefijo + "-min").textContent = min;
  document.getElementById(prefijo + "-seg").textContent = seg;
}

function actualizarContador(){
  const ahora = new Date().getTime();
  ponerContador("a", fechaAbre - ahora);
  ponerContador("c", fechaCierra - ahora);

  // --- El texto cambia segun en que momento estamos ---
  const titulo = document.getElementById("aviso-titulo");
  const texto = document.getElementById("aviso-texto");
  const btn = document.getElementById("aviso-btn");
  if(ahora < fechaAbre){
    titulo.textContent = "Se viene la preventa 🔥";
    texto.innerHTML = "El <b>1 de enero</b> abrimos la preventa de la primera tanda del Collar NFC. Por ahora podés chusmear la página.";
    btn.textContent = "Entrar igual";
  } else if(ahora < fechaCierra){
    titulo.textContent = "¡Preventa abierta! 🔥";
    texto.innerHTML = "Ya podés comprar tu Collar NFC. La preventa <b>cierra el 1 de febrero</b>, ahí empezamos a fabricarlos y los envíos salen desde el 15 de febrero.";
    btn.textContent = "Ver el collar";
    btn.onclick = () => { window.location.href = "/productos/collar-nfc/"; };
  } else {
    titulo.textContent = "Preventa cerrada";
    texto.innerHTML = "Cerró la preventa de la primera tanda. Ya estamos fabricando y los envíos salen desde el <b>15 de febrero</b>.";
    btn.textContent = "Entrar igual";
  }
}

actualizarContador();
setInterval(actualizarContador, 1000);