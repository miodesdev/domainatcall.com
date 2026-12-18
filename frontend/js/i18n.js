// Mehrsprachigkeit: Deutsch (de), Englisch (en), Russisch (ru)
// Jeder Eintrag: "schlüssel": [Deutsch, Englisch, Russisch]
// Statische Texte im HTML: data-i18n, data-i18n-html, data-i18n-ph (Platzhalter), data-i18n-title

const LANGS = ["de", "en", "ru"];

const S = {
  // ---------- Kopfzeile ----------
  "brand.subtitle": ["Spielsalon", "Game Salon", "Игровой салон"],
  "nav.tables": ["Spieltische", "Tables", "Игровые столы"],
  "nav.rules": ["Regeln", "Rules", "Правила"],
  "conn.online": ["Verbunden", "Connected", "Подключено"],
  "conn.connecting": ["Verbinde…", "Connecting…", "Подключение…"],
  "conn.offline": ["Verbindung getrennt – verbinde neu…", "Disconnected – reconnecting…", "Соединение потеряно – переподключаемся…"],
  "btn.settings": ["Allgemeine Einstellungen", "General settings", "Общие настройки"],
  "btn.gameSettings": ["Spieleinstellungen", "Game settings", "Настройки игры"],
  "btn.gameSettings.aria": ["Einstellungen für {game}", "Settings for {game}", "Настройки для {game}"],
  "settings.title.general": ["Allgemeine Einstellungen", "General settings", "Общие настройки"],
  "settings.title.game": ["Einstellungen: {game}", "Settings: {game}", "Настройки: {game}"],
  "settings.hint.general": ["Deine Einstellungen für alle Spiele.", "Your settings for all games.", "Ваши настройки для всех игр."],
  "settings.hint.game": ["Deine Einstellungen für dieses Spiel.", "Your settings for this game.", "Ваши настройки для этой игры."],
  "btn.settings.title": ["Allgemeine Einstellungen (Darstellung, Tischdesign)", "General settings (appearance, table design)", "Общие настройки (оформление, стол)"],
  "btn.login": ["Anmelden", "Sign in", "Войти"],
  "btn.logout": ["Abmelden", "Sign out", "Выйти"],
  "lang.label": ["Sprache", "Language", "Язык"],

  // ---------- Startseite ----------
  "hero.kicker": ["Multiplayer · live im Browser", "Multiplayer · live in your browser", "Мультиплеер · онлайн в браузере"],
  "hero.title": ["Karten- &amp; Brettspiele<br>mit Freunden oder Bots", "Card &amp; board games<br>with friends or bots", "Карточные и настольные игры<br>с друзьями или ботами"],
  "hero.text": [
    "Setz dich an einen Tisch, wähle dein Design und leg los – ohne Download, ohne Anmeldung.",
    "Take a seat at a table, pick your look and start playing – no download, no sign-up.",
    "Садитесь за стол, выбирайте оформление и играйте – без загрузки и регистрации."
  ],
  "stat.tables": ["Tische", "Tables", "Столов"],
  "stat.players": ["Spieler online", "Players online", "Игроков онлайн"],

  "filter.all": ["Alle Tische", "All tables", "Все столы"],
  "filter.open": ["Freie Plätze", "Open seats", "Есть места"],
  "filter.playing": ["Im Spiel", "In play", "Идёт игра"],
  "variant.all": ["Alle Spielarten", "All variants", "Все варианты"],
  "variant.podkidnoy": ["Klassisch (Auflegen)", "Classic (Piling on)", "Подкидной"],
  "variant.perevodnoy": ["Mit Schieben", "With passing on", "Переводной"],
  "variant.podkidnoy.short": ["Klassisch · Auflegen", "Classic · Piling on", "Подкидной"],
  "variant.perevodnoy.short": ["Mit Schieben", "With passing on", "Переводной"],
  "btn.createTable": ["+ Neuen Tisch erstellen", "+ Create a new table", "+ Создать новый стол"],



  // ---------- Spielkacheln (Schnellstart gegen Bots) ----------
  "quick.title": ["Spiel wählen", "Choose a game", "Выберите игру"],
  "quick.hint": [
    "Klicke auf ein Spiel – der Tisch öffnet sich sofort, du spielst gegen Bots.",
    "Click a game – your table opens right away and you play against bots.",
    "Нажмите на игру – стол откроется сразу, вы играете против ботов."
  ],
  "quick.durak.title": ["Durak", "Durak", "Дурак"],
  "quick.durak.desc": [
    "Russisches Kartenspiel: Wer am Ende noch Karten auf der Hand hält, ist der Narr.",
    "Russian card game: whoever is left holding cards at the end is the fool.",
    "Русская карточная игра: кто останется с картами в руке, тот и дурак."
  ],
  "quick.scopa.title": ["Scopa", "Scopa", "Скопа"],
  "quick.scopa.desc": [
    "Italienisches Fangspiel mit dem Spain Deck – gespielt wird bis 11 Punkte.",
    "Italian capturing game with the Spain deck – played to 11 points.",
    "Итальянская игра со взятием карт на испанской колоде – до 11 очков."
  ],
  "quick.bots": ["Bots", "Bots", "Боты"],
  "quick.bots.aria": ["Anzahl Bots für {game}", "Number of bots for {game}", "Количество ботов для {game}"],
  "quick.players": ["{n} Spieler am Tisch", "{n} players at the table", "Игроков за столом: {n}"],
  "quick.scopa.team": ["4 Spieler: du und 1 Bot gegen 2 Bots", "4 players: you and 1 bot against 2 bots", "4 игрока: вы и 1 бот против 2 ботов"],
  "quick.play": ["Jetzt spielen", "Play now", "Играть"],
  "quick.play.aria": ["{game} gegen Bots spielen", "Play {game} against bots", "Играть в {game} против ботов"],

  "lobby.time": ["{t} Uhr", "{t}", "{t}"],
  "lobby.freeSeat": ["Freier Platz", "Free seat", "Свободное место"],
  "lobby.free": ["Frei", "Free", "Свободно"],
  "lobby.myTable": ["Mein Tisch", "My table", "Мой стол"],
  "lobby.takeSeat": ["Platz nehmen", "Take a seat", "Сесть за стол"],
  "lobby.running": ["Läuft", "Running", "Идёт"],
  "lobby.full": ["Voll", "Full", "Занято"],
  "lobby.spectate": ["Zuschauen", "Watch", "Смотреть"],
  "lobby.playing": ["Spiel läuft", "Game in progress", "Игра идёт"],
  "lobby.waiting": ["Wartet ({a}/{b})", "Waiting ({a}/{b})", "Ожидание ({a}/{b})"],
  "lobby.created": ["Tisch erfolgreich erstellt!", "Table created!", "Стол создан!"],

  // ---------- Regeln-Seite ----------
  "rules.title": ["Regeln", "Rules", "Правила"],
  "rules.intro": [
    "Hier findest du die Spielregeln aller Spiele auf PlayDeck.",
    "Here you will find the rules of every game on PlayDeck.",
    "Здесь собраны правила всех игр на PlayDeck."
  ],

  // ---------- Spieltisch ----------
  "table.default": ["Tisch", "Table", "Стол"],
  "table.trump": ["Trumpf", "Trump", "Козырь"],
  "table.clockwise": ["Uhrzeigersinn", "Clockwise", "По часовой стрелке"],
  "table.idle": ["⏳ Tisch schließt wegen Inaktivität in {m}:{s}", "⏳ Table closes due to inactivity in {m}:{s}", "⏳ Стол закроется из-за неактивности через {m}:{s}"],
  "table.addBot": ["+ Bot hinzufügen", "+ Add a bot", "+ Добавить бота"],
  "table.start": ["Spiel starten", "Start game", "Начать игру"],
  "table.newRound": ["Neue Runde", "New round", "Новый раунд"],
  "table.leave": ["Tisch verlassen", "Leave table", "Покинуть стол"],
  "table.cards": ["Karten", "Cards", "Карты"],
  "table.waitStart": ["Warten auf Spielstart…", "Waiting for the game to start…", "Ожидание начала игры…"],
  "table.take": ["Karten aufnehmen", "Pick up the cards", "Взять карты"],
  "table.discardLabel": ["ABLAGE", "DISCARD", "БИТО"],
  "table.bito": ["Fertig", "Done", "Бито"],
  "table.transfer": ["Schieben", "Pass on", "Перевести"],
  "auth.logoutPenalty": ["Abmelden während des Spiels kostet {n} Punkte. Trotzdem abmelden?", "Logging out during the game costs {n} points. Log out anyway?", "Выход во время игры стоит {n} очк. Всё равно выйти?"],
  "table.tab.log": ["Spielverlauf", "Game log", "Ход игры"],
  "table.spectatorTitle": ["Du bist Zuschauer", "You are watching", "Вы наблюдатель"],
  "table.seatedOf": ["Am Tisch: {a} von {b} Spielern.", "At the table: {a} of {b} players.", "За столом: {a} из {b} игроков."],
  "table.takeSeatPlay": ["Platz nehmen & mitspielen", "Take a seat & join in", "Сесть и играть"],
  "table.tableFull": ["Dieser Tisch ist voll besetzt.", "This table is full.", "За этим столом нет свободных мест."],
  "table.startWithBot": ["Spiel starten (mit Bot)", "Start game (with a bot)", "Начать игру (с ботом)"],
  "table.startNow": ["Jetzt Spiel starten", "Start the game now", "Начать игру сейчас"],
  "table.opened": ["Tisch ist eröffnet!", "The table is open!", "Стол открыт!"],
  "table.ready": ["Bereit zum Start!", "Ready to start!", "Готово к началу!"],
  "table.seatsTaken": ["{a} von {b} Plätzen besetzt.", "{a} of {b} seats taken.", "Занято мест: {a} из {b}."],
  "table.needTwo": [" Mindestens 2 Spieler nötig – allein startest du mit einem Bot.", " At least 2 players are needed – on your own you start with a bot.", " Нужно минимум 2 игрока – в одиночку вы начнёте игру с ботом."],
  "table.addBotFree": ["Bot hinzufügen ({n} frei)", "Add a bot ({n} free)", "Добавить бота (свободно: {n})"],
  "table.waitTitle": ["Warte auf den Start", "Waiting for the start", "Ждём начала"],
  "table.waitText": [
    "Nur {name} kann das Spiel starten. Sobald es losgeht, siehst du deine Karten.",
    "Only {name} can start the game. As soon as it begins, you will see your cards.",
    "Начать игру может только {name}. Как только она начнётся, вы увидите свои карты."
  ],
  "table.theCreator": ["dem Ersteller", "the creator", "создатель стола"],
  "table.lastCard": ["Letzte Karte", "Last card", "Последняя карта"],
  "table.gameOver": ["Spiel beendet", "Game over", "Игра окончена"],
  "table.playAgain": ["Noch eine Runde?", "One more round?", "Сыграем ещё раз?"],
  "table.creatorNew": ["Der Ersteller kann eine neue Runde starten.", "The creator can start a new round.", "Новый раунд может начать создатель стола."],
  "table.emptyBout": ["Tisch ist frei – Angreifer am Zug", "The table is clear – attacker to move", "Стол свободен – ход атакующего"],
  "table.noCards": ["{n} Karten", "{n} cards", "{n} карт"],
  "table.ready.short": ["bereit", "ready", "готов"],
  "table.kick": ["Auswerfen", "Remove", "Удалить"],
  "table.kick.title": ["Vom Tisch auswerfen", "Remove from the table", "Удалить из-за стола"],
  "table.saying": ["Ich nehme!", "I'll take them!", "Беру!"],
  "table.seatTaken": ["Platz eingenommen!", "Seat taken!", "Место занято!"],
  "table.pickCardToPass": ["Wähle zuerst eine Karte zum Schieben aus der Hand.", "First choose a card from your hand to pass on.", "Сначала выберите в руке карту для перевода."],
  "table.closedDefault": ["Der Tisch wurde geschlossen.", "The table was closed.", "Стол закрыт."],
  "table.kickedDefault": ["Du wurdest vom Tisch ausgeworfen.", "You were removed from the table.", "Вас удалили из-за стола."],

  "role.durak": ["NARR", "FOOL", "ДУРАК"],
  "role.winner": ["GEWONNEN", "WON", "ПОБЕДА"],
  "role.attacker": ["ANGREIFER", "ATTACKER", "АТАКУЕТ"],
  "role.defender": ["VERTEIDIGER", "DEFENDER", "ЗАЩИЩАЕТСЯ"],
  "role.passed": ["PASSIERT", "PASSED", "ПАС"],

  "banner.spectator": ["Du bist Zuschauer an diesem Tisch", "You are watching this table", "Вы наблюдаете за этим столом"],
  "banner.waitPlayers": ["Warte auf Mitspieler oder starte direkt mit Bot…", "Waiting for players – or start right away with a bot…", "Ждите игроков или начните сразу с ботом…"],
  "banner.readyStart": ["Bereit zum Start! Klicke auf „Spiel starten“.", "Ready to start! Click “Start game”.", "Всё готово! Нажмите «Начать игру»."],
  "banner.waitCreator": ["Warte, bis der Ersteller das Spiel startet…", "Waiting for the creator to start the game…", "Ждём, пока создатель стола начнёт игру…"],
  "banner.lost": ["Du hast verloren – du bist der NARR!", "You lost – you are the FOOL!", "Вы проиграли – вы ДУРАК!"],
  "banner.won": ["Glückwunsch! Du hast deine Karten losgeworden und gewonnen!", "Congratulations! You got rid of your cards and won!", "Поздравляем! Вы избавились от карт и победили!"],
  "banner.over": ["Spiel beendet.", "Game over.", "Игра окончена."],
  "banner.taking": ["<strong>Ich nehme!</strong> (Karten werden aufgenommen)", "<strong>I'll take them!</strong> (picking up the cards)", "<strong>Беру!</strong> (карты забираются)"],
  "banner.attackerFirst": ["Du bist Angreifer! Spiele eine Handkarte aus.", "You are the attacker! Play a card from your hand.", "Вы атакуете! Сыграйте карту из руки."],
  "banner.attackerMore": ["Du bist Angreifer und legst zuerst nach – oder passe, dann dürfen die anderen.", "You are the attacker and add first – or pass so the others may add.", "Вы атакуете и подкидываете первым – или скажите «Бито», тогда подкидывают остальные."],
  "banner.waitPrimary": ["⏳ Der Angreifer legt zuerst nach – danach darfst du nachlegen.", "⏳ The attacker adds cards first – then you may add.", "⏳ Сначала подкидывает атакующий – потом вы."],
  "banner.defender": ["Du bist Verteidiger! Schlage die Angriffskarten oder nimm auf.", "You are the defender! Beat the attacking cards or pick them up.", "Вы защищаетесь! Бейте карты или берите."],
  "banner.finished": ["Du bist fertig – du hast gewonnen!", "You are out of cards – you won!", "У вас нет карт – вы победили!"],
  "banner.mayAdd": ["Du darfst nachlegen oder passen.", "You may add cards or pass.", "Вы можете подкинуть или спасовать."],
  "banner.waitTurn": ["⏳ Warte auf deinen Zug…", "⏳ Waiting for your turn…", "⏳ Ждите своего хода…"],

  // ---------- Anmeldung ----------
  "auth.title": ["Anmeldung bei PlayDeck", "Sign in to PlayDeck", "Вход в PlayDeck"],
  "auth.tab.guest": ["Schnellzugang", "Quick access", "Быстрый вход"],
  "auth.tab.login": ["Login", "Login", "Вход"],
  "auth.tab.register": ["Konto erstellen", "Create account", "Регистрация"],
  "auth.nickname": ["Dein Spielername", "Your player name", "Ваше игровое имя"],
  "auth.nickname.ph": ["z. B. KartenProfi", "e.g. CardShark", "напр. КартежныйМастер"],
  "auth.username": ["Benutzername", "Username", "Имя пользователя"],
  "auth.password": ["Passwort", "Password", "Пароль"],
  "auth.displayName": ["Anzeigename", "Display name", "Отображаемое имя"],
  "auth.optional": ["Optional", "Optional", "Необязательно"],
  "auth.age": ["Ich bin mindestens 16 Jahre alt.", "I am at least 16 years old.", "Мне исполнилось 16 лет."],
  "auth.noRecovery": ["Wichtig: Es wird keine E-Mail-Adresse erfasst. Benutzername und Passwort können deshalb nicht wiederhergestellt werden. Bitte merke sie dir oder notiere sie sicher. Gehen sie verloren, ist der Zugang zum Konto endgültig verloren.", "Important: No email address is collected, so your username and password cannot be recovered. Please remember them or store them safely. If they are lost, access to the account is lost for good.", "Важно: адрес электронной почты не запрашивается, поэтому имя пользователя и пароль восстановить нельзя. Запомните их или надёжно сохраните. Если они будут потеряны, доступ к аккаунту будет утрачен навсегда."],
  "auth.guestBtn": ["Als Gast starten", "Start as guest", "Играть гостем"],
  "auth.loginBtn": ["Anmelden", "Sign in", "Войти"],
  "auth.registerBtn": ["Konto anlegen & einloggen", "Create account & sign in", "Создать аккаунт и войти"],
  "auth.noAccount": ["Noch kein Konto?", "No account yet?", "Ещё нет аккаунта?"],
  "auth.registerHere": ["Hier registrieren", "Register here", "Зарегистрироваться"],
  "auth.hasAccount": ["Bereits registriert?", "Already registered?", "Уже есть аккаунт?"],
  "auth.toLogin": ["Zum Login", "To login", "Войти"],
  "auth.welcome": ["Willkommen als {name}!", "Welcome, {name}!", "Добро пожаловать, {name}!"],
  "auth.loggedIn": ["Erfolgreich eingeloggt als {name}!", "Signed in as {name}!", "Вы вошли как {name}!"],
  "auth.registered": ["Registrierung erfolgreich!", "Registration successful!", "Регистрация прошла успешно!"],
  "auth.loggedOut": ["Abgemeldet.", "Signed out.", "Вы вышли."],
  "auth.expired": ["Deine Sitzung ist abgelaufen. Bitte melde dich neu an.", "Your session has expired. Please sign in again.", "Сессия истекла. Войдите снова."],

  // ---------- Tisch erstellen ----------
  "create.title": ["Neuen Spieltisch eröffnen", "Open a new game table", "Открыть новый игровой стол"],
  "create.name": ["Tischname", "Table name", "Название стола"],
  "create.name.ph": ["z. B. Schnelle 3er-Runde", "e.g. Quick round for three", "напр. Быстрая партия на троих"],
  "create.variant": ["Spielvariante", "Game variant", "Вариант игры"],
  "create.variant.podkidnoy": ["Klassisch (Auflegen)", "Classic (piling on)", "Подкидной – классический"],
  "create.variant.perevodnoy": ["Mit Schieben", "With passing on", "Переводной – с переводом"],
  "create.variant.hint": [
    "Beim <em>Schieben</em> kann der Verteidiger einen Angriff mit einer ranggleichen Karte weiterschieben.",
    "With <em>passing on</em> the defender can pass an attack on with a card of the same rank.",
    "В <em>переводном</em> защищающийся может перевести атаку картой того же достоинства."
  ],
  "create.players": ["Anzahl Spieler", "Number of players", "Количество игроков"],
  "create.players2": ["2 Spieler (Duell)", "2 players (duel)", "2 игрока (дуэль)"],
  "create.players3": ["3 Spieler", "3 players", "3 игрока"],
  "create.players4": ["4 Spieler", "4 players", "4 игрока"],
  "create.design": ["Tischdesign", "Table design", "Оформление стола"],
  "create.design.hint": [
    "Jeder Spieler kann sein Design später für sich selbst ändern (Allgemeine Einstellungen).",
    "Every player can change their own design later (General settings).",
    "Каждый игрок может позже изменить оформление для себя (Общие настройки)."
  ],
  "create.game": ["Spiel", "Game", "Игра"],
  "game.durak": ["Durak", "Durak", "Дурак"],
  "game.scopa": ["Scopa (italienisches Fangspiel)", "Scopa (Italian capturing game)", "Скопа (итальянская игра со взятками)"],
  "create.scopa.hint": ["Scopa: bis 11 Punkte, mit 4 Personen im Team (Plätze 1+3 gegen 2+4). Gespielt wird mit dem Spain Deck.", "Scopa: first to 11 points; with 4 players in teams (seats 1+3 against 2+4). Played with the Spain Deck.", "Скопа: до 11 очков; вчетвером в командах (места 1+3 против 2+4). Играют колодой Spain Deck."],
  "variant.scopa": ["Scopa (bis 11 Punkte)", "Scopa (to 11 points)", "Скопа (до 11 очков)"],
  "variant.scopa.short": ["Scopa · bis 11", "Scopa · to 11", "Скопа · до 11"],
  "scopa.team": ["Team {n}", "Team {n}", "Команда {n}"],
  "scopa.score": ["Punkte", "Points", "Очки"],
  "scopa.captured": ["Karten", "Cards", "Карты"],
  "scopa.denari": ["Denari", "Denari", "Денари"],
  "scopa.scope": ["Scope", "Scopas", "Скопы"],
  "scopa.deck": ["Stapel", "Deck", "Колода"],
  "scopa.target": ["Ziel: {n} Punkte", "Goal: {n} points", "Цель: {n} очков"],
  "scopa.round": ["Runde {n}", "Round {n}", "Раунд {n}"],
  "scopa.tableCards": ["Karten auf dem Tisch", "Cards on the table", "Карты на столе"],
  "scopa.emptyTable": ["Der Tisch ist leer.", "The table is empty.", "Стол пуст."],
  "scopa.yourTurn": ["Du bist dran: Wähle eine Handkarte.", "Your turn: choose a card from your hand.", "Ваш ход: выберите карту из руки."],
  "scopa.waitFor": ["{name} ist am Zug.", "{name} is playing.", "Ходит {name}."],
  "scopa.pickMove": ["Wähle, was du nehmen möchtest, oder lege die Karte ab.", "Choose what to take, or place the card.", "Выберите, что взять, или положите карту."],
  "scopa.mustTake": ["Du musst nehmen: Eine Karte mit gleichem Wert muss genommen werden.", "You must capture: a card of equal value has to be taken.", "Нужно брать: карту того же достоинства брать обязательно."],
  "table.panel": ["Spielverlauf und Tischereignisse", "Game log and table events", "Ход игры и события стола"],
  "table.panelClose": ["Schließen", "Close", "Закрыть"],
  "scopa.place": ["Ablegen", "Place card", "Положить"],
  "scopa.take": ["Nehmen: {cards}", "Take: {cards}", "Взять: {cards}"],
  "scopa.takeWith": ["mit", "with", "с"],
  "scopa.noCapture": ["Du kannst nichts nehmen. Lege die Karte ab.", "You cannot capture anything. Place the card.", "Взять нечего. Положите карту."],
  "scopa.over": ["Spiel beendet.", "Game over.", "Игра окончена."],
  "scopa.won": ["Du hast gewonnen!", "You won!", "Вы выиграли!"],
  "scopa.lost": ["Du hast verloren.", "You lost.", "Вы проиграли."],
  "scopa.spectator": ["Du schaust zu.", "You are watching.", "Вы наблюдаете."],
  "scopa.summary.title": ["Ergebnis Runde {n}", "Result of round {n}", "Итог раунда {n}"],
  "scopa.summary.carte": ["Meiste Karten", "Most cards", "Больше всего карт"],
  "scopa.summary.denari": ["Meiste Denari", "Most Denari", "Больше всего денари"],
  "scopa.summary.settebello": ["Settebello (7 der Denari)", "Settebello (7 of Denari)", "Сеттебелло (7 денари)"],
  "scopa.summary.primiera": ["Primiera", "Primiera", "Примьера"],
  "scopa.summary.scope": ["Scope", "Scopas", "Скопы"],
  "scopa.summary.round": ["Runde", "Round", "Раунд"],
  "scopa.summary.total": ["Gesamt", "Total", "Всего"],
  "score.btn": ["Ergebnisse", "Scores", "Результаты"],
  "score.btn.aria": ["Spielstand und Ergebnisse anzeigen", "Show scores and results", "Показать счёт и результаты"],
  "score.title": ["Spielstand", "Scoreboard", "Счёт"],
  "score.live": ["Aktuelle Runde", "Current round", "Текущий раунд"],
  "score.last": ["Letztes Ergebnis", "Last result", "Последний итог"],
  "score.close": ["Schließen", "Close", "Закрыть"],
  "score.total": ["Gesamt", "Total", "Всего"],
  "scopa.summary.ok": ["Weiter", "Continue", "Дальше"],
  "scopa.legend": ["Bildkarten zählen: Sota = 8, Caballo = 9, Rey = 10.", "Face cards count: Sota = 8, Caballo = 9, Rey = 10.", "Фигуры считаются так: Sota = 8, Caballo = 9, Rey = 10."],
  "scopa.value.1": ["Ass", "Ace", "Туз"],
  "scopa.value.2": ["2", "2", "2"],
  "scopa.value.3": ["3", "3", "3"],
  "scopa.value.4": ["4", "4", "4"],
  "scopa.value.5": ["5", "5", "5"],
  "scopa.value.6": ["6", "6", "6"],
  "scopa.value.7": ["7", "7", "7"],
  "scopa.value.8": ["Fante", "Fante (jack)", "Фанте (валет)"],
  "scopa.value.9": ["Cavallo", "Cavallo (knight)", "Кавалло (конь)"],
  "scopa.value.10": ["Re", "Re (king)", "Ре (король)"],
  "scopa.suit.diamonds": ["Münzen (Denari)", "Coins (Denari)", "Монеты (денари)"],
  "scopa.suit.hearts": ["Kelche (Coppe)", "Cups (Coppe)", "Кубки (коппе)"],
  "scopa.suit.spades": ["Schwerter (Spade)", "Swords (Spade)", "Мечи (спаде)"],
  "scopa.suit.clubs": ["Stäbe (Bastoni)", "Clubs (Bastoni)", "Жезлы (бастони)"],
  "scopa.cardOf": ["{value}, {suit}", "{value}, {suit}", "{value}, {suit}"],
  "scopa.selectedCard": ["ausgewählt", "selected", "выбрана"],
  "scopa.tableCardOf": ["Tischkarte: {card}", "Table card: {card}", "Карта на столе: {card}"],

  // ---------- Bura ----------
  "game.bura": ["Bura (Stichspiel, bis 12 Punkte)", "Bura (trick-taking game, to 12 points)", "Бура (игра со взятками, до 12 очков)"],
  "create.bura.hint": [
    "Bura: bis 12 Spielpunkte, zu zweit oder zu viert (Teams: Plätze 1+3 gegen 2+4). Sitzen 3 Personen am Tisch, kommt beim Start ein Bot dazu. Du spielst mit deinem eingestellten Kartendeck.",
    "Bura: first to 12 game points, for 2 players or 4 (teams: seats 1+3 against 2+4). With 3 people at the table, a bot joins when the game starts. You play with your chosen card deck.",
    "Бура: до 12 игровых очков, вдвоём или вчетвером (команды: места 1+3 против 2+4). Если за столом трое, при старте добавится бот. Играют вашей выбранной колодой."
  ],
  "variant.bura": ["Bura (bis 12 Punkte)", "Bura (to 12 points)", "Бура (до 12 очков)"],
  "variant.bura.short": ["Bura · bis 12", "Bura · to 12", "Бура · до 12"],
  "quick.bura.title": ["Bura", "Bura", "Бура"],
  "quick.bura.desc": [
    "Russisch-moldauisches Stichspiel mit 36 Karten: Wer mehr als 60 von 120 Augen holt, gewinnt die Runde. Gespielt wird bis 12 Punkte.",
    "Russian-Moldovan trick-taking game with 36 cards: take more than 60 of 120 card points to win a round. Played to 12 points.",
    "Русско-молдавская игра со взятками на 36 картах: раунд выигрывает тот, кто возьмёт больше 60 из 120 очков. Играют до 12 очков."
  ],
  "quick.bura.team": ["4 Spieler: du und 1 Bot gegen 2 Bots", "4 players: you and 1 bot against 2 bots", "4 игрока: вы и 1 бот против 2 ботов"],
  "bura.team": ["Team {n}", "Team {n}", "Команда {n}"],
  "bura.points": ["Punkte", "Points", "Очки"],
  "bura.tricks": ["Stiche {n}", "Tricks {n}", "Взяток {n}"],
  "bura.eyes": ["Augen {n}", "Card points {n}", "Очки в картах {n}"],
  "bura.round": ["Runde {n}", "Round {n}", "Раунд {n}"],
  "bura.target": ["Ziel: {n} Punkte", "Goal: {n} points", "Цель: {n} очков"],
  "bura.n.1": ["1 Karte", "1 card", "1 карту"],
  "bura.n.2": ["2 Karten", "2 cards", "2 карты"],
  "bura.n.3": ["3 Karten", "3 cards", "3 карты"],
  "bura.trickAria": ["Stich auf dem Tisch", "Trick on the table", "Взятка на столе"],
  "bura.trick.empty": ["Noch keine Karten im Stich.", "No cards in the trick yet.", "В этой взятке ещё нет карт."],
  "bura.trick.current": ["Aktueller Stich: {cards}", "Current trick: {cards}", "Текущая взятка: {cards}"],
  "bura.trick.last": ["Letzter Stich: {name} holt ihn (+{pts} Augen)", "Last trick: {name} takes it (+{pts} points)", "Последняя взятка: {name} забирает (+{pts} очков)"],
  "bura.hiddenCard": ["Verdeckt abgeworfene Karte", "Card discarded face down", "Карта сброшена в закрытую"],
  "bura.trick.top": ["führt", "leading", "впереди"],
  "bura.spectator": ["Du schaust zu.", "You are watching.", "Вы наблюдаете."],
  "bura.waitFor": ["{name} ist am Zug.", "{name} is playing.", "Ходит {name}."],
  "bura.yourLead": ["Du spielst aus: Wähle 1 bis {max} Karten derselben Farbe.", "Your lead: pick 1 to {max} cards of the same suit.", "Ваш заход: выберите от 1 до {max} карт одной масти."],
  "bura.yourLead.one": ["Du spielst aus: Wähle 1 Karte.", "Your lead: pick 1 card.", "Ваш заход: выберите 1 карту."],
  "bura.yourRespond": ["Lege {cards}: Eine höhere Karte derselben Farbe oder ein Trumpf schlägt.", "Play {cards}: a higher card of the same suit or a trump beats the lead.", "Сыграйте {cards}: старшая карта той же масти или козырь бьёт заход."],
  "bura.won": ["Du hast gewonnen!", "You won!", "Вы выиграли!"],
  "bura.lost": ["Du hast verloren.", "You lost.", "Вы проиграли."],
  "bura.btn.lead": ["Ausspielen: {cards}", "Lead: {cards}", "Заход: {cards}"],
  "bura.btn.respond": ["Legen: {cards}", "Play: {cards}", "Сыграть: {cards}"],
  "bura.btn.pick": ["Wähle Karten", "Choose cards", "Выберите карты"],
  "bura.btn.pickN": ["Wähle {cards}", "Choose {cards}", "Выберите: {cards}"],
  "bura.maxLead": ["Du darfst höchstens {cards} ausspielen.", "You may lead at most {cards}.", "Заходить можно максимум: {cards}."],
  "bura.maxRespond": ["Du musst genau {cards} legen.", "You must play exactly {cards}.", "Нужно сыграть ровно: {cards}."],
  "bura.selectedCard": ["ausgewählt", "selected", "выбрана"],
  "bura.summary.title": ["Ergebnis Runde {n}", "Result of round {n}", "Итог раунда {n}"],
  "bura.summary.eyes": ["Augen", "Card points", "Очки в картах"],
  "bura.summary.award": ["Spielpunkte", "Game points", "Игровые очки"],
  "bura.summary.total": ["Gesamt", "Total", "Всего"],
  "bura.summary.win": ["{team} gewinnt die Runde.", "Round won by {team}.", "Раунд выигрывает: {team}."],
  "bura.summary.bura": ["Bura! {name} hat {n} Trümpfe auf der Hand und gewinnt die Runde sofort.", "Bura! {name} holds {n} trumps and wins the round at once.", "Бура! У {name} козырей на руках: {n} – раунд выигран сразу."],
  "bura.summary.comboCards": ["Aufgedeckte Karten", "Revealed cards", "Открытые карты"],
  "bura.summary.draw": ["Unentschieden – niemand erhält Spielpunkte.", "Draw – nobody gets game points.", "Ничья – игровые очки никому не начисляются."],
  "bura.summary.gameover": ["Das Spiel ist beendet.", "The game is over.", "Игра окончена."],
  "bura.summary.ok": ["Weiter", "Continue", "Дальше"],
  "bura.summary.close": ["Schließen", "Close", "Закрыть"],

  // ---------- Burkozel & Sonderkombinationen ----------
  "variant.burkozel": ["Burkozel (4 Karten, bis 12 Punkte)", "Burkozel (4 cards, to 12 points)", "Буркозёл (4 карты, до 12 очков)"],
  "variant.burkozel.short": ["Burkozel · bis 12", "Burkozel · to 12", "Буркозёл · до 12"],
  "create.variant.bura.classic": ["Bura (3 Karten)", "Bura (3 cards)", "Бура (3 карты)"],
  "create.variant.bura.burkozel": ["Burkozel (4 Karten)", "Burkozel (4 cards)", "Буркозёл (4 карты)"],
  "create.variant.bura.hint": [
    "Bei <em>Burkozel</em> hat jede Person 4 Karten (Bura = 4 Trümpfe), gewonnene Runden zählen 2, 4 oder 6 Spielpunkte. Welche Sonderkombinationen gelten, legst du in Spieleinstellungen fest – sie gelten dann für den ganzen Tisch.",
    "In <em>Burkozel</em> everyone holds 4 cards (Bura = 4 trumps) and a won round scores 2, 4 or 6 game points. You choose the special combinations in Game settings – they then apply to the whole table.",
    "В <em>буркозле</em> у каждого по 4 карты (бура = 4 козыря), выигранный раунд даёт 2, 4 или 6 игровых очков. Особые комбинации выбираются в Настройках и действуют для всего стола."
  ],
  "quick.variant": ["Spielart", "Mode", "Вариант"],
  "quick.variant.aria": ["Spielart für {game}", "Mode for {game}", "Вариант игры: {game}"],
  "quick.variant.podkidnoy": ["Klassisch", "Classic", "Подкидной"],
  "quick.variant.perevodnoy": ["Mit Schieben", "Passing on", "Переводной"],
  "quick.variant.classic": ["Bura", "Bura", "Бура"],
  "quick.variant.burkozel": ["Burkozel", "Burkozel", "Буркозёл"],
  "quick.burkozel.title": ["Burkozel", "Burkozel", "Буркозёл"],
  "quick.burkozel.desc": [
    "Wie Bura, aber mit 4 Karten auf der Hand und Sonderkombinationen wie Moskva und Molodka (in Spieleinstellungen wählbar). Wer mehr als 60 von 120 Augen holt, gewinnt die Runde. Gespielt wird bis 12 Punkte.",
    "Like Bura, but with 4 cards in hand and special combinations such as Moscow and Molodka (choose them in Game settings). Take more than 60 of 120 card points to win a round. Played to 12 points.",
    "Как бура, но по 4 карты на руках и с особыми комбинациями вроде «Москвы» и «Молодки» (выбираются в Настройках). Раунд выигрывает тот, кто возьмёт больше 60 из 120 очков. Играют до 12 очков."
  ],
  "bura.n.4": ["4 Karten", "4 cards", "4 карты"],
  "bura.combo.banner": ["{name} zeigt {combo} und spielt aus.", "{name} shows {combo} and leads.", "{name} показывает «{combo}» и заходит."],
  "table.combos": ["Kombinationen: {list}", "Combinations: {list}", "Комбинации: {list}"],
  "table.combos.none": ["Keine Sonderkombinationen", "No special combinations", "Без особых комбинаций"],
  "settings.combos": ["Bura & Burkozel: Sonderkombinationen", "Bura & Burkozel: special combinations", "Бура и Буркозёл: особые комбинации"],
  "settings.combos.hint": ["Bura (nur Trümpfe auf der Hand) gilt immer.", "Bura (only trumps in hand) always applies.", "Бура (на руках одни козыри) действует всегда."],
  "combo.burkozelOnly": ["nur Burkozel", "Burkozel only", "только Буркозёл"],
  "combo.moscow": ["Moskva", "Moscow", "Москва"],
  "combo.moscow.hint": ["Lauter Asse auf der vollen Hand, darunter das Trumpf-Ass: du darfst ausspielen", "Only aces in a full hand, including the trump ace: you get to lead", "Одни тузы на полной руке, включая козырного: вы заходите первым"],
  "combo.small_moscow": ["Kleine Moskva", "Small Moscow", "Малая москва"],
  "combo.small_moscow.hint": ["Lauter Sechsen auf der vollen Hand, darunter die Trumpf-Sechs: du darfst ausspielen", "Only sixes in a full hand, including the trump six: you get to lead", "Одни шестёрки на полной руке, включая козырную: вы заходите первым"],
  "combo.molodka": ["Molodka", "Molodka", "Молодка"],
  "combo.molodka.hint": ["Alle Karten der vollen Hand in einer Farbe (kein Trumpf): du darfst ausspielen", "All cards of a full hand in one suit (not trump): you get to lead", "Все карты полной руки одной масти (не козырной): вы заходите первым"],
  "combo.four_ends": ["4 Enden", "4 Ends", "4 конца"],
  "combo.four_ends.hint": ["Vier Asse oder vier Zehner: du darfst ausspielen", "Four aces or four tens: you get to lead", "Четыре туза или четыре десятки: вы заходите первым"],
  "combo.four_foreheads": ["4 Stirnen", "4 Foreheads", "4 лба"],
  "combo.four_foreheads.hint": ["Vier Asse/Zehner mit mehr als 40 Augen, z. B. A A 10 10: du darfst ausspielen", "Four aces/tens worth more than 40 points, e.g. A A 10 10: you get to lead", "Четыре туза/десятки на сумму больше 40 очков, например Т Т 10 10: вы заходите первым"],
  "create.submit": ["Tisch erstellen & Platz nehmen", "Create table & take a seat", "Создать стол и сесть"],

  // ---------- Einstellungen ----------
  "settings.title": ["Allgemeine Einstellungen", "General settings", "Общие настройки"],
  "settings.hint": [
    "Diese Einstellungen gelten nur für dich – andere Spieler am Tisch sehen ihre eigenen Einstellungen.",
    "These settings only apply to you – other players at the table see their own settings.",
    "Эти настройки действуют только для вас – другие игроки видят свои собственные."
  ],
  "settings.skin": ["Stil", "Style", "Стиль"],
  "skin.apple": ["Modern", "Modern", "Современный"],
  "skin.kaffeehaus": ["Kaffeehaus", "Café", "Кофейня"],
  "settings.theme": ["Darstellung", "Appearance", "Оформление"],
  "theme.auto": ["Automatisch", "Automatic", "Авто"],
  "theme.light": ["Hell", "Light", "Светлое"],
  "theme.dark": ["Dunkel", "Dark", "Тёмное"],
  "settings.table": ["Tisch", "Table", "Стол"],
  "settings.cards": ["Spielkarten", "Playing cards", "Игральные карты"],
  "settings.sort": ["Kartensortierung", "Card sorting", "Сортировка карт"],
  "settings.timer": ["Zugzeit", "Turn time", "Время на ход"],
  "settings.timer.hint": ["Gilt nur für Tische, die du eröffnest. An fremden Tischen gilt die Zugzeit des Eröffners.", "Only applies to tables you open. At other players' tables, the turn time of the player who opened the table applies.", "Действует только для столов, которые вы создаёте. За чужими столами действует время того, кто стол создал."],
  "settings.pool": ["Partieende (Punkte der Pulka)", "End of the game (pool points)", "Конец партии (очки в пуле)"],
  "settings.pool.end": ["Die Partie endet, wenn …", "The game ends when …", "Партия заканчивается, когда …"],
  "settings.pool.help": ["Überzählige Pulka-Punkte", "Surplus pool points", "Лишние очки пули"],
  "pool.end.all": ["alle die Punktzahl erreicht haben", "everyone has reached the points", "все набрали нужное число"],
  "pool.end.one": ["eine Person die Punktzahl erreicht", "one player reaches the points", "один игрок набрал нужное число"],
  "pool.help.on": ["Mit Hilfe weitergeben", "Pass on as help", "С помощью (передавать)"],
  "pool.help.off": ["Ohne Hilfe (Pulka läuft weiter)", "Without help (pool keeps growing)", "Без помощи (пуля растёт)"],
  "timer.sec": ["{n} s", "{n} s", "{n} с"],
  "timer.left": ["⏱ {n} s", "⏱ {n} s", "⏱ {n} с"],

  "tdesign.auto": ["Wie am Tisch eingestellt", "As set by the table", "Как задано за столом"],
  "tdesign.galaxy": ["Standard", "Standard", "Стандарт"],
  "tdesign.galaxy.apple": ["Grün", "Green", "Зелёный"],
  "tdesign.classic.apple": ["Graphit", "Graphite", "Графит"],
  "tdesign.galaxy.kaffeehaus": ["Flaschengrün", "Bottle green", "Бутылочно-зелёный"],
  "tdesign.classic.kaffeehaus": ["Billardgrün", "Billiard green", "Бильярдный зелёный"],
  "tdesign.bordeaux.apple": ["Bordeaux dunkel", "Dark burgundy", "Тёмное бордо"],
  "tdesign.bordeaux.kaffeehaus": ["Bordeaux dunkel", "Dark burgundy", "Тёмное бордо"],
  "tdesign.bordeauxlight.apple": ["Bordeaux hell", "Light burgundy", "Светлое бордо"],
  "tdesign.bordeauxlight.kaffeehaus": ["Bordeaux hell", "Light burgundy", "Светлое бордо"],
  "tdesign.bordeaux": ["Bordeaux dunkel", "Dark burgundy", "Тёмное бордо"],
  "tdesign.bordeauxlight": ["Bordeaux hell", "Light burgundy", "Светлое бордо"],
  "tdesign.classic": ["Alternativ", "Alternative", "Другой"],

  "cdesign.atlas": ["Atlas Deck", "Atlas Deck", "Колода «Атлас»"],
  "cdesign.french": ["French Deck", "French Deck", "Французская колода"],
  "cdesign.english": ["English Deck", "English Deck", "Английская колода"],
  "cdesign.spanish": ["Spain Deck", "Spain Deck", "Испанская колода"],

  "sort.suit": ["Nach Farbe", "By suit", "По мастям"],
  "sort.rank": ["Nach Wert", "By rank", "По достоинству"],
  "stats.played": ["Gespielt", "Played", "Сыграно"],
  "stats.won": ["Gewonnen", "Won", "Победы"],
  "stats.lost": ["Verloren", "Lost", "Поражения"],
  "stats.points": ["Punkte", "Points", "Очки"],
  "stats.score": ["Wertung", "Score", "Рейтинг очков"],
  "pile.tricks": ["Stiche", "Tricks", "Взятки"],
  "pile.aria": ["Gewonnene Karten – {who}: {text}", "Cards won – {who}: {text}", "Взятые карты – {who}: {text}"],
  // Wertung: Meldungen nach einer Partie bzw. bei Strafpunkten ({n} = Punkte)
  "score.daily": ["Tagesbonus: +{n} Wertungspunkt", "Daily bonus: +{n} score point", "Бонус дня: +{n} очко"],
  "score.won": ["Sieg: +{n} Wertungspunkte", "Win: +{n} score points", "Победа: +{n} очк."],
  "score.not_lost": ["Nicht verloren: +{n} Wertungspunkte", "Not lost: +{n} score points", "Не проиграли: +{n} очк."],
  "score.draw": ["Remis: +{n} Wertungspunkte", "Draw: +{n} score points", "Ничья: +{n} очк."],
  "score.lost": ["Niederlage: +{n} Wertungspunkte", "Defeat: +{n} score points", "Поражение: +{n} очк."],
  "score.left": ["Spiel verlassen: −{n} Strafpunkte", "Left the game: −{n} penalty points", "Выход из игры: −{n} штрафных очк."],
  "score.idle": ["Tisch wegen Inaktivität geschlossen: −{n} Strafpunkte", "Table closed due to inactivity: −{n} penalty points", "Стол закрыт из-за бездействия: −{n} штрафных очк."],
  "table.leaveWarn": ["Die Partie läuft schon. Wenn du jetzt gehst, bekommst du {n} Strafpunkte. Trotzdem verlassen?", "The game is already under way. If you leave now you get {n} penalty points. Leave anyway?", "Игра уже идёт. Если вы уйдёте сейчас, вы получите {n} штрафных очк. Всё равно выйти?"],

  // ---------- Allgemeine Fehler ----------
  "err.connection": ["Verbindung zum Server fehlgeschlagen. Bitte prüfe, ob der Server läuft.", "Could not reach the server. Please check that it is running.", "Не удалось подключиться к серверу. Проверьте, запущен ли он."],
  "err.generic": ["Ein Fehler ist aufgetreten.", "An error occurred.", "Произошла ошибка."],
  "tip.file": ["Tipp: Öffne http://127.0.0.1:8000 im Browser für beste Funktion.", "Tip: open http://127.0.0.1:8000 in your browser for the best experience.", "Совет: откройте http://127.0.0.1:8000 в браузере для лучшей работы."],

  // ---------- Rechtliches, Einwilligung, Barrierefreiheit ----------
  "footer.legal": ["Rechtliches", "Legal", "Правовая информация"],
  "footer.imprint": ["Impressum", "Imprint", "Impressum (выходные данные)"],
  "footer.credits": ["Bildnachweise", "Image credits", "Авторство изображений"],
  "footer.privacy": ["Datenschutz", "Privacy", "Конфиденциальность"],
  "footer.deleteAccount": ["Konto löschen", "Delete account", "Удалить учётную запись"],
  "delete.title": ["Konto löschen", "Delete account", "Удаление учётной записи"],
  "delete.text": ["Dein Konto, deine Statistik je Spiel und alle deine Anmeldungen werden endgültig gelöscht. Das lässt sich nicht rückgängig machen. Laufende Spiele verlässt du dabei.", "Your account, your statistics per game and all your sign-ins will be deleted permanently. This cannot be undone. You will leave any running games.", "Ваша учётная запись, статистика по играм и все входы будут удалены безвозвратно. Это нельзя отменить. Вы покинете текущие игры."],
  "delete.confirm": ["Konto endgültig löschen", "Delete account permanently", "Удалить учётную запись безвозвратно"],
  "delete.done": ["Dein Konto wurde gelöscht.", "Your account has been deleted.", "Ваша учётная запись удалена."],
  "footer.consent": ["Datenschutz-Einstellungen", "Privacy settings", "Настройки конфиденциальности"],
  "footer.note": ["Rechtstexte liegen auf Deutsch vor.", "The legal texts are available in German only.", "Правовые тексты доступны только на немецком языке."],
  "consent.title": ["Datenschutz-Einstellungen", "Privacy settings", "Настройки конфиденциальности"],
  "consent.text": [
    "Ich möchte optionale Dienste nur mit deiner Einwilligung laden. Ohne Einwilligung werden sie nicht geladen. Du kannst deine Auswahl jederzeit unten im Footer ändern. Mehr dazu in der",
    "I only load optional services with your consent. Without consent they are not loaded. You can change your choice at any time in the footer. More in the",
    "Необязательные сервисы загружаются только с вашего согласия. Без согласия они не загружаются. Выбор можно изменить в любое время внизу страницы. Подробнее:"
  ],
  "consent.none": [
    "Aktuell setze ich keine optionalen Dienste ein – kein Tracking, keine Analyse, keine Werbung, keine Inhalte von fremden Servern. Es gibt daher nichts, wofür ich deine Einwilligung brauche. Mehr dazu in der",
    "I currently use no optional services – no tracking, no analytics, no advertising, no content from third-party servers. There is nothing that needs your consent. More in the",
    "Сейчас мы не используем необязательные сервисы – ни отслеживания, ни аналитики, ни рекламы, ни содержимого со сторонних серверов. Согласие не требуется. Подробнее:"
  ],
  "consent.privacyLink": ["Datenschutzerklärung", "privacy policy (German)", "политике конфиденциальности (на немецком)"],
  "consent.rejectAll": ["Alle ablehnen", "Reject all", "Отклонить всё"],
  "consent.acceptAll": ["Alle akzeptieren", "Accept all", "Принять всё"],
  "consent.settings": ["Einstellungen", "Settings", "Настройки"],
  "consent.save": ["Auswahl speichern", "Save selection", "Сохранить выбор"],
  "consent.close": ["Schließen", "Close", "Закрыть"],
  "a11y.skip": ["Zum Inhalt springen", "Skip to content", "Перейти к содержимому"],
  "a11y.close": ["Schließen", "Close", "Закрыть"],
  "a11y.lang": ["Sprache wählen", "Choose language", "Выбор языка"],
  "a11y.cardOf": ["{rank} {suit}", "{rank} of {suit}", "{rank} {suit}"],
  "a11y.hand": ["Deine Handkarten", "Your hand", "Ваши карты"],
  "a11y.tablesList": ["Liste der Spieltische", "List of game tables", "Список игровых столов"],
  "auth.privacy": [
    "Hinweise zur Verarbeitung deiner Daten findest du in der <a href=\"legal/datenschutz.html\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a>. Bitte verwende ein Pseudonym als Spielernamen.",
    "Information on how your data is processed is in the <a href=\"legal/datenschutz.html\" target=\"_blank\" rel=\"noopener\">privacy policy</a> (German). Please use a pseudonym as your player name.",
    "Сведения об обработке ваших данных – в <a href=\"legal/datenschutz.html\" target=\"_blank\" rel=\"noopener\">политике конфиденциальности</a> (на немецком). Пожалуйста, используйте псевдоним."
  ],

  // ---------- Kartenfarben ----------
  "suit.spades": ["Pik", "Spades", "Пики"],
  "suit.hearts": ["Herz", "Hearts", "Червы"],
  "suit.clubs": ["Kreuz", "Clubs", "Трефы"],
  "suit.diamonds": ["Karo", "Diamonds", "Бубны"],

  // ---------- Preferans ----------
  "game.preferans": ["Preferans (klassisch, zu dritt oder zu viert)", "Preferans (classic, three or four players)", "Преферанс (классика, втроём или вчетвером)"],
  "create.preferans.hint": ["Preferans wird zu dritt oder zu viert gespielt (bei vier setzt der Geber aus; bis alle 17 Punkte Pulka haben, mit Hilfe, Misere, Whist, Raspasovka). Freie Plätze werden beim Start mit Bots gefüllt.", "Preferans is played by three or four (the dealer sits out with four; pool of 17 points for everyone, with help, misère, whist, raspasovka). Empty seats are filled with bots at the start.", "Преферанс играют втроём или вчетвером (при четырёх сдающий пропускает; пуля до 17 у каждого, с помощью, мизер, вист, распасовка). Свободные места при старте займут боты."],
  "variant.preferans": ["Preferans (zu dritt oder viert)", "Preferans (three or four players)", "Преферанс (втроём или вчетвером)"],
  "variant.preferans.short": ["Preferans · klassisch", "Preferans · classic", "Преферанс · классика"],
  "quick.preferans.title": ["Preferans", "Preferans", "Преферанс"],
  "quick.preferans.desc": ["Russisches Kartenspiel mit 32 Karten für drei oder vier: Reizen, Prikup, Whist, Misere und Raspasovka. Gespielt wird bis zur Pulka.", "Russian card game for three or four with 32 cards: bidding, talon, whist, misère and raspasovka. Played to a full pool.", "Русская карточная игра на 32 карты для троих или четверых: торговля, прикуп, вист, мизер и распасовка. Играют до закрытия пули."],
  "pref.misere": ["Misere", "Misère", "Мизер"],
  "pref.nt": ["NT", "NT", "БК"],
  "pref.price": ["Preis {n}", "Price {n}", "Цена {n}"],
  "pref.bidsAria": ["Gebote", "Bids", "Заказы"],
  "pref.contractAria": ["Spiel wählen", "Choose contract", "Выбор игры"],
  "pref.board.aria": ["Punktetafel", "Score sheet", "Таблица счёта"],
  "pref.handOver": ["Die Hand ist beendet.", "The hand is over.", "Раздача окончена."],
  "pref.btn.nextHand": ["Nächste Hand", "Next hand", "Следующая раздача"],
  "pref.round": ["Runde {n}", "Hand {n}", "Раздача {n}"],
  "pref.target": ["Pulka {a}/{b}", "Pool {a}/{b}", "Пуля {a}/{b}"],
  "pref.rasp": ["Raspasovka ×{n}", "Raspasovka ×{n}", "Распасовка ×{n}"],
  "pref.pool": ["Pulka", "Pool", "Пуля"],
  "pref.mountain": ["Berg", "Mountain", "Гора"],
  "pref.whist": ["Whists", "Whists", "Висты"],
  "pref.tricks": ["Stiche", "Tricks", "Взятки"],
  "settings.sheet": ["Pulka-Blatt", "Score sheet", "Бланк пули"],
  "sheet.classic": ["Klassisch", "Classic", "Классический"],
  "sheet.modern": ["Modern", "Modern", "Современный"],
  "pref.sheet.title": ["Pulka-Blatt", "Score sheet", "Пулька"],
  "pref.sheet.whistOn": ["Whists von {w} auf {d}", "{w}'s whists on {d}", "Висты {w} на {d}"],
  "pref.talon": ["Prikup", "Talon", "Прикуп"],
  "pref.bubble.pass": ["Pass", "Pass", "Пас"],
  "pref.bubble.whist": ["Whist", "Whist", "Вист"],
  "pile.first": ["Spielt zuerst", "Plays first", "Ходит первым"],
  "pref.auto.hint": ["Du hast gepasst – die Hand kann ohne dich gespielt werden.", "You passed – the hand can be played without you.", "Вы спасовали – раздачу можно сыграть без вас."],
  "pref.auto.instant": ["Sofort spielen", "Play instantly", "Сыграть мгновенно"],
  "pref.auto.watch": ["Zuschauen", "Watch", "Смотреть"],
  "pref.auto.instant.aria": ["Hand sofort zu Ende spielen lassen", "Play the rest of the hand instantly", "Мгновенно доиграть раздачу"],
  "pref.auto.watch.aria": ["Der Hand zuschauen, die Karten spielt die KI", "Watch the hand, the AI plays the cards", "Смотреть раздачу, карты играет компьютер"],
  "pref.auto.watching": ["Du schaust zu – die Karten spielt die KI für dich.", "You are watching – the AI plays your cards.", "Вы наблюдаете – ваши карты играет компьютер."],
  "pref.openHand": ["{name} (offen)", "{name} (open)", "{name} (открыто)"],
  "pref.role.dealer": ["Geber", "Dealer", "Сдающий"],
  "pref.role.dealer.short": ["G", "D", "С"],
  "pref.role.declarer": ["Spielführer", "Declarer", "Играющий"],
  "pref.role.whist": ["Whist", "Whist", "Вист"],
  "pref.role.pass": ["Pass", "Pass", "Пас"],
  "pref.role.passed": ["Gepasst", "Passed", "Пас"],
  "pref.role.defender": ["Verteidiger", "Defender", "Защитник"],
  "pref.bid.none": ["Noch kein Gebot", "No bid yet", "Заказов пока нет"],
  "pref.bid.current": ["Höchstes Gebot: {c} von {name}", "Highest bid: {c} by {name}", "Старший заказ: {c} – {name}"],
  "pref.bid.waiting": ["{name} ist am Zug", "{name} to act", "Ход: {name}"],
  "pref.bid.passed": ["gepasst: {names}", "passed: {names}", "спасовали: {names}"],
  "pref.discard.hint": ["Wirf 2 Karten ab (die neuen sind markiert) und wähle dein Spiel.", "Discard 2 cards (the new ones are marked) and choose your contract.", "Сбросьте 2 карты (новые подсвечены) и выберите игру."],
  "pref.discard.wait": ["{name} nimmt den Prikup und wählt das Spiel.", "{name} takes the talon and chooses the contract.", "{name} берёт прикуп и выбирает игру."],
  "pref.whist.wait": ["{name} entscheidet über Whist.", "{name} decides on whist.", "{name} решает, вистовать ли."],
  "pref.line.contract": ["{name} spielt {c} (Preis {n})", "{name} plays {c} (price {n})", "{name} играет {c} (цена {n})"],
  "pref.line.required": ["Whist-Garantie: {n} Stiche", "Whist guarantee: {n} tricks", "Гарантия виста: {n} взяток"],
  "pref.line.open": ["offene Karten", "open cards", "игра в открытую"],
  "pref.line.misere": ["{name} spielt Misere: kein Stich erlaubt", "{name} plays misère: no tricks allowed", "{name} играет мизер: ни одной взятки"],
  "pref.line.rasp": ["Raspasovka ×{n}: möglichst wenige Stiche", "Raspasovka ×{n}: take as few tricks as possible", "Распасовка ×{n}: берите как можно меньше взяток"],
  "pref.trick.last": ["Letzter Stich: {name}", "Last trick: {name}", "Последняя взятка: {name}"],
  "pref.over": ["Die Partie ist beendet.", "The game is over.", "Партия окончена."],
  "pref.spectator": ["Du schaust zu.", "You are watching.", "Вы наблюдаете."],
  "pref.won": ["Du hast die Partie gewonnen!", "You won the game!", "Вы выиграли партию!"],
  "pref.lost": ["Die Partie ist beendet.", "The game is over.", "Партия окончена."],
  "pref.waitFor": ["{name} ist am Zug.", "{name} is playing.", "Ходит {name}."],
  "pref.yourBid": ["Du bist am Zug: Wähle ein höheres Gebot oder passe.", "Your turn: pick a higher bid or pass.", "Ваш ход: назовите заказ выше или пасуйте."],
  "pref.yourBid.first": ["Du reizt zuerst: Wähle ein Gebot oder passe.", "You bid first: pick a bid or pass.", "Вы торгуетесь первым: назовите заказ или пасуйте."],
  "pref.yourDeclare": ["Prikup genommen: 2 Karten abwerfen und Spiel wählen.", "Talon taken: discard 2 cards and choose the contract.", "Прикуп взят: сбросьте 2 карты и выберите игру."],
  "pref.yourWhist": ["{name} spielt {c}. Sagst du Whist?", "{name} plays {c}. Do you whist?", "{name} играет {c}. Вистуете?"],
  "pref.yourPlay": ["Du bist am Zug: Spiele eine Karte.", "Your turn: play a card.", "Ваш ход: сыграйте карту."],
  "pref.discardCard": ["zum Abwerfen gewählt", "chosen to discard", "выбрана для сброса"],
  "pref.btn.passBid": ["Passen", "Pass", "Пас"],
  "pref.btn.whist": ["Whist", "Whist", "Вист"],
  "pref.btn.pass": ["Pass", "Pass", "Пас"],
  "pref.btn.modeOpen": ["Offen spielen", "Play open", "В открытую"],
  "pref.btn.modeClosed": ["Verdeckt spielen", "Play closed", "Втёмную"],
  "pref.btn.play": ["Ich spiele beide Hände", "I play both hands", "Играю"],
  "pref.btn.trust": ["Ich vertraue (Partner spielt)", "I trust (partner plays)", "Доверяю"],
  "pref.yourForced": ["Dieses Spiel wird offen gespielt: Spielst du die Karten beider Verteidiger oder vertraust du dem Partner?", "This game is played open: do you play the cards of both defenders or trust your partner?", "Игра идёт в открытую: вы играете картами с двух рук («Играю») или доверяете партнёру («Доверяю»)?"],
  "pref.forced.wait": ["{name} entscheidet: beide Hände spielen oder dem Partner vertrauen.", "{name} decides: play both hands or trust the partner.", "{name} решает: играть за обоих или доверить партнёру."],
  "pref.btn.half": ["Halbwist", "Half-whist", "Полвиста"],
  "pref.yourHalf": ["{name} sagt Halbwist. Gibst du den Whist zurück?", "{name} says half-whist. Do you return the whist?", "{name} говорит «полвиста». Вернуть вист?"],
  "pref.half.wait": ["{name} entscheidet, ob der Whist zurückgegeben wird.", "{name} decides whether to return the whist.", "{name} решает, вернуть ли вист."],
  "pref.btn.undo": ["Abwurf zurücknehmen", "Take back discard", "Вернуть"],
  "pref.sitsOut": ["setzt aus", "sits out", "пропускает"],
  "pref.role.dealerOut": ["Geber · setzt aus", "Dealer · sits out", "Сдающий · пропускает"],
  "pref.sitsOut.me": ["Du gibst in dieser Hand und setzt aus. Du schreibst nur Whists, wenn der Spielführer sein Spiel nicht schafft.", "You deal this hand and sit out. You only write whists if the declarer fails.", "Вы сдаёте и пропускаете раздачу. Вы пишете только висты, если играющий не добрал."],
  "pref.btn.propose": ["Vorschlagen …", "Propose …", "Предложить …"],
  "pref.btn.propDeclarer": ["Spielführer holt den Rest", "Declarer takes the rest", "Играющий берёт остальные"],
  "pref.btn.propDefenders": ["Verteidiger holen den Rest", "Defenders take the rest", "Защитники берут остальные"],
  "pref.btn.propBack": ["Zurück", "Back", "Назад"],
  "pref.btn.agree": ["Zustimmen", "Agree", "Согласен"],
  "pref.btn.refuse": ["Ablehnen", "Decline", "Отказ"],
  "pref.btn.propCancel": ["Vorschlag zurückziehen", "Withdraw proposal", "Отозвать предложение"],
  "pref.proposal.text.declarer": ["{name} schlägt vor: Der Spielführer holt alle restlichen Stiche.", "{name} proposes: the declarer takes all remaining tricks.", "{name} предлагает: играющий берёт все оставшиеся взятки."],
  "pref.proposal.text.defenders": ["{name} schlägt vor: Die Verteidiger holen alle restlichen Stiche.", "{name} proposes: the defenders take all remaining tricks.", "{name} предлагает: защитники берут все оставшиеся взятки."],
  "pref.proposal.wait": ["Dein Vorschlag wartet auf die Antworten der anderen.", "Your proposal is waiting for the others to answer.", "Ваше предложение ждёт ответа остальных."],
  "pref.btn.leave": ["Ohne 3 gehen", "Leave without 3", "Уйти без 3-х"],
  "pref.leave.confirm": ["Ohne 3 gehen? {n} Punkte gehen in deinen Berg.", "Leave without 3? {n} points go to your mountain.", "Уйти без трёх? Вам запишется {n} очков в гору."],
  "pref.lead": ["Prikup-Karte (gibt die Farbe vor)", "Talon card (sets the suit)", "Карта прикупа (задаёт масть)"],
  "pref.bubble.half": ["Halbwist", "Half-whist", "Полвиста"],
  "pref.summary.halfwhist": ["{name} spielt {c}: Halbwist von {w}, das Spiel gilt als gespielt.", "{name} plays {c}: half-whist by {w}, the game counts as played.", "{name} играет {c}: полвиста у {w}, игра считается сыгранной."],
  "pref.summary.left": ["{name} geht ohne 3 ({c}).", "{name} leaves without 3 ({c}).", "{name} уходит без трёх ({c})."],
  "pref.yourMode": ["Du whistest allein: Offen spielen (die Karten beider Verteidiger liegen auf dem Tisch, du spielst beide) oder verdeckt?", "You are the only whister: play open (both defenders' hands are on the table and you play both) or closed?", "Вы единственный вистующий: играть в открытую (карты обоих защитников на столе, вы ходите за обоих) или втёмную?"],
  "pref.mode.wait": ["{name} wählt: offen oder verdeckt spielen.", "{name} chooses: open or closed play.", "{name} выбирает: в открытую или втёмную."],
  "pref.yourPlayFor": ["Du bist am Zug: Spiele eine Karte aus der offenen Hand von {name}.", "Your turn: play a card from {name}'s open hand.", "Ваш ход: сыграйте карту из открытой руки {name}."],
  "pref.btn.declare": ["Ansagen: {c}", "Declare: {c}", "Объявить: {c}"],
  "pref.btn.pickDiscard": ["Wähle 2 Karten zum Abwerfen", "Pick 2 cards to discard", "Выберите 2 карты для сброса"],
  "pref.btn.pickContract": ["Wähle ein Spiel", "Choose a contract", "Выберите игру"],
  "pref.summary.title": ["Ergebnis Runde {n}", "Result of hand {n}", "Итог раздачи {n}"],
  "pref.summary.made": ["{name} erfüllt {c} mit {k} Stichen (nötig: {n}).", "{name} makes {c} with {k} tricks (needed: {n}).", "{name} выполняет {c}: {k} взяток (нужно {n})."],
  "pref.summary.failed": ["{name} verfehlt {c} mit {k} Stichen (nötig: {n}).", "{name} fails {c} with {k} tricks (needed: {n}).", "{name} не выполняет {c}: {k} взяток (нужно {n})."],
  "pref.summary.passed": ["Beide passen: {name} schreibt {n} Punkte in die Pulka.", "Both pass: {name} scores {n} points in the pool.", "Оба пасуют: {name} пишет в пулю {n}."],
  "pref.summary.misere.made": ["{name} gewinnt die Misere.", "{name} wins the misère.", "{name} выигрывает мизер."],
  "pref.summary.misere.failed": ["{name} verliert die Misere.", "{name} loses the misère.", "{name} проигрывает мизер."],
  "pref.summary.rasp": ["Raspasovka (×{n}): Stiche gehen in den Berg.", "Raspasovka (×{n}): tricks go to the mountain.", "Распасовка (×{n}): взятки идут в гору."],
  "pref.sheet.delta": ["In Klammern: Änderung der letzten Hand", "In brackets: change from the last hand", "В скобках: изменение за последнюю раздачу"],
  "pref.summary.tricks": ["Stiche", "Tricks", "Взятки"],
  "pref.summary.pool": ["Pulka", "Pool", "Пуля"],
  "pref.summary.mountain": ["Berg", "Mountain", "Гора"],
  "pref.summary.whist": ["Whists", "Whists", "Висты"],
  "pref.summary.total": ["Gesamt", "Total", "Итого"],
  "pref.summary.final": ["Endabrechnung (Pulka × 10 − Berg + Whists)", "Final settlement (pool × 10 − mountain + whists)", "Итоговый расчёт (пуля × 10 − гора + висты)"],
  "pref.summary.winner": ["Sieger: {names}", "Winner: {names}", "Победитель: {names}"]
};

