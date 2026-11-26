const audio = document.getElementById("audioElement");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const trackTitleEl = document.getElementById("trackTitle");
const trackArtistEl = document.getElementById("trackArtist");
const coverArtImage = document.getElementById("coverArtImage");
const playlistContainer = document.getElementById("playlist");
const customPlaylistSelect = document.getElementById("customPlaylistSelect");
const deletePlaylistBtn = document.getElementById("deletePlaylistBtn");
const targetPlaylistSelect = document.getElementById("targetPlaylistSelect");

const defaultCover = "federal.png";
const STORAGE_KEY = "svmusic_custom_playlists";
const allTracks = [
  { title: "Runner", artist: "SINN6R", src: "Test music/Runner [7IOp-vJkuFk].m4a", youtubeId: "7IOp-vJkuFk", coverArt: defaultCover },
  { title: "Fuk The City", artist: "SINN6R", src: "Test music/Fuk The City [OWXRVo3XC6Y].m4a", youtubeId: "OWXRVo3XC6Y", coverArt: defaultCover },
  { title: "Me & You", artist: "SINN6R", src: "Test music/Me & You [ehC8KIiR3QI].m4a", youtubeId: "ehC8KIiR3QI", coverArt: defaultCover },
  { title: "Shoebox", artist: "SINN6R", src: "Test music/Shoebox [nYEYiokn7Ug].m4a", youtubeId: "nYEYiokn7Ug", coverArt: defaultCover },
  { title: "5 Geez", artist: "SINN6R", src: "Test music/5 Geez [ig_GDn1ZnB4].m4a", youtubeId: "ig_GDn1ZnB4", coverArt: defaultCover },
  { title: "Chilli", artist: "SINN6R", src: "Test music/Chilli [lfSPxpuiuFg].m4a", youtubeId: "lfSPxpuiuFg", coverArt: defaultCover },
  { title: "Personally", artist: "SINN6R", src: "Test music/Personally [BW6b5Qh3vYg].m4a", youtubeId: "BW6b5Qh3vYg", coverArt: defaultCover }, 
  { title: "K On A Box", artist: "SINN6R", src: "Test music/K On A Box [El4063uHaOY].m4a", youtubeId: "El4063uHaOY", coverArt: defaultCover },
  { title: "Dolls On The Floor", artist: "SINN6R", src: "Test music/Dolls On The Floor [g4m3xqYbWtY].m4a", youtubeId: "g4m3xqYbWtY", coverArt: defaultCover },
  { title: "Label Dinner", artist: "SINN6R", src: "Test music/Label Dinner [Dkd9jBvRjUE].m4a", youtubeId: "Dkd9jBvRjUE", coverArt: defaultCover },
];

let playlist = allTracks.slice();
let currentTrackIndex = 0;
let activeCustomPlaylistId = null;

function loadCustomPlaylists() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch (_error) {
    return [];
  }
}

function saveCustomPlaylists(playlists) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
}

function getActiveCustomPlaylist() {
  return loadCustomPlaylists().find((item) => item.id === activeCustomPlaylistId) || null;
}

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
  if (!audio || !playlist.length) return;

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
      if (playPauseBtn) {
        playPauseBtn.textContent = "Play";
      }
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

    const action = document.createElement("button");
    action.type = "button";
    action.className = "track-action";

    const custom = getActiveCustomPlaylist();
    if (custom) {
      action.textContent = "−";
      action.title = `Remove ${track.title} from ${custom.name}`;
      action.setAttribute("aria-label", action.title);
      action.addEventListener("click", () => {
        const playlists = loadCustomPlaylists();
        const selected = playlists.find((item) => item.id === activeCustomPlaylistId);
        if (selected) {
          selected.trackIds = selected.trackIds.filter((id) => id !== track.youtubeId);
          saveCustomPlaylists(playlists);
          switchToCustomPlaylist(activeCustomPlaylistId);
        }
      });
    } else {
      action.textContent = "+";
      action.title = "Add track to selected playlist";
      action.setAttribute("aria-label", action.title);
      action.addEventListener("click", () => addTrackToSelectedPlaylist(track.youtubeId));
    }

    row.append(button, action);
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
    if (playPauseBtn) {
      playPauseBtn.textContent = "Play";
    }
  }
}

if (playPauseBtn) {
  playPauseBtn.innerHTML = '<svg class="play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5z"/></svg>';
  playPauseBtn.addEventListener("click", togglePlay);
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => setTrack(currentTrackIndex - 1, true));
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => setTrack(currentTrackIndex + 1, true));
}

