// Texas Hold'em multiplayer: il server mescola, controlla i turni e tiene le fiches (virtuali, solo del tavolo)
const crypto = require("crypto");
const NOMI = ["High card","Pair","Two pair","Three of a kind","Straight","Flush","Full house","Four of a kind","Straight flush"];
const TURNO = 45000;

const cinque = c => {
  const v = c.map(k => k % 13 + 2).sort((a, b) => b - a), n = {};
  v.forEach(a => n[a] = (n[a] || 0) + 1);
  const g = Object.keys(n).map(Number).sort((a, b) => n[b] - n[a] || b - a);
  const colore = c.every(k => (k / 13 | 0) === (c[0] / 13 | 0));
  const scala = g.length === 5 && (v[0] - v[4] === 4 ? v[0] : v[0] === 14 && v[1] === 5 ? 5 : 0);
  const m = n[g[0]];
  const cat = scala && colore ? 8 : m === 4 ? 7 : m === 3 && g.length === 2 ? 6 : colore ? 5 : scala ? 4 : m === 3 ? 3 : m === 2 && g.length === 3 ? 2 : m === 2 ? 1 : 0;
  const ord = scala ? [scala] : g;
  let s = cat; for (let i = 0; i < 5; i++) s = s * 15 + (ord[i] || 0);
  return s;
};
const migliore = c => {
  let top = 0;
  const scegli = (i, m) => { if (m.length === 5) { top = Math.max(top, cinque(m)); return; } for (let j = i; j < c.length; j++) scegli(j + 1, [...m, c[j]]); };
  scegli(0, []); return top;
};

const metti = (s, p, q) => { q = Math.min(q, p.stack); p.stack -= q; p.bet += q; p.tot += q; s.pot += q; };
const prossimo = (s, da, ok) => { for (let k = 1; k <= s.players.length; k++) { const i = (da + k) % s.players.length; if (ok(s.players[i])) return i; } return -1; };

function fine(s) {
  const vivi = s.players.filter(p => p.in && !p.fold), mostra = vivi.length > 1;
  const val = new Map(vivi.map(p => [p, mostra ? migliore([...p.cards, ...s.board]) : 0]));
  const livelli = [...new Set(vivi.map(p => p.tot))].sort((a, b) => a - b), vinto = new Map();
  let prima = 0, dato = 0, ultimi = vivi;
  for (const l of livelli) {
    const q = s.players.reduce((t, p) => t + Math.min(p.tot, l) - Math.min(p.tot, prima), 0);
    const dentro = vivi.filter(p => p.tot >= l), top = Math.max(...dentro.map(p => val.get(p)));
    ultimi = dentro.filter(p => val.get(p) === top);
    ultimi.forEach((p, i) => vinto.set(p, (vinto.get(p) || 0) + Math.floor(q / ultimi.length) + (i ? 0 : q % ultimi.length)));
    prima = l; dato += q;
  }
  if (s.pot > dato) vinto.set(ultimi[0], (vinto.get(ultimi[0]) || 0) + s.pot - dato);
  vinto.forEach((q, p) => p.stack += q);
  s.msg = [...vinto].map(([p, q]) => p.n + " wins " + q + (mostra ? " (" + NOMI[Math.floor(val.get(p) / 15 ** 5)] + ")" : "")).join(" · ");
  s.playing = false; s.shown = mostra; s.turn = -1;
}

function avanza(s) {
  for (;;) {
    const vivi = s.players.filter(p => p.in && !p.fold);
    if (vivi.length < 2) return fine(s);
    const liberi = vivi.filter(p => p.stack > 0);
    const chiuso = liberi.length < 2 && liberi.every(p => p.bet >= s.cur);
    const i = chiuso ? -1 : prossimo(s, s.turn, p => p.in && !p.fold && p.stack > 0 && (!p.acted || p.bet < s.cur));
    if (i >= 0) { s.turn = i; s.deadline = Date.now() + TURNO; return; }
    if (s.board.length === 5) return fine(s);
    for (let k = s.board.length ? 1 : 3; k > 0; k--) s.board.push(s.deck.pop());
    s.players.forEach(p => { p.bet = 0; p.acted = false; });
    s.cur = 0; s.min = 20; s.turn = s.dealer;
  }
}

