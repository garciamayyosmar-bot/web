const preguntas = [
  { icono: "🍎", correcta: "manzana", opciones: ["pera", "manzana", "plátano"] },
  { icono: "🐱", correcta: "gato", opciones: ["gato", "perro", "conejo"] },
  { icono: "🚗", correcta: "auto", opciones: ["camión", "bicicleta", "auto"] },
  { icono: "🌞", correcta: "sol", opciones: ["luna", "estrella", "sol"] },
  { icono: "🧀", correcta: "queso", opciones: ["pan", "queso", "leche"] },
  { icono: "🍌", correcta: "plátano", opciones: ["plátano", "manzana", "uvas"] },
  { icono: "🐶", correcta: "perro", opciones: ["gato", "ratón", "perro"] },
  { icono: "👟", correcta: "zapato", opciones: ["gorra", "camisa", "zapato"] },
];

let index = 0;
let buenas = 0;
let malas = 0;

const icono = document.getElementById("icono");
const opciones = document.getElementById("opciones");
const feedback = document.getElementById("feedback");
const mascota = document.getElementById("mascota");
const btnSiguiente = document.getElementById("siguiente");
const resumen = document.getElementById("resumen");
const volver = document.getElementById("volver");
const reiniciar = document.getElementById("reiniciar");

const sonidoAcierto = document.getElementById("sonido-acierto");
const sonidoError = document.getElementById("sonido-error");

function cargarPregunta() {
  const pregunta = preguntas[index];
  icono.textContent = pregunta.icono;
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
  mascota.textContent = "🎉";
  feedback.textContent = "¡Lo hiciste genial!";
  localStorage.setItem("elige_buenas", buenas);
  localStorage.setItem("elige_malas", malas);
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
