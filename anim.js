// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Dile ya a tus papás", time: 21 },
  { text: "Que no vas a regresar", time: 24 },
  { text: "te vas con un loco que no te para de amar", time: 26 },
  { text: "a vivir salvajes libres", time: 27 },
  { text: "libres ahi en san lucas", time: 29 },
  { text: "tus ojos brillan mas que la luna, sol  mar", time: 33 },
  { text: "quiero desnudar tu alma dedicarle una canción", time: 36 },
  { text: "Darle todo mi cariño Y entregarle mi amor", time: 40 },
  { text: "Que bonito tu vestido blanco", time: 63 },
  { text: "Ella baila, que ella baila con encanto", time: 70 },
  { text: "Mira, mira, corazón, olvida el miedo que hay en ti Es que deja de sufrir, todo aquello ya paso", time: 74 },
  { text: "Grita y ponte ya a vivir Que todo va a salir mejor", time: 85 },
  { text: "Si escapas de vivir allá Llorando siempre en tu habitación", time: 91 },
  { text: "Dile ya a tus papás", time: 96 },
  { text: "Que no vas a regresar", time: 98 },
  { text: "te vas con un loco que no te para de amar", time: 100 },
  { text: "a vivir salvajes libres", time: 106 },
  { text: "libres ahi en san lucas", time: 108 },
  { text: "tus ojos brillan mas que la luna, sol  mar", time: 110 },
  { text: "Desnudar tu alma y dedicarle una canción", time: 147 },
  { text: "Desnudar tu alma y dedicarle una canción", time: 157 },
  { text: "Que toda tu mirada me demuestre tu amor", time: 167 },
  { text: "Desnudar tu alma y dedicarle una canción", time: 178 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 1.4
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 600000);