require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");
const path = require("path");
const crypto = require("crypto");

const app = express();
app.set("trust proxy", 1);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("neon.tech")
    ? { rejectUnauthorized: false }
    : undefined
});

const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters.");
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20
}));

app.use("/api/games", rateLimit({
  windowMs: 60 * 1000,
  limit: 60
}));

// AUTENTICAZIONE
function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Sessione non valida." });
  }
}

function validBet(value) {
  return Number.isSafeInteger(value) && value >= 1 && value <= 10000;
}

function randomInt(max) {
  return crypto.randomInt(max);
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

async function finishGame(client, userId, game, bet, payout, result) {
  const net = payout - bet;

  await client.query(
    `UPDATE users
     SET credits = credits + $1
     WHERE id = $2`,
    [payout, userId]
  );

  await client.query(
    `INSERT INTO game_history
     (user_id, game, bet, payout, net_result, result)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [String(userId), game, bet, payout, net, JSON.stringify(result)]
  );

  const balance = await client.query(
    "SELECT credits FROM users WHERE id = $1",
    [userId]
  );

  return Number(balance.rows[0].credits);
}

// HEALTH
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
      error: "Username non valido."
    });
  }

  if (!validEmail || email.length > 254) {
    return res.status(400).json({
      error: "Email non valida."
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
      { sub: String(user.id), username: user.username },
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
    res.status(500).json({ error: "Errore durante la registrazione." });
  }
});

// LOGIN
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
      { sub: String(user.id), username: user.username },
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
    res.status(500).json({ error: "Errore durante il login." });
  }
});

// DATI ACCOUNT
app.get("/api/me", authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, username, email, credits, created_at
       FROM users WHERE id = $1`,
      [req.user.sub]
    );

    if (!result.rowCount) {
      return res.status(401).json({ error: "Account non trovato." });
    }

    res.json({ user: result.rows[0] });
  } catch {
    res.status(500).json({ error: "Errore account." });
  }
});

// SALDO
app.get("/api/games/balance", authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT credits FROM users WHERE id = $1",
      [req.user.sub]
    );

    if (!result.rowCount) {
      return res.status(404).json({ error: "Account non trovato." });
    }

    res.json({ credits: Number(result.rows[0].credits) });
  } catch {
    res.status(500).json({ error: "Errore saldo." });
  }
});

