/**
 * Vexa data layer.
 *
 * Desktop (Electron / browser): talks to the local Express + SQLite server.
 * Android (Capacitor WebView): there is no Node.js process, so the same API
 * is implemented on-device — a curated demo catalogue plus localStorage for
 * favourites. No cleartext HTTP and no localhost server are needed.
 *
 * Demo audio: SoundHelix by T. Schürger — https://www.soundhelix.com/audio-examples
 */

const DESKTOP_API = (import.meta.env.VITE_API_BASE || "http://localhost:3001").replace(/\/+$/, "");
const FAVORITES_KEY = "vexa_native_favorites_v1";
const AUDIO_BASE = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-";
const DEMO_ARTIST = "T. Schürger · SoundHelix";

const demo = (id, song, title, cover) => ({
  id,
  title,
  artist: DEMO_ARTIST,
  cover: `./covers/${cover}`,
  streamUrl: `${AUDIO_BASE}${song}.mp3`,
  source: "SoundHelix",
});

export const DEMO_CATALOG = Object.freeze([
  demo("demo-1", 1, "Ночной город", "night-city.svg"),
  demo("demo-2", 2, "Пульс", "pulse.svg"),
  demo("demo-3", 3, "Тихий свет", "quiet-light.svg"),
  demo("demo-4", 8, "Северный ветер", "north-wind.svg"),
  demo("demo-5", 5, "После дождя", "after-rain.svg"),
  demo("demo-6", 9, "На рассвете", "dawn.svg"),
]);

const capacitor = typeof window !== "undefined" ? window.Capacitor : undefined;
export const isNativePlatform = Boolean(capacitor?.isNativePlatform?.());

function normalizeTrack(track, native) {
  if (!track || typeof track !== "object" || !track.id) return null;
  return {
    ...track,
    artist: track.artist || "Vexa",
    streamUrl: track.streamUrl || (native ? "" : `${DESKTOP_API}/api/stream/${encodeURIComponent(track.id)}`),
  };
}

/* ------------------------------ native adapter ------------------------------ */

let memoryFavorites = [];

function readFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(t => normalizeTrack(t, true)).filter(Boolean) : [];
  } catch {
    return memoryFavorites;
  }
}

function writeFavorites(tracks) {
  memoryFavorites = tracks;
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(tracks));
  } catch {
    /* Storage may be unavailable in private mode — keep in-memory copy. */
  }
}

function normalizeText(value) {
  return String(value || "").toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
}

const nativeApi = {
  async getWave() {
    return DEMO_CATALOG.map(t => ({ ...t }));
  },
  async search(query) {
    const needle = normalizeText(query);
    if (!needle) return [];
    return DEMO_CATALOG
      .filter(t => normalizeText(`${t.title} ${t.artist}`).includes(needle))
      .map(t => ({ ...t }));
  },
  async getFavorites() {
    return readFavorites();
  },
  async addFavorite(track) {
    const clean = normalizeTrack(track, true);
    if (!clean) return { ok: false };
    const current = readFavorites();
    if (!current.some(t => t.id === clean.id)) writeFavorites([...current, clean]);
    return { ok: true };
  },
  async removeFavorite(id) {
    writeFavorites(readFavorites().filter(t => t.id !== id));
    return { ok: true };
  },
};

/* ------------------------------- http adapter ------------------------------- */

async function request(path, options) {
  const response = await fetch(DESKTOP_API + path, options);
  if (!response.ok) throw new Error(`Vexa API ${response.status}`);
  return response.json();
}

const httpApi = {
  async getWave() {
    const data = await request("/api/wave");
    return Array.isArray(data) ? data.map(t => normalizeTrack(t, false)).filter(Boolean) : [];
  },
  async search(query) {
    const data = await request("/api/search?q=" + encodeURIComponent(query));
    return Array.isArray(data) ? data.map(t => normalizeTrack(t, false)).filter(Boolean) : [];
  },
  async getFavorites() {
    const data = await request("/api/favorites");
    return Array.isArray(data) ? data.map(t => normalizeTrack(t, false)).filter(Boolean) : [];
  },
  async addFavorite(track) {
    return request("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(track),
    });
  },
  async removeFavorite(id) {
    return request("/api/favorites/" + encodeURIComponent(id), { method: "DELETE" });
  },
};

export const vexaApi = isNativePlatform ? nativeApi : httpApi;
