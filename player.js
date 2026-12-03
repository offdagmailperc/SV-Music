const audio = document.getElementById("audioElement");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const trackTitleEl = document.getElementById("trackTitle");
const trackArtistEl = document.getElementById("trackArtist");
const coverArtImage = document.getElementById("coverArtImage");
const playlistContainer = document.getElementById("playlist");

const playIconSrc = "play_arrow_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
const pauseIconSrc = "pause_24dp_FFC8C8_FILL0_wght400_GRAD0_opsz24.svg";

function setPlayPauseIcon(isPlaying) {
  if (!playPauseBtn) return;
  playPauseBtn.innerHTML = `<img src="${isPlaying ? pauseIconSrc : playIconSrc}" alt="" aria-hidden="true">`;
  playPauseBtn.setAttribute("aria-label", isPlaying ? "Pause audio" : "Play audio");
}

const defaultCover = "federal.png";
const federalCover = defaultCover;
const fatherCover = "father.jpg";
const bbmCover = "bbm.jpg";

const federalTracks = [
  { title: "Runner", artist: "SINN6R", src: "Test music/federal/Runner [7IOp-vJkuFk].m4a", youtubeId: "7IOp-vJkuFk", coverArt: federalCover },
  { title: "F The City", artist: "SINN6R", src: "Test music/federal/Fuk The City [OWXRVo3XC6Y].m4a", youtubeId: "OWXRVo3XC6Y", coverArt: federalCover },
  { title: "Me & You", artist: "SINN6R", src: "Test music/federal/Me & You [ehC8KIiR3QI].m4a", youtubeId: "ehC8KIiR3QI", coverArt: federalCover },
  { title: "Shoebox", artist: "SINN6R", src: "Test music/federal/Shoebox [nYEYiokn7Ug].m4a", youtubeId: "nYEYiokn7Ug", coverArt: federalCover },
  { title: "5 Geez", artist: "SINN6R", src: "Test music/federal/5 Geez [ig_GDn1ZnB4].m4a", youtubeId: "ig_GDn1ZnB4", coverArt: federalCover },
  { title: "Chilli", artist: "SINN6R", src: "Test music/federal/Chilli [lfSPxpuiuFg].m4a", youtubeId: "lfSPxpuiuFg", coverArt: federalCover },
  { title: "Personally", artist: "SINN6R", src: "Test music/federal/Personally [BW6b5Qh3vYg].m4a", youtubeId: "BW6b5Qh3vYg", coverArt: federalCover },
  { title: "K On A Box", artist: "SINN6R", src: "Test music/federal/K On A Box [El4063uHaOY].m4a", youtubeId: "El4063uHaOY", coverArt: federalCover },
  { title: "Dolls On The Floor", artist: "SINN6R", src: "Test music/federal/Dolls On The Floor [g4m3xqYbWtY].m4a", youtubeId: "g4m3xqYbWtY", coverArt: federalCover },
  { title: "Label Dinner", artist: "SINN6R", src: "Test music/federal/Label Dinner [Dkd9jBvRjUE].m4a", youtubeId: "Dkd9jBvRjUE", coverArt: federalCover },
];

const fatherTracks = [
  { title: "father", artist: "Jim Legxacy", src: "Test music/father/father.mp3", coverArt: fatherCover },
];

