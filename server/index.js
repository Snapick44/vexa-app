const express = require("express");
const cors = require("cors");
const db = require("./db");
const music = require("./music");

const app = express();
const USER_ID = 1;
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const favoritesList = db.prepare("SELECT track_json FROM favorites WHERE user_id = ? ORDER BY rowid");
const favoriteAdd = db.prepare(`
  INSERT INTO favorites (user_id, track_id, track_json) VALUES (?, ?, ?)
  ON CONFLICT(user_id, track_id) DO UPDATE SET track_json = excluded.track_json
`);
const favoriteRemove = db.prepare("DELETE FROM favorites WHERE user_id = ? AND track_id = ?");

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "vexa-server" }));

app.get("/api/search", async (req, res) => {
  try {
    res.json(await music.search(req.query.q || ""));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/stream/:id", async (req, res) => {
  try {
    const url = await music.getStreamUrl(req.params.id);
    if (!url) return res.status(404).json({ error: "Track not found" });
    return res.redirect(url);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.get("/api/wave", async (_req, res) => {
  try {
    res.json(await music.getWave());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/favorites", (_req, res) => {
  try {
    const tracks = [];
    for (const row of favoritesList.all(USER_ID)) {
      try { tracks.push(JSON.parse(row.track_json)); } catch { /* skip corrupted row */ }
    }
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/favorites", (req, res) => {
  try {
    const track = req.body;
    if (!track || typeof track !== "object" || typeof track.id !== "string" || !track.id.trim()) {
      return res.status(400).json({ error: "Track with a string id is required" });
    }
    favoriteAdd.run(USER_ID, track.id, JSON.stringify(track));
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.delete("/api/favorites/:id", (req, res) => {
  try {
    favoriteRemove.run(USER_ID, req.params.id);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`Vexa server on ${PORT}`));
