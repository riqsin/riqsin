// --- AVISO - PAGINA EN PROCESO ---
// --- Aparece cuando entras a la pagina ---

document.body.insertAdjacentHTML("beforeend", `
  <div id="aviso" class="aviso">
    <div class="aviso-caja">
      <p class="aviso-emoji">🚧</p>
      <h2>Pagina web en proceso</h2>
      <p class="aviso-texto">Estamos preparando algo para vos.<br>Por ahora podes chusmear, pero el estreno oficial es el:</p>
      <p class="aviso-fecha">1 de febrero de 2027</p>

      <!-- --- CONTADOR --- -->
      <div class="contador">
        <div><span id="c-dias">00</span><small>Dias</small></div>
        <div><span id="c-horas">00</span><small>Horas</small></div>
        <div><span id="c-min">00</span><small>Min</small></div>
        <div><span id="c-seg">00</span><small>Seg</small></div>
      </div>

      <button id="aviso-btn" class="aviso-btn">Entrar igual</button>
      <p class="aviso-chico">Te avisamos cuando este lista en nuestro IG @nfc.riqsin</p>
    </div>
  </div>
`);

// --- CERRAR CUANDO TOCAS EL BOTON ---
document.getElementById("aviso-btn").onclick = () => {
  document.getElementById("aviso").style.display = "none";
};

// --- CONTADOR HASTA EL 1 DE FEBRERO DE 2027 ---
const fechaEstreno = new Date("2027-02-01T00:00:00").getTime();

function actualizarContador(){
  const ahora = new Date().getTime();
  const falta = fechaEstreno - ahora;

  if(falta <= 0){
    document.getElementById("c-dias").textContent = "00";
    document.getElementById("c-horas").textContent = "00";
    document.getElementById("c-min").textContent = "00";
    document.getElementById("c-seg").textContent = "00";
    return;
  }

  const dias = Math.floor(falta / (1000 * 60 * 60 * 24));
  const horas = Math.floor((falta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const min = Math.floor((falta % (1000 * 60 * 60)) / (1000 * 60));
  const seg = Math.floor((falta % (1000 * 60)) / 1000);

  document.getElementById("c-dias").textContent = dias;
  document.getElementById("c-horas").textContent = horas;
  document.getElementById("c-min").textContent = min;
  document.getElementById("c-seg").textContent = seg;
}

actualizarContador();
setInterval(actualizarContador, 1000);