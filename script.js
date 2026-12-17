const tracks = [
  { title: "Can't Help Falling in Love", file: "assets/musica/01_cant_help_falling_in_love.mp3" },
  { title: "Amor de Cine", file: "assets/musica/02_amor_de_cine.mp3" },
  { title: "Mujer de Rizos", file: "assets/musica/03_mujer_de_rizos.mp3" },
  { title: "Morfina", file: "assets/musica/04_morfina.mp3" },
  { title: "Always Love", file: "assets/musica/05_always_love.mp3" }
];

const frequencies = [
  { title: "La primera señal", kicker: "UNA SEÑAL ENTRE MILLONES", text: "Entre tantas frecuencias en el mundo, qué bonito que la vida me haya permitido encontrar la tuya. De todas las casualidades, conocerte sigue siendo una de mis favoritas.", signature: "— La señal que siempre quiero escuchar.", song: 0 },
  { title: "La casualidad más bonita", kicker: "FRECUENCIA DE DESTINO", text: "A veces pienso en todas las cosas que tuvieron que coincidir para que nuestros caminos se cruzaran. Y entonces sonrío, porque entre tantas posibilidades, aquí estamos: compartiendo nuestra historia.", signature: "— Qué suerte la mía de coincidir contigo. ♡", song: 1 },
  { title: "Tu risa cambia la noche", kicker: "FRECUENCIA DE LUZ", text: "Hay sonidos que quisiera guardar para siempre. Tu risa es uno de ellos. Tiene esa manera tan tuya de hacer que un día normal se vuelva un recuerdo bonito.", signature: "— Ojalá nunca te falten motivos para sonreír.", song: 2 },
  { title: "Los pequeños detalles", kicker: "FRECUENCIA DE LOS DETALLES", text: "No todo lo bonito tiene que ser enorme. A veces está en un mensaje, en una palabra, en saber que estás ahí o en esos pequeños momentos que quizá parecen simples, pero para mí significan muchísimo.", signature: "— Yo también quiero cuidarte en lo pequeño.", song: 3 },
  { title: "Mi lugar favorito", kicker: "FRECUENCIA DE HOGAR", text: "No necesito un lugar perfecto ni un plan extraordinario para ser feliz. Muchas veces basta con compartir un ratito contigo. Qué bonito es sentir que alguien puede convertirse en un lugar seguro.", signature: "— Si estás tú, ya hay algo especial.", song: 4 },
  { title: "Elegirte otra vez", kicker: "FRECUENCIA DE ELECCIÓN", text: "Si pudiera volver al comienzo y escuchar de nuevo aquella primera señal, volvería a sintonizarte. No porque todo tenga que ser perfecto, sino porque lo que estamos construyendo merece que lo sigamos eligiendo.", signature: "— Hoy también te elegiría a ti.", song: 0 },
  { title: "Lo que quiero cuidar", kicker: "FRECUENCIA DE PROMESAS", text: "Quiero cuidar nuestras conversaciones, nuestras risas, la confianza y las ganas de entendernos. Quiero que nunca nos falte la paciencia para escucharnos ni el cariño para volver a encontrarnos.", signature: "— Lo nuestro merece cuidado y ternura.", song: 1 },
  { title: "Gracias por estos meses", kicker: "FRECUENCIA DE GRATITUD", text: "Gracias por cada instante que has compartido conmigo, por dejarme conocerte un poquito más y por formar parte de mis días. Estos nueve meses tienen un lugar muy bonito en mi corazón.", signature: "— Gracias por ser parte de mi historia.", song: 2 },
  { title: "Esto apenas comienza", kicker: "FRECUENCIA 09 · SEÑAL INFINITA", text: "Nueve meses han pasado, pero todavía tengo muchas canciones que dedicarte, lugares que descubrir contigo y momentos que quisiera convertir en recuerdos. Ojalá esta sea solo una pequeña estación de todo lo que nos espera.", signature: "— Mi frecuencia favorita siempre serás tú. ♡", song: 4 }
];

const $ = (id) => document.getElementById(id);
const welcome = $("welcome");
const station = $("station");
const finale = $("finale");
const audio = $("radioAudio");
const frequencyGrid = $("frequencyGrid");
const toast = $("toast");
let currentFrequency = 0;
let currentTrack = 0;
let isPlaying = false;
let visited = new Set();
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderFrequencyButtons() {
  frequencyGrid.innerHTML = "";
  frequencies.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "frequency-button";
    button.dataset.index = index;
    button.innerHTML = `<strong>${String(index + 1).padStart(2, "0")}</strong><small>${visited.has(index) ? "DESCUBIERTA ✓" : "SINTONIZAR"}</small>`;
    button.setAttribute("aria-label", `Sintonizar frecuencia ${index + 1}: ${item.title}`);
    button.addEventListener("click", () => tuneFrequency(index));
    frequencyGrid.appendChild(button);
  });
  updateFrequencyButtons();
}

function updateFrequencyButtons() {
  [...frequencyGrid.children].forEach((button, index) => {
    button.classList.toggle("active", index === currentFrequency);
    button.classList.toggle("visited", visited.has(index));
    button.querySelector("small").textContent = visited.has(index) ? "DESCUBIERTA ✓" : "SINTONIZAR";
  });
  $("progressCount").textContent = `${String(visited.size).padStart(2, "0")} / 09`;
  const gate = $("finalGate");
  gate.classList.toggle("ready", visited.size === frequencies.length);
}

