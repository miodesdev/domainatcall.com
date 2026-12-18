// Authentication & User Profile Management

const Auth = {
  currentUser: null,
  pending: null,     // Aktion, die nach erfolgreicher Anmeldung automatisch fortgesetzt wird (z. B. Spielstart)
  ageOk: false,      // „mindestens 16“ bestätigt (nur im Arbeitsspeicher)

  async init() {
    this.bindEvents();
    // Punkte und Strafpunkte kommen vom Server (siehe backend/app/scoring.py)
    window.API.on("score_update", (msg) => this.onScoreUpdate(msg));
    this.currentUser = await window.API.getMe();
    this.ageOk = !!this.currentUser;      // Wer angemeldet ist, hat die Altersbestätigung früher abgegeben
    this.updateHeaderUI();
  },

  bindEvents() {
    // Open Auth Modal
    document.querySelectorAll(".btn-open-auth").forEach(el => {
      el.addEventListener("click", () => { this.pending = null; this.openModal("login"); });
    });

    // Close Modal
    document.getElementById("auth-modal-close")?.addEventListener("click", () => { this.pending = null; this.closeModal(); });
    document.getElementById("auth-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "auth-modal") { this.pending = null; this.closeModal(); }
    });

    // Switch tabs inside modal
    document.querySelectorAll(".auth-tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const tab = e.target.dataset.tab;
        this.switchTab(tab);
      });
    });

    // Quick switch links inside panes
    document.getElementById("link-switch-to-register")?.addEventListener("click", (e) => {
      e.preventDefault();
      this.switchTab("register");
    });

    document.getElementById("link-switch-to-login")?.addEventListener("click", (e) => {
      e.preventDefault();
      this.switchTab("login");
    });

    // Forms submission
    document.getElementById("tab-pane-guest")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nickname = document.getElementById("guest-nickname").value.trim();
      try {
        this.currentUser = await window.API.guestLogin(nickname);
        this.ageOk = true;
        showToast(I18n.t("auth.welcome", { name: this.currentUser.nickname }), "success");
        this.closeModal();
        this.updateHeaderUI();
        window.API.initWebSocket();
        if (window.Lobby) window.Lobby.loadTables();
        this.runPending();
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("tab-pane-login")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const u = document.getElementById("login-username").value.trim();
      const p = document.getElementById("login-password").value;
      try {
        this.currentUser = await window.API.login(u, p);
        this.ageOk = true;      // Das Konto wurde nur nach der Altersbestätigung angelegt
        showToast(I18n.t("auth.loggedIn", { name: this.currentUser.nickname }), "success");
        if (window.API.dailyBonus) showToast(I18n.t("score.daily", { n: window.API.dailyBonus }), "success");
        this.closeModal();
        this.updateHeaderUI();
        window.API.initWebSocket();
        if (window.Lobby) window.Lobby.loadTables();
        this.runPending();
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("tab-pane-register")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const u = document.getElementById("reg-username").value.trim();
      const p = document.getElementById("reg-password").value;
      const nick = document.getElementById("reg-nickname").value.trim();
      try {
        this.currentUser = await window.API.register(u, p, nick);
        this.ageOk = true;
        showToast(I18n.t("auth.registered"), "success");
        if (window.API.dailyBonus) showToast(I18n.t("score.daily", { n: window.API.dailyBonus }), "success");
        this.closeModal();
        this.updateHeaderUI();
        window.API.initWebSocket();
        if (window.Lobby) window.Lobby.loadTables();
        this.runPending();
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    // Konto löschen (Art. 17 DSGVO): Passwort bestätigen, dann endgültig löschen
    document.getElementById("btn-delete-account")?.addEventListener("click", () => {
      document.getElementById("delete-password").value = "";
      document.getElementById("delete-account-modal")?.classList.add("open");
      document.getElementById("delete-password").focus();
    });
    document.getElementById("delete-account-close")?.addEventListener("click", () => {
      document.getElementById("delete-account-modal")?.classList.remove("open");
    });
    document.getElementById("form-delete-account")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await window.API.deleteAccount(document.getElementById("delete-password").value);
        sessionStorage.removeItem("playdeck_table");
        showToast(I18n.t("delete.done"), "success");
        setTimeout(() => window.location.reload(), 1200);
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("btn-guest-register")?.addEventListener("click", () => this.openModal("register"));
    document.getElementById("btn-logout")?.addEventListener("click", async () => {
      const points = !this.currentUser?.is_guest && window.Table?.currentTableId && window.Table.tableData?.leave_penalty;
      if (points && !window.confirm(I18n.t("auth.logoutPenalty", { n: points }))) return;
      await window.API.logout();
      this.currentUser = null;
      sessionStorage.removeItem("playdeck_table");
      showToast(I18n.t("auth.loggedOut"), "info");
      window.location.reload();
    });
  },

  // Führt die vor der Anmeldung gewünschte Aktion aus (einmalig), damit der erneute Klick entfällt
  runPending() {
    const fn = this.pending;
    this.pending = null;
    if (typeof fn === "function") setTimeout(fn, 0);
  },

  handleSessionExpired() {
    if (!this.currentUser) return;
    this.currentUser = null;
    this.updateHeaderUI();
    showToast(I18n.t("auth.expired"), "error");
    this.openModal("guest");
  },

  openModal(defaultTab = "guest") {
    const modal = document.getElementById("auth-modal");
    if (!modal) return;
    this.switchTab(defaultTab);
    modal.classList.add("open");
  },

  closeModal() {
    document.getElementById("auth-modal")?.classList.remove("open");
  },

  switchTab(tab) {
    document.querySelectorAll(".auth-tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tab);
      b.setAttribute("aria-pressed", b.dataset.tab === tab ? "true" : "false");
    });
    document.querySelectorAll(".auth-tab-pane").forEach(p => {
      p.style.display = (p.id === `tab-pane-${tab}`) ? "flex" : "none";
    });
  },

  // Der Server meldet nach jeder Partie bzw. nach Strafpunkten den neuen Stand
  onScoreUpdate(msg) {
    const u = this.currentUser;
    if (u) {
      ["score", "games_played", "games_won", "games_lost", "games_left"].forEach(k => {
        if (typeof msg[k] === "number") u[k] = msg[k];
      });
      this.updateHeaderUI();
    }
    const n = Math.abs(msg.delta || 0);
    const penalty = msg.reason === "left" || msg.reason === "idle";
    const key = "score." + msg.reason;
    const text = window.I18n.t(key, { n });
    if (text && text !== key) showToast(text, penalty ? "error" : "success");
  },

  updateHeaderUI() {
    const anonControls = document.getElementById("header-anon-controls");
    const userControls = document.getElementById("header-user-controls");
    const nameEl = document.getElementById("header-user-name");
    const upgrade = document.getElementById("btn-guest-register");
    if (upgrade) upgrade.style.display = this.currentUser?.is_guest ? "" : "none";
    const ratingEl = document.getElementById("header-user-rating");

    const delBtn = document.getElementById("btn-delete-account");
    if (delBtn) delBtn.style.display = this.currentUser && !this.currentUser.is_guest ? "" : "none";   // nur für Konten

    if (this.currentUser) {
      if (anonControls) anonControls.style.display = "none";
      if (userControls) userControls.style.display = "flex";
      if (nameEl) nameEl.textContent = this.currentUser.nickname;
      if (ratingEl) {
        ratingEl.textContent = `${this.currentUser.score ?? 0}`;
        ratingEl.title = window.I18n.t("stats.score");
      }
      if (window.GuestStats) window.GuestStats.render();   // Gast: Statistik statt Sterne
    } else {
      if (anonControls) anonControls.style.display = "flex";
      if (userControls) userControls.style.display = "none";
    }
  },

  // Schnellstart ohne Dialog: anonymer Gast mit automatisch vergebenem Namen
  // Ohne Altersbestätigung (nur im Arbeitsspeicher, nichts wird gespeichert) öffnet sich stattdessen der Gast-Dialog mit dem Auswahlfeld „mindestens 16“.
  async quickGuest() {
    if (!this.ageOk) {
      this.openModal("guest");
      return null;      // der Aufrufer setzt Auth.pending, damit er nach der Anmeldung fortgesetzt wird
    }
    this.currentUser = await window.API.guestLogin(null);
    this.updateHeaderUI();
    window.API.initWebSocket();
    if (window.Lobby) window.Lobby.loadTables();
    return this.currentUser;
  },

  // resume: wird nach erfolgreicher Anmeldung automatisch aufgerufen
  ensureAuth(resume) {
    if (!this.currentUser) {
      this.pending = typeof resume === "function" ? resume : null;
      this.openModal("guest");
      return false;
    }
    return true;
  }
};

window.Auth = Auth;
