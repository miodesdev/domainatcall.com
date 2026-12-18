// Regeln-Seite: Regeln aller Spiele werden hier hinterlegt (Deutsch, Englisch, Russisch).
// Neues Spiel = neuer Eintrag in RULES mit Texten für alle drei Sprachen.

const RULES = [
  {
    id: "general",
    text: {
      de: {
        title: "Zeit, Strafen & Punkte",
        tagline: "Gilt für alle Spiele auf PlayDeck.",
        variants: [],
        sections: [
          { h: "Zugzeit", html: `
            <ul>
              <li>Jeder Zug hat eine Zugzeit von <strong>15, 30, 60 oder 90 Sekunden</strong> (Standard: 30). Sie lässt sich nicht abschalten.</li>
              <li>Du wählst sie unter <strong>Allgemeine Einstellungen</strong>. Sie gilt nur für Tische, die du selbst eröffnest. An einem fremden Tisch gilt für alle die Zeit der Person, die ihn eröffnet hat – nicht deine eigene.</li>
              <li>Läuft die Zeit ab, zieht die KI für die Person am Zug.</li>
              <li>Nach <strong>5 automatischen Zügen in Folge</strong> zählt das als Verlassen des Spiels. Sobald du selbst ziehst, beginnt die Zählung neu.</li>
              <li>Bei Preferans läuft zwischen zwei Händen keine Uhr.</li>
            </ul>` },
          { h: "Strafen: Verlassen & Abmelden", html: `
            <ul>
              <li>Wer ein laufendes Spiel nach dem ersten Zug verlässt, bekommt <strong>−5 Strafpunkte</strong> (nur gegen Bots: <strong>−3</strong>) und keine Punkte für diese Partie. Das gilt auch nach 5 automatischen Zügen in Folge.</li>
              <li>Bei Konten gilt das auch fürs Abmelden. Danach gibt es keine Rückkehr in die Partie.</li>
              <li>Ein Bot übernimmt den Platz. Wer sich nicht abgemeldet hat, kann zurückkehren; die Strafe bleibt.</li>
              <li>Keine Strafe gibt es vor dem ersten Zug, wenn schon eine andere Person gegangen ist, wenn du in der Partie nicht mehr mitspielst (z. B. beim Durak ohne Karten) und wenn der Tisch nach 10 Minuten ohne Aktivität geschlossen wird.</li>
              <li>Pro Partie gibt es höchstens einmal Strafpunkte.</li>
            </ul>` },
          { h: "Punkte", html: `
            <p>Jede zu Ende gespielte Partie zählt für deine <strong>Wertung</strong>.</p>
            <ul>
              <li><strong>Durak</strong> (nach Platzierung): Sieg <strong>4</strong>, nicht verloren oder Remis <strong>2</strong>, Niederlage <strong>1</strong>. Beim Durak verliert, wer als Letzter Karten hält.</li>
              <li><strong>Scopa, Bura, Burkozel und Preferans</strong>: Du bekommst den <strong>Endstand der Partie</strong>, ob Sieg oder Niederlage. Beispiel: Bei 13:6 gibt es +13 bzw. +6, im Team für beide Partner. Ein Endstand von 0 oder im Minus zählt als Niederlage mit 1 Punkt.</li>
              <li><strong>Konten</strong>: 1 Extra-Punkt pro Tag für die Anmeldung.</li>
              <li>Nur gegen Bots (kein anderer Mensch am Tisch) werden Punkte und Strafen halbiert und aufgerundet: Sieg 2, nicht verloren 1, Niederlage 1; bei 13:6 sind es +7 bzw. +3.</li>
              <li>Deine Wertung kann unter 0 fallen. Gäste behalten sie für die Dauer ihrer Sitzung, Konten dauerhaft.</li>
            </ul>` }
        ]
      },
      en: {
        title: "Time, penalties & points",
        tagline: "Applies to every game on PlayDeck.",
        variants: [],
        sections: [
          { h: "Turn time", html: `
            <ul>
              <li>Every move has a turn time of <strong>15, 30, 60 or 90 seconds</strong> (default: 30). It cannot be switched off.</li>
              <li>You choose it under <strong>General settings</strong>. It only applies to tables you open yourself. At someone else's table, everyone gets the turn time of the player who opened it – not your own.</li>
              <li>When time runs out, the AI plays for the player to move.</li>
              <li>After <strong>5 automatic moves in a row</strong> this counts as leaving the game. As soon as you move yourself, the count starts again.</li>
              <li>In Preferans no clock runs between two hands.</li>
            </ul>` },
          { h: "Penalties: leaving & logging out", html: `
            <ul>
              <li>If you leave a running game after the first move you get <strong>−5 penalty points</strong> (<strong>−3</strong> against bots only) and no points for that game. The same applies after 5 automatic moves in a row.</li>
              <li>For accounts this also applies to logging out. After that you cannot return to the game.</li>
              <li>A bot takes over your seat. If you have not logged out you can return; the penalty stays.</li>
              <li>There is no penalty before the first move, if another person has already left, if you are no longer playing in that game (e.g. out of cards in Durak) or if the table is closed after 10 minutes without activity.</li>
              <li>You get penalty points at most once per game.</li>
            </ul>` },
          { h: "Points", html: `
            <p>Every finished game counts towards your <strong>score</strong>.</p>
            <ul>
              <li><strong>Durak</strong> (by placing): win <strong>4</strong>, not lost or draw <strong>2</strong>, loss <strong>1</strong>. In Durak the last player holding cards loses.</li>
              <li><strong>Scopa, Bura, Burkozel and Preferans</strong>: you get the <strong>final score of the game</strong>, win or lose. Example: at 13:6 you get +13 or +6, in teams both partners. A final score of 0 or below counts as a loss worth 1 point.</li>
              <li><strong>Accounts</strong>: 1 extra point per day for logging in.</li>
              <li>Against bots only (no other person at the table), points and penalties are halved and rounded up: win 2, not lost 1, loss 1; at 13:6 it is +7 or +3.</li>
              <li>Your score can drop below 0. Guests keep it for their session, accounts permanently.</li>
            </ul>` }
        ]
      },
      ru: {
        title: "Время, штрафы и очки",
        tagline: "Действует во всех играх на PlayDeck.",
        variants: [],
        sections: [
          { h: "Время на ход", html: `
            <ul>
              <li>На каждый ход даётся <strong>15, 30, 60 или 90 секунд</strong> (по умолчанию 30). Отключить ограничение нельзя.</li>
              <li>Время выбирается в <strong>общих настройках</strong>. Оно действует только для столов, которые вы создаёте сами. За чужим столом у всех время того, кто его создал, а не ваше.</li>
              <li>Когда время истекает, за игрока ходит ИИ.</li>
              <li>После <strong>5 автоматических ходов подряд</strong> это считается выходом из игры. Как только вы сходите сами, отсчёт начинается заново.</li>
              <li>В преферансе между раздачами часы не идут.</li>
            </ul>` },
          { h: "Штрафы: выход из игры и из аккаунта", html: `
            <ul>
              <li>Кто покидает идущую игру после первого хода, получает <strong>−5 штрафных очков</strong> (только против ботов <strong>−3</strong>) и не получает очков за эту партию. То же после 5 автоматических ходов подряд.</li>
              <li>Для аккаунтов это действует и при выходе из аккаунта. После этого вернуться в партию нельзя.</li>
              <li>Место занимает бот. Если вы не выходили из аккаунта, можно вернуться; штраф остаётся.</li>
              <li>Штрафа нет до первого хода, если другой игрок уже ушёл, если вы больше не участвуете в партии (например, в дураке без карт) и если стол закрыт после 10 минут без активности.</li>
              <li>За одну партию штраф начисляется не более одного раза.</li>
            </ul>` },
          { h: "Очки", html: `
            <p>Каждая доигранная партия идёт в ваш <strong>рейтинг</strong>.</p>
            <ul>
              <li><strong>Дурак</strong> (по месту): победа <strong>4</strong>, не проиграл или ничья <strong>2</strong>, поражение <strong>1</strong>. В дураке проигрывает тот, кто последним остаётся с картами.</li>
              <li><strong>Scopa, Bura, Burkozel и преферанс</strong>: вы получаете <strong>итоговый счёт партии</strong> и при победе, и при поражении. Пример: при 13:6 это +13 или +6, в команде – обоим партнёрам. Итог 0 или минус – поражение, за него 1 очко.</li>
              <li><strong>Аккаунты</strong>: 1 дополнительное очко в день за вход.</li>
              <li>Только против ботов (без других людей за столом) очки и штрафы делятся пополам с округлением вверх: победа 2, не проиграл 1, поражение 1; при 13:6 это +7 или +3.</li>
              <li>Ваш рейтинг может опуститься ниже 0. У гостей он хранится до конца сессии, у аккаунтов – постоянно.</li>
            </ul>` }
        ]
      }
    }
  },
  {
    id: "durak",
    text: {
      de: {
        title: "Durak",
        tagline: "Russischer Kartenklassiker für 2–4 Personen – wer am Ende Karten hält, ist der Narr.",
        variants: ["Klassisch (Auflegen)", "Mit Schieben"],
        sections: [
          { h: "Kartendeck & Ziel", html: `
            <p>Gespielt wird mit <strong>36 Karten</strong>: 6, 7, 8, 9, 10, B (Bube), D (Dame), K (König) und A (Ass) in ♠ Pik, ♣ Kreuz, ♦ Karo und ♥ Herz.</p>
            <p>Es gibt keinen einzelnen Gewinner, sondern genau einen Verlierer: den <strong>Narren</strong>. Das ist, wer als Letzter noch Karten auf der Hand hält. Alle anderen gewinnen, sobald sie ihre Karten los sind.</p>` },
          { h: "Spielbeginn", html: `
            <ul>
              <li>Jeder Spieler erhält <strong>6 Karten</strong>. Die nächste Karte wird offen unter den Stapel gelegt: ihre Farbe ist die <strong>Trumpffarbe</strong>.</li>
              <li>Es beginnt, wer den <strong>niedrigsten Trumpf</strong> auf der Hand hat (hat niemand einen Trumpf, entscheidet der Zufall).</li>
              <li>Gespielt wird im <strong>Uhrzeigersinn</strong>. Der Spieler links vom Angreifer verteidigt.</li>
            </ul>` },
          { h: "Angriff & Verteidigung", html: `
            <ul>
              <li>Der Angreifer legt eine beliebige Karte aus. Der Verteidiger muss sie mit einer <strong>höheren Karte derselben Farbe</strong> oder mit einem <strong>Trumpf</strong> schlagen. Ein Trumpf kann nur von einem höheren Trumpf geschlagen werden.</li>
              <li>Nach dem ersten Angriff dürfen <strong>alle Mitspieler außer dem Verteidiger</strong> weitere Karten nachlegen – aber nur mit einem <strong>Rang, der bereits auf dem Tisch liegt</strong> (angreifende und schlagende Karten zählen).</li>
              <li><strong>Vorrecht beim Nachlegen:</strong> Zuerst darf der Angreifer (wer ausgespielt hat) nachlegen, danach alle anderen. Die anderen sind dran, sobald er „Fertig“ sagt oder nichts mehr nachlegen kann.</li>
              <li>Pro Runde dürfen <strong>höchstens 6 Angriffskarten</strong> liegen, im <strong>allerersten Abwehrgang der Partie nur 5</strong>, und es dürfen nie mehr ungeschlagene Karten liegen, als der Verteidiger Handkarten hat.</li>
            </ul>` },
          { h: "Runde beenden", html: `
            <ul>
              <li><strong>Abgewehrt:</strong> Hat der Verteidiger alle Karten geschlagen und will niemand mehr nachlegen, wandern alle Karten auf den Ablagestapel. Der Verteidiger greift als Nächster an.</li>
              <li><strong>Aufnehmen:</strong> Kann oder will der Verteidiger nicht schlagen, sagt er „Ich nehme“. Die Angreifer dürfen noch Karten nachlegen, danach nimmt er alle Tischkarten auf. Er setzt aus – der nächste Spieler im Uhrzeigersinn greift an.</li>
              <li><strong>Nachziehen:</strong> Nach jeder Runde füllen alle Spieler ihre Hand auf 6 Karten auf, solange der Stapel reicht. Zuerst zieht der Spieler, der die Runde eröffnet hat, dann reihum im Uhrzeigersinn, <strong>der Verteidiger zuletzt</strong>. Die letzte Karte des Stapels ist der offen liegende Trumpf.</li>
            </ul>` },
          { h: "Variante „Mit Schieben“", html: `
            <p>Solange der Verteidiger noch <strong>keine Karte geschlagen</strong> hat, darf er einen Angriff weitergeben: Er legt eine Karte mit <strong>demselben Rang</strong> dazu, und der nächste Spieler im Uhrzeigersinn muss nun alle Karten schlagen. Das geht nur, wenn dieser Spieler mindestens so viele Handkarten hat, wie dann auf dem Tisch liegen.</p>` },
          { h: "Spielende", html: `
            <p>Wer keine Karten mehr hat, <em>und</em> der Stapel leer ist, scheidet als Gewinner aus. Das Spiel endet, wenn nur noch ein Spieler Karten hält – er ist der <strong>Narr</strong>. Werden die letzten Karten gleichzeitig abgelegt, endet das Spiel unentschieden.</p>` },
          { h: "Tipps zur Bedienung", html: `
            <ul>
              <li><strong>Angreifen:</strong> Karte in der Hand anklicken.</li>
              <li><strong>Schlagen:</strong> Handkarte anklicken – bei mehreren offenen Angriffen zuerst die Angriffskarte auf dem Tisch anwählen.</li>
              <li><strong>Schieben</strong> (nur bei der Variante „Mit Schieben“): Handkarte wählen, dann „Schieben“.</li>
              <li>Unter <strong>Allgemeine Einstellungen</strong> stellst du dein eigenes Tischdesign ein, unter <strong>Spieleinstellungen</strong> (Spielkachel bzw. Tisch) Kartendeck und Sortierung deiner Handkarten.</li>
            </ul>` }
        ]
      },

      en: {
        title: "Durak",
        tagline: "The Russian card classic for 2–4 players – whoever is left holding cards at the end is the fool.",
        variants: ["Classic (piling on)", "With passing on"],
        sections: [
          { h: "Deck & goal", html: `
            <p>The game uses <strong>36 cards</strong>: 6, 7, 8, 9, 10, J (jack), Q (queen), K (king) and A (ace) in ♠ spades, ♣ clubs, ♦ diamonds and ♥ hearts.</p>
            <p>There is no single winner, only exactly one loser: the <strong>fool</strong> (<em>durak</em>), the last player still holding cards. Everybody else wins as soon as they get rid of their cards.</p>` },
          { h: "Getting started", html: `
            <ul>
              <li>Every player is dealt <strong>6 cards</strong>. The next card is placed face up beneath the deck: its suit is the <strong>trump suit</strong>.</li>
              <li>The player holding the <strong>lowest trump</strong> begins (if nobody has a trump, chance decides).</li>
              <li>Play goes <strong>clockwise</strong>. The player to the left of the attacker defends.</li>
            </ul>` },
          { h: "Attack & defence", html: `
            <ul>
              <li>The attacker plays any card. The defender must beat it with a <strong>higher card of the same suit</strong> or with a <strong>trump</strong>. A trump can only be beaten by a higher trump.</li>
              <li>After the first attack, <strong>all other players except the defender</strong> may add cards – but only of a <strong>rank already on the table</strong> (attacking and defending cards both count).</li>
              <li><strong>Right of first addition:</strong> The attacker (who led the round) may add cards first, then all the others. The others are up as soon as he says “Done” or cannot add anything more.</li>
              <li>At most <strong>6 attacking cards</strong> may be played per round, but only <strong>5 in the very first round of the game</strong>, and there may never be more unbeaten cards than the defender has cards in hand.</li>
            </ul>` },
          { h: "Ending a round", html: `
            <ul>
              <li><strong>Defended:</strong> If the defender has beaten every card and nobody wants to add more, all cards go to the discard pile. The defender attacks next.</li>
              <li><strong>Picking up:</strong> If the defender cannot or does not want to beat the cards, they say “I'll take them”. The attackers may still add cards, then the defender picks up everything on the table. They skip a turn – the next player clockwise attacks.</li>
              <li><strong>Drawing:</strong> After each round, all players refill their hands to 6 cards as long as the deck lasts. The player who opened the round draws first, then clockwise, <strong>the defender last</strong>. The last card of the deck is the face-up trump.</li>
            </ul>` },
          { h: "“With passing on” variant", html: `
            <p>As long as the defender has <strong>not yet beaten a card</strong>, they may pass the attack on: they add a card of the <strong>same rank</strong>, and the next player clockwise must now beat all the cards. This is only possible if that player has at least as many cards in hand as will then lie on the table.</p>` },
          { h: "End of the game", html: `
            <p>Whoever has no cards left <em>and</em> the deck is empty drops out as a winner. The game ends when only one player still holds cards – that player is the <strong>fool</strong>. If the last cards are played at the same time, the game is a draw.</p>` },
          { h: "How to play", html: `
            <ul>
              <li><strong>Attacking:</strong> click a card in your hand.</li>
              <li><strong>Beating a card:</strong> click a card in your hand – with several open attacks, first select the attacking card on the table.</li>
              <li><strong>Passing on</strong> (only in the “With passing on” variant): choose a card from your hand, then “Pass on”.</li>
              <li>Under <strong>General settings</strong> you choose your own table design; under <strong>Game settings</strong> (game tile or table) you choose the card deck and how your hand is sorted.</li>
            </ul>` }
        ]
      },

      ru: {
        title: "Дурак",
        tagline: "Классическая русская карточная игра для 2–4 человек – кто остаётся с картами в руках, тот и дурак.",
        variants: ["Подкидной", "Переводной"],
        sections: [
          { h: "Колода и цель", html: `
            <p>Играют <strong>36 картами</strong>: 6, 7, 8, 9, 10, В (валет), Д (дама), К (король) и Т (туз) мастей ♠ пики, ♣ трефы, ♦ бубны и ♥ червы.</p>
            <p>Победителя в привычном смысле нет – есть ровно один проигравший: <strong>дурак</strong>. Это тот, кто последним остаётся с картами в руках. Все остальные побеждают, как только избавятся от своих карт.</p>` },
          { h: "Начало игры", html: `
            <ul>
              <li>Каждому игроку раздаётся <strong>6 карт</strong>. Следующая карта кладётся открытой под колоду: её масть – <strong>козырь</strong>.</li>
              <li>Ходит первым тот, у кого <strong>самый младший козырь</strong> (если козырей ни у кого нет, решает жребий).</li>
              <li>Играют <strong>по часовой стрелке</strong>. Защищается игрок слева от атакующего.</li>
            </ul>` },
          { h: "Атака и защита", html: `
            <ul>
              <li>Атакующий выкладывает любую карту. Защищающийся должен побить её <strong>старшей картой той же масти</strong> или <strong>козырем</strong>. Козырь можно побить только более старшим козырем.</li>
              <li>После первой атаки <strong>все игроки, кроме защищающегося</strong>, могут подкидывать карты – но только <strong>тех достоинств, что уже лежат на столе</strong> (считаются и атакующие, и бьющие карты).</li>
              <li><strong>Право первого подкидывания:</strong> сначала подкидывает атакующий (тот, кто ходил), потом все остальные. Остальные могут подкидывать, когда он скажет «Бито» или ему больше нечего подкинуть.</li>
              <li>За один раунд на столе может быть <strong>не больше 6 атакующих карт</strong>, а в <strong>первом отбое партии – не больше 5</strong>, и небитых карт не должно быть больше, чем карт в руке у защищающегося.</li>
            </ul>` },
          { h: "Окончание раунда", html: `
            <ul>
              <li><strong>Бито:</strong> если защищающийся побил все карты и никто больше не хочет подкидывать, все карты уходят в отбой. Следующим атакует защищавшийся.</li>
              <li><strong>Взять:</strong> если защищающийся не может или не хочет бить, он говорит «Беру». Атакующие могут ещё подкинуть карты, после чего он забирает всё со стола. Он пропускает ход – атакует следующий игрок по часовой стрелке.</li>
              <li><strong>Добор:</strong> после каждого раунда игроки добирают карты до 6, пока хватает колоды. Первым берёт тот, кто начинал раунд, затем по часовой стрелке, <strong>защищающийся – последним</strong>. Последняя карта колоды – открытый козырь.</li>
            </ul>` },
          { h: "Вариант «Переводной»", html: `
            <p>Пока защищающийся <strong>ещё не побил ни одной карты</strong>, он может перевести атаку: он добавляет карту <strong>того же достоинства</strong>, и теперь следующий игрок по часовой стрелке должен бить все карты. Это возможно, только если у этого игрока в руке не меньше карт, чем окажется на столе.</p>` },
          { h: "Конец игры", html: `
            <p>Кто остался без карт, <em>когда колода уже пуста</em>, выбывает как победитель. Игра заканчивается, когда карты остаются только у одного игрока – он <strong>дурак</strong>. Если последние карты сброшены одновременно, объявляется ничья.</p>` },
          { h: "Советы по управлению", html: `
            <ul>
              <li><strong>Атака:</strong> щёлкните по карте в руке.</li>
              <li><strong>Побить карту:</strong> щёлкните по карте в руке – если на столе несколько небитых карт, сначала выберите атакующую карту на столе.</li>
              <li><strong>Перевести</strong> (только в переводном): выберите карту в руке и нажмите «Перевести».</li>
              <li>В разделе <strong>Общие настройки</strong> вы выбираете своё оформление стола, а в разделе <strong>Настройки игры</strong> (плитка игры или стол) – колоду и сортировку карт в руке.</li>
            </ul>` }
        ]
      }
    }
  },
  {
    id: "scopa",
    text: {
      de: {
        title: "Scopa",
        tagline: "Italienischer Klassiker für 2–4 Personen: Karten vom Tisch wegnehmen, Punkte sammeln, als Erster 11 erreichen.",
        variants: ["Klassisch", "4 Personen: 2 gegen 2"],
        sections: [
          { h: "Deck & Ziel", html: `
            <p>Gespielt wird mit <strong>40 Karten</strong> (Spain Deck ohne 8 und 9) in vier Farben: Münzen (Oros), Becher (Copas), Schwerter (Espadas) und Stäbe (Bastos). Die Werte reichen von 1 bis 10. Die Bildkarten zählen: <strong>Fante (Bube) = 8, Cavallo (Reiter) = 9, Re (König) = 10</strong>. Im Spain Deck tragen sie die Nummern 10, 11 und 12.</p>
            <p>Ziel: Als Erste(r) bzw. als erstes Team mindestens <strong>11 Punkte</strong> erreichen. Bei Gleichstand ab 11 wird weitergespielt, bis eine Seite vorne liegt.</p>` },
          { h: "Spielbeginn", html: `
            <ul>
              <li>Jede Person erhält <strong>3 Karten</strong>, <strong>4 Karten</strong> liegen offen auf dem Tisch (bei 3 oder mehr Königen wird neu gegeben).</li>
              <li>Sind alle Handkarten gespielt, werden wieder je 3 Karten ausgeteilt, bis das Deck leer ist.</li>
              <li>Gespielt wird im Uhrzeigersinn. Bei 4 Personen spielen die Plätze 1+3 gegen 2+4.</li>
            </ul>` },
          { h: "Ein Zug", html: `
            <ul>
              <li>Du spielst <strong>eine</strong> Karte. Sie nimmt entweder Karten vom Tisch mit oder bleibt dort liegen.</li>
              <li><strong>Gleicher Wert:</strong> Liegt eine Karte mit demselben Wert auf dem Tisch, musst du genau diese nehmen. Eine Summe ist dann nicht erlaubt.</li>
              <li><strong>Summe:</strong> Gibt es keinen gleichen Wert, kannst du mehrere Karten nehmen, deren Werte zusammen den Wert deiner Karte ergeben (z. B. 7 nimmt 3 + 4).</li>
              <li>Was nehmbar ist, <strong>musst</strong> du nehmen. Nur wenn nichts passt, legst du die Karte ab.</li>
              <li><strong>Scopa:</strong> Räumst du den Tisch komplett leer, gibt es einen Punkt. Beim allerletzten Zug einer Runde zählt das nicht.</li>
              <li>Nach dem Ende der Runde bekommt, wer zuletzt genommen hat, die restlichen Tischkarten.</li>
            </ul>` },
          { h: "Punkte pro Runde", html: `
            <ul>
              <li><strong>Carte:</strong> die meisten Karten (1 Punkt).</li>
              <li><strong>Denari:</strong> die meisten Münzen (1 Punkt).</li>
              <li><strong>Settebello:</strong> die Münzen-7 (1 Punkt).</li>
              <li><strong>Primiera:</strong> die höchste Primiera-Summe (1 Punkt). Pro Farbe zählt die beste Karte: 7 = 21, 6 = 18, Ass = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, Bilder = 10. Man braucht alle vier Farben.</li>
              <li><strong>Scope:</strong> jede Scopa = 1 Punkt.</li>
              <li>Bei Gleichstand in einer Wertung gibt es keinen Punkt.</li>
            </ul>` },
          { h: "Steuerung", html: `
            <ul>
              <li>Wähle eine Handkarte. Wenn sie Karten nehmen kann, leuchten die nehmbaren Tischkarten auf.</li>
              <li>Gibt es mehrere Möglichkeiten, wähle sie per Klick auf die Tischkarten oder über die Knöpfe unter dem Tisch.</li>
              <li>Kann nichts genommen werden, legt der Knopf „Ablegen“ die Karte auf den Tisch.</li>
              <li>Alles ist auch per Tastatur bedienbar (Tab, Enter, Leertaste).</li>
            </ul>` }
        ]
      },
      en: {
        title: "Scopa",
        tagline: "Italian classic for 2–4 players: capture cards from the table, collect points, first to 11 wins.",
        variants: ["Classic", "4 players: 2 vs 2"],
        sections: [
          { h: "Deck & goal", html: `
            <p>Played with <strong>40 cards</strong> (the Spanish deck without 8s and 9s) in four suits: Coins (Oros), Cups (Copas), Swords (Espadas) and Clubs (Bastos). Values run from 1 to 10. Face cards count as <strong>Fante (Jack) = 8, Cavallo (Knight) = 9, Re (King) = 10</strong>. In the Spain deck they are numbered 10, 11 and 12.</p>
            <p>Goal: be the first player or team to reach <strong>11 points</strong>. If both sides are tied at 11 or more, play continues until one is ahead.</p>` },
          { h: "Start", html: `
            <ul>
              <li>Everyone gets <strong>3 cards</strong> and <strong>4 cards</strong> are placed face up on the table (redeal if there are 3 or more kings).</li>
              <li>When all hands are empty, 3 new cards are dealt to each player until the deck runs out.</li>
              <li>Play goes clockwise. With 4 players, seats 1+3 play against 2+4.</li>
            </ul>` },
          { h: "A turn", html: `
            <ul>
              <li>Play <strong>one</strong> card. It either captures cards from the table or stays there.</li>
              <li><strong>Same value:</strong> if a table card has the same value you must take exactly that card. A sum is not allowed then.</li>
              <li><strong>Sum:</strong> with no matching value you may take several cards whose values add up to your card (e.g. a 7 takes 3 + 4).</li>
              <li>If a capture is possible you <strong>must</strong> take. Only when nothing fits do you discard the card.</li>
              <li><strong>Scopa:</strong> clearing the whole table scores 1 point, except on the very last play of a round.</li>
              <li>At the end of the round, whoever captured last takes the remaining table cards.</li>
            </ul>` },
          { h: "Points per round", html: `
            <ul>
              <li><strong>Carte:</strong> most cards (1 point).</li>
              <li><strong>Denari:</strong> most coins (1 point).</li>
              <li><strong>Settebello:</strong> the 7 of coins (1 point).</li>
              <li><strong>Primiera:</strong> highest primiera total (1 point). Best card per suit: 7 = 21, 6 = 18, Ace = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, face cards = 10. You need all four suits.</li>
              <li><strong>Scope:</strong> each scopa = 1 point.</li>
              <li>A tie in a category scores nothing.</li>
            </ul>` },
          { h: "Controls", html: `
            <ul>
              <li>Select a card in your hand. If it can capture, the capturable table cards light up.</li>
              <li>If there are several options, click the table cards or use the buttons below the table.</li>
              <li>If nothing can be captured, the "Discard" button puts the card on the table.</li>
              <li>Everything also works with the keyboard (Tab, Enter, Space).</li>
            </ul>` }
        ]
      },
      ru: {
        title: "Скопа (Scopa)",
        tagline: "Итальянская классика для 2–4 игроков: забирайте карты со стола, набирайте очки, первым дойдите до 11.",
        variants: ["Классика", "4 игрока: 2 на 2"],
        sections: [
          { h: "Колода и цель", html: `
            <p>Играют <strong>40 картами</strong> (испанская колода без 8 и 9) четырёх мастей: монеты (Oros), кубки (Copas), мечи (Espadas), жезлы (Bastos). Значения от 1 до 10. Картинки: <strong>Фанте (валет) = 8, Кавалло (всадник) = 9, Ре (король) = 10</strong>. В испанской колоде они имеют номера 10, 11 и 12.</p>
            <p>Цель: первым (или первой командой) набрать <strong>11 очков</strong>. При равенстве на 11 и выше игра продолжается, пока кто-то не вырвется вперёд.</p>` },
          { h: "Начало", html: `
            <ul>
              <li>Каждый получает <strong>3 карты</strong>, <strong>4 карты</strong> кладутся на стол открыто (при 3 и более королях сдача повторяется).</li>
              <li>Когда карты на руках кончились, каждому раздают ещё по 3, пока не опустеет колода.</li>
              <li>Ходят по часовой стрелке. При 4 игроках места 1+3 играют против 2+4.</li>
            </ul>` },
          { h: "Ход", html: `
            <ul>
              <li>Вы играете <strong>одну</strong> карту. Она либо забирает карты со стола, либо остаётся лежать.</li>
              <li><strong>Одинаковое значение:</strong> если на столе есть карта того же значения, вы обязаны взять именно её. Суммой брать нельзя.</li>
              <li><strong>Сумма:</strong> если такой карты нет, можно взять несколько карт, значения которых в сумме равны вашей (например, 7 берёт 3 + 4).</li>
              <li>Если взять можно, вы <strong>обязаны</strong> взять. Только если ничего не подходит, карта сбрасывается.</li>
              <li><strong>Скопа:</strong> если вы забрали все карты со стола, это 1 очко, кроме самого последнего хода раунда.</li>
              <li>В конце раунда оставшиеся на столе карты получает тот, кто брал последним.</li>
            </ul>` },
          { h: "Очки за раунд", html: `
            <ul>
              <li><strong>Carte:</strong> больше всех карт (1 очко).</li>
              <li><strong>Denari:</strong> больше всех монет (1 очко).</li>
              <li><strong>Settebello:</strong> семёрка монет (1 очко).</li>
              <li><strong>Primiera:</strong> наибольшая сумма примьеры (1 очко). Лучшая карта каждой масти: 7 = 21, 6 = 18, туз = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, картинки = 10. Нужны все четыре масти.</li>
              <li><strong>Scope:</strong> каждая скопа = 1 очко.</li>
              <li>При равенстве по пункту очко никто не получает.</li>
            </ul>` },
          { h: "Управление", html: `
            <ul>
              <li>Выберите карту в руке. Если она может брать, подходящие карты на столе подсветятся.</li>
              <li>Если вариантов несколько, выберите их щелчком по картам на столе или кнопками под столом.</li>
              <li>Если взять нечего, кнопка «Сбросить» кладёт карту на стол.</li>
              <li>Всё работает и с клавиатуры (Tab, Enter, пробел).</li>
            </ul>` }
        ]
      }
    }
  }
  ,
  {
    id: "bura",
    text: {
      de: {
        title: "Bura",
        tagline: "Russisch-moldauisches Stichspiel mit 36 Karten für 2 Personen oder 4 im Team: Stiche gewinnen, mehr als 60 von 120 Augen holen, bis 12 Spielpunkte spielen.",
        variants: ["Zu zweit", "4 Personen: 2 gegen 2"],
        sections: [
          { h: "Deck & Ziel", html: `
            <p>Gespielt wird mit <strong>36 Karten</strong> (6 bis Ass, wie bei Durak). Augen: Ass <strong>11</strong>, Zehn <strong>10</strong>, König <strong>4</strong>, Dame <strong>3</strong>, Bube <strong>2</strong>, alle anderen 0 – zusammen 120. Zum Schlagen gilt die Reihenfolge <strong>A &gt; 10 &gt; K &gt; D &gt; B &gt; 9 &gt; 8 &gt; 7 &gt; 6</strong>.</p>
            <p>Ziel: Als Erste(r) bzw. als erstes Team <strong>12 Spielpunkte</strong> erreichen. Bei 4 Personen spielen die Plätze 1+3 gegen 2+4.</p>` },
          { h: "Spielbeginn", html: `
            <ul>
              <li>Jede Person erhält <strong>3 Karten</strong>. Die nächste Karte wird als <strong>Trumpf</strong> aufgedeckt und bleibt unten im Stapel liegen (sie wird als Letzte gezogen).</li>
              <li>Platz 1 spielt in der ersten Runde aus, danach wechselt das Ausspielen mit dem Geben.</li>
            </ul>` },
          { h: "Ein Stich", html: `
            <ul>
              <li>Wer ausspielt, legt <strong>1 bis 3 Karten derselben Farbe</strong> (Trumpf zählt als Farbe). Tippe die Karten an und drücke dann „Ausspielen“.</li>
              <li>Alle anderen legen <strong>genau so viele Karten</strong> – beliebige Karten, es gibt <strong>keinen Farb- oder Schlagzwang</strong>.</li>
              <li>Den Stich übernimmt, wer <strong>alle</strong> Karten des bisher besten Satzes schlägt: jede mit einer höheren Karte derselben Farbe oder mit einem Trumpf. Wer nicht alles schlägt, wirft seine Karten <strong>verdeckt</strong> ab: Die anderen sehen sie nicht, sie zählen aber für den Stichgewinner.</li>
              <li>Wer den Stich holt, bekommt alle Karten und spielt als Nächstes aus. Danach ziehen alle auf 3 Karten nach (die Gewinnerin zuerst), bis der Stapel leer ist.</li>
              <li>Es dürfen nie mehr Karten ausgespielt werden, als die anderen noch auf der Hand haben. Die Runde endet, wenn jemandem die Karten ausgehen.</li>
            </ul>` },
          { h: "Bura & Wertung", html: `
            <ul>
              <li><strong>Bura:</strong> Wer <strong>drei Trümpfe</strong> auf der Hand hat, gewinnt die Runde sofort und bekommt <strong>4 Spielpunkte</strong>.</li>
              <li>Sonst gewinnt, wer <strong>mehr als 60 Augen</strong> geholt hat. Hat die Gegenseite 31–60 Augen: <strong>1 Spielpunkt</strong>, 1–30 Augen: <strong>2</strong>, keine Augen: <strong>3</strong>.</li>
              <li>60 : 60 ist unentschieden – niemand erhält Spielpunkte, es geht mit einer neuen Runde weiter.</li>
              <li>Sonderhände wie „Moskva“ und „Molodka“ gibt es als Option, siehe unten.</li>
            </ul>` },
          { h: "Burkozel & Sonderkombinationen", html: `
            <p><strong>Burkozel</strong> (Буркозёл) ist die Variante von Bura mit <strong>4 Karten</strong> auf der Hand: Es dürfen bis zu 4 Karten einer Farbe ausgespielt werden, nachgezogen wird auf 4, und <strong>Bura</strong> sind 4 Trümpfe. Eine gewonnene Runde zählt <strong>2</strong> (Gegenseite 31–60 Augen), <strong>4</strong> (1–30 Augen) bzw. <strong>6</strong> Spielpunkte (keine Augen). Sonst gelten dieselben Regeln. Wähle die Spielart beim Schnellstart auf der Kachel oder beim Erstellen eines Tisches.</p>
            <p>Welche <strong>Sonderkombinationen</strong> an einem Tisch gelten, legt die Person fest, die den Tisch eröffnet (Spieleinstellungen). Sie wirken nur bei einer <strong>vollen Hand</strong> (zu Beginn eines Stichs, nach dem Nachziehen); die Karten werden für alle aufgedeckt. Außer der Bura geben alle das <strong>Recht, außer der Reihe auszuspielen</strong>. Rangfolge von stark nach schwach:</p>
            <ol>
              <li><strong>Bura:</strong> lauter Trümpfe – die Runde ist sofort gewonnen (4 Spielpunkte). Gilt immer.</li>
              <li><strong>4 Enden</strong> (nur Burkozel): vier Zehner oder vier Asse.</li>
              <li><strong>4 Stirnen</strong> (nur Burkozel): vier Karten mit mehr als 40 Augen, z. B. A A 10 10.</li>
              <li><strong>Moskva:</strong> lauter Asse auf der vollen Hand, darunter das Trumpf-Ass.</li>
              <li><strong>Kleine Moskva:</strong> lauter Sechsen auf der vollen Hand, darunter die Trumpf-Sechs.</li>
              <li><strong>Molodka:</strong> alle Karten der vollen Hand in derselben Farbe (kein Trumpf).</li>
            </ol>
            <p>Haben mehrere Personen eine Kombination, gewinnt die höhere; bei gleicher Kombination die Person mit der höchsten Karte (Trumpf zählt höher), bei völligem Gleichstand entscheidet das Los.</p>` },
          { h: "Bedienung", html: `
            <ul>
              <li>Karten antippen (nochmal antippen hebt die Auswahl auf), dann den Knopf unter dem Tisch drücken. Beim Ausspielen sind nur Karten derselben Farbe wählbar.</li>
              <li>Verdeckt abgeworfene Karten siehst du nur als Rückseite. Das Ergebnis des letzten Stichs bleibt in der Tischmitte sichtbar. Alles funktioniert auch mit der Tastatur (Tab, Enter, Leertaste).</li>
            </ul>` }
        ]
      },
      en: {
        title: "Bura",
        tagline: "Russian-Moldovan trick-taking game with 36 cards for 2 players, or 4 in teams: win tricks, take more than 60 of 120 card points, play to 12 game points.",
        variants: ["Two players", "4 players: 2 vs 2"],
        sections: [
          { h: "Deck & goal", html: `
            <p>Played with <strong>36 cards</strong> (6 to Ace, as in Durak). Card points: Ace <strong>11</strong>, Ten <strong>10</strong>, King <strong>4</strong>, Queen <strong>3</strong>, Jack <strong>2</strong>, all others 0 – 120 in total. Cards beat each other in the order <strong>A &gt; 10 &gt; K &gt; Q &gt; J &gt; 9 &gt; 8 &gt; 7 &gt; 6</strong>.</p>
            <p>Goal: be the first player or team to reach <strong>12 game points</strong>. With 4 players, seats 1+3 play against 2+4.</p>` },
          { h: "Start", html: `
            <ul>
              <li>Everyone gets <strong>3 cards</strong>. The next card is turned up as the <strong>trump</strong> and stays at the bottom of the stock (it is drawn last).</li>
              <li>Seat 1 leads in the first round; after that the lead rotates with the deal.</li>
            </ul>` },
          { h: "A trick", html: `
            <ul>
              <li>The leader plays <strong>1 to 3 cards of the same suit</strong> (trump counts as a suit). Tap the cards, then press “Lead”.</li>
              <li>Everyone else plays <strong>exactly as many cards</strong> – any cards; there is <strong>no obligation to follow suit or to beat</strong>.</li>
              <li>The trick goes to whoever beats <strong>all</strong> cards of the best set so far: each with a higher card of the same suit or with a trump. If you do not beat everything, your cards are discarded <strong>face down</strong>: the others cannot see them, but they still count for the trick winner.</li>
              <li>The trick winner takes all cards and leads next. Then everyone draws back up to 3 cards (the winner first) until the stock is empty.</li>
              <li>You may never lead more cards than the others still hold. The round ends when someone runs out of cards.</li>
            </ul>` },
          { h: "Bura & scoring", html: `
            <ul>
              <li><strong>Bura:</strong> holding <strong>three trumps</strong> wins the round at once for <strong>4 game points</strong>.</li>
              <li>Otherwise whoever took <strong>more than 60 card points</strong> wins. If the other side has 31–60: <strong>1 game point</strong>, 1–30: <strong>2</strong>, none: <strong>3</strong>.</li>
              <li>60 : 60 is a draw – nobody scores and a new round starts.</li>
              <li>Special hands such as “Moskva” and “Molodka” are available as an option, see below.</li>
            </ul>` },
          { h: "Burkozel & special combinations", html: `
            <p><strong>Burkozel</strong> (Буркозёл) is the Bura variant with <strong>4 cards</strong> in hand: you may lead up to 4 cards of one suit, everyone draws back up to 4, and <strong>Bura</strong> means 4 trumps. A won round scores <strong>2</strong> (other side has 31–60 card points), <strong>4</strong> (1–30) or <strong>6</strong> game points (none). Everything else is the same. Pick the mode on the quick-start tile or when creating a table.</p>
            <p>Which <strong>special combinations</strong> apply at a table is decided by the person who opens it (Game settings). They only count for a <strong>full hand</strong> (at the start of a trick, after drawing); the cards are shown to everyone. Except for Bura, each gives the <strong>right to lead out of turn</strong>. Ranking from strongest to weakest:</p>
            <ol>
              <li><strong>Bura:</strong> only trumps – the round is won at once (4 game points). Always active.</li>
              <li><strong>4 Ends</strong> (Burkozel only): four tens or four aces.</li>
              <li><strong>4 Foreheads</strong> (Burkozel only): four cards worth more than 40 card points, e.g. A A 10 10.</li>
              <li><strong>Moscow:</strong> only aces in a full hand, including the trump ace.</li>
              <li><strong>Small Moscow:</strong> only sixes in a full hand, including the trump six.</li>
              <li><strong>Molodka:</strong> all cards of a full hand in the same suit (not trump).</li>
            </ol>
            <p>If several people hold a combination the higher one counts; for the same combination, whoever holds the highest card (trump counts higher); if still tied, a lot is drawn.</p>` },
          { h: "Controls", html: `
            <ul>
              <li>Tap cards (tap again to deselect), then press the button below the table. When leading, only cards of one suit can be chosen.</li>
              <li>Face-down cards show only their back. The result of the last trick stays visible in the middle of the table. Everything also works with the keyboard (Tab, Enter, Space).</li>
            </ul>` }
        ]
      },
      ru: {
        title: "Бура",
        tagline: "Русско-молдавская игра со взятками на 36 картах для двух игроков или четырёх (командами): брать взятки, набрать больше 60 из 120 очков, играть до 12 игровых очков.",
        variants: ["Вдвоём", "4 игрока: 2 на 2"],
        sections: [
          { h: "Колода и цель", html: `
            <p>Играют <strong>36 картами</strong> (от шестёрки до туза, как в дураке). Очки: туз <strong>11</strong>, десятка <strong>10</strong>, король <strong>4</strong>, дама <strong>3</strong>, валет <strong>2</strong>, остальные 0 – всего 120. Старшинство: <strong>Т &gt; 10 &gt; К &gt; Д &gt; В &gt; 9 &gt; 8 &gt; 7 &gt; 6</strong>.</p>
            <p>Цель: первым (или первой командой) набрать <strong>12 игровых очков</strong>. Вчетвером места 1+3 играют против 2+4.</p>` },
          { h: "Начало", html: `
            <ul>
              <li>Каждому раздают <strong>по 3 карты</strong>. Следующая карта открывается как <strong>козырь</strong> и остаётся внизу колоды (её берут последней).</li>
              <li>В первом раунде заходит место 1, дальше заход переходит вместе с раздачей.</li>
            </ul>` },
          { h: "Взятка", html: `
            <ul>
              <li>Заходящий кладёт <strong>от 1 до 3 карт одной масти</strong> (козырь считается мастью). Выберите карты и нажмите «Заход».</li>
              <li>Остальные кладут <strong>столько же карт</strong> – любых; <strong>ходить в масть и бить не обязательно</strong>.</li>
              <li>Взятку забирает тот, кто побил <strong>все</strong> карты лучшего набора: каждую старшей картой той же масти или козырем. Если побить не всё, карты сбрасываются <strong>в закрытую</strong>: остальные их не видят, но очки достаются взявшему взятку.</li>
              <li>Взявший берёт все карты и заходит следующим. Затем все добирают до 3 карт (сначала взявший), пока не кончится колода.</li>
              <li>Нельзя зайти большим числом карт, чем осталось у остальных. Раунд заканчивается, когда у кого-то кончаются карты.</li>
            </ul>` },
          { h: "Бура и подсчёт", html: `
            <ul>
              <li><strong>Бура:</strong> <strong>три козыря</strong> на руках – раунд выигран сразу, <strong>4 игровых очка</strong>.</li>
              <li>Иначе выигрывает тот, у кого <strong>больше 60 очков</strong>. Если у соперника 31–60 очков: <strong>1 игровое очко</strong>, 1–30: <strong>2</strong>, ни одного: <strong>3</strong>.</li>
              <li>60 : 60 – ничья, игровые очки не начисляются, начинается новый раунд.</li>
              <li>Особые руки вроде «москвы» и «молодки» включаются как опция, см. ниже.</li>
            </ul>` },
          { h: "Буркозёл и особые комбинации", html: `
            <p><strong>Буркозёл</strong> – вариант буры с <strong>4 картами</strong> на руках: заходить можно до 4 карт одной масти, добирают до 4, а <strong>бура</strong> – это 4 козыря. Выигранный раунд даёт <strong>2</strong> (у соперника 31–60 очков), <strong>4</strong> (1–30) или <strong>6</strong> игровых очков (ни одного). Остальные правила те же. Вариант выбирается на плитке быстрого старта или при создании стола.</p>
            <p>Какие <strong>особые комбинации</strong> действуют за столом, решает тот, кто открывает стол (Настройки игры). Они работают только на <strong>полной руке</strong> (в начале взятки, после добора); карты открываются для всех. Кроме буры, каждая даёт <strong>право зайти вне очереди</strong>. Старшинство от высшей к низшей:</p>
            <ol>
              <li><strong>Бура:</strong> одни козыри – раунд выигран сразу (4 игровых очка). Действует всегда.</li>
              <li><strong>4 конца</strong> (только буркозёл): четыре десятки или четыре туза.</li>
              <li><strong>4 лба</strong> (только буркозёл): четыре карты на сумму больше 40 очков, например Т Т 10 10.</li>
              <li><strong>Москва:</strong> одни тузы на полной руке, включая козырного.</li>
              <li><strong>Малая москва:</strong> одни шестёрки на полной руке, включая козырную.</li>
              <li><strong>Молодка:</strong> все карты полной руки одной масти (не козырной).</li>
            </ol>
            <p>Если комбинации у нескольких игроков, действует старшая; при одинаковой – у кого старшая карта (козырь старше); при полном равенстве решает жребий.</p>` },
          { h: "Управление", html: `
            <ul>
              <li>Нажимайте на карты (повторное нажатие снимает выбор), затем кнопку под столом. При заходе выбирать можно только карты одной масти.</li>
              <li>Закрытые карты видны только рубашкой. Итог последней взятки остаётся в центре стола. Всё работает и с клавиатуры (Tab, Enter, пробел).</li>
            </ul>` }
        ]
      }
    }
  }
  ,
  {
    id: "preferans",
    text: {
      de: {
        title: "Preferans",
        tagline: "Das russische Kartenspiel für drei mit 32 Karten: reizen, Prikup, Whist, Misere und Raspasovka – gespielt bis zur Pulka.",
        variants: ["Klassisch, zu dritt"],
        sections: [
          { h: "Deck & Ziel", html: `
            <p>32 Karten: 7, 8, 9, 10, B, D, K, A in vier Farben, <strong>drei Personen</strong>. Reihenfolge beim Stechen: <strong>A &gt; K &gt; D &gt; B &gt; 10 &gt; 9 &gt; 8 &gt; 7</strong>. Jede Person erhält <strong>10 Karten</strong>, 2 Karten bilden den <strong>Prikup</strong>.</p>
            <p>Gespielt wird bis zur eingestellten Pulka (Standard: bis <strong>alle</strong> 17 Punkte haben, ohne Hilfe; einstellbar: 17 bis 100 Punkte, Ende bei einer Person oder bei allen, mit oder ohne Hilfe). Mit Hilfe schreibt, wer seine Pulka voll hat, weitere Pulka-Punkte als <strong>Hilfe</strong> in die Pulka der Person mit der größten offenen Pulka (bei Gleichstand: links von ihm) und dafür 10 Whists je Punkt auf sie. Danach wird abgerechnet.` },
          { h: "Reizen (Торговля)", html: `
            <ul>
              <li>Die Person links vom Geber beginnt. Gebote steigen auf der Leiter <strong>6♠ 6♣ 6♦ 6♥ 6NT · 7♠ … 8NT · Misere · 9♠ … 10NT</strong> (NT = ohne Trumpf). Wer passt, scheidet aus.</li>
              <li>Preise: 6 = 2, 7 = 4, 8 = 6, 9 = 8, 10 = 10 und Misere = 10 Punkte.</li>
              <li>Wer <strong>direkt hinter einer Person sitzt, die gepasst hat</strong>, darf das höchste Gebot <strong>wiederholen</strong> (gleichziehen), sonst muss höher geboten werden. Nach einem anderen Gebot darf <strong>kein Misere</strong> mehr geboten werden.</li>
              <li>Wer zuletzt bleibt, wird <strong>Spielführer</strong>. Passen alle, wird <strong>Raspasovka</strong> gespielt.</li>
            </ul>` },
          { h: "Prikup, Ansage, Whist", html: `
            <ul>
              <li>Der Spielführer nimmt den Prikup (die beiden Karten liegen dabei für alle offen auf dem Tisch), <strong>wirft 2 Karten ab</strong> und sagt sein Spiel an (mindestens sein Gebot, gern höher). Auch bei <strong>Misere</strong> wird der Prikup genommen. Mit „Abwurf zurücknehmen“ kann er einmal neu abwerfen, solange noch niemand Whist oder Pass gesagt hat. Mit „Ohne 3 gehen“ gibt er vor der Ansage auf: Drei fehlende Stiche zum Preis seines Gebots gehen in den Berg.</li>
              <li>Die beiden anderen sagen nacheinander <strong>Whist</strong> oder <strong>Pass</strong>. Passen beide, schreibt der Spielführer den Preis in seine Pulka, ohne zu spielen. Hat die erste Person gepasst, darf die zweite bei 6 und 7 <strong>Halbwist</strong> sagen (6: 2 Stiche, 7: 1 Stich): Das Spiel gilt als gespielt, die erste Person kann den Whist aber noch zurückgeben. Sagt nur eine Person Whist, wählt sie zwischen <strong>verdecktem</strong> und <strong>offenem</strong> Spiel: Beim offenen Spiel liegen die Karten <strong>beider Verteidiger</strong> offen, und die whistende Person spielt auch die Karten der passenden Person. <strong>Misere und 10er-Spiel</strong> werden offen gespielt, beide müssen mitspielen: Die erste Person wählt „Ich spiele beide Hände“ oder „Ich vertraue“ (dann spielt der Partner beide Hände).</li>
            </ul>` },
          { h: "Das Spiel", html: `
            <ul>
              <li>10 Stiche. Die <strong>Vorhand</strong> (links vom Geber) spielt zuerst aus, danach spielt aus, wer den Stich holte. Bei offenem Spiel liegen die Verteidiger-Hände sichtbar, sobald der Spielführer ausgespielt hat (spielt zuerst eine Verteidigerin aus, sofort).</li>
              <li><strong>Zu viert</strong> setzt die Geberin oder der Geber in jeder Hand aus, es spielen die drei Personen links davon. Die Geberin/der Geber schreibt Whists (Zuschlag), wenn der Spielführer sein Spiel oder eine Misere nicht schafft, und kann bei Halbwist nach einem Pass der ersten Person den Whist zurückgeben. In der Raspasovka gehört die aufgedeckte Prikup-Karte der Geberin/dem Geber: Gewinnt sie den Stich, geht er in ihren/seinen Berg.</li>
              <li><strong>Vorschlagen:</strong> Zwischen zwei Stichen kann jede Person vorschlagen, die Hand zu beenden (Spielführer oder Verteidiger holen den Rest). Alle anderen müssen zustimmen; Bots stimmen nur zu, wenn es für sie sicher nicht schlechter ist.</li>
              <li><strong>Farbzwang</strong>; wer die Farbe nicht hat, muss <strong>trumpfen</strong>, falls es einen Trumpf gibt und er einen hat. Schlagzwang gibt es nicht.</li>
              <li>Der Spielführer braucht so viele Stiche wie die Stufe seines Spiels (bei Misere: keinen Stich).</li>
            </ul>` },
          { h: "Wertung", html: `
            <ul>
              <li><strong>Pulka:</strong> Spiel erfüllt: der Preis in die Pulka. <strong>Berg:</strong> Spiel verfehlt: für jeden fehlenden Stich der Preis in den Berg (Misere: 10 je Stich).</li>
              <li><strong>Whists:</strong> Jede whistende Person schreibt den Preis je eigenem Stich (sagt nur eine Person Whist, zählen auch die Stiche der passenden Person) Fehlen dem Spielführer Stiche, schreiben beide Verteidiger (auch die passende Person) zusätzlich den Preis je fehlendem Stich. Bei verlorenem Misere schreibt jede whistende Person 10 je Stich des Spielführers.</li>
              <li><strong>Whist-Garantie:</strong> Die Verteidiger müssen zusammen mindestens <strong>4 Stiche (bei 6), 2 (bei 7), 1 (bei 8), 1 (bei 9), 0 (bei 10)</strong> holen. Fehlen welche, schreibt sich die whistende Person den Preis je fehlendem Stich in den Berg. Bei zwei Whistern haftet jede Person nur für ihre eigenen fehlenden Stiche gegenüber der halben Pflicht (bei Pflicht 1 die zweite whistende Person).</li>
              <li><strong>Raspasovka:</strong> kein Trumpf. Die beiden Prikup-Karten werden nacheinander aufgedeckt und geben nur die Farbe der ersten zwei Stiche vor; den Stich holt die höchste Karte dieser Farbe aus den Spielerhänden (hat niemand die Farbe, die erste spielende Person). Die ersten drei Stiche spielt immer die Vorhand aus, danach, wer den letzten Stich holte. Jeder Stich geht in den Berg der Person, die ihn holt: 1 Punkt, bei der nächsten Raspasovka in Folge 2, dann 3. Wer keinen Stich nimmt, schreibt sich einen Punkt (mit demselben Faktor) in die Pulka. Die Folge endet erst durch ein erfülltes Spiel ab dem 7er (Misere zählt dazu).</li>
              <li><strong>Endabrechnung:</strong> Pulkabilanz (je Paar 10 × Pulka-Unterschied ÷ Spielerzahl, auf ganze Whists gerundet) + Bergbilanz + eigene Whists gegen die anderen − Whists der anderen gegen dich. <strong>Bergbilanz:</strong> Zuerst wird der kleinste Berg von allen Bergen abgezogen (Amnestie). Den Rest schreibt jede Person als (Rest × 10 ÷ Spielerzahl) Whists, auf ganze Whists gerundet, auf jede andere Person; die Bilanz ist erhaltene minus abgegebene Whists. Wer das höchste Ergebnis hat, gewinnt.</li>
            </ul>` },
          { h: "Tipps zur Bedienung", html: `
            <ul>
              <li><strong>Reizen:</strong> Gebot in der Leiter anklicken oder „Passen“.</li>
              <li><strong>Prikup:</strong> Genau 2 Handkarten zum Abwerfen antippen (die neuen sind markiert), Spiel in der Leiter wählen (bei Misere entfällt die Wahl), dann „Ansagen“.</li>
              <li><strong>Spielen:</strong> Karte anklicken. Nicht spielbare Karten sind abgedunkelt.</li>
            </ul>` }
        ]
      },

      en: {
        title: "Preferans",
        tagline: "The Russian card game for three with 32 cards: bidding, talon, whist, misère and raspasovka – played to a full pool.",
        variants: ["Classic, three players"],
        sections: [
          { h: "Deck & goal", html: `
            <p>32 cards: 7, 8, 9, 10, J, Q, K, A in four suits, <strong>three players</strong>. Trick order: <strong>A &gt; K &gt; Q &gt; J &gt; 10 &gt; 9 &gt; 8 &gt; 7</strong>. Everyone gets <strong>10 cards</strong>; 2 cards form the <strong>talon</strong>.</p>
            <p>The game runs to the set pool (default: until <strong>everyone</strong> has 17 points, without help; adjustable: 17 to 100 points, ending when one player or everyone reaches it, with or without help). With help, whoever has a full pool writes further pool points as <strong>help</strong> into the pool of the player with the largest open pool (on a tie: to their left) and writes 10 whists per point on them.` },
          { h: "Bidding", html: `
            <ul>
              <li>The player left of the dealer starts. Bids climb the ladder <strong>6♠ 6♣ 6♦ 6♥ 6NT · 7♠ … 8NT · Misère · 9♠ … 10NT</strong> (NT = no trump). Whoever passes is out.</li>
              <li>Prices: 6 = 2, 7 = 4, 8 = 6, 9 = 8, 10 = 10 and misère = 10 points.</li>
              <li>Whoever sits <strong>directly after a player who has passed</strong> may <strong>repeat</strong> (match) the highest bid; otherwise the bid must be higher. After any other bid, <strong>misère</strong> can no longer be bid.</li>
              <li>The last player left is the <strong>declarer</strong>. If everybody passes, <strong>raspasovka</strong> is played.</li>
            </ul>` },
          { h: "Talon, contract, whist", html: `
            <ul>
              <li>The declarer takes the talon (both cards are shown face up to everyone), <strong>discards 2 cards</strong> and names the contract (at least the bid, higher is allowed). The talon is also taken after a <strong>misère</strong> bid. “Take back discard” allows one new discard as long as nobody has said whist or pass. “Leave without 3” gives up before declaring: three missing tricks at the price of the bid go to the mountain.</li>
              <li>The other two say <strong>whist</strong> or <strong>pass</strong> in turn. If both pass, the declarer scores the price in the pool without playing. If the first has passed, the second may say <strong>half-whist</strong> at 6 and 7 (6: 2 tricks, 7: 1 trick): the game counts as played, but the first player may still return the whist. If only one says whist, that person chooses between <strong>closed</strong> and <strong>open</strong> play: in open play the hands of <strong>both defenders</strong> are visible and the whisting player also plays the passing player's cards. <strong>Misère and ten-trick games</strong> are played open and both must play: the first defender chooses “I play both hands” or “I trust” (then the partner plays both hands).</li>
            </ul>` },
          { h: "Play", html: `
            <ul>
              <li>10 tricks. The <strong>forehand</strong> (left of the dealer) leads first, then whoever won the last trick. In open play the defenders' hands become visible once the declarer has led (at once if a defender leads first).</li>
              <li><strong>With four players</strong> the dealer sits out each hand and the three players to the dealer's left play. The dealer writes whists (consolation) if the declarer fails a contract or misère, and may return a half-whist after the first defender passes. In a raspasovka the turned-up talon card belongs to the dealer: if it wins the trick, the trick goes to the dealer's mountain.</li>
              <li><strong>Propose:</strong> between tricks any player can propose to end the hand (the declarer or the defenders take the rest). Everyone else has to agree; bots only agree if it is surely not worse for them.</li>
              <li>You must <strong>follow suit</strong>; if you cannot, you must <strong>trump</strong> when there is a trump suit and you hold one. You are never forced to beat the trick.</li>
              <li>The declarer needs as many tricks as the contract level (misère: no tricks).</li>
            </ul>` },
          { h: "Scoring", html: `
            <ul>
              <li><strong>Pool:</strong> contract made: the price goes into the pool. <strong>Mountain:</strong> contract failed: the price for every missing trick goes to the mountain (misère: 10 per trick).</li>
              <li><strong>Whists:</strong> each whisting player writes the price per own trick (if only one whists, the passing player's tricks count too) If the declarer is short of tricks, both defenders (the passing one too) also write the price per missing trick. If misère is lost, each whisting player writes 10 per trick of the declarer.</li>
              <li><strong>Whist guarantee:</strong> together the defenders must take at least <strong>4 tricks (at 6), 2 (7), 1 (8), 1 (9), 0 (10)</strong>. If they fall short, the whisting player writes the price per missing trick into their mountain. With two whisters each is only responsible for their own missing tricks against half the requirement (at a requirement of 1 the second whister).</li>
              <li><strong>Raspasovka:</strong> no trump. The two talon cards are turned up one after the other and only set the suit of the first two tricks; the highest card of that suit from the players' hands wins (if nobody has the suit, the first player). The first three tricks are always led by the forehand, afterwards by whoever won the last trick. Every trick goes to the mountain of whoever takes it: 1 point, 2 for the next raspasovka in a row, then 3. Whoever takes no trick writes one point (same factor) into the pool. The series only ends with a made game of 7 or higher (misère counts).</li>
              <li><strong>Final settlement:</strong> pool balance (per pair 10 × pool difference ÷ number of players, rounded to whole whists) + mountain balance + your whists on others − others' whists on you. <strong>Mountain balance:</strong> first the smallest mountain is subtracted from every mountain (amnesty). Each player then writes (remainder × 10 ÷ number of players) whists, rounded to whole whists, on every other player; the balance is whists received minus whists given. The highest result wins.</li>
            </ul>` },
          { h: "Controls", html: `
            <ul>
              <li><strong>Bidding:</strong> click a bid on the ladder or “Pass”.</li>
              <li><strong>Talon:</strong> tap exactly 2 hand cards to discard (the new ones are marked), choose the contract on the ladder (not needed after a misère bid), then “Declare”.</li>
              <li><strong>Playing:</strong> click a card. Cards you cannot play are dimmed.</li>
            </ul>` }
        ]
      },

      ru: {
        title: "Преферанс",
        tagline: "Русская карточная игра для троих на 32 карты: торговля, прикуп, вист, мизер и распасовка – до закрытия пули.",
        variants: ["Классика, втроём"],
        sections: [
          { h: "Колода и цель", html: `
            <p>32 карты: 7, 8, 9, 10, В, Д, К, Т в четырёх мастях, <strong>трое игроков</strong>. Старшинство: <strong>Т &gt; К &gt; Д &gt; В &gt; 10 &gt; 9 &gt; 8 &gt; 7</strong>. Каждому по <strong>10 карт</strong>, 2 карты – <strong>прикуп</strong>.</p>
            <p>Играют до заданной пули (по умолчанию пока <strong>у каждого</strong> не будет 17 очков, без помощи; настраивается: от 17 до 100 очков, конец при одном игроке или при всех, с помощью или без). С помощью тот, кто закрыл пулю, пишет дальнейшие очки «в помощь» тому, у кого открытая пуля больше (при равенстве – сидящему слева), и по 10 вистов за очко на него. Затем идёт расчёт.` },
          { h: "Торговля", html: `
            <ul>
              <li>Начинает игрок слева от сдающего. Заказы идут по лестнице <strong>6♠ 6♣ 6♦ 6♥ 6БК · 7♠ … 8БК · Мизер · 9♠ … 10БК</strong> (БК – без козыря). Спасовавший выбывает.</li>
              <li>Цена: 6 = 2, 7 = 4, 8 = 6, 9 = 8, 10 = 10, мизер = 10 очков.</li>
              <li>Кто сидит <strong>сразу после спасовавшего</strong>, может <strong>повторить</strong> (уравнять) старшую заявку, иначе нужно заказывать выше. После другой заявки <strong>мизер</strong> заказывать нельзя.</li>
              <li>Оставшийся последним становится <strong>играющим</strong>. Если все пасуют – играется <strong>распасовка</strong>.</li>
            </ul>` },
          { h: "Прикуп, игра, вист", html: `
            <ul>
              <li>Играющий берёт прикуп (обе карты сначала показываются всем), <strong>сбрасывает 2 карты</strong> и объявляет игру (не ниже заказа, можно выше). Прикуп берётся и при <strong>мизере</strong>. «Вернуть» позволяет один раз сделать снос заново, пока никто не сказал вист или пас. «Уйти без 3-х» – отказ до объявления игры: три недобранные взятки по цене заказа идут в гору.</li>
              <li>Двое других по очереди говорят <strong>вист</strong> или <strong>пас</strong>. Если оба пасуют, играющий записывает цену в пулю без розыгрыша. Если первый спасовал, второй может сказать <strong>полвиста</strong> на 6 и 7 (6: 2 взятки, 7: 1 взятка): игра считается сыгранной, но первый ещё может вернуть вист. Если вистует один, он выбирает игру <strong>втёмную</strong> или <strong>в открытую</strong>: при игре в открытую карты <strong>обоих защитников</strong> видны всем, а вистующий ходит и за пасующего. <strong>Мизер и десятерная</strong> играются в открытую, оба обязаны играть: первый вистующий выбирает «Играю» или «Доверяю» (тогда за обоих ходит партнёр).</li>
            </ul>` },
          { h: "Розыгрыш", html: `
            <ul>
              <li>10 взяток. Первой ходит <strong>первая рука</strong> (слева от сдающего), затем тот, кто взял взятку. При игре в открытую карты защитников видны после первого хода играющего (если первым ходит защитник – сразу).</li>
              <li><strong>Вчетвером</strong> сдающий в каждой раздаче пропускает, играют трое слева от него. Сдающий пишет висты (консоляцию), если играющий не добрал на обычной игре или проиграл мизер, и при полвиста после паса первого защитника может вернуть вист. На распасе открытая карта прикупа принадлежит сдающему: если она берёт взятку, взятка идёт ему в гору.</li>
              <li><strong>Предложить:</strong> между взятками любой игрок может предложить закончить раздачу (остальное берёт играющий или защитники). Остальные должны согласиться; боты соглашаются, только если это точно не хуже для них.</li>
              <li>Нужно <strong>ходить в масть</strong>; нет масти – обязательно <strong>козырять</strong>, если есть козырь и он у вас есть. Бить взятку не обязательно.</li>
              <li>Играющему нужно столько взяток, какова ступень игры (мизер – ни одной).</li>
            </ul>` },
          { h: "Запись", html: `
            <ul>
              <li><strong>Пуля:</strong> игра выполнена – цена в пулю. <strong>Гора:</strong> не выполнена – за каждую недобранную взятку цена в гору (мизер – по 10 за взятку).</li>
              <li><strong>Висты:</strong> каждый вистующий пишет цену за свою взятку (если вистует один, засчитываются и взятки пасующего) Если играющему не хватило взяток, оба защитника (и пасующий) пишут ещё цену за каждую недостающую взятку. При проигранном мизере каждый вистующий пишет по 10 за взятку играющего.</li>
              <li><strong>Гарантия виста:</strong> защитники вместе обязаны взять не меньше <strong>4 взяток (на 6), 2 (на 7), 1 (на 8), 1 (на 9), 0 (на 10)</strong>. Если не хватило – вистующий пишет себе в гору цену за каждую недостающую взятку. При двух вистующих каждый отвечает только за свои недостающие взятки относительно половины нормы (при норме 1 – второй вистующий).</li>
              <li><strong>Распасовка:</strong> без козыря. Карты прикупа открываются по одной и задают масть первых двух взяток; взятку берёт старшая карта этой масти из рук игроков (если масти ни у кого нет – первый ходивший). Первые три хода всегда делает первая рука, дальше – взявший последнюю взятку. Каждая взятка идёт в гору взявшего: 1 очко, при следующей распасовке подряд 2, затем 3. Кто не взял ни одной взятки, пишет себе одно очко (с тем же коэффициентом) в пулю. Серия кончается только выполненной игрой от семерной (мизер тоже).</li>
              <li><strong>Итоговый расчёт:</strong> баланс по пуле (для каждой пары 10 × разница пуль ÷ число игроков, округляя до целых вистов) + баланс по горе + ваши висты на других − чужие висты на вас. <strong>Баланс по горе:</strong> сначала из горы всех вычитается наименьшая гора (амнистия). Остаток каждый игрок записывает как (остаток × 10 ÷ число игроков) вистов, округляя до целых, на каждого из остальных; баланс — полученные минус отданные висты. Побеждает набравший больше всех.</li>
            </ul>` },
          { h: "Управление", html: `
            <ul>
              <li><strong>Торговля:</strong> нажмите заказ на лестнице или «Пас».</li>
              <li><strong>Прикуп:</strong> выберите ровно 2 карты для сброса (новые подсвечены), выберите игру на лестнице (после заказа мизера выбор не нужен) и нажмите «Объявить».</li>
              <li><strong>Розыгрыш:</strong> нажмите на карту. Недоступные карты затемнены.</li>
            </ul>` }
        ]
      }
    }
  }
  // Weitere Spiele (z. B. Poker, Siedler, Carcassonne) hier als neuen Eintrag ergänzen.
];

