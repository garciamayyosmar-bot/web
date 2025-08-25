const todasLasLetras = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
let letrasDisponibles = [];
let letraObjetivo = '';

// Cargamos los audios desde el DOM
const sonidoCorrecto = document.getElementById('audio-correcto');
const sonidoError = document.getElementById('audio-error');

// ✅ Función para hablar con buena sincronización
function hablar(texto) {
  speechSynthesis.cancel();
  requestAnimationFrame(() => {
    const mensaje = new SpeechSynthesisUtterance(texto);
    speechSynthesis.speak(mensaje);
  });
}

function iniciarJuego() {
  hablar("Abecedario Interactivo");

  letrasDisponibles = obtenerLetrasFaltantes();
  if (letrasDisponibles.length === 0) {
    mostrarMensajeFinal();
    return;
  }
  elegirNuevaLetra();
  mostrarProgreso();
  ocultarMascota();
  ocultarBotonVolver();
  ocultarMensajeFinal();
}

function obtenerLetrasFaltantes() {
  const progreso = JSON.parse(localStorage.getItem('letrasCompletadas')) || [];
  return todasLasLetras.filter(l => !progreso.includes(l));
}

function elegirNuevaLetra() {
  const aleatoria = letrasDisponibles[Math.floor(Math.random() * letrasDisponibles.length)];
  letraObjetivo = aleatoria;
  document.getElementById('letraObjetivo').textContent = letraObjetivo;
  generarOpciones();

  hablar(`Encuentra la letra ${letraObjetivo}`);
}

function generarOpciones() {
  const juego = document.getElementById('juego');
  juego.innerHTML = '';

  const opciones = [...letrasDisponibles]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  if (!opciones.includes(letraObjetivo)) {
    opciones[Math.floor(Math.random() * opciones.length)] = letraObjetivo;
  }

  opciones.forEach(letra => {
    const btn = document.createElement('button');
    btn.textContent = letra;
    btn.className = 'letra';
    btn.onclick = () => manejarClickLetra(letra, btn);
    juego.appendChild(btn);
  });
}

function manejarClickLetra(letra, btn) {
  if (letra === letraObjetivo) {
    sonidoCorrecto.play();
    hablar('¡Muy bien!');

    btn.classList.add('correcta');
    mostrarMascota();
    guardarLetraCompletada(letra);
    setTimeout(() => {
      iniciarJuego();
      ocultarMascota();
    }, 1000);
  } else {
    sonidoError.play();
    btn.classList.add('incorrecta', 'temblor');
    setTimeout(() => btn.classList.remove('temblor'), 500);
  }
}

function guardarLetraCompletada(letra) {
  const progreso = JSON.parse(localStorage.getItem('letrasCompletadas')) || [];
  if (!progreso.includes(letra)) {
    progreso.push(letra);
    localStorage.setItem('letrasCompletadas', JSON.stringify(progreso));
  }
}

function mostrarProgreso() {
  const contenedor = document.getElementById('progreso');
  contenedor.innerHTML = '';
  const progreso = JSON.parse(localStorage.getItem('letrasCompletadas')) || [];

  todasLasLetras.forEach(letra => {
    const span = document.createElement('span');
    span.textContent = letra;
    span.className = 'letra-progreso';
    if (progreso.includes(letra)) span.classList.add('completada');
    contenedor.appendChild(span);
  });
}

function mostrarMensajeFinal() {
  document.getElementById('letraObjetivo').textContent = '-';
  document.getElementById('juego').innerHTML = '';
  document.getElementById('mensajeFinal').classList.remove('oculto');
  mostrarBotonVolver();

  hablar('¡Felicidades, completaste el abecedario ! Muy bien');
}

function reiniciarJuego() {
  localStorage.removeItem('letrasCompletadas');
  iniciarJuego();
  ocultarMensajeFinal();
  ocultarBotonVolver();
  ocultarMascota();
}

function mostrarMascota() {
  const mascota = document.getElementById('mascota');
  mascota.textContent = '👏 ¡Muy bien!';
  mascota.classList.remove('oculto');
}

function ocultarMascota() {
  document.getElementById('mascota').classList.add('oculto');
}

function mostrarBotonVolver() {
  document.getElementById('volver').classList.remove('oculto');
}

function ocultarBotonVolver() {
  document.getElementById('volver').classList.add('oculto');
}

function ocultarMensajeFinal() {
  document.getElementById('mensajeFinal').classList.add('oculto');
}

window.onload = iniciarJuego;
