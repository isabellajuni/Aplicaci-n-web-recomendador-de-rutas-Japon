import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { initDb } from "./db.js";
import { signToken, requireAuth } from "./auth.js";
import { TAGS } from "./src/data/tags.js";
import { recommendRoute } from "./src/recommend.js";

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const DB_FILE = process.env.DB_FILE || "./database.sqlite";

const db = initDb(DB_FILE);

const app = express();

//CORS abierto para que funcione con cualquier dominio de Vercel + local
app.use(
  cors({
    origin: true,
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/tags", (_req, res) => {
  res.json({ tags: TAGS });
});

app.post("/recommend", (req, res) => {
  try {
    const body = req.body || {};

    const profile = {
      tripDays: Number(body.tripDays ?? body.days ?? 0),
      travelType: body.travelType ?? body.type ?? "solo",
      preferredRegion: body.preferredRegion ?? null,
      interests: body.interests ?? [],
    };

    const result = recommendRoute(profile);

    res.json({
      ...result,
      inputs: profile,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Recommendation failed" });
  }
});

app.post("/auth/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });
  if (String(password).length < 6)
    return res.status(400).json({ error: "password must be at least 6 chars" });

  const normalizedEmail = String(email).trim().toLowerCase();

  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(normalizedEmail);
  if (existing) return res.status(409).json({ error: "email already exists" });

  const password_hash = await bcrypt.hash(String(password), 10);
  const info = db
    .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
    .run(normalizedEmail, password_hash);

  const user = { id: info.lastInsertRowid, email: normalizedEmail };
  const token = signToken(user, JWT_SECRET);

  res.status(201).json({ token, user: { id: user.id, email: user.email } });
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });

  const normalizedEmail = String(email).trim().toLowerCase();
  const userRow = db
    .prepare("SELECT id, email, password_hash FROM users WHERE email = ?")
    .get(normalizedEmail);

  if (!userRow) return res.status(401).json({ error: "invalid credentials" });

  const ok = await bcrypt.compare(String(password), userRow.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid credentials" });

  const token = signToken({ id: userRow.id, email: userRow.email }, JWT_SECRET);
  res.json({ token, user: { id: userRow.id, email: userRow.email } });
});

const auth = requireAuth(JWT_SECRET);

app.post("/routes", auth, (req, res) => {
  const { title, inputs, itinerary } = req.body || {};
  if (!title || !inputs || !itinerary) {
    return res.status(400).json({ error: "title, inputs, itinerary required" });
  }

  const info = db
    .prepare(
      `
    INSERT INTO routes (user_id, title, inputs_json, itinerary_json)
    VALUES (?, ?, ?, ?)
  `
    )
    .run(
      req.user.id,
      String(title),
      JSON.stringify(inputs),
      JSON.stringify(itinerary)
    );

  res.status(201).json({ id: info.lastInsertRowid });
});

app.get("/routes", auth, (req, res) => {
  const rows = db
    .prepare(
      `
    SELECT id, title, created_at
    FROM routes
    WHERE user_id = ?
    ORDER BY datetime(created_at) DESC
  `
    )
    .all(req.user.id);

  res.json(rows);
});

app.get("/routes/:id", auth, (req, res) => {
  const id = Number(req.params.id);
  const row = db
    .prepare(
      `
    SELECT id, title, inputs_json, itinerary_json, created_at
    FROM routes
    WHERE id = ? AND user_id = ?
  `
    )
    .get(id, req.user.id);

  if (!row) return res.status(404).json({ error: "not found" });

  res.json({
    id: row.id,
    title: row.title,
    createdAt: row.created_at,
    inputs: JSON.parse(row.inputs_json),
    itinerary: JSON.parse(row.itinerary_json),
  });
});

app.delete("/routes/:id", auth, (req, res) => {
  const id = Number(req.params.id);
  const info = db
    .prepare(`DELETE FROM routes WHERE id = ? AND user_id = ?`)
    .run(id, req.user.id);

  if (info.changes === 0) return res.status(404).json({ error: "not found" });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
