module.exports = (app, pool, authenticate, bcrypt, rateLimit) => {
  let pronto;
  const tabelle = () => pronto || (pronto = pool.query(`
    CREATE TABLE IF NOT EXISTS profiles (user_id TEXT PRIMARY KEY, display_name VARCHAR(24), photo TEXT);
    CREATE TABLE IF NOT EXISTS messages (id BIGSERIAL PRIMARY KEY, sender_id TEXT NOT NULL, recipient_id TEXT NOT NULL,
      body VARCHAR(500) NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`)
    .catch(err => { pronto = null; throw err; }));

  const route = fn => async (req, res) => {
    try { await tabelle(); await fn(req, res); }
    catch (err) { console.error("EXTRA_ERROR", err.message); res.status(500).json({ error: "Errore del server." }); }
  };
  const limite = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max });

  app.get("/api/profile", authenticate, route(async (req, res) => {
    const r = await pool.query("SELECT display_name, photo FROM profiles WHERE user_id = $1", [String(req.user.sub)]);
    res.json({ profile: r.rows[0] || {} });
  }));

  app.post("/api/profile", authenticate, route(async (req, res) => {
    const name = String(req.body.name || "").trim().slice(0, 24);
    const photo = String(req.body.photo || "");
    if (photo && !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo)) {
      return res.status(400).json({ error: "Foto non valida." });
    }
    await pool.query(
      `INSERT INTO profiles (user_id, display_name, photo) VALUES ($1, $2, $3)
       ON CONFLICT (user_id) DO UPDATE SET display_name = $2, photo = $3`,
      [String(req.user.sub), name, photo]);
    res.json({ ok: true });
  }));

  app.post("/api/account/password", limite(10), authenticate, route(async (req, res) => {
    const vecchia = String(req.body.current || "");
    const nuova = String(req.body.next || "");
    if (nuova.length < 12) return res.status(400).json({ error: "La nuova password deve avere almeno 12 caratteri." });
    const r = await pool.query("SELECT password_hash FROM users WHERE id = $1", [req.user.sub]);
    if (!r.rowCount || !(await bcrypt.compare(vecchia, r.rows[0].password_hash))) {
      return res.status(400).json({ error: "Password attuale errata." });
    }
    await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [await bcrypt.hash(nuova, 12), req.user.sub]);
    res.json({ ok: true });
  }));

  app.get("/api/messages", authenticate, route(async (req, res) => {
    const r = await pool.query(
      `SELECT u.username AS sender, m.body, m.created_at FROM messages m
       JOIN users u ON u.id::text = m.sender_id
       WHERE m.recipient_id = $1 ORDER BY m.created_at DESC LIMIT 50`, [String(req.user.sub)]);
    res.json({ messages: r.rows });
  }));

  app.get("/api/chat/:user", authenticate, route(async (req, res) => {
    const r = await pool.query(
      `SELECT (m.sender_id = $1) AS mine, m.body, m.created_at FROM messages m
       JOIN users u ON LOWER(u.username) = LOWER($2)
       WHERE (m.sender_id = $1 AND m.recipient_id = u.id::text) OR (m.sender_id = u.id::text AND m.recipient_id = $1)
       ORDER BY m.id DESC LIMIT 100`, [String(req.user.sub), String(req.params.user)]);
    res.json({ messages: r.rows.reverse() });
  }));

  // bonus giornaliero: premio (punti demo) e blocco di 24 ore decisi dal server
  app.post("/api/bonus", authenticate, route(async (req, res) => {
    await pool.query("CREATE TABLE IF NOT EXISTS daily_bonus (user_id TEXT PRIMARY KEY, claimed_at TIMESTAMPTZ NOT NULL)");
    const r = await pool.query(
      `INSERT INTO daily_bonus (user_id, claimed_at) VALUES ($1, NOW())
       ON CONFLICT (user_id) DO UPDATE SET claimed_at = NOW()
       WHERE daily_bonus.claimed_at <= NOW() - INTERVAL '24 hours' RETURNING claimed_at`, [String(req.user.sub)]);
    if (!r.rowCount) return res.status(429).json({ error: "Bonus already claimed. Come back tomorrow." });
    const n = require("crypto").randomInt(100);
    res.json({ prize: n < 45 ? 0 : n < 75 ? 50 : n < 90 ? 100 : n < 98 ? 250 : 1000 });
  }));

  app.post("/api/messages", limite(30), authenticate, route(async (req, res) => {
    const to = String(req.body.to || "").trim();
    const body = String(req.body.body || "").trim();
    if (!body || body.length > 500) return res.status(400).json({ error: "Messaggio da 1 a 500 caratteri." });
    const r = await pool.query("SELECT id FROM users WHERE LOWER(username) = LOWER($1) LIMIT 1", [to]);
    if (!r.rowCount) return res.status(404).json({ error: "Utente non trovato." });
    await pool.query("INSERT INTO messages (sender_id, recipient_id, body) VALUES ($1, $2, $3)",
      [String(req.user.sub), String(r.rows[0].id), body]);
    res.json({ ok: true });
  }));
};