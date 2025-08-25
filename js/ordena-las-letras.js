// Palabras del juego (puedes cambiar o ampliar)
const palabras = ["árbol", "ballena", "casa", "dado", "elefante", "flor", "gato", "huevo", "iglesia"];

let indice = 0; // índice de la palabra actual

// Elementos del DOM
const zonaOrigen   = document.getElementById("zona-origen");
const zonaDestino  = document.getElementById("zona-destino");
const mensaje      = document.getElementById("mensaje");
const btnVoz       = document.getElementById("btn-voz");
const btnVerificar = document.getElementById("btnVerificar");
const btnReiniciar = document.getElementById("reiniciar");
const mascota      = document.getElementById("mascota");

// Audios
const sAcierto = document.getElementById("sonido-acierto");
const sError   = document.getElementById("sonido-error");

// ---- Utilidades ----
function mezclar(array) {
  // Fisher–Yates
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function hablar(texto) {
  try {
    // detener locuciones anteriores para evitar solapes
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "es-MX"; // voz en español (México)
    u.rate = 0.95;    // velocidad cómoda para peques
    window.speechSynthesis.speak(u);
  } catch (e) {
    // si el navegador bloquea TTS no hacemos nada (no rompe el juego)
  }
}

// ---- Lógica principal ----
function cargarPalabra() {
  mensaje.textContent = "";
  mascota.classList.add("oculto");
  mascota.textContent = "";

  zonaOrigen.innerHTML = "";
  zonaDestino.innerHTML = "";

  if (indice >= palabras.length) {
    mensaje.textContent = "🎉 ¡Completaste todas las palabras!";
    btnVerificar.classList.add("oculto");
    btnVoz.classList.add("oculto");
    btnReiniciar.classList.remove("oculto");
    return;
  }

  // Mostrar letras desordenadas en la zona de origen
  const letras = mezclar(palabras[indice].split(""));
  letras.forEach((letra, i) => {
    const div = document.createElement("div");
    div.className = "letra";
    div.textContent = letra;
    div.draggable = true;
    div.id = `letra-${indice}-${i}`;

    div.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", div.id);
    });

    zonaOrigen.appendChild(div);
  });

  // Habilitar drops en ambas zonas
  [zonaOrigen, zonaDestino].forEach(zona => {
    zona.addEventListener("dragover", e => {
      e.preventDefault();
      zona.classList.add("dragover");
    });
    zona.addEventListener("dragleave", () => zona.classList.remove("dragover"));
    zona.addEventListener("drop", e => {
      e.preventDefault();
      zona.classList.remove("dragover");
      const id = e.dataTransfer.getData("text/plain");
      const letra = document.getElementById(id);
      if (!letra) return;

      // Si sueltas sobre otra letra, inserta antes; si no, al final
      const target = e.target;
      if (target.classList.contains("letra") && target.parentElement === zona) {
        zona.insertBefore(letra, target);
      } else {
        zona.appendChild(letra);
      }
    });
  });
}

// Verificar armado
btnVerificar.addEventListener("click", () => {
  if (indice >= palabras.length) return;

  const armado = [...zonaDestino.children].map(el => el.textContent).join("");
  const correcto = palabras[indice];

  if (armado.length !== correcto.length) {
    mensaje.textContent = "⚠️ Coloca todas las letras.";
    mensaje.style.color = "#ffec00";
    return;
  }

  if (armado === correcto) {
    sAcierto.currentTime = 0; sAcierto.play();
    mensaje.textContent = "¡Correcto!";
    mensaje.style.color = "lime";

    mascota.textContent = "👏 ¡Muy bien! ¡Sigue así!";
    mascota.classList.remove("oculto");

    indice++;
    setTimeout(cargarPalabra, 1200);
  } else {
    sError.currentTime = 0; sError.play();
    mensaje.textContent = "❌ Intenta de nuevo";
    mensaje.style.color = "#ffd1d1";
  }
});

// Botón voz
btnVoz.addEventListener("click", () => {
  if (indice < palabras.length) hablar(palabras[indice]);
});

// Reiniciar
function reiniciarJuego() {
  indice = 0;
  btnReiniciar.classList.add("oculto");
  btnVerificar.classList.remove("oculto");
  btnVoz.classList.remove("oculto");
  cargarPalabra();
}

// Exponer reiniciar para el botón inline
window.reiniciarJuego = reiniciarJuego;

// Iniciar
document.addEventListener("DOMContentLoaded", () => {
  cargarPalabra();
  // Opcional: decir la primera palabra al iniciar (si ya hubo interacción previa puede sonar)
  // hablar(palabras[indice]);
});
