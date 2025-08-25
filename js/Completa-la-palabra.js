const preguntas = [
  { icono: "🍌", incompleta: "pla___o", correcta: "tán", opciones: ["n", "tán", "ta"] },
  { icono: "🐶", incompleta: "pe__o", correcta: "rr", opciones: ["r", "rr", "rro"] },
  { icono: "🚗", incompleta: "au_o", correcta: "t", opciones: ["t", "d", "b"] },
  { icono: "🐱", incompleta: "ga_o", correcta: "t", opciones: ["t", "d", "n"] },
  { icono: "🍎", incompleta: "man___a", correcta: "zan", opciones: ["san", "zan", "dan"] },

  // 10 nuevas preguntas
  { icono: "🍓", incompleta: "fre__a", correcta: "sa", opciones: ["sa", "ce", "za"] },
  { icono: "🦷", incompleta: "den_ista", correcta: "t", opciones: ["d", "t", "p"] },
  { icono: "🐸", incompleta: "ra_a", correcta: "n", opciones: ["n", "ña", "ma"] },
  { icono: "🌞", incompleta: "so_", correcta: "l", opciones: ["n", "l", "r"] },
  { icono: "👟", incompleta: "te_is", correcta: "n", opciones: ["m", "n", "r"] },
  { icono: "🐘", incompleta: "elefa__e", correcta: "nt", opciones: ["nt", "t", "d"] },
  { icono: "🍰", incompleta: "pas_el", correcta: "t", opciones: ["t", "p", "n"] },
  { icono: "🐠", incompleta: "pe_", correcta: "z", opciones: ["s", "z", "c"] },
  { icono: "🚲", incompleta: "bici__eta", correcta: "cl", opciones: ["pl", "cl", "gl"] },
  { icono: "🐦", incompleta: "pa__ro", correcta: "ja", opciones: ["g", "ja", "h"] },

  // 10 nuevas preguntas mas
  { icono: "🍍", incompleta: "pi_a", correcta: "ñ", opciones: ["n", "m", "ñ"] },
  { icono: "🦁", incompleta: "le_n", correcta: "ó", opciones: ["o", "ó", "u"] },
  { icono: "🌽", incompleta: "ma__", correcta: "íz", opciones: ["is", "íz", "es"] },
  { icono: "🦉", incompleta: "bú_o", correcta: "h", opciones: ["j", "h", "g"] },
  { icono: "🥕", incompleta: "z__ahoria", correcta: "an", opciones: ["en", "an", "on"] },
  { icono: "🍇", incompleta: "u__s", correcta: "va", opciones: ["fa", "va", "ba"] },
  { icono: "🐢", incompleta: "tor_uga", correcta: "t", opciones: ["d", "t", "r"] },
  { icono: "🌵", incompleta: "ca__us", correcta: "ct", opciones: ["ct", "gt", "pt"] },
  { icono: "🦆", incompleta: "pa_o", correcta: "t", opciones: ["t", "d", "p"] },
  { icono: "🍄", incompleta: "ho_gos", correcta: "n", opciones: ["n", "m", "ñ"] },
  { icono: "🦒", incompleta: "j_rafa", correcta: "i", opciones: ["e", "i", "y"] },
  { icono: "🐍", incompleta: "ser_iente", correcta: "p", opciones: ["v", "p", "b"] },
  { icono: "🍋", incompleta: "li_ón", correcta: "m", opciones: ["n", "m", "r"] },
  { icono: "🐝", incompleta: "a__ja", correcta: "be", opciones: ["ve", "be", "pe"] },
  { icono: "🦜", incompleta: "L__o", correcta: "or", opciones: ["ro", "or", "to"] }
];

let index = 0;
let buenas = 0;
let malas = 0;

const icono = document.getElementById("icono");
const palabra = document.getElementById("palabra");
const opciones = document.getElementById("opciones");
const feedback = document.getElementById("feedback");
const mascota = document.getElementById("mascota");
const btnSiguiente = document.getElementById("siguiente");
const volver = document.getElementById("volver");
const reiniciar = document.getElementById("reiniciar");
const resumen = document.getElementById("resumen");

const sonidoAcierto = document.getElementById("sonido-acierto");
const sonidoError = document.getElementById("sonido-error");

function cargarPregunta() {
  const pregunta = preguntas[index];
  icono.textContent = pregunta.icono;
  palabra.textContent = pregunta.incompleta;
  opciones.innerHTML = "";

  pregunta.opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = () => verificarRespuesta(op);
    opciones.appendChild(btn);
  });

  feedback.textContent = "";
  mascota.textContent = "🐶";
  btnSiguiente.classList.add("oculto");
}

function verificarRespuesta(seleccion) {
  const correcta = preguntas[index].correcta;
  if (seleccion === correcta) {
    feedback.textContent = "¡Muy bien!";
    mascota.textContent = "🎉";
    sonidoAcierto.play();
    buenas++;

    opciones.querySelectorAll("button").forEach(btn => btn.disabled = true);

    setTimeout(() => {
      index++;
      if (index < preguntas.length) {
        cargarPregunta();
      } else {
        mostrarResumen();
      }
    }, 1200);
  } else {
    feedback.textContent = `Ups... era "${correcta}"`;
    mascota.textContent = "😢";
    sonidoError.play();
    malas++;
    opciones.querySelectorAll("button").forEach(btn => btn.disabled = true);
    btnSiguiente.classList.remove("oculto");
  }
}

btnSiguiente.onclick = () => {
  index++;
  if (index < preguntas.length) {
    cargarPregunta();
  } else {
    mostrarResumen();
  }
};

function mostrarResumen() {
  document.querySelector(".pregunta").style.display = "none";
  resumen.classList.remove("oculto");
  document.getElementById("buenas").textContent = buenas;
  document.getElementById("malas").textContent = malas;
  volver.classList.remove("oculto");
  reiniciar.classList.remove("oculto");
  mascota.textContent = "🎊";
  feedback.textContent = "¡Lo hiciste genial!";
  localStorage.setItem("completa_buenas", buenas);
  localStorage.setItem("completa_malas", malas);
}

function reiniciarJuego() {
  index = 0;
  buenas = 0;
  malas = 0;
  document.querySelector(".pregunta").style.display = "block";
  resumen.classList.add("oculto");
  volver.classList.add("oculto");
  reiniciar.classList.add("oculto");
  cargarPregunta();
}

cargarPregunta();
