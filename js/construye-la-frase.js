const frases = [
  "La niña juega en el parque",
  "El gato duerme tranquilo",
  "Vamos a comer manzanas",
  "Me gusta la música clásica",
  "Hoy el cielo está azul",
  "Mi hermano corre rápido",
  "La maestra lee un cuento",
  "El perro ladra fuerte",
  "Papá cocina una pizza",
  "Los niños cantan felices"
];

let indice = 0;
let fraseActual = [];
let seleccionUsuario = [];
let frasesCorrectas = [];
let frasesIncorrectas = [];

const contenedorFrase = document.getElementById("frase-container");
const contenedorPalabras = document.getElementById("palabras-container");
const resultado = document.getElementById("resultado");
const btnReiniciar = document.getElementById("reiniciar");
const btnVolver = document.getElementById("volver");
const mascota = document.getElementById("mascota");

const audioAcierto = document.getElementById("sonido-acierto");
const audioError = document.getElementById("sonido-error");

function mostrarFrase() {
  fraseActual = frases[indice].split(" ");
  seleccionUsuario = [];
  contenedorFrase.textContent = "";
  contenedorPalabras.innerHTML = "";

  const palabrasMezcladas = [...fraseActual].sort(() => Math.random() - 0.5);
  palabrasMezcladas.forEach(palabra => {
    const btn = document.createElement("button");
    btn.textContent = palabra;
    btn.addEventListener("click", () => seleccionarPalabra(palabra, btn));
    contenedorPalabras.appendChild(btn);
  });
}

function seleccionarPalabra(palabra, boton) {
  seleccionUsuario.push(palabra);
  boton.disabled = true;
  actualizarFrase();

  if (seleccionUsuario.length === fraseActual.length) {
    verificarFrase();
  }
}

function actualizarFrase() {
  contenedorFrase.textContent = seleccionUsuario.join(" ");
}

function verificarFrase() {
  const correcta = seleccionUsuario.join(" ") === fraseActual.join(" ");
  if (correcta) {
    frasesCorrectas.push(frases[indice]);
    audioAcierto.play();
    mascota.textContent = "🎉";
  } else {
    frasesIncorrectas.push(frases[indice]);
    audioError.play();
    mascota.textContent = "😢";
  }

  guardarProgreso();

  setTimeout(() => {
    mascota.textContent = "🐶";
    indice++;
    if (indice < frases.length) {
      mostrarFrase();
    } else {
      mostrarResumen();
    }
  }, 1000);
}

function mostrarResumen() {
  resultado.classList.remove("oculto");
  btnVolver.classList.remove("oculto");
  resultado.innerHTML = `
    <h3>Resumen:</h3>
    <p>✅ Frases correctas: ${frasesCorrectas.length}</p>
    <ul>${frasesCorrectas.map(f => `<li>✔️ ${f}</li>`).join("")}</ul>
    <p>❌ Frases incorrectas: ${frasesIncorrectas.length}</p>
    <ul>${frasesIncorrectas.map(f => `<li>❌ ${f}</li>`).join("")}</ul>
  `;
}

function guardarProgreso() {
  localStorage.setItem("frasesCorrectas", JSON.stringify(frasesCorrectas));
  localStorage.setItem("frasesIncorrectas", JSON.stringify(frasesIncorrectas));
}

function reiniciarJuego() {
  indice = 0;
  frasesCorrectas = [];
  frasesIncorrectas = [];
  resultado.classList.add("oculto");
  btnVolver.classList.add("oculto");
  mostrarFrase();
}

btnReiniciar.addEventListener("click", reiniciarJuego);

mostrarFrase();
