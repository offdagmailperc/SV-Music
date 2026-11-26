const STORAGE_KEY = "svmusic_custom_playlists";

function loadPlaylists() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch (_error) {
    return [];
  }
}

function savePlaylists(playlists) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
}

const form = document.getElementById("createPlaylistForm");
const nameInput = document.getElementById("playlistName");
const grid = document.getElementById("playlistGrid");

function renderCustomPlaylists() {
  grid.querySelectorAll(".custom-playlist-card").forEach((card) => card.remove());

  loadPlaylists().forEach((playlist) => {
    const card = document.createElement("div");
    card.className = "playlist-card custom-playlist-card";

    const link = document.createElement("a");
    link.href = `playertest.html?playlist=${encodeURIComponent(playlist.id)}`;

    const cover = document.createElement("div");
    cover.className = "cover";
    const image = document.createElement("img");
    image.src = "federal.png";
    image.alt = `${playlist.name} cover art`;
    cover.appendChild(image);

    const name = document.createElement("div");
    name.className = "playlist-card-name";
    name.textContent = playlist.name;

    const count = document.createElement("small");
    count.textContent = `${playlist.trackIds.length} ${playlist.trackIds.length === 1 ? "track" : "tracks"}`;

    link.append(cover, name, count);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-playlist";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${playlist.name}`);
    remove.addEventListener("click", (event) => {
      event.preventDefault();
      const playlists = loadPlaylists().filter((item) => item.id !== playlist.id);
      savePlaylists(playlists);
      renderCustomPlaylists();
    });

    card.append(link, remove);
    grid.appendChild(card);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;

  const playlists = loadPlaylists();
  playlists.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    trackIds: []
  });
  savePlaylists(playlists);
  nameInput.value = "";
  renderCustomPlaylists();
});

renderCustomPlaylists();