const bbmTracks = [
  { title: "context", artist: "Jim Legxacy", src: "Test music/bbm/context [4Ad6I0KX-UM] (1).m4a", coverArt: bbmCover },
  { title: "stick", artist: "Jim Legxacy", src: "Test music/bbm/stick [VaD6p44l_ME] (1).m4a", coverArt: bbmCover },
  { title: "new david bowie", artist: "Jim Legxacy", src: "Test music/bbm/new david bowie [CbLFEHG6dpY] (1).m4a", coverArt: bbmCover },
  { title: "sun", artist: "Jim Legxacy, Fimiguerrero", src: "Test music/bbm/sun [SW5Eh2Gw1_U] (1).m4a", coverArt: bbmCover },
  { title: "'06 wayne rooney", artist: "Jim Legxacy", src: "Test music/bbm/_06 wayne rooney [Yq8EXOJbsCE] (1).m4a", coverArt: bbmCover },
  { title: "issues of trust", artist: "Jim Legxacy", src: "Test music/bbm/issues of trust [hTiLIhr0ofU] (1).m4a", coverArt: bbmCover },
  { title: "father", artist: "Jim Legxacy", src: "Test music/bbm/father [xSMlxQxD5to] (1).m4a", coverArt: bbmCover },
  { title: "d.b.a.b", artist: "Jim Legxacy", src: "Test music/bbm/d.b.a.b [PFDyEQSB-nU] (1).m4a", coverArt: bbmCover },
  { title: "big time forward", artist: "Jim Legxacy", src: "Test music/bbm/big time forward [tcsoGs1PKiU] (1).m4a", coverArt: bbmCover },
  { title: "sos", artist: "Jim Legxacy", src: "Test music/bbm/sos [n5E6JyCk0rE] (1).m4a", coverArt: bbmCover },
  { title: "i just banged a snus in canada water", artist: "Jim Legxacy", src: "Test music/bbm/i just banged a snus in canada water [TCNeHyjAZ6g] (1).m4a", coverArt: bbmCover },
  { title: "dexters phone call", artist: "Jim Legxacy, dexter in the newsagent", src: "Test music/bbm/dexters phone call [ZB_kGiujAY0] (1).m4a", coverArt: bbmCover },
  { title: "3x", artist: "Jim Legxacy, Dave", src: "Test music/bbm/3x [-P4rWrvhLLs] (1).m4a", coverArt: bbmCover },
  { title: "tiger driver '91", artist: "Jim Legxacy", src: "Test music/bbm/tiger driver _91 [Tdm3DaAETeY] (1).m4a", coverArt: bbmCover },
  { title: "brief", artist: "Jim Legxacy", src: "Test music/bbm/brief [2EJZ_KnDloE] (1).m4a", coverArt: bbmCover },
]

const allTracks = [...federalTracks, ...fatherTracks, ...bbmTracks];

let playlist = allTracks.slice();
let currentTrackIndex = 0;
let shuffleEnabled = false;

function readUInt32BE(bytes, offset) {
  return (bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3];
}

function decodeMp4String(rawBytes, isUtf16 = false) {
  if (!rawBytes || !rawBytes.length) {
    return "";
  }

  const trimmed = rawBytes.slice(0, rawBytes.length - (rawBytes[rawBytes.length - 1] === 0 ? 1 : 0));

  if (isUtf16) {
    const bytes = trimmed.length % 2 === 1 ? trimmed.slice(0, -1) : trimmed;
    const chars = Array.from(new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2));
    const text = String.fromCharCode(...chars);
    return text.replace(/\0+$/g, "").trim();
  }

  return new TextDecoder("utf-8").decode(trimmed).replace(/\0+$/g, "").trim();
}