function inizia(s) {
  s.players = s.players.filter(p => !p.left);
  if (s.players.length < 2) throw new Error("Servono almeno 2 giocatori.");
  const deck = [...Array(52).keys()];
  for (let i = 51; i > 0; i--) { const j = crypto.randomInt(i + 1); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  s.players.forEach(p => { if (p.stack < 20) p.stack = 1000; Object.assign(p, { cards: [deck.pop(), deck.pop()], bet: 0, tot: 0, fold: false, acted: false, in: true }); });
  Object.assign(s, { deck, board: [], pot: 0, playing: true, shown: false, msg: "", cur: 20, min: 20 });
  const n = s.players.length;
  s.dealer = (s.dealer + 1) % n;
  const sb = n === 2 ? s.dealer : (s.dealer + 1) % n, bb = (sb + 1) % n;
  metti(s, s.players[sb], 10); metti(s, s.players[bb], 20);
  s.turn = bb; avanza(s);
}

// a: fold | call | raise (to = puntata totale in questo giro)
function agisci(s, a, to) {
  const p = s.players[s.turn], serve = s.cur - p.bet;
  if (a === "fold") p.fold = true;
  else if (a === "call") metti(s, p, serve);
  else if (a === "raise") {
    const max = p.bet + p.stack, t = Math.floor(Number(to));
    if (!(t > s.cur && t <= max && (t >= s.cur + s.min || t === max))) throw new Error("Rilancio non valido.");
    const salto = t - s.cur;
    metti(s, p, t - p.bet); s.cur = t;
    if (salto >= s.min) { s.min = salto; s.players.forEach(x => x.acted = false); }
  } else throw new Error("Mossa non valida.");
  p.acted = true; avanza(s);
}

const scaduto = s => {
  while (s.playing && Date.now() > s.deadline) agisci(s, s.players[s.turn].bet >= s.cur ? "call" : "fold");
};

const vista = (s, code, id) => ({
  code, board: s.board, pot: s.pot, playing: s.playing, msg: s.msg, host: s.host === id,
  cur: s.cur, min: s.min, seconds: s.playing ? Math.max(0, Math.round((s.deadline - Date.now()) / 1000)) : 0,
  players: s.players.map((p, i) => ({
    n: p.n, stack: p.stack, bet: p.bet, fold: p.fold, left: !!p.left, me: p.id === id,
    turn: s.playing && i === s.turn, dealer: i === s.dealer,
    cards: !p.in ? [] : p.id === id || (s.shown && !p.fold) ? p.cards : [-1, -1]
  }))
});

const errore = (status, msg) => Object.assign(new Error(msg), { status });

module.exports = (app, pool, authenticate, rateLimit) => {
  let pronto;
  const tabella = () => pronto || (pronto = pool.query(
    "CREATE TABLE IF NOT EXISTS poker_rooms (code TEXT PRIMARY KEY, state JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())")
    .catch(e => { pronto = null; throw e; }));
  const route = fn => async (req, res) => {
    try { await tabella(); await fn(req, res, String(req.user.sub)); }
    catch (e) {
      if (!e.status) console.error("POKER_ERROR", e.message);
      res.status(e.status || 500).json({ error: e.status ? e.message : "Errore del server." });
    }
  };
  // ogni mossa blocca la riga della stanza: due richieste insieme non si sovrappongono
  async function stanza(code, fn) {
    const c = await pool.connect();
    try {
      await c.query("BEGIN");
      const r = await c.query("SELECT state FROM poker_rooms WHERE code = $1 FOR UPDATE", [code]);
      if (!r.rowCount) throw errore(404, "Stanza non trovata.");
      const s = r.rows[0].state, prima = JSON.stringify(s);
      scaduto(s);
      try { fn(s); } catch (e) { throw e.status ? e : errore(400, e.message); }
      if (JSON.stringify(s) !== prima)
        await c.query("UPDATE poker_rooms SET state = $2, updated_at = NOW() WHERE code = $1", [code, JSON.stringify(s)]);
      await c.query("COMMIT");
      return s;
    } catch (e) { await c.query("ROLLBACK"); throw e; }
    finally { c.release(); }
  }
  const limite = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max });
  const codice = req => String(req.params.code).toUpperCase();
  const posto = (req, id) => ({ id, n: String(req.user.username).slice(0, 24), stack: 1000, cards: [], bet: 0, tot: 0, fold: false, in: false });

  app.post("/api/poker", limite(30), authenticate, route(async (req, res, id) => {
    await pool.query("DELETE FROM poker_rooms WHERE updated_at < NOW() - INTERVAL '1 day'");
    const code = crypto.randomBytes(4).toString("hex").slice(0, 6).toUpperCase();
    const s = { host: id, players: [posto(req, id)], board: [], pot: 0, dealer: -1, turn: -1, playing: false, msg: "" };
    await pool.query("INSERT INTO poker_rooms (code, state) VALUES ($1, $2)", [code, JSON.stringify(s)]);
    res.json(vista(s, code, id));
  }));

  app.get("/api/poker/:code", limite(3000), authenticate, route(async (req, res, id) => {
    const code = codice(req);
    const s = await stanza(code, s => { if (!s.players.some(p => p.id === id)) throw errore(403, "Non sei a questo tavolo."); });
    res.json(vista(s, code, id));
  }));

  app.post("/api/poker/:code/:azione", limite(600), authenticate, route(async (req, res, id) => {
    const code = codice(req), azione = req.params.azione;
    const s = await stanza(code, s => {
      const mio = s.players.find(p => p.id === id);
      if (azione === "join") {
        if (mio) { mio.left = false; return; }
        if (s.players.length >= 6) throw errore(409, "Tavolo pieno.");
        s.players.push(posto(req, id)); return;
      }
      if (!mio) throw errore(403, "Non sei a questo tavolo.");
      if (azione === "start") {
        if (s.host !== id) throw errore(403, "Solo chi ha creato la stanza distribuisce.");
        if (s.playing) throw errore(409, "Mano in corso.");
        inizia(s);
      } else if (azione === "act") {
        if (!s.playing || s.players[s.turn].id !== id) throw errore(409, "Non è il tuo turno.");
        agisci(s, req.body.a, req.body.to);
      } else if (azione === "leave") {
        mio.left = true;
        if (s.host === id) s.host = (s.players.find(p => !p.left) || mio).id;
        if (s.playing && mio.in && !mio.fold) {
          if (s.players[s.turn] === mio) agisci(s, "fold");
          else { mio.fold = true; if (s.players.filter(p => p.in && !p.fold).length < 2) fine(s); }
        }
        if (!s.playing) s.players = s.players.filter(p => !p.left);
      } else throw errore(404, "Azione sconosciuta.");
    });
    res.json(vista(s, code, id));
  }));
};
module.exports.motore = { inizia, agisci, migliore };