// SLOTS
app.post("/api/games/slots", authenticate, async (req, res) => {
  const bet = Number(req.body.bet);

  if (!validBet(bet)) {
    return res.status(400).json({ error: "Puntata non valida." });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const account = await client.query(
      "SELECT credits FROM users WHERE id = $1 FOR UPDATE",
      [req.user.sub]
    );

    if (!account.rowCount || Number(account.rows[0].credits) < bet) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Crediti insufficienti." });
    }

    await client.query(
      "UPDATE users SET credits = credits - $1 WHERE id = $2",
      [bet, req.user.sub]
    );

    const symbols = ["CHERRY", "LEMON", "BELL", "STAR", "DIAMOND"];
    const reels = Array.from(
      { length: 3 },
      () => symbols[randomInt(symbols.length)]
    );

    let multiplier = 0;

    if (reels.every(symbol => symbol === "DIAMOND")) multiplier = 10;
    else if (reels.every(symbol => symbol === "STAR")) multiplier = 7;
    else if (reels.every(symbol => symbol === "BELL")) multiplier = 5;
    else if (reels.every(symbol => symbol === "CHERRY")) multiplier = 3;
    else if (reels[0] === reels[1] || reels[1] === reels[2]) multiplier = 1;

    const payout = bet * multiplier;

    const balance = await finishGame(
      client,
      req.user.sub,
      "slots",
      bet,
      payout,
      { reels, multiplier }
    );

    await client.query("COMMIT");

    res.json({
      game: "slots",
      reels,
      multiplier,
      bet,
      payout,
      credits: balance
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("SLOTS_ERROR", err.message);
    res.status(500).json({ error: "Errore durante la partita." });
  } finally {
    client.release();
  }
});

// ROULETTE
app.post("/api/games/roulette", authenticate, async (req, res) => {
  const bet = Number(req.body.bet);
  const type = String(req.body.type || "");
  const selection = req.body.selection;

  if (!validBet(bet)) {
    return res.status(400).json({ error: "Puntata non valida." });
  }

  const validSelection =
    (type === "number" &&
      Number.isInteger(selection) &&
      selection >= 0 &&
      selection <= 36) ||
    (type === "color" &&
      ["red", "black"].includes(selection)) ||
    (type === "parity" &&
      ["even", "odd"].includes(selection));

  if (!validSelection) {
    return res.status(400).json({ error: "Selezione non valida." });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const account = await client.query(
      "SELECT credits FROM users WHERE id = $1 FOR UPDATE",
      [req.user.sub]
    );

    if (!account.rowCount || Number(account.rows[0].credits) < bet) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Crediti insufficienti." });
    }

    await client.query(
      "UPDATE users SET credits = credits - $1 WHERE id = $2",
      [bet, req.user.sub]
    );

    const number = randomInt(37);
    const redNumbers = [
      1, 3, 5, 7, 9, 12, 14, 16, 18,
      19, 21, 23, 25, 27, 30, 32, 34, 36
    ];

    const color = number === 0
      ? "green"
      : redNumbers.includes(number) ? "red" : "black";

    let won = false;
    let multiplier = 0;

    if (type === "number" && number === selection) {
      won = true;
      multiplier = 36;
    }

    if (type === "color" && color === selection) {
      won = true;
      multiplier = 2;
    }

    if (type === "parity" && number !== 0) {
      const parity = number % 2 === 0 ? "even" : "odd";

      if (parity === selection) {
        won = true;
        multiplier = 2;
      }
    }

    const payout = won ? bet * multiplier : 0;

    const balance = await finishGame(
      client,
      req.user.sub,
      "roulette",
      bet,
      payout,
      { number, color, type, selection, won }
    );

    await client.query("COMMIT");

    res.json({
      game: "roulette",
      number,
      color,
      type,
      selection,
      won,
      bet,
      payout,
      credits: balance
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("ROULETTE_ERROR", err.message);
    res.status(500).json({ error: "Errore durante la partita." });
  } finally {
    client.release();
  }
});

// BLACKJACK - MAZZO
const ranks = [
  "2", "3", "4", "5", "6", "7", "8", "9", "10",
  "J", "Q", "K", "A"
];

function createDeck() {
  const deck = [];

  for (const suit of ["♠", "♥", "♦", "♣"]) {
    for (const rank of ranks) {
      deck.push({ rank, suit });
    }
  }

  return shuffle(deck);
}

function handValue(cards) {
  let total = 0;
  let aces = 0;

  for (const card of cards) {
    if (card.rank === "A") {
      total += 11;
      aces++;
    } else if (["K", "Q", "J"].includes(card.rank)) {
      total += 10;
    } else {
      total += Number(card.rank);
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }

  return total;
}

function draw(state) {
  return state.deck.pop();
}

async function blackjackFinish(
  client,
  session,
  state,
  payout,
  outcome
) {
  const balance = await finishGame(
    client,
    session.user_id,
    "blackjack",
    state.bet,
    payout,
    {
      player: state.player,
      dealer: state.dealer,
      outcome
    }
  );

  await client.query(
    `UPDATE game_sessions
     SET status = 'completed',
         state = $1,
         updated_at = NOW()
     WHERE id = $2`,
    [JSON.stringify(state), session.id]
  );

  return balance;
}

// INIZIA BLACKJACK
app.post("/api/games/blackjack/start", authenticate, async (req, res) => {
  const bet = Number(req.body.bet);

  if (!validBet(bet)) {
    return res.status(400).json({ error: "Puntata non valida." });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const account = await client.query(
      "SELECT credits FROM users WHERE id = $1 FOR UPDATE",
      [req.user.sub]
    );

    if (!account.rowCount || Number(account.rows[0].credits) < bet) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Crediti insufficienti." });
    }

    await client.query(
      "UPDATE users SET credits = credits - $1 WHERE id = $2",
      [bet, req.user.sub]
    );

    const state = {
      bet,
      deck: createDeck(),
      player: [],
      dealer: []
    };

    state.player.push(draw(state), draw(state));
    state.dealer.push(draw(state), draw(state));

    const session = await client.query(
      `INSERT INTO game_sessions (user_id, game, state)
       VALUES ($1, 'blackjack', $2)
       RETURNING id`,
      [String(req.user.sub), JSON.stringify(state)]
    );

    const playerNatural = handValue(state.player) === 21;
    const dealerNatural = handValue(state.dealer) === 21;

    let outcome = "playing";
    let payout = null;
    let balance = null;

    if (playerNatural || dealerNatural) {
      if (playerNatural && dealerNatural) {
        outcome = "push";
        payout = bet * 2;
      } else if (playerNatural) {
        outcome = "blackjack";
        payout = bet + Math.floor(bet * 1.5);
      } else {
        outcome = "dealer_blackjack";
        payout = 0;
      }

      balance = await blackjackFinish(
        client,
        {
          id: session.rows[0].id,
          user_id: String(req.user.sub)
        },
        state,
        payout,
        outcome
      );
    }

    await client.query("COMMIT");

    res.json({
      game: "blackjack",
      sessionId: session.rows[0].id,
      player: state.player,
      dealer: playerNatural || dealerNatural
        ? state.dealer
        : [state.dealer[0], { hidden: true }],
      playerTotal: handValue(state.player),
      dealerTotal: playerNatural || dealerNatural
        ? handValue(state.dealer)
        : null,
      outcome,
      credits: balance === null
        ? Number(account.rows[0].credits) - bet
        : balance
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("BLACKJACK_START_ERROR", err.message);
    res.status(500).json({ error: "Errore Blackjack." });
  } finally {
    client.release();
  }
});

// BLACKJACK - HIT
app.post("/api/games/blackjack/hit", authenticate, async (req, res) => {
  const sessionId = String(req.body.sessionId || "");
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT * FROM game_sessions
       WHERE id = $1 AND user_id = $2
       FOR UPDATE`,
      [sessionId, String(req.user.sub)]
    );

    if (!result.rowCount || result.rows[0].status !== "active") {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Partita non disponibile." });
    }

    const session = result.rows[0];
    const state = session.state;

    state.player.push(draw(state));

    let outcome = "playing";
    let balance = null;

    if (handValue(state.player) > 21) {
      outcome = "bust";

      balance = await blackjackFinish(
        client,
        session,
        state,
        0,
        outcome
      );
    } else {
      await client.query(
        `UPDATE game_sessions
         SET state = $1, updated_at = NOW()
         WHERE id = $2`,
        [JSON.stringify(state), sessionId]
      );
    }

    await client.query("COMMIT");

    res.json({
      player: state.player,
      playerTotal: handValue(state.player),
      outcome,
      credits: balance
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("BLACKJACK_HIT_ERROR", err.message);
    res.status(500).json({ error: "Errore Blackjack." });
  } finally {
    client.release();
  }
});

// BLACKJACK - STAND
app.post("/api/games/blackjack/stand", authenticate, async (req, res) => {
  const sessionId = String(req.body.sessionId || "");
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT * FROM game_sessions
       WHERE id = $1 AND user_id = $2
       FOR UPDATE`,
      [sessionId, String(req.user.sub)]
    );

    if (!result.rowCount || result.rows[0].status !== "active") {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Partita non disponibile." });
    }

    const session = result.rows[0];
    const state = session.state;

    while (handValue(state.dealer) < 17) {
      state.dealer.push(draw(state));
    }

    const playerTotal = handValue(state.player);
    const dealerTotal = handValue(state.dealer);

    let outcome;
    let payout;

    if (dealerTotal > 21 || playerTotal > dealerTotal) {
      outcome = "win";
      payout = state.bet * 2;
    } else if (playerTotal === dealerTotal) {
      outcome = "push";
      payout = state.bet * 2;
    } else {
      outcome = "lose";
      payout = 0;
    }

    const balance = await blackjackFinish(
      client,
      session,
      state,
      payout,
      outcome
    );

    await client.query("COMMIT");

    res.json({
      player: state.player,
      dealer: state.dealer,
      playerTotal,
      dealerTotal,
      outcome,
      payout,
      credits: balance
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("BLACKJACK_STAND_ERROR", err.message);
    res.status(500).json({ error: "Errore Blackjack." });
  } finally {
    client.release();
  }
});

// STORICO PARTITE
app.get("/api/games/history", authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, game, bet, payout, net_result, result, created_at
       FROM game_history
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [String(req.user.sub)]
    );

    res.json({ history: result.rows });
  } catch (err) {
    console.error("HISTORY_ERROR", err.message);
    res.status(500).json({ error: "Errore storico." });
  }
});
require("./extra")(app, pool, authenticate, bcrypt, rateLimit);
require("./follow")(app, pool, authenticate, rateLimit);
require("./air")(app, pool, authenticate, rateLimit);
require("../multiplayer/poker")(app, pool, authenticate, rateLimit);
// SERVER
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`ELYZAR server listening on port ${PORT}`);
  });
}

module.exports = app;
