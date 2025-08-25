const board = document.getElementById('game-board');
const restartBtn = document.getElementById('restart');
const volverBtn = document.getElementById('volver');

const audioCorrecto = document.getElementById('audio-acierto');
const audioError = document.getElementById('audio-error');
const audioClick = document.getElementById('audio-click');

const pares = [
  { tipo: 'palabra', contenido: 'gato', id: 1 },
  { tipo: 'imagen', contenido: '🐱', id: 1 },
  { tipo: 'palabra', contenido: 'casa', id: 2 },
  { tipo: 'imagen', contenido: '🏠', id: 2 },
  { tipo: 'palabra', contenido: 'perro', id: 3 },
  { tipo: 'imagen', contenido: '🐶', id: 3 },
  { tipo: 'palabra', contenido: 'árbol', id: 4 },
  { tipo: 'imagen', contenido: '🌳', id: 4 },
  { tipo: 'palabra', contenido: 'sol', id: 5 },
  { tipo: 'imagen', contenido: '☀️', id: 5 },
  { tipo: 'palabra', contenido: 'luna', id: 6 },
  { tipo: 'imagen', contenido: '🌙', id: 6 },
  { tipo: 'palabra', contenido: 'flor', id: 7 },
  { tipo: 'imagen', contenido: '🌸', id: 7 },
  { tipo: 'palabra', contenido: 'pez', id: 8 },
  { tipo: 'imagen', contenido: '🐟', id: 8 }
];

let mezclado = [];
let primera = null;
let segunda = null;
let bloqueado = false;
let aciertos = 0;

function mezclarCartas() {
  mezclado = [...pares].sort(() => Math.random() - 0.5);
}

function crearTablero() {
  board.innerHTML = '';
  aciertos = 0;
  mezclarCartas();

  mezclado.forEach((carta, index) => {
    const div = document.createElement('div');
    div.classList.add('card');
    div.dataset.id = carta.id;
    div.dataset.tipo = carta.tipo;
    div.dataset.index = index;

    const front = document.createElement('div');
    front.classList.add('front');
    front.textContent = '❓';

    const back = document.createElement('div');
    back.classList.add('back');
    back.innerHTML = carta.contenido;

    div.appendChild(front);
    div.appendChild(back);

    div.addEventListener('click', () => manejarClick(div));
    board.appendChild(div);
  });

  const mensaje = document.getElementById('mensaje-final');
  if (mensaje) mensaje.remove();
  volverBtn.classList.add('oculto');
}

function manejarClick(carta) {
  if (bloqueado || carta.classList.contains('flipped') || carta.classList.contains('matched')) return;

  audioClick.play();
  carta.classList.add('flipped');

  if (!primera) {
    primera = carta;
  } else {
    segunda = carta;
    bloquearTablero();
    verificarPareja();
  }
}

function bloquearTablero() {
  bloqueado = true;
}

function desbloquearTablero() {
  bloqueado = false;
}

function verificarPareja() {
  if (primera.dataset.id === segunda.dataset.id && primera !== segunda) {
    audioCorrecto.play();
    primera.classList.add('matched');
    segunda.classList.add('matched');
    aciertos++;

    if (aciertos === pares.length / 2) {
      setTimeout(mostrarMensajeFinal, 600);
    }

    resetSeleccion();
  } else {
    audioError.play();
    setTimeout(() => {
      primera.classList.remove('flipped');
      segunda.classList.remove('flipped');
      resetSeleccion();
    }, 1000);
  }
}

function resetSeleccion() {
  primera = null;
  segunda = null;
  desbloquearTablero();
}

function mostrarMensajeFinal() {
  const mensaje = document.createElement('div');
  mensaje.id = 'mensaje-final';
  mensaje.innerHTML = '🎉 ¡Felicidades por completar el memorama!';

  document.querySelector('.container').appendChild(mensaje);
  volverBtn.classList.remove('oculto');
}

restartBtn.addEventListener('click', crearTablero);
crearTablero();
