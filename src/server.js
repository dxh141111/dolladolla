require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const jwtConfigured = Boolean(JWT_SECRET && JWT_SECRET.length >= 32);
const pool = DATABASE_URL ? new Pool({ connectionString: DATABASE_URL }) : null;

if (!jwtConfigured) {
  console.error("JWT_SECRET is missing or shorter than 32 characters; auth endpoints are disabled.");
}
if (!pool) {
  console.error("DATABASE_URL is not set; database endpoints are disabled.");
}

function requireConfig(_req, res, next) {
  if (!jwtConfigured || !pool) {
    return res.status(503).json({ error: "Servizio non configurato. Riprova più tardi." });
  }
  next();
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }));
app.use(["/api/auth", "/api/me"], requireConfig);
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", async (_req, res) => {
  if (!pool || !jwtConfigured) {
    return res.status(503).json({
      status: "error",
      database: pool ? "configured" : "missing DATABASE_URL",
      auth: jwtConfigured ? "configured" : "missing JWT_SECRET"
    });
  }
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected", mode: "demo-credits-only" });
  } catch {
    res.status(503).json({ status: "error", database: "unavailable" });
  }
});

app.post("/api/auth/register", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(username) || password.length < 12) {
    return res.status(400).json({
      error: "Username: 3-24 caratteri alfanumerici o _. Password: almeno 12 caratteri."
    });
  }
  try {
    const hash = await bcrypt.hash(password, 12);
    const result = await pool.query(
      "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username, created_at",
      [username, hash]
    );
    const user = result.rows[0];
    const token = jwt.sign({ sub: user.id, username: user.username }, JWT_SECRET, { expiresIn: "2h" });
    res.status(201).json({ user, token, message: "Account demo creato." });
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "Nome utente già utilizzato." });
    res.status(500).json({ error: "Errore durante la registrazione." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  try {
    const result = await pool.query(
      "SELECT id, username, password_hash FROM users WHERE username = $1",
      [username]
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Credenziali non valide." });
    }
    const token = jwt.sign({ sub: user.id, username: user.username }, JWT_SECRET, { expiresIn: "2h" });
    res.json({ user: { id: user.id, username: user.username }, token });
  } catch {
    res.status(500).json({ error: "Errore durante il login." });
  }
});

app.get("/api/me", async (req, res) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const result = await pool.query(
      "SELECT id, username, created_at FROM users WHERE id = $1",
      [payload.sub]
    );
    if (!result.rowCount) return res.status(401).json({ error: "Sessione non valida." });
    res.json({ user: result.rows[0] });
  } catch {
    res.status(401).json({ error: "Token mancante o non valido." });
  }
});

app.listen(PORT, () => console.log(`DollaDolla server listening on port ${PORT}`));
async function shutdown() {
  if (pool) await pool.end();
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

module.exports = app;