async function readTrackMetadata(track) {
  try {
    const response = await fetch(track.src, { cache: "no-store" });
    if (!response.ok) {
      return track;
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let artist = null;
    let coverArt = null;
    let currentMean = "";
    let currentName = "";

    function parseAtoms(offset, end, parentType = null) {
      while (offset + 8 <= end) {
        const size = readUInt32BE(bytes, offset);
        if (!Number.isFinite(size) || size < 8 || offset + size > end) {
          break;
        }

        const atomType = String.fromCharCode(...bytes.slice(offset + 4, offset + 8));
        const payloadStart = offset + 8;
        const payloadEnd = offset + size;

        if (atomType === "mean") {
          currentMean = decodeMp4String(bytes.slice(payloadStart, payloadEnd));
        }

        if (atomType === "name") {
          currentName = decodeMp4String(bytes.slice(payloadStart, payloadEnd));
        }

        if (atomType === "data") {
          const valueFormat = readUInt32BE(bytes, payloadStart);
          const value = bytes.slice(payloadStart + 8, payloadEnd);

          if (parentType === "covr" && !coverArt) {
            const base64 = btoa(String.fromCharCode(...value));
            const mimeType = value[0] === 0x89 && value[1] === 0x50 && value[2] === 0x4e && value[3] === 0x47 ? "image/png" : "image/jpeg";
            coverArt = `data:${mimeType};base64,${base64}`;
          }

          if (parentType === "----") {
            const decoded = valueFormat === 1 || valueFormat === 13 ? decodeMp4String(value, true) : decodeMp4String(value, false);
            if ((currentName === "Contributing Artists" || currentName === "artist" || currentName === "Artist") && !artist) {
              artist = decoded;
            }
          }

          if ((parentType === "©ART" || parentType === "aART" || parentType === "©nam") && !artist) {
            artist = valueFormat === 1 || valueFormat === 13 ? decodeMp4String(value, true) : decodeMp4String(value, false);
          }
        }

        const childTypes = ["ilst", "----", "covr", "©ART", "aART", "©nam", "mean", "name", "meta", "udta", "moov", "trak", "mdia", "minf", "stbl"];
        if (childTypes.includes(atomType)) {
          parseAtoms(payloadStart, payloadEnd, atomType);
        }

        offset = payloadEnd;
      }
    }

    parseAtoms(0, bytes.length);

    if (artist) {
      track.artist = artist;
    }

    if (coverArt) {
      track.coverArt = coverArt;
    }
  } catch (error) {
    console.warn("Unable to read metadata for track:", track.title, error);
  }

  return track;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function getTrackCoverArt(track) {
  if (!track) return defaultCover;
  if (track.coverArt) return track.coverArt;
  return defaultCover;
}

function updateTrackListSelection() {
  if (!playlistContainer) return;

  const items = playlistContainer.querySelectorAll(".playlist-item");
  items.forEach((item, index) => {
    item.classList.toggle("is-active", index === currentTrackIndex);
  });
}

function setCoverArt(track) {
  if (!coverArtImage) return;

  const coverArtUrl = getTrackCoverArt(track);
  coverArtImage.src = coverArtUrl;
  coverArtImage.alt = `Cover art for ${track?.title || "current song"}`;
  coverArtImage.onerror = () => {
    coverArtImage.src = defaultCover;
    coverArtImage.onerror = null;
  };
}

function updateTrackMeta() {
  const currentTrack = playlist[currentTrackIndex];

  if (trackTitleEl && currentTrack) {
    trackTitleEl.textContent = currentTrack.title;
  }

  if (trackArtistEl && currentTrack) {
    trackArtistEl.textContent = currentTrack.artist || "Unknown artist";
  }

  if (currentTrack) {
    setCoverArt(currentTrack);
  }

  updateTrackListSelection();
}

function setTrack(index, shouldAutoplay = false) {
  if (!playlist.length) {
    if (audio) {
      audio.removeAttribute("src");
      audio.load();
    }
    if (trackTitleEl) trackTitleEl.textContent = "Select a track";
    if (trackArtistEl) trackArtistEl.textContent = "";
    if (coverArtImage) setCoverArt(null);
    if (playPauseBtn) playPauseBtn.disabled = true;
    updateProgress();
    return;
  }

  if (!audio) return;

  currentTrackIndex = (index + playlist.length) % playlist.length;

  const track = playlist[currentTrackIndex];
  audio.src = encodeURI(track.src);
  audio.load();

  if (trackTitleEl) {
    trackTitleEl.textContent = track.title;
  }

  if (trackArtistEl) {
    trackArtistEl.textContent = track.artist || "Loading artist…";
  }

  setCoverArt(track);
  updateProgress();
  updateTrackListSelection();

  if (shouldAutoplay) {
    audio.play().catch(() => {
      setPlayPauseIcon(false);
    });
  }
}

function buildPlaylist() {
  if (!playlistContainer) return;

  playlistContainer.innerHTML = "";

  playlist.forEach((track, index) => {
    const row = document.createElement("div");
    row.className = "playlist-item-row";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "playlist-item";

    const title = document.createElement("span");
    title.className = "playlist-track-title";
    title.textContent = `${index + 1}. ${track.title}`;

    const artist = document.createElement("span");
    artist.className = "playlist-track-artist";
    artist.textContent = track.artist || "Loading artist…";

    const content = document.createElement("span");
    content.className = "playlist-item-text";
    content.append(title, artist);

    button.appendChild(content);
    button.setAttribute("aria-label", `Play ${track.title}`);
    button.addEventListener("click", () => setTrack(index, true));

    row.append(button);
    playlistContainer.appendChild(row);
  });

  updateTrackListSelection();
}

function updateProgress() {
  if (!audio || !progressBar || !currentTimeEl || !totalTimeEl) return;

  const duration = audio.duration;
  const currentTime = audio.currentTime;

  if (Number.isFinite(duration) && duration > 0) {
    progressBar.value = (currentTime / duration) * 100;
    totalTimeEl.textContent = formatTime(duration);
  } else {
    progressBar.value = 0;
    totalTimeEl.textContent = "0:00";
  }

  currentTimeEl.textContent = formatTime(currentTime);
}

async function togglePlay() {
  if (!audio) return;

  try {
    if (audio.paused) {
      await audio.play();
    } else {
      audio.pause();
    }
  } catch (error) {
    console.error("Audio playback failed:", error);
    setPlayPauseIcon(false);
  }
}

if (playPauseBtn) {
  setPlayPauseIcon(false);
  playPauseBtn.addEventListener("click", togglePlay);
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => setTrack(currentTrackIndex - 1, true));
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => setTrack(currentTrackIndex + 1, true));
}

