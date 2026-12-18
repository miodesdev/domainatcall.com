// Lobby / Startseite: Spielkacheln (Schnellstart gegen Bots), Erstellen-Dialog & Tischübersicht
// Alle Spiele, Varianten, Spielerzahlen und Bot-Limits kommen aus GameRegistry (/api/games).

const BOT_PREF_KEY = "playdeck_quick_bots";
const VARIANT_PREF_KEY = "playdeck_quick_variants";

const Lobby = {
  tables: [],
  botCounts: {},        // gewählte Bot-Anzahl je Spiel
  variants: {},         // gewählte Spielart je Spiel
  starting: false,      // verhindert Doppelklick beim Schnellstart
  currentFilter: "all",
  currentVariantFilter: "all",

  specs() {
    return window.GameRegistry ? window.GameRegistry.allSpecs() : [];
  },

  spec(id) {
    return window.GameRegistry ? window.GameRegistry.getSpec(id) : null;
  },

  botAllowed(spec, n) {
    return !!(spec && Array.isArray(spec.quick_bots) && spec.quick_bots.includes(n));
  },

  init() {
    this.loadBotPrefs();
    this.renderVariantFilter();
    this.renderCreateForm();
    this.renderGameTiles();
    this.bindEvents();
    document.querySelectorAll(".lobby-status-filter").forEach(b => b.setAttribute("aria-pressed", b.classList.contains("active") ? "true" : "false"));
    this.loadTables();

    window.API.on("lobby_update", (msg) => {
      this.tables = msg.tables;
      this.renderTables();
    });
    const refreshUI = () => {
      this.loadBotPrefs();
      this.renderVariantFilter();
      this.renderCreateForm();
      this.renderGameTiles();
      this.renderTables();
    };
    window.I18n.onChange(refreshUI);
    window.GameRegistry?.onChange(refreshUI);
    window.API.on("open", () => {
      window.API.sendWS({ action: "subscribe_lobby" });
      this.loadTables();
    });
  },

  openCreateModal() {
    if (!window.Auth.ensureAuth(() => this.openCreateModal())) return;
    this.renderCreateForm();
    document.getElementById("create-table-modal")?.classList.add("open");
  },

  bindEvents() {
    document.querySelectorAll(".lobby-status-filter").forEach(btn => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".lobby-status-filter").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        e.currentTarget.classList.add("active");
        e.currentTarget.setAttribute("aria-pressed", "true");
        this.currentFilter = e.currentTarget.dataset.filter;
        this.renderTables();
      });
    });

    document.getElementById("variant-filter")?.addEventListener("change", (e) => {
      this.currentVariantFilter = e.target.value;
      this.renderTables();
    });

    document.getElementById("table-game")?.addEventListener("change", (e) => {
      this.updateCreateFormForGame(e.target.value);
    });

    document.getElementById("btn-create-table-modal")?.addEventListener("click", () => this.openCreateModal());

    document.getElementById("tables-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-table-action]");
      if (!btn) return;
      const id = btn.dataset.tableId;
      const act = btn.dataset.tableAction;
      if (act === "open") window.Table.openTable(id);
      else if (act === "join") this.handleJoinTable(id);
      else if (act === "spectate") this.handleSpectateTable(id);
    });

    // Spielkacheln: Bot-Anzahl/Variante wählen, Spieleinstellungen öffnen oder Kachel anklicken -> Tisch öffnet sich sofort
    document.getElementById("game-tiles")?.addEventListener("click", (e) => {
      const tile = e.target.closest(".game-tile");
      if (!tile) return;
      const setBtn = e.target.closest("[data-settings]");
      if (setBtn) { window.Settings?.open(setBtn.dataset.settings); return; }
      const botBtn = e.target.closest("[data-bots]");
      if (botBtn) { this.setBots(tile.dataset.game, parseInt(botBtn.dataset.bots, 10)); return; }
      const varBtn = e.target.closest("[data-variant]");
      if (varBtn) { this.setVariant(tile.dataset.game, varBtn.dataset.variant); return; }
      if (e.target.closest(".bot-picker")) return;
      this.quickStart(tile.dataset.game);
    });

    const modal = document.getElementById("create-table-modal");
    document.getElementById("create-table-modal-close")?.addEventListener("click", () => modal.classList.remove("open"));
    modal?.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

    document.getElementById("form-create-table")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("table-name").value.trim();
      const specs = this.specs();
      const game = document.getElementById("table-game")?.value || (specs[0] && specs[0].id) || "durak";
      const spec = this.spec(game);
      const variants = (spec && spec.variants) || ["classic"];
      const variant = variants.length > 1 ? document.getElementById("table-variant").value : variants[0];
      const maxPlayers = parseInt(document.getElementById("table-max-players").value, 10);
      const design = document.querySelector("input[name='table-design']:checked")?.value || "galaxy";
      const options = window.Settings?.optionsFor(spec) || {};
      const combos = Array.isArray(options.combos) ? options.combos : [];
      try {
        const res = await window.API.createTable(name, {
          game_type: game, variant, max_players: maxPlayers, table_design: design, combos, options
        });
        modal.classList.remove("open");
        showToast(I18n.t("lobby.created"), "success");
        window.Table.openTable(res.table_id);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  },

  // ---------- Spielkacheln / Schnellstart & Formulare aus GameSpec ----------
  loadBotPrefs() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(BOT_PREF_KEY) || "{}") || {}; } catch (e) {}
    let savedVariants = {};
    try { savedVariants = JSON.parse(localStorage.getItem(VARIANT_PREF_KEY) || "{}") || {}; } catch (e) {}
    this.specs().forEach(spec => {
      const n = parseInt(saved[spec.id], 10);
      const defBots = this.botAllowed(spec, spec.default_players - 1)
        ? spec.default_players - 1
        : (spec.quick_bots && spec.quick_bots[0]) || 1;
      this.botCounts[spec.id] = this.botAllowed(spec, n) ? n : defBots;
      const vars = spec.variants || ["classic"];
      this.variants[spec.id] = vars.includes(savedVariants[spec.id]) ? savedVariants[spec.id] : vars[0];
    });
  },

  tileKey(spec) {
    const v = this.variants[spec.id];
    return v && window.I18n?.has(`quick.${v}.title`) ? v : spec.id;
  },

  setVariant(gameId, variant) {
    const spec = this.spec(gameId);
    if (!spec || !spec.variants || !spec.variants.includes(variant)) return;
    this.variants[gameId] = variant;
    try { localStorage.setItem(VARIANT_PREF_KEY, JSON.stringify(this.variants)); } catch (e) {}
    const tile = document.querySelector(`.game-tile[data-game="${gameId}"]`);
    if (!tile) return;
    tile.querySelectorAll("[data-variant]").forEach(b => {
      const on = b.dataset.variant === variant;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const key = this.tileKey(spec);
    const title = I18n.t(`quick.${key}.title`);
    tile.querySelector(".tile-title").textContent = title;
    tile.querySelector(".tile-desc").textContent = I18n.t(`quick.${key}.desc`);
    tile.querySelector(".game-tile-play").setAttribute("aria-label", I18n.t("quick.play.aria", { game: title }));
  },

  renderVariantFilter() {
    const select = document.getElementById("variant-filter");
    if (!select) return;
    const prev = this.currentVariantFilter || select.value || "all";
    const opts = [`<option value="all">${esc(I18n.t("variant.all"))}</option>`];
    this.specs().forEach(spec => {
      const vars = spec.variants || ["classic"];
      if (vars.length <= 1) {
        const key = window.I18n.has(`variant.${spec.id}`) ? `variant.${spec.id}` : `quick.${spec.id}.title`;
        opts.push(`<option value="${esc(spec.id)}">${esc(I18n.t(key))}</option>`);
      } else {
        vars.forEach(v => {
          const val = v === "classic" ? spec.id : v;
          const key = window.I18n.has(`variant.${val}`) ? `variant.${val}` : `quick.${spec.id}.title`;
          opts.push(`<option value="${esc(val)}">${esc(I18n.t(key))}</option>`);
        });
      }
    });
    select.innerHTML = opts.join("");
    const hasPrev = [...select.options].some(o => o.value === prev);
    select.value = hasPrev ? prev : "all";
    this.currentVariantFilter = select.value;
  },

  renderCreateForm() {
    const gameSelect = document.getElementById("table-game");
    if (!gameSelect) return;
    const specs = this.specs();
    if (!specs.length) return;
    const prev = gameSelect.value;
    gameSelect.innerHTML = specs.map(spec => {
      const labelKey = window.I18n.has(`game.${spec.id}`) ? `game.${spec.id}` : `quick.${spec.id}.title`;
      return `<option value="${esc(spec.id)}">${esc(I18n.t(labelKey))}</option>`;
    }).join("");
    const current = specs.some(s => s.id === prev) ? prev : specs[0].id;
    gameSelect.value = current;
    this.updateCreateFormForGame(current);
  },

  updateCreateFormForGame(gameId) {
    const spec = this.spec(gameId);
    if (!spec) return;

    const gameHint = document.getElementById("create-game-hint");
    if (gameHint) {
      const hk = `create.${spec.id}.hint`;
      if (window.I18n.has(hk)) {
        gameHint.textContent = I18n.t(hk);
        gameHint.style.display = "";
      } else {
        gameHint.textContent = "";
        gameHint.style.display = "none";
      }
    }

    const vars = spec.variants || ["classic"];
    const hasVariants = vars.length > 1;
    const group = document.getElementById("variant-group");
    const varSelect = document.getElementById("table-variant");
    if (group) group.style.display = hasVariants ? "" : "none";
    if (varSelect) {
      const prevVar = varSelect.value;
      varSelect.innerHTML = vars.map(v => {
        const k1 = `create.variant.${spec.id}.${v}`;
        const k2 = `create.variant.${v}`;
        const k3 = `variant.${v}`;
        const key = window.I18n.has(k1) ? k1 : (window.I18n.has(k2) ? k2 : k3);
        return `<option value="${esc(v)}">${esc(I18n.t(key))}</option>`;
      }).join("");
      varSelect.value = vars.includes(prevVar) ? prevVar : vars[0];
    }

    const varHint = document.getElementById("create-variant-hint");
    if (varHint) {
      const kSpec = `create.variant.${spec.id}.hint`;
      const hintKey = hasVariants
        ? (window.I18n.has(kSpec) ? kSpec : (window.I18n.has("create.variant.hint") ? "create.variant.hint" : null))
        : null;
      if (hintKey) {
        varHint.innerHTML = I18n.t(hintKey);
        varHint.style.display = "";
      } else {
        varHint.innerHTML = "";
        varHint.style.display = "none";
      }
    }

    const playersSelect = document.getElementById("table-max-players");
    if (playersSelect) {
      const counts = spec.player_counts && spec.player_counts.length ? spec.player_counts : [2, 3, 4];
      playersSelect.innerHTML = counts.map(n => {
        const pk = `create.players${n}`;
        const label = window.I18n.has(pk) ? I18n.t(pk) : I18n.t("quick.players", { n });
        return `<option value="${n}">${esc(label)}</option>`;
      }).join("");
      playersSelect.value = String(counts.includes(spec.default_players) ? spec.default_players : counts[0]);
    }
  },

  setBots(gameId, n) {
    const spec = this.spec(gameId);
    if (!spec || !this.botAllowed(spec, n)) return;
    this.botCounts[gameId] = n;
    try { localStorage.setItem(BOT_PREF_KEY, JSON.stringify(this.botCounts)); } catch (e) {}
    // Nur die betroffene Kachel aktualisieren (Fokus bleibt erhalten)
    const tile = document.querySelector(`.game-tile[data-game="${gameId}"]`);
    if (!tile) return;
    tile.querySelectorAll("[data-bots]").forEach(b => {
      const on = parseInt(b.dataset.bots, 10) === n;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const hint = tile.querySelector(".tile-hint");
    if (hint) hint.textContent = this.tileHint(spec, n);
  },

  tileHint(spec, bots) {
    const teamKey = `quick.${spec.id}.team`;
    if (bots === 3 && window.I18n?.has(teamKey)) return I18n.t(teamKey);
    return I18n.t("quick.players", { n: bots + 1 });
  },

  renderGameTiles() {
    const box = document.getElementById("game-tiles");
    if (!box) return;
    box.innerHTML = this.specs().map(spec => {
      const n = this.botCounts[spec.id];
      const key = this.tileKey(spec);
      const title = I18n.t(`quick.${key}.title`);
      const tileCards = Array.isArray(spec.tile_cards) && spec.tile_cards.length
        ? spec.tile_cards : [["A", "♠", false], ["K", "♥", true]];
      const art = tileCards.map(([rank, suit, red], i) =>
        `<span class="tile-card ${red ? "red" : ""} c${i}" aria-hidden="true"><b>${rank}</b><i>${suit}</i></span>`).join("");
      const picker = (spec.quick_bots || [1]).map(k =>
        `<button type="button" class="bot-btn ${k === n ? "active" : ""}" data-bots="${k}" aria-pressed="${k === n}">${k}</button>`
      ).join("");
      let variantPicker = "";
      if (spec.variants && spec.variants.length > 1) {
        const cur = this.variants[spec.id];
        variantPicker = `
            <div class="bot-picker variant-picker" role="group" aria-label="${esc(I18n.t("quick.variant.aria", { game: I18n.t(`quick.${spec.id}.title`) }))}">
              <span class="bot-label">${esc(I18n.t("quick.variant"))}</span>
              <div class="bot-buttons">${spec.variants.map(v =>
                `<button type="button" class="bot-btn ${v === cur ? "active" : ""}" data-variant="${v}" aria-pressed="${v === cur}">${esc(I18n.t(`quick.variant.${v}`))}</button>`).join("")}</div>
            </div>`;
      }
      const settingsBtn = window.Settings?.hasGameSettings(spec.id)
        ? `<button type="button" class="tile-settings" data-settings="${spec.id}" aria-label="${esc(I18n.t("btn.gameSettings.aria", { game: title }))}">${esc(I18n.t("btn.gameSettings"))}</button>`
        : "";
      return `
        <article class="game-tile" data-game="${spec.id}">
          <div class="tile-art ${spec.id}">${art}</div>
          <div class="tile-body">
            <h3 class="tile-title">${esc(title)}</h3>
            <p class="tile-desc">${esc(I18n.t(`quick.${key}.desc`))}</p>${variantPicker}
            <div class="bot-picker" role="group" aria-label="${esc(I18n.t("quick.bots.aria", { game: title }))}">
              <span class="bot-label">${esc(I18n.t("quick.bots"))}</span>
              <div class="bot-buttons">${picker}</div>
            </div>
            <p class="tile-hint" aria-live="polite">${esc(this.tileHint(spec, n))}</p>${settingsBtn}
            <button type="button" class="btn-primary game-tile-play" aria-label="${esc(I18n.t("quick.play.aria", { game: title }))}">${esc(I18n.t("quick.play"))}</button>
          </div>
        </article>`;
    }).join("");
  },

  // Klick auf ein Spiel: (bei Bedarf als Gast anmelden), Tisch gegen Bots eröffnen und direkt öffnen
  async quickStart(gameId) {
    if (this.starting) return;
    const spec = this.spec(gameId);
    if (!spec) return;
    this.starting = true;
    const tile = document.querySelector(`.game-tile[data-game="${gameId}"]`);
    document.getElementById("game-tiles")?.classList.add("is-busy");
    tile?.classList.add("is-starting");
    try {
      if (!window.Auth.currentUser && !(await window.Auth.quickGuest())) {      // Altersbestätigung fehlt: Dialog ist offen
        window.Auth.pending = () => this.quickStart(gameId);                  // nach der Anmeldung automatisch weiter
        return;
      }
      const design = window.Settings?.effectiveTableDesign(null) || "galaxy";
      const variant = this.variants[spec.id] || (spec.variants && spec.variants[0]) || "classic";
      const options = window.Settings?.optionsFor(spec) || {};
      const combos = Array.isArray(options.combos) ? options.combos : [];
      const res = await window.API.createQuickTable({
        game_type: spec.id, variant, bots: this.botCounts[spec.id], table_design: design, combos, options
      });
      window.Table.openTable(res.table_id);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      this.starting = false;
      document.getElementById("game-tiles")?.classList.remove("is-busy");
      tile?.classList.remove("is-starting");
    }
  },

  async loadTables() {
    try {
      this.tables = await window.API.getTables();
      this.renderTables();
    } catch (e) {
      console.error("Tische konnten nicht geladen werden:", e);
    }
  },

  tableFilterKey(t) {
    const spec = this.spec(t.game_type);
    if (spec && spec.variants && spec.variants.length > 1) {
      return t.variant === "classic" ? t.game_type : t.variant;
    }
    return t.game_type;
  },

  renderTables() {
    const container = document.getElementById("tables-grid");
    if (!container) return;

    let list = this.tables;
    if (this.currentFilter === "open") list = list.filter(t => t.status !== "playing" && t.current_players < t.max_players);
    else if (this.currentFilter === "playing") list = list.filter(t => t.status === "playing");
    if (this.currentVariantFilter !== "all") list = list.filter(t => this.tableFilterKey(t) === this.currentVariantFilter);

    document.getElementById("stat-tables").textContent = this.tables.length;
    document.getElementById("stat-players").textContent =
      this.tables.reduce((n, t) => n + t.players.filter(p => !p.is_bot).length, 0);

    // Keine Tische: Liste ausblenden – die Spielkacheln darunter übernehmen den Platz
    container.style.display = list.length === 0 ? "none" : "";
    container.classList.toggle("has-tables", list.length > 0);
    if (list.length === 0) {
      container.innerHTML = "";
      return;
    }

    const myId = window.Auth.currentUser?.id;
    const reg = window.GameRegistry;
    container.innerHTML = list.map(t => {
      const isFull = t.current_players >= t.max_players;
      const isPlaying = t.status === "playing";
      const isMine = myId && t.players.some(p => p.id === myId);
      const variantLabel = I18n.t(reg ? reg.variantKey(t.game_type, t.variant, true) : `variant.${t.variant}.short`);
      const badgeTone = t.variant === "podkidnoy" ? "podkidnoy" : "perevodnoy";
      const designLabel = window.Settings.tableDesignLabel(["classic", "bordeaux", "bordeauxlight"].includes(t.table_design) ? t.table_design : "galaxy");

      let seats = "";
      for (let i = 0; i < t.max_players; i++) {
        const p = t.players.find(x => x.seat_index === i);
        seats += p
          ? `<div class="mini-seat occupied" title="${esc(p.nickname)}"><span class="mini-seat-dot"></span><div class="mini-seat-name">${esc(p.nickname)}</div></div>`
          : `<div class="mini-seat empty" title="${esc(I18n.t("lobby.freeSeat"))}"><span class="mini-seat-dot"></span><div class="mini-seat-name">${esc(I18n.t("lobby.free"))}</div></div>`;
      }

      const primary = isMine
        ? `<button class="btn-card-action btn-join mine" data-table-action="open" data-table-id="${esc(t.id)}">${I18n.t("lobby.myTable")}</button>`
        : (!isPlaying && !isFull)
          ? `<button class="btn-card-action btn-join" data-table-action="join" data-table-id="${esc(t.id)}">${I18n.t("lobby.takeSeat")}</button>`
          : `<button class="btn-card-action btn-join" disabled><span class="ic ic-lock" aria-hidden="true"></span>${I18n.t(isPlaying ? "lobby.running" : "lobby.full")}</button>`;

      return `
        <div class="table-card" role="listitem" data-design="${esc(t.table_design)}">
          <div class="table-card-header">
            <div>
              <div class="table-card-title">${esc(t.name)}</div>
              <div class="badge-row">
                <span class="table-variant-badge ${badgeTone}">${variantLabel}</span>
                <span class="table-variant-badge design">${designLabel}</span>
              </div>
            </div>
            <div class="table-card-time">${esc(I18n.t("lobby.time", { t: t.created_at }))}</div>
          </div>
          <div class="mini-table-felt ${["classic", "bordeaux", "bordeauxlight"].includes(t.table_design) ? t.table_design : "galaxy"}">${seats}</div>
          <div class="table-card-status">
            <div class="status-indicator"><span class="status-dot ${isPlaying ? "playing" : "waiting"}"></span>
              <span>${isPlaying ? I18n.t("lobby.playing") : I18n.t("lobby.waiting", { a: t.current_players, b: t.max_players })}</span></div>
            <div><span class="ic ic-eye" aria-hidden="true"></span>${t.spectators_count}</div>
          </div>
          <div class="table-card-actions">
            ${primary}
            <button class="btn-card-action btn-spectate" data-table-action="spectate" data-table-id="${esc(t.id)}">${I18n.t("lobby.spectate")}</button>
          </div>
        </div>`;
    }).join("");
  },

  async handleJoinTable(tableId) {
    if (!window.Auth.ensureAuth(() => this.handleJoinTable(tableId))) return;
    try {
      await window.API.joinTable(tableId);
      window.Table.openTable(tableId);
    } catch (err) { showToast(err.message, "error"); }
  },

  async handleSpectateTable(tableId) {
    if (!window.Auth.ensureAuth(() => this.handleSpectateTable(tableId))) return;
    try {
      await window.API.spectateTable(tableId);
      window.Table.openTable(tableId);
    } catch (err) { showToast(err.message, "error"); }
  }
};

window.Lobby = Lobby;
