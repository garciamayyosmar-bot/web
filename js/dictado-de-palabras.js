const palabras = [
  "perro", "gato", "sol", "luna", "flor", "árbol", "mar", "nube", "ratón", "zapato",
  "mesa", "silla", "pato", "pelota", "camión", "avión", "nieve", "hoja", "fuego", "viento"
];

const emojisPorPalabra = {
  perro: "🐶",
  gato: "🐱",
  sol: "☀️",
  luna: "🌙",
  flor: "🌸",
  árbol: "🌳",
  mar: "🌊",
  nube: "☁️",
  ratón: "🐭",
  zapato: "👟",
  mesa: "🛋️",
  silla: "🪑",
  pato: "🦆",
  pelota: "⚽",
  camión: "🚛",
  avión: "✈️",
  nieve: "❄️",
  hoja: "🍃",
  fuego: "🔥",
  viento: "🌬️"
};

// Siempre iniciar desde cero
let indice = 0;
let palabrasAcertadas = [];
let palabrasErroneas = [];

const btnEscuchar = document.getElementById("btnEscuchar");
const btnVerificar = document.getElementById("btnVerificar");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnLimpiar = document.getElementById("btnLimpiar");
const respuestaInput = document.getElementById("respuesta");
const resumen = document.getElementById("resumen");
const listaCorrectas = document.getElementById("lista-correctas");
const listaIncorrectas = document.getElementById("lista-incorrectas");
const volverBtn = document.getElementById("volver");
const sonidoAcierto = document.getElementById("sonido-acierto");
const sonidoError = document.getElementById("sonido-error");
const mascota = document.getElementById("mascota");
const contador = document.getElementById("contador");

let puedeHablar = true;

function hablar(texto, callback = null) {
  if (!puedeHablar) return;
  puedeHablar = false;
  speechSynthesis.cancel();

  setTimeout(() => {
    const utter = new SpeechSynthesisUtterance(texto);
    utter.lang = "es-ES";
    utter.onend = () => {
      puedeHablar = true;
      if (callback) callback();
    };
    speechSynthesis.speak(utter);
  }, 100);
}

function quitarAcentos(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function actualizarContador() {
  contador.textContent = `Palabra ${indice + 1} de ${palabras.length}`;
}

function siguientePalabra() {
  respuestaInput.value = "";
  btnVerificar.disabled = true;

  if (indice < palabras.length) {
    actualizarContador();
    const palabraActual = palabras[indice];
    mascota.textContent = emojisPorPalabra[palabraActual] || "❓";
  } else {
    mostrarResumen();
  }
}

btnEscuchar.addEventListener("click", () => {
  if (indice < palabras.length) {
    hablar(palabras[indice]);
  }
});

btnVerificar.addEventListener("click", () => {
  if (indice >= palabras.length) return;

  const respuesta = quitarAcentos(respuestaInput.value.trim().toLowerCase());
  const correcta = quitarAcentos(palabras[indice].trim().toLowerCase());

  if (respuesta === correcta) {
    sonidoAcierto.play();
    mascota.textContent = "👏";
    if (!palabrasAcertadas.includes(palabras[indice])) {
      palabrasAcertadas.push(palabras[indice]);
    }
  } else {
    sonidoError.play();
    mascota.textContent = "😅";
    if (!palabrasErroneas.includes(palabras[indice])) {
      palabrasErroneas.push(palabras[indice]);
    }
  }

  indice++;
  guardarProgreso();

  setTimeout(() => {
    if (indice < palabras.length) {
      const palabraActual = palabras[indice];
      mascota.textContent = emojisPorPalabra[palabraActual] || "❓";
    }
    siguientePalabra();
    hablar(palabras[indice]);
  }, 1000);
});

btnReiniciar.addEventListener("click", () => {
  indice = 0;
  palabrasAcertadas = [];
  palabrasErroneas = [];
  respuestaInput.value = "";
  resumen.classList.add("oculto");
  volverBtn.classList.add("oculto");
  guardarProgreso();
  siguientePalabra();
  hablar(palabras[indice]);
});

btnLimpiar.addEventListener("click", () => {
  localStorage.removeItem("acertadasDictado");
  localStorage.removeItem("erroneasDictado");
  localStorage.removeItem("indiceDictado");
  alert("¡Progreso limpiado!");
  location.reload();
});

volverBtn.addEventListener("click", () => {
  resumen.classList.add("oculto");
  volverBtn.classList.add("oculto");
  siguientePalabra();
  hablar(palabras[indice]);
});

function mostrarResumen() {
  resumen.classList.remove("oculto");
  volverBtn.classList.remove("oculto");
  listaCorrectas.innerHTML = "";
  listaIncorrectas.innerHTML = "";

  palabrasAcertadas.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p} ${emojisPorPalabra[p] || ""}`;
    listaCorrectas.appendChild(li);
  });

  palabrasErroneas.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p} ${emojisPorPalabra[p] || ""}`;
    listaIncorrectas.appendChild(li);
  });
}

function guardarProgreso() {
  localStorage.setItem("acertadasDictado", JSON.stringify(palabrasAcertadas));
  localStorage.setItem("erroneasDictado", JSON.stringify(palabrasErroneas));
  localStorage.setItem("indiceDictado", indice);
}

respuestaInput.addEventListener("input", () => {
  btnVerificar.disabled = respuestaInput.value.trim() === "";
});

respuestaInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && respuestaInput.value.trim() !== "") {
    btnVerificar.click();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  siguientePalabra();
  hablar(palabras[indice]);
});
