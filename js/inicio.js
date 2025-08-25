const introAudio = new Audio('sonidos/intro.mp3');
const juegoAudio = new Audio('sonidos/juegos-intro.mp3');
const abecedarioAudio = new Audio('sonidos/abecedario.mp3');
const juegosAudio = new Audio('sonidos/Juegos_Divertidos.mp3');

document.getElementById("startBtn").addEventListener("click", () => {
  document.querySelector(".intro").classList.add("hidden");
  document.querySelector(".contenido").classList.remove("hidden");
  playJuego();
});

// Intro
function playIntro() {
  introAudio.play();
}
function pauseIntro() {
  introAudio.pause();
  introAudio.currentTime = 0;
}

// Selecciona un juego
function playJuego() {
  juegoAudio.play();
}
function pauseJuego() {
  juegoAudio.pause();
  juegoAudio.currentTime = 0;
}

// Abecedario
function playAbecedario(e) {
  e.stopPropagation();
  abecedarioAudio.play();
}
function pauseAbecedario(e) {
  e.stopPropagation();
  abecedarioAudio.pause();
  abecedarioAudio.currentTime = 0;
}

// Juegos
function playJuegos(e) {
  e.stopPropagation();
  juegosAudio.play();
}
function pauseJuegos(e) {
  e.stopPropagation();
  juegosAudio.pause();
  juegosAudio.currentTime = 0;
}

// ==========================
// CUENTOS - Voz femenina
// ==========================

// Función para seleccionar voz femenina en español
function getVozFemeninaEspanol() {
  const voces = speechSynthesis.getVoices();
  return voces.find(v =>
    v.lang.startsWith("es") &&
    (
      v.name.toLowerCase().includes("female") ||
      v.name.toLowerCase().includes("paulina") || // Microsoft
      v.name.toLowerCase().includes("lucia") ||   // Google
      v.name.toLowerCase().includes("mujer") ||
      v.name.toLowerCase().includes("español")
    )
  ) || voces.find(v => v.lang.startsWith("es"));
}

// Reproduce solo la voz
function playCuentos(e) {
  if (e) e.stopPropagation();
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance("Vamos a leer cuentos juntos");
  utterance.lang = "es-MX";
  utterance.voice = getVozFemeninaEspanol();

  speechSynthesis.speak(utterance);
}

// Reproduce la voz y luego redirige
function playCuentosConRedireccion(e) {
  if (e) e.stopPropagation();
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance("Vamos a leer cuentos juntos");
  utterance.lang = "es-MX";
  utterance.voice = getVozFemeninaEspanol();

  utterance.onend = () => {
    window.location.href = 'paginas/Lecturas.html';
  };

  speechSynthesis.speak(utterance);
}

// Detiene cualquier voz en curso
function pauseCuentos(e) {
  if (e) e.stopPropagation();
  speechSynthesis.cancel();
}

// Asegura que las voces estén disponibles
if (typeof speechSynthesis !== "undefined") {
  window.speechSynthesis.onvoiceschanged = () => {
    speechSynthesis.getVoices();
  };
}