const RULES_SOON = {
  de: "Weitere Spiele folgen: Poker, Siedler, Carcassonne …",
  en: "More games to come: Poker, Catan, Carcassonne …",
  ru: "Скоро появятся: покер, «Колонизаторы», «Каркассон» …"
};

const Rules = {
  currentId: RULES[0].id,

  // Neue Spielregeln anmelden ohne rules.js zu ändern (arch.md 10.2)
  register(entry) {
    if (!entry || !entry.id || !entry.text) return;
    const idx = RULES.findIndex(g => g.id === entry.id);
    if (idx >= 0) RULES[idx] = entry;
    else RULES.push(entry);
  },

  render() {
    const root = document.getElementById("rules-content");
    if (!root) return;
    const lang = window.I18n.lang;
    const entry = RULES.find(g => g.id === this.currentId) || RULES[0];
    const tx = id => {
      const r = RULES.find(g => g.id === id);
      return (r && (r.text[lang] || r.text.de)) || { title: id, tagline: "", variants: [], sections: [] };
    };
    const game = { ...entry, ...(entry.text[lang] || entry.text.de) };

    const nav = RULES.map(g => `
      <button class="rules-game-btn ${g.id === game.id ? "active" : ""}" data-game="${g.id}">
        <span>${esc(tx(g.id).title)}</span>
      </button>`).join("") + `<div class="rules-soon">${esc(RULES_SOON[lang])}</div>`;

    root.innerHTML = `
      <aside class="rules-nav">${nav}</aside>
      <article class="rules-article">
        <header class="rules-hero">
          <div>
            <h2>${esc(game.title)}</h2>
            <p>${esc(game.tagline)}</p>
            <div class="rules-variants">${game.variants.map(v => `<span class="chip">${esc(v)}</span>`).join("")}</div>
          </div>
        </header>
        ${game.sections.map(sec => `
          <section class="rules-section">
            <h3>${esc(sec.h)}</h3>
            ${sec.html}
          </section>`).join("")}
      </article>`;

    root.querySelectorAll(".rules-game-btn").forEach(btn =>
      btn.addEventListener("click", () => { this.currentId = btn.dataset.game; this.render(); }));
  }
};

window.Rules = Rules;