if (audio) {
  audio.preload = "auto";
  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("canplay", () => {
    if (playPauseBtn) {
      playPauseBtn.disabled = false;
      playPauseBtn.textContent = "Play";
    }
  });
  audio.addEventListener("play", () => {
    if (playPauseBtn) {
      playPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
    }
  });
  audio.addEventListener("pause", () => {
    if (playPauseBtn) {
      playPauseBtn.innerHTML = '<svg class="play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5z"/></svg>';
    }
  });
  audio.addEventListener("ended", () => {
    setTrack(currentTrackIndex + 1, true);
  });
  audio.addEventListener("error", () => {
    if (playPauseBtn) {
      playPauseBtn.textContent = "Track unavailable";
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

let targetCustomPlaylistId = null;

function populateCustomPlaylistSelect() {
  if (!customPlaylistSelect) return;

  const playlists = loadCustomPlaylists();
  customPlaylistSelect.innerHTML = '<option value="all">All tracks</option>';

  playlists.forEach((playlistItem) => {
    const option = document.createElement("option");
    option.value = playlistItem.id;
    option.textContent = playlistItem.name;
    customPlaylistSelect.appendChild(option);
  });

  if (targetCustomPlaylistId && !playlists.some((item) => item.id === targetCustomPlaylistId)) {
    targetCustomPlaylistId = null;
  }

  if (customPlaylistSelect) {
    customPlaylistSelect.value = activeCustomPlaylistId || "all";
  }

  if (targetPlaylistSelect) {
    targetPlaylistSelect.innerHTML = '<option value="">No playlist</option>';
    playlists.forEach((playlistItem) => {
      const option = document.createElement("option");
      option.value = playlistItem.id;
      option.textContent = playlistItem.name;
      targetPlaylistSelect.appendChild(option);
    });

    if (targetCustomPlaylistId) {
      targetPlaylistSelect.value = targetCustomPlaylistId;
    }
  }

  if (deletePlaylistBtn) {
    deletePlaylistBtn.hidden = !activeCustomPlaylistId;
  }
}

function switchToCustomPlaylist(id) {
  const playlists = loadCustomPlaylists();

  if (!id || id === "all") {
    activeCustomPlaylistId = null;
    playlist = allTracks.slice();
  } else {
    const selected = playlists.find((item) => item.id === id);
    if (!selected) {
      switchToCustomPlaylist("all");
      return;
    }

    activeCustomPlaylistId = id;
    targetCustomPlaylistId = id;
    playlist = selected.trackIds
      .map((trackId) => allTracks.find((track) => track.youtubeId === trackId))
      .filter(Boolean);
  }

  currentTrackIndex = 0;
  populateCustomPlaylistSelect();
  buildPlaylist();
  setTrack(0, false);
  updateProgress();
}

function addTrackToSelectedPlaylist(trackId) {
  const playlists = loadCustomPlaylists();
  let targetId = targetPlaylistSelect?.value || targetCustomPlaylistId;

  if (!targetId) {
    targetId = playlists[0]?.id || null;
  }

  if (!targetId) {
    window.alert("Create a custom playlist from the Home page first.");
    return;
  }

  const selected = playlists.find((item) => item.id === targetId);
  if (!selected) return;

  if (!selected.trackIds.includes(trackId)) {
    selected.trackIds.push(trackId);
    saveCustomPlaylists(playlists);
  }
}

if (customPlaylistSelect) {
  customPlaylistSelect.addEventListener("change", (event) => {
    switchToCustomPlaylist(event.target.value);
  });
}

if (targetPlaylistSelect) {
  targetPlaylistSelect.addEventListener("change", (event) => {
    targetCustomPlaylistId = event.target.value || null;
  });
}

if (deletePlaylistBtn) {
  deletePlaylistBtn.addEventListener("click", () => {
    if (!activeCustomPlaylistId) return;
    const playlists = loadCustomPlaylists();
    const selected = playlists.find((item) => item.id === activeCustomPlaylistId);
    if (!window.confirm(`Delete "${selected?.name || "this playlist"}"?`)) return;

    saveCustomPlaylists(playlists.filter((item) => item.id !== activeCustomPlaylistId));
    switchToCustomPlaylist("all");
  });
}

(async () => {
  for (let i = 0; i < allTracks.length; i += 1) {
    allTracks[i] = await readTrackMetadata(allTracks[i]);
  }

  const requestedId = new URLSearchParams(window.location.search).get("playlist");
  const requestedPlaylist = loadCustomPlaylists().find((item) => item.id === requestedId);

  if (requestedPlaylist) {
    targetCustomPlaylistId = requestedPlaylist.id;
    switchToCustomPlaylist(requestedPlaylist.id);
  } else {
    targetCustomPlaylistId = loadCustomPlaylists()[0]?.id || null;
    switchToCustomPlaylist("all");
  }
})();
