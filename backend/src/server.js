// src/server.js
import express from "express";
import cors from "cors";
import { recommendRoute } from "./recommend.js";
import { TAGS as tags } from "./data/tags.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/tags", (req, res) => {
  res.json({ tags });
});

app.post("/recommend", (req, res) => {
  try {
    const profile = req.body;

    if (!profile || !profile.tripDays || !profile.travelType) {
      return res.status(400).json({
        error: "Faltan campos obligatorios: tripDays, travelType",
      });
    }

    const route = recommendRoute(profile);
    return res.json(route);
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: "Error interno generando recomendación",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
