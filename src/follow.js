module.exports = (app, pool, authenticate, rateLimit) => {
  let pronto;
  const tabella = () => pronto || (pronto = pool.query(`CREATE TABLE IF NOT EXISTS follows (
    follower_id TEXT NOT NULL, followed_id TEXT NOT NULL, PRIMARY KEY (follower_id, followed_id))`)
    .catch(err => { pronto = null; throw err; }));
  const route = fn => async (req, res) => {
    try { await tabella(); await fn(req, res, String(req.user.sub)); }
    catch (err) { console.error("FOLLOW_ERROR", err.message); res.status(500).json({ error: "Errore del server." }); }
  };
  const limite = rateLimit({ windowMs: 60 * 1000, limit: 60 });

  // Senza testo: chi segui. Con testo: ricerca per nome utente.
  app.get("/api/users", limite, authenticate, route(async (req, res, me) => {
    const q = String(req.query.q || "").trim().slice(0, 24);
    if (q.length === 1) return res.json({ users: [] });
    const r = await pool.query(
      `SELECT u.username, (f.follower_id IS NOT NULL) AS following FROM users u
       LEFT JOIN follows f ON f.followed_id = u.id::text AND f.follower_id = $1
       WHERE u.id::text <> $1 AND ${q ? "strpos(LOWER(u.username), LOWER($2)) > 0" : "f.follower_id IS NOT NULL"}
       ORDER BY u.username LIMIT 20`, q ? [me, q] : [me]);
    const n = await pool.query("SELECT COUNT(*) AS n FROM follows WHERE followed_id = $1", [me]);
    res.json({ users: r.rows, followers: Number(n.rows[0].n) });
  }));

  app.post("/api/follow", limite, authenticate, route(async (req, res, me) => {
    const r = await pool.query("SELECT id FROM users WHERE username = $1", [String(req.body.username || "")]);
    if (!r.rowCount || String(r.rows[0].id) === me) return res.status(404).json({ error: "Utente non trovato." });
    const sql = req.body.follow
      ? "INSERT INTO follows (follower_id, followed_id) VALUES ($1, $2) ON CONFLICT DO NOTHING"
      : "DELETE FROM follows WHERE follower_id = $1 AND followed_id = $2";
    await pool.query(sql, [me, String(r.rows[0].id)]);
    res.json({ ok: true });
  }));
};