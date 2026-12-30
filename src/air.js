const crypto = require("crypto");
module.exports = (app, pool, authenticate, rateLimit) => {
  const K = 0.08; // velocità di salita
  const ora = state => Math.floor(Math.exp(K * (Date.now() - state.start) / 1000) * 100) / 100;
  const limite = rateLimit({ windowMs: 60 * 1000, limit: 600 });

  // Chiude la partita se è esplosa o se è scattato l'incasso automatico
  async function chiudi(client, me, id, state, incassa) {
    const m = ora(state);
    let outcome = null, at = null;
    if (state.auto && state.auto < state.crash && m >= state.auto) { outcome = "win"; at = state.auto; }
    else if (m >= state.crash) { outcome = "crash"; at = state.crash; }
    else if (incassa) { outcome = "win"; at = m; }
    if (!outcome) return { outcome: "flying", m };
    const payout = outcome === "win" ? Math.floor(state.bet * at) : 0;
    await client.query("UPDATE users SET credits = credits + $1 WHERE id = $2", [payout, me]);
    await client.query(
      `INSERT INTO game_history (user_id, game, bet, payout, net_result, result) VALUES ($1,'elyzar air',$2,$3,$4,$5)`,
      [me, state.bet, payout, payout - state.bet, JSON.stringify({ multiplier: at, crash: state.crash })]);
    await client.query("UPDATE game_sessions SET status='completed', updated_at=NOW() WHERE id=$1", [id]);
    return { outcome, m: at, payout, crash: state.crash };
  }

  const route = fn => async (req, res) => {
    const me = String(req.user.sub);
    let client;
    try {
      client = await pool.connect();
      await client.query("BEGIN");
      const out = await fn(client, me, req);
      const saldo = await client.query("SELECT credits FROM users WHERE id=$1", [me]);
      await client.query("COMMIT");
      res.status(out.error ? 400 : 200).json({ ...out, credits: Number(saldo.rows[0].credits) });
    } catch (err) {
      if (client) await client.query("ROLLBACK").catch(() => {});
      console.error("AIR_ERROR", err.message);
      res.status(500).json({ error: "Errore ELYZAR Air." });
    } finally { if (client) client.release(); }
  };

  app.post("/api/air/start", limite, authenticate, route(async (client, me, req) => {
    const bet = Number(req.body.bet);
    const auto = Number(req.body.auto) || 0;
    if (!Number.isSafeInteger(bet) || bet < 1 || bet > 10000) return { error: "Puntata non valida." };
    if (auto && !(auto >= 1.01 && auto <= 100)) return { error: "Incasso automatico: da 1.01 a 100." };
    const u = await client.query("SELECT credits FROM users WHERE id=$1 FOR UPDATE", [me]);
    const aperte = await client.query(
      "SELECT id, state FROM game_sessions WHERE user_id=$1 AND game='elyzar air' AND status='active'", [me]);
    for (const s of aperte.rows) {
      const r = await chiudi(client, me, s.id, s.state, false);
      if (r.outcome === "flying") return { error: "Hai già un volo in corso." };
    }
    const saldo = await client.query("SELECT credits FROM users WHERE id=$1", [me]);
    if (!u.rowCount || Number(saldo.rows[0].credits) < bet) return { error: "Crediti insufficienti." };
    // margine del banco 4%, massimo 100x
    const r = crypto.randomInt(1000000) / 1000000;
    const crash = Math.min(100, Math.max(1, Math.floor(96 / (1 - r)) / 100));
    await client.query("UPDATE users SET credits = credits - $1 WHERE id=$2", [bet, me]);
    const s = await client.query(
      "INSERT INTO game_sessions (user_id, game, state) VALUES ($1,'elyzar air',$2) RETURNING id",
      [me, JSON.stringify({ bet, auto, crash, start: Date.now() })]);
    return { id: s.rows[0].id };
  }));

  const azione = incassa => route(async (client, me, req) => {
    const s = await client.query(
      "SELECT id, state, status FROM game_sessions WHERE id=$1 AND user_id=$2 AND game='elyzar air' FOR UPDATE",
      [String(req.body.id), me]);
    if (!s.rowCount || s.rows[0].status !== "active") return { error: "Volo già concluso." };
    return chiudi(client, me, s.rows[0].id, s.rows[0].state, incassa);
  });
  app.post("/api/air/status", limite, authenticate, azione(false));
  app.post("/api/air/cashout", limite, authenticate, azione(true));
};