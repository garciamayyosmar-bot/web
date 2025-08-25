const letras = [
  { letra: 'A', palabra: 'de Árbol', emoji: '🌳' },
  { letra: 'B', palabra: 'de Ballena', emoji: '🐳' },
  { letra: 'C', palabra: 'de Casa', emoji: '🏠' },
  { letra: 'D', palabra: 'de Dado', emoji: '🎲' },
  { letra: 'E', palabra: 'de Elefante', emoji: '🐘' },
  { letra: 'F', palabra: 'de Foca', emoji: '🦭' },
  { letra: 'G', palabra: 'de Gato', emoji: '🐱' },
  { letra: 'H', palabra: 'de Helado', emoji: '🍦' },
  { letra: 'I', palabra: 'de Isla', emoji: '🏝️' },
  { letra: 'J', palabra: 'de Jirafa', emoji: '🦒' },
  { letra: 'K', palabra: 'de Koala', emoji: '🐨' },
  { letra: 'L', palabra: 'de León', emoji: '🦁' },
  { letra: 'M', palabra: 'de Manzana', emoji: '🍎' },
  { letra: 'N', palabra: 'de Nube', emoji: '☁️' },
  { letra: 'Ñ', palabra: 'de Ñandú', emoji: '🪿' },
  { letra: 'O', palabra: 'de Oso', emoji: '🐻' },
  { letra: 'P', palabra: 'de Pelota', emoji: '⚽' },
  { letra: 'Q', palabra: 'de Queso', emoji: '🧀' },
  { letra: 'R', palabra: 'de Ratón', emoji: '🐭' },
  { letra: 'S', palabra: 'de Sapo', emoji: '🐸' },
  { letra: 'T', palabra: 'de Tigre', emoji: '🐯' },
  { letra: 'U', palabra: 'de Uva', emoji: '🍇' },
  { letra: 'V', palabra: 'de Vaca', emoji: '🐮' },
  { letra: 'W', palabra: 'de Wafle', emoji: '🧇' },
  { letra: 'X', palabra: 'de Xilófono', emoji: '🎼' },
  { letra: 'Y', palabra: 'de Yate', emoji: '🛥️' },
  { letra: 'Z', palabra: 'de Zorro', emoji: '🦊' }
];

const letrasContainer = document.getElementById('letrasContainer');
const infoBox = document.getElementById('infoBox');
const mascota = document.getElementById('mascota');
const felicitacion = document.getElementById('felicitacion');
const volver = document.querySelector('.volver');
const musica = document.getElementById('musicaFondo');

// Reproducir música al iniciar
musica.volume = 0.2;
musica.play();

let progreso = JSON.parse(localStorage.getItem('progresoAbecedario')) || [];

letras.forEach(({ letra, palabra, emoji }) => {
  const btn = document.createElement('button');
  btn.textContent = letra;
  btn.classList.add('letra');
  if (progreso.includes(letra)) btn.classList.add('visto');

  btn.addEventListener('click', () => {
    // Mostrar palabra con emoji al instante
    infoBox.textContent = `${palabra} ${emoji}`;

    // Cancelar voz anterior y hablar en el siguiente frame
    speechSynthesis.cancel();
    requestAnimationFrame(() => {
      const mensaje = new SpeechSynthesisUtterance(`${letra}, ${palabra}`);
      speechSynthesis.speak(mensaje);
    });

    // Agregar animación visual al botón
    btn.classList.add('animado');
    setTimeout(() => btn.classList.remove('animado'), 300);

    // Guardar progreso
    if (!progreso.includes(letra)) {
      progreso.push(letra);
      btn.classList.add('visto');
      localStorage.setItem('progresoAbecedario', JSON.stringify(progreso));
    }

    // Mostrar emoji divertido
    const emojisMascota = ['👏', '🐵', '🐸', '🎉'];
    mascota.textContent = emojisMascota[Math.floor(Math.random() * emojisMascota.length)];

    // Mostrar felicitación si se completó todo
    if (progreso.length === letras.length) {
      felicitacion.classList.remove('hidden');
      volver.classList.remove('hidden');
    }
  });

  letrasContainer.appendChild(btn);
});

// Mostrar felicitación si ya estaba completo antes
if (progreso.length === letras.length) {
  felicitacion.classList.remove('hidden');
  volver.classList.remove('hidden');
}

// Botón para limpiar progreso
const btnLimpiar = document.getElementById('limpiarProgreso');
btnLimpiar.addEventListener('click', () => {
  const confirmar = confirm("¿Estás seguro de que quieres borrar tu progreso?");
  if (confirmar) {
    localStorage.removeItem('progresoAbecedario');
    location.reload();
  }
});
