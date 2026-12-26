require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");
const path = require("path");

const app = express();

app.set("trust proxy", 1);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be set to a random secret of at least 32 characters.");
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));

app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20
  })
);

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      status: "ok",
      database: "connected",
      mode: "demo-credits-only"
    });
  } catch {
    res.status(503).json({
      status: "error",
      database: "unavailable"
    });
  }
});

// REGISTRAZIONE
app.post("/api/auth/register", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
    return res.status(400).json({
      error: "Username non valido: usa da 3 a 24 caratteri alfanumerici o _."
    });
  }

  if (!validEmail || email.length > 254) {
    return res.status(400).json({
      error: "Inserisci un indirizzo email valido."
    });
  }

  if (password.length < 12) {
    return res.status(400).json({
      error: "La password deve contenere almeno 12 caratteri."
    });
  }

  try {
    const hash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users
       (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, credits, created_at`,
      [username, email, hash]
    );

    const user = result.rows[0];

    const token = jwt.sign(
      {
        sub: user.id,
        username: user.username
      },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(201).json({
      user,
      token,
      message: "Account demo creato."
    });

  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        error: "Username oppure email già utilizzati."
      });
    }

    console.error("REGISTER_ERROR", err.message);

    res.status(500).json({
      error: "Errore durante la registrazione."
    });
  }
});

// LOGIN CON EMAIL O USERNAME
app.post("/api/auth/login", async (req, res) => {
  const identifier = String(
    req.body.identifier || req.body.username || ""
  ).trim();

  const password = String(req.body.password || "");

  try {
    const result = await pool.query(
      `SELECT id, username, email, password_hash, credits
       FROM users
       WHERE LOWER(username) = LOWER($1)
       OR LOWER(email) = LOWER($1)
       LIMIT 1`,
      [identifier]
    );

    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({
        error: "Credenziali non valide."
      });
    }

    const token = jwt.sign(
      {
        sub: user.id,
        username: user.username
      },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        credits: user.credits
      },
      token
    });

  } catch (err) {
    console.error("LOGIN_ERROR", err.message);

    res.status(500).json({
      error: "Errore durante il login."
    });
  }
});

// DATI ACCOUNT
app.get("/api/me", async (req, res) => {
  const header = req.headers.authorization || "";

  const token = header.startsWith("Bearer ")
    ? header.slice(7)
    : "";

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    const result = await pool.query(
      `SELECT id, username, email, credits, created_at
       FROM users
       WHERE id = $1`,
      [payload.sub]
    );

    if (!result.rowCount) {
      return res.status(401).json({
        error: "Sessione non valida."
      });
    }

    res.json({
      user: result.rows[0]
    });

  } catch {
    res.status(401).json({
      error: "Token mancante o non valido."
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`ELYZAR server listening on port ${PORT}`);
  });
}

module.exports = app;
