/**
 * Vexa demo catalogue — shared by the desktop server and mirrored in
 * client/src/services/vexaApi.js for the Android (native) adapter.
 *
 * Demo audio: SoundHelix by T. Schürger, https://www.soundhelix.com/audio-examples
 * The tracks below are demo instrumentals; real search/streaming via yt-dlp is
 * intentionally a later step.
 */

const AUDIO_BASE = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-";
const ARTIST = "T. Schürger · SoundHelix";

const CATALOG = Object.freeze([
  { id: "demo-1", title: "Ночной город", artist: ARTIST, cover: "./covers/night-city.svg", streamUrl: `${AUDIO_BASE}1.mp3`, source: "SoundHelix" },
  { id: "demo-2", title: "Пульс", artist: ARTIST, cover: "./covers/pulse.svg", streamUrl: `${AUDIO_BASE}2.mp3`, source: "SoundHelix" },
  { id: "demo-3", title: "Тихий свет", artist: ARTIST, cover: "./covers/quiet-light.svg", streamUrl: `${AUDIO_BASE}3.mp3`, source: "SoundHelix" },
  { id: "demo-4", title: "Северный ветер", artist: ARTIST, cover: "./covers/north-wind.svg", streamUrl: `${AUDIO_BASE}8.mp3`, source: "SoundHelix" },
  { id: "demo-5", title: "После дождя", artist: ARTIST, cover: "./covers/after-rain.svg", streamUrl: `${AUDIO_BASE}5.mp3`, source: "SoundHelix" },
  { id: "demo-6", title: "На рассвете", artist: ARTIST, cover: "./covers/dawn.svg", streamUrl: `${AUDIO_BASE}9.mp3`, source: "SoundHelix" },
]);

const normalize = (value) => String(value || "").toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
const copy = (track) => ({ ...track });

async function search(query) {
  const needle = normalize(query);
  if (!needle) return [];
  return CATALOG.filter((track) => normalize(`${track.title} ${track.artist}`).includes(needle)).map(copy);
}

async function getWave() {
  return CATALOG.map(copy);
}

async function getTrack(id) {
  const track = CATALOG.find((item) => item.id === id);
  return track ? copy(track) : null;
}

async function getStreamUrl(id) {
  const track = CATALOG.find((item) => item.id === id);
  return track ? track.streamUrl : null;
}

module.exports = { CATALOG, search, getWave, getTrack, getStreamUrl };
