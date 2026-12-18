// Preferans: Darstellung und Bedienung am Tisch. Die Regeln prüft der Server (backend/app/games/preferans).
// Karten kommen aus denselben Decks wie bei den anderen Spielen (Einstellungen), erzeugt mit Cards.create.
// Phasen: bidding (Reizen) -> discard (Prikup, Abwurf, Ansage) -> whist -> play (10 Stiche). Raspasovka und Misere haben kein Whist.

const PreferansUI = {
  handScaleFrom: "durak",  // Eigene Hand so groß wie beim Durak (Fallback zu GameSpec.hand_scale_from)
  sel: window.Selection.create(),      // beim Abwurf: gewählte Karten (Spielstand: Tisch, Partie, Runde, Phase)
  contract: null,          // beim Abwurf: gewähltes Spiel (Code)
  // Der beendete Stich liegt kurz offen und fliegt dann zum Stapel des Gewinners (info.final: letzter Stich einer Hand)
  flight: window.Fly.holdThenFly({
    ms: 1300,
    els: () => Array.from(document.querySelectorAll("#bout-arena .bura-play-cards > *")),
    target: a => document.querySelector(`.capture-pile[data-pid="${CSS.escape(a.pid)}"] .cp-stack`)
  }),
  talonKey: null,          // Hand, zu der der zuletzt gezeichnete verdeckte Prikup gehörte (für den Flug zum Spielführer)
  bubbleSeen: {},          // Person -> zuletzt gezeigte Sprechblase (nur neue Blasen „ploppen“ auf)

  SUIT_SYMBOL: { s: "♠", c: "♣", d: "♦", h: "♥" },

  // ----- Gebote -----
  label(code) {
    if (code === "m") return I18n.t("pref.misere");
    const lv = code.slice(0, -1), sc = code.slice(-1);
    return this.SUIT_SYMBOL[sc] ? lv + this.SUIT_SYMBOL[sc] : `${lv} ${I18n.t("pref.nt")}`;
  },

  labelHtml(code) {
    if (code === "m") return esc(I18n.t("pref.misere"));
    const lv = code.slice(0, -1), sc = code.slice(-1);
    const sym = this.SUIT_SYMBOL[sc];
    if (!sym) return `${lv}<small>${esc(I18n.t("pref.nt"))}</small>`;
    return `${lv}<span class="${sc === "h" || sc === "d" ? "red" : "black"}">${sym}</span>`;
  },

  price(code) {
    return code === "m" ? 10 : ({ 6: 2, 7: 4, 8: 6, 9: 8, 10: 10 })[parseInt(code, 10)];
  },

  // Auswahlfeld der Leiter. mode "bid": Gebot wählen (sofort gesendet); mode "contract": Spiel nach dem Prikup wählen.
  bidGrid(g, mode, minIndex, current, onPick) {
    const grid = document.createElement("div");
    grid.className = "pref-bids";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", I18n.t(mode === "bid" ? "pref.bidsAria" : "pref.contractAria"));
    g.ladder.forEach((code, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.code = code;
      b.className = `pref-bid ${code === "m" ? "misere" : ""} ${code === current ? "current" : ""} ${mode === "contract" && code === this.contract ? "picked" : ""}`;
      b.innerHTML = this.labelHtml(code);
      const lock = mode === "bid" ? g.bid_lock : null;              // Misere-Sperre: nach einem anderen Gebot kein Misere mehr
      const disabled = idx < minIndex || (mode === "contract" && code === "m") || (lock === "x" && code === "m");
      b.disabled = disabled;
      b.setAttribute("aria-label", `${this.label(code)} – ${I18n.t("pref.price", { n: this.price(code) })}`);
      if (code === current) b.setAttribute("aria-current", "true");
      if (mode === "contract" && code === this.contract) b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", () => onPick(code));
      grid.appendChild(b);
    });
    return grid;
  },

  // ----- Auswahl -----
  syncSelection(t, g) {
    this.sel.sync([t.table_id, g.game_id, g.round_number, g.phase].join("|"), g.my_hand, () => {
      this.contract = g.phase === "discard" && g.bidding.current_bid && g.bidding.current_bid !== "m" ? g.bidding.current_bid : null;
    });
  },

  // Zwei Karten abwerfen: die älteste Auswahl weicht
  toggleDiscard(card, g) {
    this.sel.pick(card, g.my_hand, { max: 2, overflow: "oldest" });
  },

  send(action, data) { window.Table.sendGameAction(action, data || {}); },

  // Wer jetzt klicken darf: bei offenem Spiel (V otkrytuju) zieht die whistende Person auch für die passende Person
  actorId(g) { return g.actor_id || g.current_player_id; },

  // Läuft die Hand für mich automatisch (Pass-Spieler hat „Sofort“/„Zuschauen“ gewählt), darf ich nicht selbst ziehen
  autoOn(g) { return !!(g.auto && g.auto.on); },

  // ----- Rendern -----
  render(t, g, myId) {
    this.trackTrick(t, g);
    this.trackTalon(t, g);
    this.syncSelection(t, g);
    this.renderCenter(t, g, myId);
    this.renderTalon(t, g);
    this.renderSeats(t, g, myId);
    this.renderMyStation(t, g, myId);
    this.renderSummary(t, g, myId);
  },

  // ----- Stiche: erst kurz offen zeigen, dann animiert in den Stapel des Gewinners schicken (wie bei Bura) -----
  tricksSum(g) { return Object.values(g.tricks_taken || {}).reduce((a, b) => a + b, 0); },

  trickKey(g) {
    return g.last_trick ? [g.game_id, g.round_number, this.tricksSum(g), g.last_trick.winner_id].join("|") : null;
  },

  lastTrick(g) { return g.last_trick || null; },

  showingLast(g) { return this.flight.showing(this.trickKey(g)); },

  finalActive(g) { const a = this.flight.cur; return !!a && !!a.final && a.key === this.trickKey(g); },

  trackTrick(t, g) {
    const lt = this.lastTrick(g);
    this.flight.track(t.table_id, this.trickKey(g), {
      flush: g.trick.length > 0,
      start: () => (lt && g.trick.length === 0 ? { pid: lt.winner_id, final: g.phase === "hand_over" } : null)
    });
  },

  // Stapel der gewonnenen Stiche (wie bei Bura). Solange der Stich offen liegt, ist er noch nicht eingerechnet.
  pileHtml(t, g, myId, pid) {
    const ps = g.players.find(x => x.id === pid);
    if (!ps) return "";
    const fin = this.finalActive(g);
    let count = fin ? (g.round_summary.tricks[pid] || 0) : ps.tricks;
    if (this.showingLast(g) && this.flight.cur.pid === pid) count = Math.max(0, count - 1);
    const first = !g.game_over && !fin && g.first_player_id === pid;       // Marke „ spielt zuerst“ (beim Reizen die Vorhand, danach der Spielführer)
    return window.Piles.html({ count, caption: I18n.t("pile.tricks"), who: window.Names.of(t, pid), mine: pid === myId, lines: [], pid, first });
  },

  // ----- Prikup: rechts neben dem Reizfeld, so groß wie der Ablagestapel beim Durak -----
  clearTalon() {
    document.querySelector("#bita-container .pref-talon")?.remove();
    const box = document.getElementById("bita-container");
    const stack = document.getElementById("bita-stack-card");
    if (box && (!stack || stack.style.display === "none") && !box.querySelector(":not(#bita-stack-card)")) {
      box.style.display = "none";
    }
  },

  // Hat der Spielführer den Prikup übernommen (Reizen beendet), fliegen die beiden Karten zu ihm und verschwinden vom Tisch.
  // Bei Misere/Raspasovka (offener Prikup, niemand nimmt ihn) bleibt er liegen.
  trackTalon(t, g) {
    const key = [t.table_id, g.game_id, g.round_number].join("|");
    const had = document.querySelector("#bita-container .pref-talon.closed");
    if (had && this.talonKey === key && !g.talon.open && g.talon.count === 0 && g.declarer_id && g.phase === "discard") {
      const els = Array.from(had.querySelectorAll(".pref-talon-card"));
      const myId = window.Auth.currentUser?.id;
      let target;
      if (g.declarer_id === myId) target = document.getElementById("my-hand-cards");
      else {
        const st = document.querySelector(`#opponents-row .player-station[data-pid="${CSS.escape(g.declarer_id)}"]`);
        const backs = st && st.querySelector(".station-card-backs");
        target = backs && backs.getBoundingClientRect().width ? backs : st;
      }
      window.Fly.run(els, target, { scale: 0.6 });
    }
    this.talonKey = key;
  },

  renderTalon(t, g) {
    this.clearTalon();
    const box = document.getElementById("bita-container");
    if (!box || g.game_over || this.finalActive(g)) return;
    const tal = g.talon;
    let items = [];
    if (tal.open && tal.cards.length) {
      items = window.Settings.sortHand(tal.cards.slice(), g.trump_suit).map(c => window.Cards.create(c, { isTrump: c.suit === g.trump_suit }));
    } else if (tal.count > 0) {
      for (let i = 0; i < tal.count; i++) {
        items.push(window.Backs.hidden());
      }
    }
    if (!items.length) return;
    box.style.display = "";
    const wrap = document.createElement("div");
    wrap.className = "pref-talon" + (tal.open ? "" : " closed");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", I18n.t("pref.talon"));
    items.forEach((el, i) => { el.classList.add("pref-talon-card", `pt-${i}`); el.removeAttribute("tabindex"); wrap.appendChild(el); });
    const label = document.createElement("div");
    label.className = "pref-talon-label";
    label.textContent = I18n.t("pref.talon");
    wrap.appendChild(label);
    box.appendChild(wrap);
  },

  // Zeile mit offenen Karten: bei „V otkrytuju“ die Hände beider Verteidiger (der Prikup liegt rechts neben dem Reizfeld).
  // Die whistende Person klickt die Karten der passenden Person selbst (g.control).
  extraRow(t, g, myId) {
    const groups = [];
    (g.exposed || []).forEach(x => {
      if (x.player_id === myId) return;
      const ctl = g.control && g.control.player_id === x.player_id ? g.control : null;
      groups.push({ label: I18n.t("pref.openHand", { name: window.Names.of(t, x.player_id) }), cards: x.cards, pid: x.player_id, ctl });
    });
    if (!groups.length) return null;
    const row = document.createElement("div");
    row.className = "pref-extra pref-extra-fallback";       // nur wenn die Sitze keine Karten zeigen (Handy)
    groups.forEach(grp => {
      const box = document.createElement("div");
      box.className = "pref-extra-group" + (grp.ctl ? " controlled" : "");
      const label = document.createElement("div");
      label.className = "pref-extra-label";
      label.textContent = grp.label;
      const cards = document.createElement("div");
      cards.className = "pref-extra-cards";
      if (grp.backs) {
        for (let i = 0; i < grp.backs; i++) {
          cards.appendChild(window.Backs.hidden());
        }
      } else {
        const legal = new Set(grp.ctl ? grp.ctl.legal : []);
        window.Settings.sortHand(grp.cards, g.trump_suit).forEach(c => {
          const el = window.Cards.create(c, { isTrump: c.suit === g.trump_suit });
          if (grp.ctl) {
            window.Cards.makeInteractive(el, c, false);
            if (!legal.has(c.id)) el.classList.add("dimmed");
            el.addEventListener("click", () => { if (legal.has(c.id)) this.send("play", { card_id: c.id }); });
          }
          cards.appendChild(el);
        });
      }
      box.append(label, cards);
      row.appendChild(box);
    });
    return row;
  },

  // Offenes Spiel: Die Karten der Gegnerhand liegen direkt am Sitz aufgedeckt (statt der Rückseiten).
  // Die whistende Person klickt die Karten der passenden Person (g.control) hier an.
  fillSeatFaces(t, g, pid, station) {
    const x = (g.exposed || []).find(e => e.player_id === pid);
    const box = station.querySelector(".station-card-backs");
    if (!x || !box) return;
    const ctl = g.control && g.control.player_id === pid ? g.control : null;
    const legal = new Set(ctl ? ctl.legal : []);
    box.classList.add("pref-faces");
    box.style.setProperty("--n", x.cards.length);
    box.classList.toggle("controlled", !!ctl);
    box.innerHTML = "";
    window.Settings.sortHand(x.cards.slice(), g.trump_suit).forEach(c => {
      const el = window.Cards.create(c, { isTrump: c.suit === g.trump_suit });
      if (ctl) {
        window.Cards.makeInteractive(el, c, false);
        if (!legal.has(c.id)) el.classList.add("dimmed");
        el.addEventListener("click", () => { if (legal.has(c.id)) this.send("play", { card_id: c.id }); });
      }
      box.appendChild(el);
    });
  },

  contractLine(t, g) {
    const T = k => I18n.t(k);
    if (g.contract === "rasp") return I18n.t("pref.line.rasp", { n: g.rasp_coef });
    if (!g.contract) return "";
    const who = window.Names.of(t, g.declarer_id);
    if (g.contract === "m") return I18n.t("pref.line.misere", { name: who });
    let line = I18n.t("pref.line.contract", { name: who, c: this.label(g.contract), n: g.price });
    line += " · " + I18n.t("pref.line.required", { n: g.required_whist });
    if (g.open_play) line += " · " + T("pref.line.open");
    return line;
  },

  // Stich auf dem Tisch: eine Kartengruppe je Person
  trickEl(t, g, myId, plays, topIndex, finished) {
    const T = k => I18n.t(k);
    const wrap = document.createElement("div");
    wrap.className = "bura-trick pref-trick";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", T("bura.trickAria"));
    if (plays.length === 0) wrap.innerHTML = `<div class="bout-empty">${esc(T("bura.trick.empty"))}</div>`;
    plays.forEach((play, i) => {
      const box = document.createElement("div");
      const top = i === topIndex;
      box.className = `bura-play ${top ? "top" : ""} ${play.player_id === myId ? "mine" : ""} ${finished ? "finished" : ""}`;
      const label = document.createElement("div");
      label.className = "bura-play-name";
      label.textContent = window.Names.of(t, play.player_id);
      const cards = document.createElement("div");
      cards.className = "bura-play-cards";
      cards.appendChild(window.Cards.create(play.card, { isTrump: play.card.suit === g.trump_suit }));
      box.append(label, cards);
      wrap.appendChild(box);
    });
    return wrap;
  },

  renderCenter(t, g, myId) {
    const T = k => I18n.t(k);
    window.CenterDeck.hide();
    window.CenterDeck.noDiscard();

    const arena = document.getElementById("bout-arena");
    arena.className = "bout-arena pref-arena";
    arena.innerHTML = "";

    // Ergebnisdialog nach dem Spielende geschlossen: Karte „Spiel beendet“ (mit Neue Runde für den Ersteller)
    if (g.game_over && window.Summary.isDismissed(t, "pref", this.summaryKey(g))) {
      arena.innerHTML = window.Summary.endCard(t);
      return;
    }

    const isPlayer = !t.is_spectator && g.players.some(p => p.id === myId);
    const finalAnim = this.finalActive(g);
    const myTurn = isPlayer && !g.game_over && !finalAnim && !this.autoOn(g) && this.actorId(g) === myId;
    const caption = document.createElement("p");
    caption.className = "bura-caption pref-caption";
    caption.setAttribute("aria-live", "polite");
    const showLast = this.showingLast(g);
    const lt = this.lastTrick(g);
    const lastPlays = () => lt.plays.map(p => ({ player_id: p.player_id, card: p.card }));

    // Letzter Stich der Hand bzw. der Partie: nur der Stich, dann Wertung
    if (finalAnim || g.game_over) {
      if (showLast && lt) arena.appendChild(this.trickEl(t, g, myId, lastPlays(), lt.top_index, true));
      if (lt && (finalAnim || g.last_trick)) caption.textContent = I18n.t("pref.trick.last", { name: window.Names.of(t, lt.winner_id) });
      else caption.textContent = g.game_over ? T("pref.over") : "";
      arena.appendChild(caption);
      return;
    }

    if (g.phase === "hand_over") {
      caption.textContent = T("pref.handOver");
    } else if (g.phase === "bidding") {
      const b = g.bidding;
      const info = document.createElement("div");
      info.className = "pref-bid-info";
      info.textContent = b.current_bid
        ? I18n.t("pref.bid.current", { c: this.label(b.current_bid), name: window.Names.of(t, b.holder_id) })
        : T("pref.bid.none");
      arena.appendChild(info);
      if (myTurn) {
        arena.appendChild(this.bidGrid(g, "bid", b.min_index, b.current_bid, code => this.send("bid", { bid: code })));
      } else {
        const wait = document.createElement("div");
        wait.className = "pref-bid-wait";
        const passedNames = b.passed.map(id => window.Names.of(t, id)).join(", ");
        wait.textContent = I18n.t("pref.bid.waiting", { name: window.Names.of(t, g.current_player_id) }) +
          (passedNames ? " · " + I18n.t("pref.bid.passed", { names: passedNames }) : "");
        arena.appendChild(wait);
      }
      const extra = this.extraRow(t, g, myId);
      if (extra) arena.appendChild(extra);
    } else if (g.phase === "discard") {
      if (myTurn) {
        const hint = document.createElement("div");
        hint.className = "pref-bid-info";
        hint.textContent = T("pref.discard.hint");
        arena.appendChild(hint);
        const minIndex = g.ladder.indexOf(g.bidding.current_bid);
        if (g.bidding.current_bid === "m") {
          this.contract = "m";                                    // nach einem Misere-Gebot gibt es keine Spielwahl
        } else {
          arena.appendChild(this.bidGrid(g, "contract", minIndex, g.bidding.current_bid, code => {
            this.contract = code;
            window.Table.render();
          }));
        }
      } else {
        caption.textContent = I18n.t("pref.discard.wait", { name: window.Names.of(t, g.current_player_id) });
      }
    } else if (g.phase === "whist") {
      const line = document.createElement("div");
      line.className = "pref-bid-info";
      line.textContent = this.contractLine(t, g);
      arena.appendChild(line);
      const answered = Object.entries(g.whist_answers).map(([id, yes]) =>
        `${window.Names.of(t, id)}: ${T(yes ? "pref.btn.whist" : "pref.btn.pass")}`).join(" · ");
      if (g.whist_choice && g.forced_open) caption.textContent = myTurn ? T("pref.yourForced") : I18n.t("pref.forced.wait", { name: window.Names.of(t, g.current_player_id) });
      else if (g.half_pending) caption.textContent = myTurn ? I18n.t("pref.yourHalf", { name: window.Names.of(t, g.half_whister) }) : I18n.t("pref.half.wait", { name: window.Names.of(t, g.current_player_id) });
      else if (g.whist_choice) caption.textContent = myTurn ? T("pref.yourMode") : I18n.t("pref.mode.wait", { name: window.Names.of(t, g.current_player_id) });
      else caption.textContent = myTurn ? (answered || "") : I18n.t("pref.whist.wait", { name: window.Names.of(t, g.current_player_id) }) + (answered ? " · " + answered : "");
    } else {
      // Spiel: Stich auf dem Tisch
      const line = document.createElement("div");
      line.className = "pref-bid-info";
      line.textContent = this.contractLine(t, g);
      arena.appendChild(line);

      // laufender Stich; ein beendeter Stich liegt kurz offen und fliegt dann in den Stapel des Gewinners
      const plays = showLast && lt ? lastPlays() : g.trick;
      const topIndex = showLast && lt ? lt.top_index : -1;
      const leadCard = showLast && lt ? lt.lead : g.trick_lead;
      if (leadCard) {                                              // Raspasovka: aufgedeckte Prikup-Karte gibt die Farbe vor
        const lead = document.createElement("div");
        lead.className = "pref-lead";
        lead.appendChild(window.Cards.create(leadCard, {}));
        const lbl = document.createElement("span");
        lbl.textContent = T("pref.lead");
        lead.appendChild(lbl);
        arena.appendChild(lead);
      }
      arena.appendChild(this.trickEl(t, g, myId, plays, topIndex, showLast));
      if (g.trick.length === 0 && g.last_trick) caption.textContent = I18n.t("pref.trick.last", { name: window.Names.of(t, g.last_trick.winner_id) });
      const extra = this.extraRow(t, g, myId);
      if (extra) arena.appendChild(extra);
    }
    arena.appendChild(caption);
  },

  // Sprechblase eines Gegners: seine letzte Ansage beim Reizen, später Spiel bzw. Whist/Pass. Gibt "" zurück, wenn es nichts zu sagen gibt.
  bubbleHtml(t, g, pid) {
    if (g.game_over || this.finalActive(g)) return "";
    let html = "", plain = "";
    if (g.phase === "bidding" || g.phase === "discard") {
      const b = g.bidding.bids && g.bidding.bids[pid];
      if (b === "pass") { plain = I18n.t("pref.bubble.pass"); html = esc(plain); }
      else if (b) { plain = this.label(b); html = this.labelHtml(b); }
    } else if (g.phase === "whist") {
      if (pid === g.declarer_id && g.contract) { plain = this.label(g.contract); html = this.labelHtml(g.contract); }
      else if (g.half_whister === pid) { plain = I18n.t("pref.bubble.half"); html = esc(plain); }
      else if (g.whist_answers && pid in g.whist_answers) { plain = I18n.t(g.whist_answers[pid] ? "pref.bubble.whist" : "pref.bubble.pass"); html = esc(plain); }
    }
    if (!html) { delete this.bubbleSeen[pid]; return ""; }
    const sig = [t.table_id, g.game_id, g.round_number, g.phase, plain].join("|");
    const fresh = this.bubbleSeen[pid] !== sig;               // nur eine neue Ansage ploppt auf, nicht jedes Neuzeichnen
    this.bubbleSeen[pid] = sig;
    return `<div class="speech-bubble pref-bubble${fresh ? " pop" : ""}" role="status" aria-label="${esc(window.Names.of(t, pid) + ": " + plain)}">${html}</div>`;
  },

  renderSeats(t, g, myId) {
    window.Seats.render(t, g, myId, {
      describe: (p, ps) => {
        if (!ps) return null;
        const badge = (cls, key) => window.Seats.badge(cls, I18n.t(key));
        let b = "";
        if (g.game_over && g.winners.includes(p.id)) b = badge("winner", "role.winner");
        else if (ps.role === "declarer") b = badge("attacker", "pref.role.declarer");
        else if (ps.role === "whist" || ps.role === "defender") b = badge("defender", ps.role === "whist" ? "pref.role.whist" : "pref.role.defender");
        else if (ps.role === "pass" || ps.passed) b = badge("passed", ps.role === "pass" ? "pref.role.pass" : "pref.role.passed");
        else if (ps.sits_out) b = badge("passed", "pref.role.dealerOut");
        return {
          count: ps.card_count, badge: b, backsCls: "pref-backs", afterFlags: this.bubbleHtml(t, g, p.id),
          ...(ps.sits_out ? { countText: I18n.t("pref.sitsOut"), noBacks: true } : {}),
          fill: st => this.fillSeatFaces(t, g, p.id, st),
          active: ps.is_current && !g.game_over && !this.finalActive(g), pile: this.pileHtml(t, g, myId, p.id)
        };
      }
    });
  },

  renderMyStation(t, g, myId) {
    const T = k => I18n.t(k);
    const cards = document.getElementById("my-hand-cards");
    const setBanner = (text, tone = "") => window.Banner.set(text, tone);
    window.ActionBar.reset();

    const isPlayer = !t.is_spectator && g.players.some(p => p.id === myId);
    const finalAnim = this.finalActive(g);
    const myTurn = isPlayer && !g.game_over && !finalAnim && !this.autoOn(g) && this.actorId(g) === myId;
    const meOut = !!((g.players || []).find(x => x.id === myId) || {}).sits_out;       // Geber/in zu viert: setzt aus
    const ownSeatTurn = myTurn && g.current_player_id === myId && !g.proposal;  // sonst ziehe ich für die passende Person (offenes Spiel)
    window.Piles.setMine(isPlayer ? this.pileHtml(t, g, myId, myId) : "");
    const legal = new Set(g.my_legal || []);
    const addButton = (text, cls, handler, disabled = false) => window.ActionBar.add(text, cls, handler, { disabled });

    if (!isPlayer) setBanner(T("pref.spectator"));
    else if (finalAnim) setBanner(I18n.t("pref.trick.last", { name: window.Names.of(t, this.flight.cur.pid) }));
    else if (g.game_over) setBanner(T(g.winners.includes(myId) ? "pref.won" : "pref.lost"), g.winners.includes(myId) ? "success" : (g.losers.includes(myId) ? "danger" : ""));
    else if (g.phase === "hand_over") setBanner(T("pref.handOver"));
    else if (this.autoOn(g) && g.phase === "play") setBanner(T("pref.auto.watching"));
    else if (meOut && !myTurn) setBanner(T("pref.sitsOut.me"));
    else if (g.proposal && g.proposal.by === myId) setBanner(T("pref.proposal.wait"));
    else if (g.proposal) setBanner(I18n.t("pref.proposal.text." + g.proposal.kind, { name: window.Names.of(t, g.proposal.by) }));
    else if (!myTurn) setBanner(I18n.t("pref.waitFor", { name: window.Names.of(t, this.actorId(g)) }));
    else if (g.phase === "whist" && g.whist_choice && g.forced_open) setBanner(T("pref.yourForced"));
    else if (g.phase === "whist" && g.whist_choice) setBanner(T("pref.yourMode"));
    else if (g.phase === "whist" && g.half_pending) setBanner(I18n.t("pref.yourHalf", { name: window.Names.of(t, g.half_whister) }));
    else if (g.phase === "play" && !ownSeatTurn) setBanner(I18n.t("pref.yourPlayFor", { name: window.Names.of(t, g.current_player_id) }));
    else if (g.phase === "bidding") setBanner(T(g.bidding.current_bid ? "pref.yourBid" : "pref.yourBid.first"));
    else if (g.phase === "discard") setBanner(T("pref.yourDeclare"));
    else if (g.phase === "whist") setBanner(I18n.t("pref.yourWhist", { name: window.Names.of(t, g.declarer_id), c: this.label(g.contract) }));
    else setBanner(T("pref.yourPlay"));

    if (isPlayer && g.phase === "hand_over" && !g.game_over && !finalAnim) {
      addButton(T("pref.btn.nextHand"), "btn-action-take", () => this.send("next_hand"));
    }
    if (myTurn && g.phase === "bidding") {
      addButton(T("pref.btn.passBid"), "btn-action-bito", () => this.send("bid_pass"));
    } else if (myTurn && g.phase === "discard") {
      if (g.bidding.current_bid === "m") this.contract = "m";
      const ready = this.sel.ids.length === 2 && !!this.contract;
      addButton(ready ? I18n.t("pref.btn.declare", { c: this.label(this.contract) })
        : T(this.sel.ids.length === 2 ? "pref.btn.pickContract" : "pref.btn.pickDiscard"),
        "btn-action-take pref-declare", () => {
          if (!ready) return;
          const ids = this.sel.ids.slice();
          this.sel.ids = [];
          this.send("declare", { card_ids: ids, contract: this.contract });
        }, !ready);
      if (g.can_leave) {
        addButton(T("pref.btn.leave"), "btn-action-bito", () => {
          const n = this.price(g.bidding.current_bid) * 3;
          if (window.confirm(I18n.t("pref.leave.confirm", { n }))) this.send("leave");
        });
      }
    } else if (myTurn && g.phase === "whist" && g.whist_choice && g.forced_open) {
      addButton(T("pref.btn.play"), "btn-action-take", () => this.send("whist_play"));
      addButton(T("pref.btn.trust"), "btn-action-bito", () => this.send("whist_trust"));
    } else if (myTurn && g.phase === "whist" && g.whist_choice) {
      addButton(T("pref.btn.modeOpen"), "btn-action-take", () => this.send("whist_open"));
      addButton(T("pref.btn.modeClosed"), "btn-action-bito", () => this.send("whist_closed"));
    } else if (myTurn && g.phase === "whist") {
      addButton(T("pref.btn.whist"), "btn-action-take", () => this.send("whist"));
      if (g.can_half) addButton(T("pref.btn.half"), "btn-action-take", () => this.send("whist_half"));
      addButton(T("pref.btn.pass"), "btn-action-bito", () => this.send("whist_pass"));
    }
    // „Предложить“: Hand vorzeitig beenden (Spielführer holt den Rest oder die Verteidiger); alle anderen müssen zustimmen
    if (isPlayer && !meOut && !g.game_over && !finalAnim) {
      const pr = g.proposal;
      if (pr && pr.votes[myId] === null) {
        addButton(T("pref.btn.agree"), "btn-action-take", () => this.send("propose_vote", { accept: true }));
        addButton(T("pref.btn.refuse"), "btn-action-bito", () => this.send("propose_vote", { accept: false }));
      } else if (pr && pr.by === myId) {
        addButton(T("pref.btn.propCancel"), "btn-action-bito", () => this.send("propose_cancel"));
      } else if (!pr && g.can_propose && this.proposeOpen) {
        addButton(T("pref.btn.propDeclarer"), "btn-action-take", () => { this.proposeOpen = false; this.send("propose", { kind: "declarer" }); });
        addButton(T("pref.btn.propDefenders"), "btn-action-take", () => { this.proposeOpen = false; this.send("propose", { kind: "defenders" }); });
        addButton(T("pref.btn.propBack"), "btn-action-bito", () => { this.proposeOpen = false; window.Table.render(); });
      } else if (!pr && g.can_propose) {
        addButton(T("pref.btn.propose"), "btn-action-bito", () => { this.proposeOpen = true; window.Table.render(); });
      }
    }
    // Spielführer: Abwurf zurücknehmen, solange noch niemand Whist/Pass gesagt hat (einmal je Hand)
    if (isPlayer && !g.game_over && !finalAnim && g.can_undo && g.declarer_id === myId) {
      addButton(T("pref.btn.undo"), "btn-action-bito", () => this.send("undo_discard"));
    }
    // Ich habe gepasst, die anderen beiden (Bots) spielen die Hand: sofort zu Ende spielen lassen oder zuschauen
    if (isPlayer && g.phase === "play" && !g.game_over && !finalAnim && g.auto && g.auto.can) {
      const mk = (key, mode, cls) => {
        window.ActionBar.add(T(key), cls, () => this.send("auto_play", { mode }),
          { title: T("pref.auto.hint"), aria: T(key + ".aria"), data: mode });
      };
      mk("pref.auto.instant", "instant", "btn-action-take pref-auto");
      mk("pref.auto.watch", "watch", "btn-action-bito pref-auto");
    }

    // Handkarten
    cards.innerHTML = "";
    const hand = window.Settings.sortHand(g.my_hand || [], g.trump_suit);
    cards.classList.toggle("crowded", hand.length > 8);
    const taken = new Set(g.taken_ids || []);
    hand.forEach(c => {
      const selected = this.sel.has(c.id);
      const el = window.Cards.create(c, { isTrump: c.suit === g.trump_suit, selected });
      window.Cards.makeInteractive(el, c, selected);
      if (selected) el.setAttribute("aria-label", `${el.getAttribute("aria-label")} – ${T("pref.discardCard")}`);
      if (taken.has(c.id)) el.classList.add("pref-new");
      if (myTurn && g.phase === "play" && (!ownSeatTurn || !legal.has(c.id))) el.classList.add("dimmed");
      el.addEventListener("click", () => {
        if (!ownSeatTurn) return;
        if (g.phase === "discard") this.toggleDiscard(c, g);
        else if (g.phase === "play") this.send("play", { card_id: c.id });
      });
      cards.appendChild(el);
    });
  },

  // ----- Ergebnis (Dialog über dem Tisch) -----
  summaryText(t, sum) {
    const d = sum.declarer ? window.Names.of(t, sum.declarer) : "";
    if (sum.kind === "rasp") return I18n.t("pref.summary.rasp", { n: sum.rasp_coef });
    if (sum.kind === "passed") return I18n.t("pref.summary.passed", { name: d, n: sum.price });
    if (sum.kind === "halfwhist") return I18n.t("pref.summary.halfwhist", { name: d, c: this.label(sum.contract), w: window.Names.of(t, (sum.whisters || [])[0]) });
    if (sum.kind === "left") return I18n.t("pref.summary.left", { name: d, c: this.label(sum.contract) });
    if (sum.kind === "misere") return I18n.t(sum.made ? "pref.summary.misere.made" : "pref.summary.misere.failed", { name: d });
    return I18n.t(sum.made ? "pref.summary.made" : "pref.summary.failed",
      { name: d, c: this.label(sum.contract), k: sum.tricks[sum.declarer], n: sum.level });
  },

  // Tabelle des Ergebnisses der Runde (auch für die Ergebnis-Schaltfläche)
  roundTableHtml(t, g, sum) {
    const T = k => I18n.t(k);
    const ids = g.players.map(p => p.id);
    const signed = n => (n > 0 ? "+" + n : String(n));
    const head = ids.map(id => `<th scope="col">${esc(window.Names.of(t, id))}</th>`).join("");
    const row = (label, cell) => `<tr><th scope="row">${esc(T(label))}</th>${ids.map(cell).join("")}</tr>`;
    return `
      <table class="legal-table scopa-summary-table"><thead><tr><td></td>${head}</tr></thead><tbody>
        ${row("pref.summary.tricks", id => `<td>${sum.tricks[id]}</td>`)}
        ${row("pref.summary.pool", id => `<td>${signed(sum.deltas[id].pool)}</td>`)}
        ${row("pref.summary.mountain", id => `<td>${signed(sum.deltas[id].mountain)}</td>`)}
        ${row("pref.summary.whist", id => `<td>${signed(sum.deltas[id].whist)}</td>`)}
      </tbody></table>`;
  },

  // Aktueller Punktestand je Spieler – gleiche Rechnung wie die Endwertung im Backend (final_results):
  // Pulkabilanz + Bergbilanz + Whist-Bilanz (eigene Whists minus Whists der anderen auf mich); alles ganze Zahlen, die Summe ist 0.
  // Pulkabilanz: je Paar 10 × (Pulka A − Pulka B) ÷ Spielerzahl, kaufmännisch gerundet (halbe von null weg).
  // Bergbilanz (klassisch): kleinster Berg wird allen abgezogen (Amnestie); jede Person schreibt (Rest × 10 ÷ Spielerzahl, auf ganze Whists gerundet)
  // auf jede andere Person und bekommt die Beträge der anderen.
  standings(g) {
    const ids = g.players.map(p => p.id), n = ids.length || 1;
    const sc = id => g.scores[id] || { pool: 0, mountain: 0 };
    const pairPool = (a, b) => { const x = 10 * (sc(a).pool - sc(b).pool); return Math.sign(x) * Math.floor((2 * Math.abs(x) + n) / (2 * n)); };
    const low = Math.min(...ids.map(id => sc(id).mountain));
    const give = {};
    ids.forEach(id => { give[id] = Math.floor((20 * (sc(id).mountain - low) + n) / (2 * n)); });
    const wv = (a, b) => (g.whists && g.whists[a] && g.whists[a][b]) || 0;
    const out = {};
    ids.forEach(id => {
      const whist = ids.reduce((a, q) => a + (q === id ? 0 : wv(id, q) - wv(q, id)), 0);
      const mountain = ids.reduce((a, q) => a + (q === id ? 0 : give[q] - give[id]), 0);
      const pool = ids.reduce((a, q) => a + (q === id ? 0 : pairPool(id, q)), 0);
      out[id] = pool + mountain + whist + 0;
    });
    return out;
  },

  fmtScore(v) { return (v > 0 ? "+" : "") + (Number.isInteger(v) ? String(v) : v.toFixed(1)); },

  // Kreis in der Blattmitte: je Spieler ein Sektor mit dem aktuellen Punktestand.
  // secs: [{ id, mid (Winkel in Grad, 0 = rechts, 90 = unten), rt (Abstand der Zahl vom Mittelpunkt) }];
  // lines: Winkel der Trennlinien (nur nötig, wenn das Blatt selbst keine Linien durch die Mitte hat)
  hubHtml(t, g, cx, cy, r, secs, lines) {
    const st = this.standings(g), rad = a => a * Math.PI / 180;
    const f = v => Math.round(v * 10) / 10;
    let out = `<circle class="pref-sheet-hubc" cx="${cx}" cy="${cy}" r="${r}"/>`;
    (lines || []).forEach(a => {
      out += `<line class="pref-sheet-hubl" x1="${cx}" y1="${cy}" x2="${f(cx + r * Math.cos(rad(a)))}" y2="${f(cy + r * Math.sin(rad(a)))}"/>`;
    });
    secs.forEach(s => {
      const x = f(cx + s.rt * Math.cos(rad(s.mid))), y = f(cy + s.rt * Math.sin(rad(s.mid)));
      const v = st[s.id] || 0;
      out += `<text class="pref-sheet-st${v < 0 ? " neg" : ""}" x="${x}" y="${y}" dy=".35em"><title>${esc(window.Names.of(t, s.id))}: ${esc(this.fmtScore(v))}</title>${esc(this.fmtScore(v))}</text>`;
    });
    return out;
  },

  // Änderung der letzten Hand in Klammern, z. B. " (+2)"; leer, wenn es keine letzte Hand gibt oder sich nichts geändert hat
  dl(v) { return v ? `<tspan class="pref-sheet-dl"> (${v > 0 ? "+" : "-"}${Math.abs(v)})</tspan>` : ""; },
  dlTip(v) { return v ? ` (${v > 0 ? "+" : "-"}${Math.abs(v)})` : ""; },

  // Änderungen der letzten Hand: Pulka/Berg je Spieler, Whists je Paar (Whists von w auf d)
  sheetDeltas(g) {
    const sum = g.round_summary || {};
    const dd = id => (sum.deltas && sum.deltas[id]) || {};
    return {
      pool: id => dd(id).pool || 0,
      mount: id => dd(id).mountain || 0,
      whist: (w, d) => (sum.whist_pairs && sum.whist_pairs[w] && sum.whist_pairs[w][d]) || 0
    };
  },

  // Gemeinsame Bausteine der klassischen Blätter. Pulka, Berg und Whist liegen in gleich hohen Ringen und verwenden
  // dieselbe Schriftgröße (CSS: .pref-sheet-txt). Pulka und Berg stehen in einer Zeile („Berg 7 (+2)“), Whist in zwei (Name, Wert).
  // Rotierte Felder (deg ≠ 0) drehen sich um ihren Mittelpunkt (x, y).
  sheetKit(t, g, shortLen) {
    const poly = pts => pts.map(q => q[0] + "," + q[1]).join(" ");
    const short = id => { const nm = window.Names.of(t, id).replace(/\s*\(Bot\)$/, ""); return nm.length > shortLen ? nm.slice(0, shortLen - 1) + "…" : nm; };
    const sc = id => g.scores[id] || { pool: 0, mountain: 0 };
    const wv = (w, d) => (g.whists[w] && g.whists[w][d]) || 0;
    const full = id => window.Names.of(t, id);
    const D = this.sheetDeltas(g);
    const kit = { out: "" };
    const area = (cls, pts, tip) => { kit.out += `<polygon class="${cls}" points="${poly(pts)}"><title>${esc(tip)}</title></polygon>`; };
    const text = (cx, cy, dy, html, deg) =>
      `<text class="pref-sheet-txt" x="${cx}" y="${cy + dy}" dy=".35em"${deg ? ` transform="rotate(${deg} ${cx} ${cy})"` : ""}>${html}</text>`;
    const val = (v, d) => `<tspan class="pref-sheet-val">${v}</tspan>${this.dl(d)}`;
    // stack: mehrzeilig und waagerecht (Seitenstreifen); sonst eine Zeile
    const stackTxt = (x, y, lines) => lines.map((h, i) => text(x, y, (i - (lines.length - 1) / 2) * kit.lh * 2, h, 0)).join("");
    kit.pool = (id, pts, x, y, deg, stack) => {       // „Name · Pulka 12 (+3)“ bzw. Name / Pulka / 12 (+3)
      area("pref-sheet-pool", pts, `${full(id)}: ${I18n.t("pref.pool")} ${sc(id).pool}${this.dlTip(D.pool(id))}`);
      kit.out += stack
        ? stackTxt(x, y, [esc(short(id)), esc(I18n.t("pref.pool")), val(sc(id).pool, D.pool(id))])
        : text(x, y, 0, `${esc(short(id))} · ${esc(I18n.t("pref.pool"))} ${val(sc(id).pool, D.pool(id))}`, deg);
    };
    kit.mount = (id, pts, x, y, deg, stack) => {      // „Berg 7 (+2)“ bzw. Berg / 7 (+2)
      area("pref-sheet-mount", pts, `${full(id)}: ${I18n.t("pref.mountain")} ${sc(id).mountain}${this.dlTip(D.mount(id))}`);
      kit.out += stack
        ? stackTxt(x, y, [esc(I18n.t("pref.mountain")), val(sc(id).mountain, D.mount(id))])
        : text(x, y, 0, `${esc(I18n.t("pref.mountain"))} ${val(sc(id).mountain, D.mount(id))}`, deg);
    };
    kit.whist = (w, d, pts, x, y, label, deg) => {    // Whists von w auf d: Zeile 1 = label, Zeile 2 = „5 (+2)“
      area("pref-sheet-whist", pts, `${I18n.t("pref.sheet.whistOn", { w: full(w), d: full(d) })}: ${wv(w, d)}${this.dlTip(D.whist(w, d))}`);
      kit.out += text(x, y, -kit.lh, esc(label), deg) + text(x, y, kit.lh, val(wv(w, d), D.whist(w, d)), deg);
    };
    kit.short = short;
    kit.lh = 9;
    return kit;
  },

  // Pulka-Blatt für drei Spieler (klassische Vorlage, hochformatig 450×480 wie das 4er-Blatt): ich unten, links, rechts. Alle Texte stehen waagerecht.
  // Von außen nach innen je Seite: Whist-Felder, Pulka-Band, Berg (Dreieck bzw. Viereck zum Kreis in der Mitte). Whist-Feld = Whists des genannten
  // Spielers auf den Besitzer der Seite. Seitenringe 74 (Whist) und 56 (Pulka) breit wie beim 4er-Blatt; unten um die Steigung 1,25 höher (92,5 / 70),
  // damit die Diagonalen von den unteren Ecken über alle Ring-Ecken gerade bis zur Mitte (225, 198,75) laufen.
  sheet3Html(t, g, order) {
    const [me, left, right] = order;
    const k = this.sheetKit(t, g, 6);
    const w = id => "→\uFE0E " + k.short(id);          // Pfeil wie im 4er-Blatt (\uFE0E: Textdarstellung statt Emoji)
    // ich (unten): Whist-Ring y 387,5–480, Pulka-Band y 317,5–387,5, Berg-Dreieck zur Mitte
    k.whist(me, left,  [[74, 387.5], [225, 387.5], [225, 480], [0, 480]], 125, 434, w(left));
    k.whist(me, right, [[225, 387.5], [376, 387.5], [450, 480], [225, 480]], 325, 434, w(right));
    k.pool(me, [[130, 317.5], [320, 317.5], [376, 387.5], [74, 387.5]], 225, 352);
    k.mount(me, [[130, 317.5], [320, 317.5], [225, 198.75]], 225, 294);
    // links: Whist x 0–74, Pulka x 74–130, Berg x 130–225
    k.whist(left, right, [[0, 0], [74, 0], [74, 210], [0, 210]], 37, 105, w(right));
    k.whist(left, me,    [[0, 210], [74, 210], [74, 387.5], [0, 480]], 37, 322, w(me));
    k.pool(left, [[74, 0], [130, 0], [130, 317.5], [74, 387.5]], 102, 170, 0, true);
    k.mount(left, [[130, 0], [225, 0], [225, 198.75], [130, 317.5]], 177, 100, 0, true);
    // rechts (gespiegelt)
    k.whist(right, left, [[376, 0], [450, 0], [450, 210], [376, 210]], 413, 105, w(left));
    k.whist(right, me,   [[376, 210], [450, 210], [450, 480], [376, 387.5]], 413, 322, w(me));
    k.pool(right, [[320, 0], [376, 0], [376, 387.5], [320, 317.5]], 348, 170, 0, true);
    k.mount(right, [[225, 0], [320, 0], [320, 317.5], [225, 198.75]], 273, 100, 0, true);
    const hub = this.hubHtml(t, g, 225, 198.75, 48, [{ id: me, mid: 90, rt: 28 }, { id: left, mid: 210, rt: 30 }, { id: right, mid: 330, rt: 30 }]);
    return `<svg class="pref-sheet pref-sheet-3" viewBox="-4 -4 458 488" role="img" aria-label="${esc(I18n.t("pref.sheet.title"))}">${k.out}${hub}</svg>`;
  },

  // Klassisches Pulka-Blatt für vier Spieler (Papiervorlage, hochformatig 540×600): ich unten, links, oben, rechts. Alle Texte stehen waagerecht.
  // Das Diagonalkreuz läuft von den äußeren Ecken durch alle Ringe bis zum Kreis in der Mitte. Von außen nach innen je Seite drei Ringe:
  // Whist-Felder, Pulka-Band, Berg; im Kreis der Punktestand. Die Ringe sind seitlich 74/56/60 Einheiten breit, oben und unten um das
  // Seitenverhältnis 600/540 höher (82/62/67), damit die Diagonalen durch alle Ring-Ecken gerade laufen.
  // Whist-Feld = Whists des Spielers dieser Seite auf den Spieler, in dessen Richtung das Feld liegt („Висты на игрока …“).
  sheet4ClassicHtml(t, g, order) {
    const [me, left, top, right] = order;
    const k = this.sheetKit(t, g, 6);
    const a = id => "→\uFE0E " + k.short(id);
    // Ringkanten: x = 0 / 74 / 130 / 190 und 350 / 410 / 466 / 540; y = 0 / 82.2 / 144.4 / 211.1 und 388.9 / 455.6 / 517.8 / 600
    // Außenring oben (Spieler oben): von links nach rechts liegen die Ziele links, unten (gegenüber), rechts
    k.whist(top, left,   [[0, 0], [190, 0], [190, 82.2], [74, 82.2]], 125, 41, a(left));
    k.whist(top, me,     [[190, 0], [350, 0], [350, 82.2], [190, 82.2]], 270, 41, a(me));
    k.whist(top, right,  [[350, 0], [540, 0], [466, 82.2], [350, 82.2]], 415, 41, a(right));
    // unten (ich)
    k.whist(me, left,    [[0, 600], [190, 600], [190, 517.8], [74, 517.8]], 125, 559, a(left));
    k.whist(me, top,     [[190, 600], [350, 600], [350, 517.8], [190, 517.8]], 270, 559, a(top));
    k.whist(me, right,   [[350, 600], [540, 600], [466, 517.8], [350, 517.8]], 415, 559, a(right));
    // links (von oben nach unten: oben, rechts/gegenüber, unten)
    k.whist(left, top,   [[0, 0], [74, 82.2], [74, 200], [0, 200]], 37, 138, a(top));
    k.whist(left, right, [[0, 200], [74, 200], [74, 400], [0, 400]], 37, 300, a(right));
    k.whist(left, me,    [[0, 400], [74, 400], [74, 517.8], [0, 600]], 37, 462, a(me));
    // rechts (von oben nach unten: oben, links/gegenüber, unten)
    k.whist(right, top,  [[540, 0], [466, 82.2], [466, 200], [540, 200]], 503, 138, a(top));
    k.whist(right, left, [[540, 200], [466, 200], [466, 400], [540, 400]], 503, 300, a(left));
    k.whist(right, me,   [[540, 400], [466, 400], [466, 517.8], [540, 600]], 503, 462, a(me));
    // Pulka-Bänder (seitlich dreizeilig: Name, Pulka, Wert)
    k.pool(top,   [[74, 82.2], [466, 82.2], [410, 144.4], [130, 144.4]], 270, 113);
    k.pool(me,    [[74, 517.8], [466, 517.8], [410, 455.6], [130, 455.6]], 270, 487);
    k.pool(left,  [[74, 82.2], [130, 144.4], [130, 455.6], [74, 517.8]], 102, 300, 0, true);
    k.pool(right, [[466, 82.2], [410, 144.4], [410, 455.6], [466, 517.8]], 438, 300, 0, true);
    // Berge (Bänder um den Kreis in der Mitte)
    k.mount(top,   [[130, 144.4], [410, 144.4], [350, 211.1], [190, 211.1]], 270, 178);
    k.mount(me,    [[130, 455.6], [410, 455.6], [350, 388.9], [190, 388.9]], 270, 422);
    k.mount(left,  [[130, 144.4], [190, 211.1], [190, 388.9], [130, 455.6]], 160, 300, 0, true);
    k.mount(right, [[410, 144.4], [350, 211.1], [350, 388.9], [410, 455.6]], 380, 300, 0, true);
    // Rahmen, Diagonalkreuz (von Ecke zu Ecke) und Kreis mit dem aktuellen Punktestand je Spieler
    let out = k.out;
    out += `<rect class="pref-sheet-frame" x="0" y="0" width="540" height="600"/><rect class="pref-sheet-frame" x="74" y="82.2" width="392" height="435.6"/><rect class="pref-sheet-frame" x="130" y="144.4" width="280" height="311.2"/><rect class="pref-sheet-frame" x="190" y="211.1" width="160" height="177.8"/>`;
    out += `<path class="pref-sheet-x" d="M0,0 L540,600 M540,0 L0,600"/>`;
    out += this.hubHtml(t, g, 270, 300, 48, [{ id: top, mid: 270, rt: 28 }, { id: left, mid: 180, rt: 33 }, { id: right, mid: 0, rt: 33 }, { id: me, mid: 90, rt: 28 }]);
    return `<svg class="pref-sheet pref-sheet-4c" viewBox="-4 -4 548 608" role="img" aria-label="${esc(I18n.t("pref.sheet.title"))}">${out}</svg>`;
  },

  // Pulka-Blatt „modern“: je Spieler eine Seite mit Pulka (Randstreifen, Feld 1), Berg (Trapez, Feld 2)
  // und – außen – die Whists der anderen auf diesen Spieler (Felder 3, 4, 5). Alle Werte sind laufende Summen.
  // Sitzordnung im Uhrzeigersinn, ich unten; die Seite wird für 3 und 4 Spieler aus einer Grundform gedreht.
  sheetHtml(t, g) {
    const ids = g.players.map(p => p.id);
    const n = ids.length;
    if (n < 3 || !g.whists) return "";
    const myId = window.Auth && window.Auth.currentUser ? window.Auth.currentUser.id : null;
    const start = Math.max(0, ids.indexOf(myId));
    const order = ids.map((_, i) => ids[(start + i) % n]);
    if (window.Settings.sheetStyle !== "modern") {                 // Standard: klassisches Papierblatt
      if (n === 3) return this.sheet3Html(t, g, order);
      if (n === 4) return this.sheet4ClassicHtml(t, g, order);
    }
    const a = 200, ring = 52, A = a + ring, tan = Math.tan(Math.PI / n);
    const h = d => d * tan;
    const f = v => Math.round(v * 10) / 10;
    const kf = n === 3 ? 1.5 : 1;                       // Schriftfaktor (3 Spieler: größeres Bild, größere Schrift)
    const rot = (x, y, deg) => { const r = deg * Math.PI / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
    // Bild-Ausschnitt aus den Ecken des äußeren Vielecks
    const xs = [], ys = [];
    for (let i = 0; i < n; i++) for (const sx of [-1, 1]) { const [x, y] = rot(sx * h(A), A, i * 360 / n); xs.push(x); ys.push(y); }
    const pad = 8, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) - x0 + pad, hh = Math.max(...ys) - y0 + pad;
    const short = id => { const nm = window.Names.of(t, id).replace(/\s*\(Bot\)$/, ""); return nm.length > 9 ? nm.slice(0, 8) + "…" : nm; };
    const poly = pts => pts.map(q => f(q[0]) + "," + f(q[1])).join(" ");
    const upright = deg => { const d = ((deg % 360) + 360) % 360; return d > 90 && d <= 270 ? d - 180 : (d > 270 ? d - 360 : d); };
    let out = "";
    const D = this.sheetDeltas(g);
    order.forEach((pid, i) => {
      const deg = i * 360 / n;
      const sc = g.scores[pid] || { pool: 0, mountain: 0 };
      // Pulka: Randstreifen innen an der Außenkante
      const pd0 = a - 38, pd1 = a - 4, pw0 = h(pd0) - 10, pw1 = h(pd1) - 10;
      const pool = [[-pw0, pd0], [pw0, pd0], [pw1, pd1], [-pw1, pd1]];
      // Berg: Trapez, außen breit, zur Mitte schmal
      const md0 = a * .36, md1 = a - 50, mw0 = Math.max(12, h(md0) * .8 - 4), mw1 = h(md1) * .8 - 4;
      const mount = [[-mw0, md0], [mw0, md0], [mw1, md1], [-mw1, md1]];
      const poolTxt = `${esc(short(pid))} · ${esc(I18n.t("pref.pool"))} <tspan class="pref-sheet-val">${sc.pool}</tspan>${this.dl(D.pool(pid))}`;
      const [pcx, pcy] = [0, (pd0 + pd1) / 2 + 4];
      const mcy = (md0 + md1) / 2;
      let g1 = `<g transform="rotate(${f(deg)})">
        <polygon class="pref-sheet-pool" points="${poly(pool)}"><title>${esc(window.Names.of(t, pid))}: ${esc(I18n.t("pref.pool"))} ${sc.pool}</title></polygon>
        <polygon class="pref-sheet-mount" points="${poly(mount)}"><title>${esc(window.Names.of(t, pid))}: ${esc(I18n.t("pref.mountain"))} ${sc.mountain}</title></polygon>
        <text class="pref-sheet-txt" x="${f(pcx)}" y="${f(pcy)}" transform="rotate(${f(upright(deg) - deg)} ${f(pcx)} ${f(pcy)})">${poolTxt}</text>
        <text class="pref-sheet-val pref-sheet-mval" x="0" y="${f(mcy + 8 * kf)}" transform="rotate(${f(-deg)} 0 ${f(mcy)})">${sc.mountain}${this.dl(D.mount(pid))}</text>
        <text class="pref-sheet-cap" x="0" y="${f(mcy + 26 * kf)}" transform="rotate(${f(-deg)} 0 ${f(mcy)})">${esc(I18n.t("pref.mountain"))}</text>`;
      // Whists der anderen auf diesen Spieler: links der im Uhrzeigersinn nächste, in der Mitte der gegenüber, rechts der vorherige
      const k = n - 1;
      for (let j = 0; j < k; j++) {
        const w1 = order[(i + 1 + j) % n];
        const xa = d => -h(d) + 2 * h(d) * j / k, xb = d => -h(d) + 2 * h(d) * (j + 1) / k;
        const quad = [[xa(a), a], [xb(a), a], [xb(A), A], [xa(A), A]];
        const cx = (xa(a) + xb(a) + xb(A) + xa(A)) / 4, cy = (a + A) / 2;
        const v = (g.whists[w1] && g.whists[w1][pid]) || 0;
        const tip = I18n.t("pref.sheet.whistOn", { w: window.Names.of(t, w1), d: window.Names.of(t, pid) });
        g1 += `<polygon class="pref-sheet-whist" points="${poly(quad)}"><title>${esc(tip)}: ${v}</title></polygon>
        <text class="pref-sheet-val pref-sheet-wval" x="${f(cx)}" y="${f(cy + 3 * kf)}" transform="rotate(${f(-deg)} ${f(cx)} ${f(cy)})">${v}${this.dl(D.whist(w1, pid))}</text>
        <text class="pref-sheet-cap" x="${f(cx)}" y="${f(cy + 18 * kf)}" transform="rotate(${f(-deg)} ${f(cx)} ${f(cy)})">${esc(short(w1))}</text>`;
      }
      out += g1 + "</g>";
    });
    // Kreis in der Mitte: je Spieler ein Sektor (Richtung der Spielerseite) mit dem aktuellen Punktestand
    const hubR = n === 3 ? 64 : 66;
    const secs = order.map((pid, i) => n === 3
      ? { id: pid, mid: [90, 200, 340][i], rt: i === 0 ? 30 : 38 }
      : { id: pid, mid: 90 + i * 90, rt: i % 2 === 0 ? 32 : 40 });
    const hub = this.hubHtml(t, g, 0, 0, hubR, secs, order.map((_, i) => 90 + i * 360 / n + 180 / n));
    const label = esc(I18n.t("pref.sheet.title"));
    return `<svg class="pref-sheet${n === 3 ? " pref-sheet-tri" : ""}" viewBox="${f(x0)} ${f(y0)} ${f(w)} ${f(hh)}" role="img" aria-label="${label}" style="max-width:${n === 3 ? 640 : 520}px">${out}${hub}</svg>`;
  },

  // Aktueller Spielstand (Schaltfläche „Ergebnisse“)
  scoreboard(t, g) {
    const T = k => I18n.t(k);
    const ids = g.players.map(p => p.id);
    const head = ids.map(id => `<th scope="col">${esc(window.Names.of(t, id))}</th>`).join("");
    const row = (label, cell) => `<tr><th scope="row">${esc(label)}</th>${ids.map(cell).join("")}</tr>`;
    const sheet = this.sheetHtml(t, g);
    const live = sheet || `<table class="legal-table scopa-summary-table"><thead><tr><td></td>${head}</tr></thead><tbody>
      ${row(T("pref.pool"), id => `<td>${g.scores[id].pool}</td>`)}
      ${row(T("pref.mountain"), id => `<td>${g.scores[id].mountain}</td>`)}
      ${row(T("pref.whist"), id => `<td>${g.scores[id].whist}</td>`)}
      ${row(T("pref.tricks"), id => { const p = g.players.find(x => x.id === id); return `<td>${p ? p.tricks : 0}</td>`; })}
    </tbody></table>`;
    const sum = g.round_summary;
    return { live, last: sum && !sheet ? { title: I18n.t("pref.summary.title", { n: sum.round }), html: this.roundTableHtml(t, g, sum) } : null,
             note: I18n.t("pref.round", { n: g.round_number }) + " · " + I18n.t("pref.target", { a: (g.pool_end === "one" ? Math.max : Math.min)(...Object.values(g.scores).map(s => s.pool)), b: g.target_pool }) +
               (g.contract === "rasp" ? " · " + I18n.t("pref.rasp", { n: g.rasp_coef }) : "") +
               (sum && sheet ? " · " + T("pref.sheet.delta") : "") };
  },

  summaryKey(g) {
    return g.round_summary ? `${g.game_id}:${g.round_summary.round}` : null;
  },

  renderSummary(t, g, myId) {
    const sum = g.round_summary;
    if (!sum) return window.Summary.sync(t, { game: "pref", key: null });
    const T = k => I18n.t(k);
    const ids = g.players.map(p => p.id);
    const signed = n => (n > 0 ? "+" + n : String(n));
    const head = ids.map(id => `<th scope="col">${esc(window.Names.of(t, id))}</th>`).join("");
    const row = (label, cell) => `<tr><th scope="row">${esc(T(label))}</th>${ids.map(cell).join("")}</tr>`;
    let finalTable = "";
    if (g.game_over && g.results) {
      finalTable = `
        <p class="bura-summary-outcome"><b>${esc(T("pref.summary.final"))}</b></p>
        <table class="legal-table scopa-summary-table"><thead><tr><td></td>${head}</tr></thead><tbody>
          ${row("pref.pool", id => `<td>${g.scores[id].pool} → ${signed(g.results[id].pool)}</td>`)}
          ${row("pref.mountain", id => `<td>${g.scores[id].mountain} → ${signed(g.results[id].mountain)}</td>`)}
          ${row("pref.whist", id => `<td>${signed(g.results[id].whist)}</td>`)}
          <tr class="total"><th scope="row">${esc(T("pref.summary.total"))}</th>${ids.map(id => `<td><b>${signed(g.results[id].total)}</b></td>`).join("")}</tr>
        </tbody></table>
        <p class="bura-summary-outcome"><b>${esc(I18n.t("pref.summary.winner", { names: g.winners.map(id => window.Names.of(t, id)).join(", ") }))}</b></p>`;
    }
    return window.Summary.sync(t, {
      game: "pref", key: this.summaryKey(g), gameOver: g.game_over, extraCls: "pref-summary",
      blocked: !!this.flight.cur,                       // erst nach dem Flug des letzten Stichs
      title: I18n.t("pref.summary.title", { n: sum.round }),
      intro: `<p class="bura-summary-outcome">${esc(this.summaryText(t, sum))}</p>`,
      body: (this.sheetHtml(t, g) || this.roundTableHtml(t, g, sum)) + finalTable,   // Pulka-Blatt statt Tabelle (Tabelle nur als Rückfall, falls kein Blatt möglich)
      next: g.phase === "hand_over" && !g.game_over && !t.is_spectator && g.players.some(p => p.id === myId)
        ? { label: T("pref.btn.nextHand"), run: () => this.send("next_hand") } : null
    });
  },

  clear() {
    this.flight.cancel();
    this.sel.clear();
    window.Summary.clear("pref");
    this.clearTalon();
  },

  fitMock(cfg, h) {
    const bids = Array.from({ length: 26 }, (_, i) => `<button type="button" class="pref-bid${i === 15 ? " misere" : ""}">${i === 15 ? h.t("pref.misere") : "10♠"}</button>`).join("");
    return {
      trump: true,
      talon: false,
      deckCount: null,
      discardCount: null,
      rightSlotHtml: `<div class="pref-talon"><div class="deck-card-back pref-talon-card pt-0"></div><div class="deck-card-back pref-talon-card pt-1"></div><div class="pref-talon-label">${h.t("pref.talon")}</div></div>`,
      opponents: {
        count: cfg.players - 1,
        backs: 10,
        backStyle: "big",
        backsCls: "pref-backs",
        badge: `<span class="role-badge attacker">${h.t("pref.role.declarer")}</span>`,
        pile: { count: 10, caption: h.t("pile.tricks"), who: h.name, lines: [], first: true },
      },
      center: {
        html: `<div class="pref-bid-info">${h.t("pref.bid.current", { c: "10 NT", name: h.name })}</div><div class="pref-fit-mid"><div class="pref-bids">${bids}</div></div><p class="bura-caption pref-caption">${h.t("pref.bid.waiting", { name: h.name })}</p>`,
        cls: "bout-arena pref-arena",
      },
      hand: 10,
      banners: ["pref.yourBid", "pref.yourDeclare", "pref.yourPlay", "pref.won"].map(k => h.t(k)).concat(h.t("pref.waitFor", { name: h.name }), h.t("pref.yourWhist", { name: h.name, c: "10 NT" })),
      durakActions: {},
      actions: [h.longest([h.t("pref.btn.declare", { c: "10 NT" }), h.t("pref.btn.pickDiscard"), h.t("pref.btn.pickContract")])],
    };
  }
};

window.PreferansUI = PreferansUI;
window.GameRegistry?.register("preferans", PreferansUI);