function updateShuffleButton() {
  if (!shuffleBtn) return;

  shuffleBtn.classList.toggle("is-active", shuffleEnabled);
  shuffleBtn.setAttribute("aria-pressed", String(shuffleEnabled));
  shuffleBtn.title = shuffleEnabled ? "Turn shuffle off" : "Shuffle playlist";
}

function toggleShuffle() {
  if (playlist.length < 2) return;

  const currentTrack = playlist[currentTrackIndex];
  shuffleEnabled = !shuffleEnabled;

  if (shuffleEnabled) {
    const shuffled = playlist.slice();
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
    }
    playlist = shuffled;
  } else {
    playlist = selectedTracks.slice();
  }

  currentTrackIndex = Math.max(0, playlist.indexOf(currentTrack));
  buildPlaylist();
  updateTrackMeta();
  updateShuffleButton();
}

if (shuffleBtn) {
  shuffleBtn.addEventListener("click", toggleShuffle);
}

if (audio) {
  audio.preload = "auto";
  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("canplay", () => {
    if (playPauseBtn) {
      playPauseBtn.disabled = false;
    }
  });
  audio.addEventListener("play", () => {
    setPlayPauseIcon(true);
  });
  audio.addEventListener("pause", () => {
    setPlayPauseIcon(false);
  });
  audio.addEventListener("ended", () => {
    setTrack(currentTrackIndex + 1, true);
  });
  audio.addEventListener("error", () => {
    setPlayPauseIcon(false);
    if (playPauseBtn) {
      playPauseBtn.disabled = true;
    }
  });
}

if (progressBar && audio) {
  progressBar.addEventListener("input", (event) => {
    const ratio = Number(event.target.value) / 100;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = ratio * audio.duration;
    }
    updateProgress();
  });
}

if (playPauseBtn) {
  playPauseBtn.disabled = true;
}

const selectedPlaylist = new URLSearchParams(window.location.search).get("playlist");
let selectedTracks = selectedPlaylist === "father"
  ? fatherTracks
  : selectedPlaylist === "federal"
    ? federalTracks
    : selectedPlaylist === "bbm"
      ? bbmTracks
      : allTracks;

playlist = selectedTracks.slice();
currentTrackIndex = 0;

if (new URLSearchParams(window.location.search).get("shuffle") === "1") {
  shuffleEnabled = true;
  for (let i = playlist.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [playlist[i], playlist[randomIndex]] = [playlist[randomIndex], playlist[i]];
  }
}

buildPlaylist();
updateShuffleButton();
updateProgress();

function selectPlaylist(name, shouldShuffle = false) {
  selectedTracks = name === "father"
    ? fatherTracks
    : name === "federal"
      ? federalTracks
      : name === "bbm"
        ? bbmTracks
        : allTracks;

  playlist = selectedTracks.slice();
  shuffleEnabled = shouldShuffle;

  if (shuffleEnabled) {
    for (let i = playlist.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [playlist[i], playlist[randomIndex]] = [playlist[randomIndex], playlist[i]];
    }
  }

  currentTrackIndex = 0;
  buildPlaylist();
  setTrack(0, true);
  updateShuffleButton();

  const playlistGrid = document.getElementById("playlistGrid");
  const homePlayer = document.getElementById("homePlayer");
  if (playlistGrid) playlistGrid.hidden = true;
  if (homePlayer) homePlayer.hidden = false;
}

document.querySelectorAll("[data-playlist]").forEach((button) => {
  button.addEventListener("click", () => selectPlaylist(button.dataset.playlist, false));
});

document.querySelectorAll("[data-shuffle-playlist]").forEach((button) => {
  button.addEventListener("click", () => selectPlaylist(button.dataset.shufflePlaylist, true));
});

(async () => {
  for (let i = 0; i < selectedTracks.length; i += 1) {
    await readTrackMetadata(selectedTracks[i]);
    buildPlaylist();
  }
})();
