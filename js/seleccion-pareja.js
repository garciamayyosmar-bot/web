const niveles = [
  [
    { pregunta: "🍎", opciones: ["Manzana", "Pera", "Banana"], respuesta: "Manzana" },
    { pregunta: "🐝", opciones: ["Abeja", "Mariposa", "Hormiga"], respuesta: "Abeja" },
    { pregunta: "🐱", opciones: ["Gato", "Perro", "Ratón"], respuesta: "Gato" },
    { pregunta: "🐶", opciones: ["Perro", "Gato", "Conejo"], respuesta: "Perro" },
    { pregunta: "🐘", opciones: ["Elefante", "Mono", "León"], respuesta: "Elefante" },
    { pregunta: "🌸", opciones: ["Flor", "Árbol", "Hoja"], respuesta: "Flor" },
    { pregunta: "🦒", opciones: ["Jirafa", "Caballo", "Vaca"], respuesta: "Jirafa" },
    { pregunta: "🏠", opciones: ["Casa", "Iglesia", "Escuela"], respuesta: "Casa" },
    { pregunta: "🍦", opciones: ["Helado", "Pastel", "Galleta"], respuesta: "Helado" },
    { pregunta: "🤹", opciones: ["Malabarista", "Payaso", "Magia"], respuesta: "Malabarista" },
    { pregunta: "🥝", opciones: ["Kiwi", "Manzana", "Pera"], respuesta: "Kiwi" },
    { pregunta: "🦁", opciones: ["León", "Tigre", "Gato"], respuesta: "León" },
    { pregunta: "🌝", opciones: ["Luna", "Sol", "Estrella"], respuesta: "Luna" },
    { pregunta: "🌙", opciones: ["Noche", "Día", "Tarde"], respuesta: "Noche" },
    { pregunta: "🐙", opciones: ["Pulpo", "Pez", "Cangrejo"], respuesta: "Pulpo" },
    { pregunta: "🍍", opciones: ["Piña", "Melón", "Naranja"], respuesta: "Piña" },
    { pregunta: "👑", opciones: ["Corona", "Sombrero", "Gorra"], respuesta: "Corona" },
    { pregunta: "🌈", opciones: ["Arcoíris", "Cielo", "Nube"], respuesta: "Arcoíris" },
    { pregunta: "☀️", opciones: ["Sol", "Luna", "Estrella"], respuesta: "Sol" },
    { pregunta: "🌮", opciones: ["Taco", "Pizza", "Hamburguesa"], respuesta: "Taco" },
    { pregunta: "☂️", opciones: ["Paraguas", "Sombrilla", "Lluvia"], respuesta: "Paraguas" },
    { pregunta: "🌋", opciones: ["Volcán", "Montaña", "Colina"], respuesta: "Volcán" },
    { pregunta: "🏄", opciones: ["Surfista", "Nadador", "Patinador"], respuesta: "Surfista" },
    { pregunta: "❌", opciones: ["Equivocado", "Correcto", "Neutral"], respuesta: "Equivocado" },
    { pregunta: "🥭", opciones: ["Mango", "Melón", "Piña"], respuesta: "Mango" },
    { pregunta: "🦓", opciones: ["Cebra", "Caballo", "Tigre"], respuesta: "Cebra" }
  ]
];


let nivelActual = 0;
let preguntaActual = 0;
let aciertos = 0;
let errores = 0;
let respuestasIncorrectas = [];
let respuestasCorrectas = [];

const preguntaDiv = document.getElementById('pregunta');
const opcionesDiv = document.getElementById('opciones');
const resultadoDiv = document.getElementById('resultado');
const nivelIndicador = document.getElementById('nivel-indicador');
const mascota = document.getElementById('mascota');
const volverBtn = document.getElementById('volver');

function mostrarPregunta() {
  const preguntaObj = niveles[nivelActual][preguntaActual];
  preguntaDiv.textContent = `¿Qué es: ${preguntaObj.pregunta}?`;
  opcionesDiv.innerHTML = "";

  preguntaObj.opciones.forEach(opcion => {
    const boton = document.createElement('button');
    boton.textContent = opcion;
    boton.onclick = () => verificarRespuesta(opcion);
    opcionesDiv.appendChild(boton);
  });
}

function verificarRespuesta(opcionSeleccionada) {
  const preguntaObj = niveles[nivelActual][preguntaActual];
  const correcta = preguntaObj.respuesta;

  if (opcionSeleccionada === correcta) {
    document.getElementById('sonido-bien').play();
    resultadoDiv.textContent = "✅ ¡Correcto!";
    aciertos++;
    respuestasCorrectas.push({
      emoji: preguntaObj.pregunta,
      respuesta: correcta
    });
    setTimeout(siguientePregunta, 1000);
  } else {
    document.getElementById('sonido-mal').play();
    resultadoDiv.textContent = "❌ Era: " + correcta;
    errores++;
    respuestasIncorrectas.push({
      emoji: preguntaObj.pregunta,
      respuesta: correcta
    });
  }
}

function siguientePregunta() {
  resultadoDiv.textContent = "";
  preguntaActual++;
  if (preguntaActual < niveles[nivelActual].length) {
    mostrarPregunta();
  } else {
    nivelActual++;
    preguntaActual = 0;
    if (nivelActual < niveles.length) {
      nivelIndicador.textContent = "Nivel " + (nivelActual + 1);
      mostrarPregunta();
    } else {
      mostrarResumen();
    }
  }
}

function mostrarResumen() {
  document.getElementById('resumen-final').classList.remove('oculto');
  document.getElementById('aciertos').textContent = aciertos;
  document.getElementById('errores').textContent = errores;

  const malasDiv = document.getElementById('respuestas-malas');
  malasDiv.innerHTML = "<h3>❌ Respuestas incorrectas:</h3>";
  respuestasIncorrectas.forEach(item => {
    malasDiv.innerHTML += `<p>${item.emoji} → ${item.respuesta}</p>`;
  });

  const buenasDiv = document.getElementById('respuestas-buenas');
  buenasDiv.innerHTML = "<h3>✅ Respuestas correctas:</h3>";
  respuestasCorrectas.forEach(item => {
    buenasDiv.innerHTML += `<p>${item.emoji} → ${item.respuesta}</p>`;
  });

  mascota.textContent = "🎉 ¡Eres increíble!";
  mascota.style.display = 'block';
  volverBtn.classList.remove('oculto');
}

mostrarPregunta();

function reiniciarJuego() {
  // Reiniciar variables
  nivelActual = 0;
  preguntaActual = 0;
  aciertos = 0;
  errores = 0;
  respuestasCorrectas = [];
  respuestasIncorrectas = [];

  // Ocultar resumen y mascota
  document.getElementById('resumen-final').classList.add('oculto');
  mascota.style.display = 'none';
  resultadoDiv.textContent = "";

  // Ocultar botón reiniciar
  document.getElementById('reiniciar').classList.add('oculto');

  // Mostrar el indicador de nivel
  nivelIndicador.textContent = "Nivel 1";

  // Mostrar la primera pregunta
  mostrarPregunta();
}