// Anzeige der Kartenwerte (intern bleiben B, D, K, A)
const RANK_LABELS = {
  de: { B: "B", D: "D", K: "K", A: "A" },
  en: { B: "J", D: "Q", K: "K", A: "A" },
  ru: { B: "В", D: "Д", K: "К", A: "Т" },
};

// Servermeldungen nach Schlüssel: { "<schlüssel>": [en, ru] }, gefüllt von js/server_texts.js (I18n.addServerTexts)
const SERVER_TEXTS = {};

const I18n = {
  lang: "de",
  listeners: [],

  detect() {
    let saved = null;
    try { saved = localStorage.getItem("playdeck_lang"); } catch (e) {}
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "de").slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : "de";
  },

  has(key) {
    return Object.prototype.hasOwnProperty.call(S, key);
  },

  // Übersetzung mit {platzhaltern}
  t(key, vars) {
    const entry = S[key];
    let text = entry ? (entry[LANGS.indexOf(this.lang)] ?? entry[0]) : key;
    if (vars) text = text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return text;
  },

  suitName(suit) { return this.t("suit." + suit); },

  rankLabel(label) {
    return (RANK_LABELS[this.lang] && RANK_LABELS[this.lang][label]) || label;
  },

  // Zusätzliche UI-Texte für neue Spielmodule: { "<schlüssel>": [de, en, ru] }
  addTexts(map) { if (map && typeof map === "object") Object.assign(S, map); },

  // Servertexte nach Schlüssel: { "<schlüssel>": [en, ru] } (js/server_texts.js)
  addServerTexts(map) { Object.assign(SERVER_TEXTS, map); },

  // Servermeldung in die aktuelle Sprache übersetzen. Der Server schickt { k, p, de } (arch.md 4.7): Übersetzung über den Schlüssel,
  // deutsch und bei unbekanntem Schlüssel der Text de. Parameter "suit" ist ein Farbcode. Einfache Strings bleiben unverändert.
  server(text) {
    if (!text || typeof text !== "object" || typeof text.de !== "string") return text;
    const entry = SERVER_TEXTS[text.k];
    if (!entry || this.lang === "de") return text.de;
    const tpl = entry[this.lang === "en" ? 0 : 1];
    if (!tpl) return text.de;
    const p = text.p || {};
    return this.labelFix(tpl.replace(/\{(\w+)\}/g, (m, k) => (k in p ? (k === "suit" ? this.suitName(p[k]) : p[k]) : m)));
  },

  // Preferans: Gebote im Servertext ("6 NT", "Misere") in die Sprache übertragen
  labelFix(text) {
    if (this.lang === "ru") return text.replace(/(\d+) NT\b/g, "$1 БК").replace(/Misere/g, "Мизер");
    if (this.lang === "en") return text.replace(/Misere/g, "Misère");
    return text;
  },

  // Statische Texte im HTML übersetzen
  apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = this.t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = this.t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = this.t(el.dataset.i18nPh); });
    root.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = this.t(el.dataset.i18nTitle); });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", this.t(el.dataset.i18nAria)); });
    document.documentElement.lang = this.lang;
    document.querySelectorAll(".lang-btn").forEach(b => {
      const on = b.dataset.lang === this.lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  },

  onChange(cb) { this.listeners.push(cb); },

  setLang(lang) {
    if (!LANGS.includes(lang)) return;
    this.lang = lang;
    try { localStorage.setItem("playdeck_lang", lang); } catch (e) {}
    this.apply();
    this.listeners.forEach(cb => { try { cb(lang); } catch (e) { console.error(e); } });
  },

  init() {
    this.lang = this.detect();
    document.querySelectorAll(".lang-btn").forEach(b =>
      b.addEventListener("click", () => this.setLang(b.dataset.lang)));
    this.apply();
  }
};

window.I18n = I18n;
