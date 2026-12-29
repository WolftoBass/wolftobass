const audio = document.getElementById("audio");
const title = document.getElementById("track-title");
const artist = document.getElementById("track-artist");
const playlist = document.getElementById("playlist");
const playBtn = document.getElementById("play");
const seek = document.getElementById("seek");
const volume = document.getElementById("volume");
const message = document.getElementById("player-message");

let current = 0;

const fmt = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return minutes + ":" + String(remaining).padStart(2, "0");
};

function updatePlayState() {
  const playing = !audio.paused;

  playBtn.textContent = playing ? "Ⅱ" : "▶";
  playBtn.setAttribute(
    "aria-label",
    playing ? "Mettre en pause" : "Lire"
  );

  document.body.classList.toggle("is-playing", playing);
}

function load(index, autoplay = false) {
  if (!TRACKS.length) return;

  current = (index + TRACKS.length) % TRACKS.length;

  const track = TRACKS[current];

  audio.src = track.src;
  title.textContent = track.title;
  artist.textContent = track.artist || "Artiste inconnu";

  message.textContent = "";
  seek.value = 0;

  document.getElementById("current-time").textContent = "0:00";
  document.getElementById("duration").textContent = "0:00";

  render();

  if (autoplay) {
    playTrack();
  }
}

async function playTrack() {
  if (!TRACKS.length) return;

  if (!audio.src) {
    load(0);
  }

  try {
    await audio.play();
    message.textContent = "";
  } catch (error) {
    message.textContent =
      "Lecture impossible. Vérifie le fichier audio.";
  }
}

function render() {
  playlist.innerHTML = "";

  document.getElementById("track-count").textContent =
    TRACKS.length + " TITRE" + (TRACKS.length > 1 ? "S" : "");

  if (!TRACKS.length) {
    playlist.innerHTML =
      '<p class="empty">Aucun morceau disponible pour le moment.</p>';
    return;
  }

  TRACKS.forEach((track, index) => {
    const row = document.createElement("div");

    row.className =
      "track" + (index === current ? " active" : "");

    const number = document.createElement("span");
    number.className = "num";
    number.textContent = String(index + 1).padStart(2, "0");

    const name = document.createElement("div");
    name.className = "name";

    const trackTitle = document.createElement("span");
    trackTitle.textContent = track.title;

    const trackArtist = document.createElement("span");
    trackArtist.className = "artist";
    trackArtist.textContent = track.artist || "Artiste inconnu";

    name.append(trackTitle, trackArtist);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = index === current && !audio.paused
      ? "Ⅱ" : "▶";
    button.setAttribute("aria-label", "Lire " + track.title);

    row.append(number, name, button);

    row.addEventListener("click", () => {
      if (current === index && !audio.paused) {
        audio.pause();
      } else {
        load(index, true);
      }
    });

    playlist.appendChild(row);
  });
}

// Lecture et pause
playBtn.addEventListener("click", () => {
  if (!TRACKS.length) {
    message.textContent = "Aucun morceau disponible.";
    return;
  }

  if (audio.paused) {
    playTrack();
  } else {
    audio.pause();
  }
});

// Navigation
document.getElementById("prev").addEventListener("click", () => {
  load(current - 1, true);
});

document.getElementById("next").addEventListener("click", () => {
  load(current + 1, true);
});

// Événements audio
audio.addEventListener("play", () => {
  updatePlayState();
  render();
});

audio.addEventListener("pause", () => {
  updatePlayState();
  render();
});

audio.addEventListener("ended", () => {
  if (TRACKS.length > 1) {
    load(current + 1, true);
  } else {
    updatePlayState();
  }
});

audio.addEventListener("error", () => {
  message.textContent =
    "Impossible de charger ce morceau. Vérifie son adresse.";
  updatePlayState();
});

audio.addEventListener("loadedmetadata", () => {
  document.getElementById("duration").textContent =
    fmt(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  seek.value = audio.duration
    ? audio.currentTime / audio.duration * 100
    : 0;

  document.getElementById("current-time").textContent =
    fmt(audio.currentTime);
});

// Barre de progression
seek.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = Number(seek.value) / 100 * audio.duration;
  }
});

// Volume
volume.addEventListener("input", () => {
  audio.volume = Number(volume.value);
});

audio.volume = 0.8;

// Masquer les options de téléchargement natives
audio.setAttribute("controlsList", "nodownload");

// Menu contextuel sur le lecteur
audio.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

// Initialisation
render();

if (TRACKS.length) {
  load(0);
}