function tuneFrequency(index) {
  currentFrequency = index;
  visited.add(index);
  const item = frequencies[index];
  $("currentFrequency").textContent = `FRECUENCIA ${String(index + 1).padStart(2, "0")}`;
  $("messageKicker").textContent = item.kicker;
  $("messageTitle").textContent = item.title;
  $("messageText").textContent = item.text;
  $("messageSignature").textContent = item.signature;
  $("dialReadout").innerHTML = `${(99 + (index + 1) / 100).toFixed(2)} <i>FM</i>`;
  selectTrack(item.song, isPlaying || audio.src === "");
  $("messageSong").textContent = `♫ ${tracks[item.song].title}`;
  $("nextFrequency").innerHTML = index === 8 ? "Volver a la primera frecuencia <span>↺</span>" : "Siguiente frecuencia <span>→</span>";
  updateFrequencyButtons();
}

function setTrackInfo() {
  $("trackTitle").textContent = tracks[currentTrack].title;
  const frequencySong = tracks[frequencies[currentFrequency].song].title;
  $("messageSong").textContent = `♫ ${frequencySong}`;
}

function loadTrack(index, shouldPlay = false) {
  currentTrack = (index + tracks.length) % tracks.length;
  audio.src = tracks[currentTrack].file;
  audio.load();
  setTrackInfo();
  $("seekBar").value = 0;
  $("currentTime").textContent = "0:00";
  $("duration").textContent = "0:00";
  if (shouldPlay) playAudio();
  else {
    isPlaying = false;
    $("playPause").textContent = "▶";
    $("playPause").setAttribute("aria-label", "Reproducir música");
  }
}

function selectTrack(index, shouldPlay = true) {
  if (index === currentTrack && audio.src && audio.src.endsWith(tracks[index].file)) {
    if (shouldPlay && audio.paused) playAudio();
    setTrackInfo();
    return;
  }
  loadTrack(index, shouldPlay);
}

async function playAudio() {
  try {
    if (!audio.src) audio.src = tracks[currentTrack].file;
    await audio.play();
    isPlaying = true;
    $("playPause").textContent = "Ⅱ";
    $("playPause").setAttribute("aria-label", "Pausar música");
  } catch (error) {
    isPlaying = false;
    $("playPause").textContent = "▶";
    $("playPause").setAttribute("aria-label", "Reproducir música");
    showToast("Toca el botón ▶ para iniciar la música.");
  }
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  $("playPause").textContent = "▶";
  $("playPause").setAttribute("aria-label", "Reproducir música");
}

$("powerOn").addEventListener("click", () => {
  welcome.classList.add("hidden");
  station.classList.remove("hidden");
  renderFrequencyButtons();
  tuneFrequency(0);
  // La reproducción se inicia desde este clic para respetar el bloqueo de autoplay del navegador.
  playAudio();
  station.scrollIntoView({behavior: "smooth", block: "start"});
});

$("nextFrequency").addEventListener("click", () => {
  const next = (currentFrequency + 1) % frequencies.length;
  tuneFrequency(next);
  if (visited.size === frequencies.length) showToast("Las nueve señales ya son tuyas. La frecuencia infinita te espera. ♡");
});

$("playPause").addEventListener("click", () => isPlaying ? pauseAudio() : playAudio());
$("previousTrack").addEventListener("click", () => selectTrack(currentTrack - 1, true));
$("nextTrack").addEventListener("click", () => selectTrack(currentTrack + 1, true));
$("volumeBar").addEventListener("input", (event) => { audio.volume = Number(event.target.value); });
audio.volume = Number($("volumeBar").value);

$("seekBar").addEventListener("input", (event) => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (Number(event.target.value) / 100) * audio.duration;
});

audio.addEventListener("loadedmetadata", () => { $("duration").textContent = formatTime(audio.duration); });
audio.addEventListener("timeupdate", () => {
  $("currentTime").textContent = formatTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0 && !$("seekBar").matches(":active")) $("seekBar").value = (audio.currentTime / audio.duration) * 100;
});
audio.addEventListener("play", () => { isPlaying = true; $("playPause").textContent = "Ⅱ"; });
audio.addEventListener("pause", () => { isPlaying = false; $("playPause").textContent = "▶"; });
audio.addEventListener("ended", () => selectTrack(currentTrack + 1, true));
audio.addEventListener("error", () => showToast("No se pudo cargar la canción. Revisa la carpeta assets/musica."));

$("answerCall").addEventListener("click", () => $("callModal").classList.remove("hidden"));
function closeCall() { $("callModal").classList.add("hidden"); }
$("closeCall").addEventListener("click", closeCall);
$("endCall").addEventListener("click", () => { closeCall(); showToast("Mensaje guardado en el corazón. ♡"); });
$("callModal").addEventListener("click", (event) => { if (event.target === $("callModal")) closeCall(); });

$("openFinale").addEventListener("click", () => {
  if (visited.size < frequencies.length) return;
  station.classList.add("hidden");
  finale.classList.remove("hidden");
  finale.scrollIntoView({behavior: "smooth", block: "start"});
});
$("returnToRadio").addEventListener("click", () => {
  finale.classList.add("hidden");
  station.classList.remove("hidden");
  station.scrollIntoView({behavior: "smooth", block: "start"});
});

// Estado inicial del reproductor; no intenta sonar hasta que la persona encienda la radio.
loadTrack(0, false);
