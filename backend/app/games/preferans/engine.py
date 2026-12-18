"""Preferans (russ. «Преферанс»), klassisch zu dritt, 32 Karten (7 bis Ass), Spiel bis zur Pulka (Pool).

Karten: 7, 8, 9, 10, B, D, K, A in vier Farben. Jede Person erhält 10 Karten, 2 Karten bilden den Prikup (Talon).
Rangfolge beim Stechen: A > K > D > B > 10 > 9 > 8 > 7. Gespielt wird mit Farbzwang; wer die Farbe nicht hat, muss
trumpfen (falls es einen Trumpf gibt und er einen hat); ein Schlagzwang besteht nicht.

Ablauf einer Runde (Reihenfolge im Uhrzeigersinn; die Person links vom Geber beginnt):
1. Торговля (Reizen). Wer direkt hinter einer Person sitzt, die gepasst hat, darf das höchste Gebot wiederholen
   (gleichziehen), sonst muss überboten werden. Nach einem anderen Gebot darf kein Misere mehr geboten werden.
   Gebote steigen auf der Leiter
     6♠ 6♣ 6♦ 6♥ 6NT · 7♠ … 7NT · 8♠ … 8NT · Misere · 9♠ … 9NT · 10♠ … 10NT
   (NT = ohne Trumpf, «БК»). Wer passt, scheidet aus dem Reizen aus. Wer zuletzt übrig bleibt, spielt (Spielführer).
   Passen alle, wird «Raspasovka» (Распасовка) gespielt.
2. Spielführer nimmt den Prikup auf (die beiden Karten liegen dabei für alle offen), wirft 2 Karten verdeckt ab und nennt sein
   endgültiges Spiel (mindestens das gebotene; nach einem Misere-Gebot immer Misere). «Zurücknehmen»: einmal je Hand darf er
   den Abwurf neu wählen, solange noch niemand Whist/Pass gesagt hat. «Ohne 3 gehen»: vor der Ansage aufgeben, drei fehlende
   Stiche zum Preis des Gebots gehen in den Berg.
3. Whist: Die beiden anderen sagen nacheinander «Whist» oder «Pass». Passen beide, schreibt der Spielführer den Preis in die
   Pulka, ohne zu spielen. Hat die erste Person gepasst, darf die zweite bei 6 und 7 «Halbwist» sagen (6: 2 Stiche, 7: 1 Stich):
   Das Spiel gilt als gespielt; die erste Person kann den Whist zurückgeben (dann whistet nur sie, die andere passt).
   Sagt nur eine Person Whist, wählt sie zwischen verdecktem und «V otkrytuju» (offen): Dann liegen die Karten beider
   Verteidiger sichtbar auf, und die whistende Person spielt auch die Karten der passenden Person.
   Misere und 10er-Spiel: Pflicht-Whist, immer offen; die erste Verteidiger-Person wählt «Играю» (spielt beide Hände) oder
   «Доверяю» (die andere spielt beide Hände).
4. Spiel: 10 Stiche, die Vorhand spielt zuerst aus, danach spielt aus, wer den Stich holte. Bei offenem Spiel liegen die
   Verteidiger-Hände sichtbar, sobald der Spielführer ausgespielt hat (spielt zuerst eine Verteidigerin aus: sofort).

Preise: 6 = 2, 7 = 4, 8 = 6, 9 = 8, 10 = 10, Misere = 10 Punkte.
Wertung:
* Pulka: Erfüllt der Spielführer sein Spiel (mindestens so viele Stiche wie die Stufe; bei Misere keinen Stich), erhält er den
  Preis in seine Pulka.
* Berg (Gora): Verfehlt er es, schreibt er für jeden fehlenden Stich den Preis in seinen Berg (bei Misere für jeden Stich
  des Spielführers 10).
* Whists: Jede whistende Person schreibt den Preis je eigenem Stich gegen den Spielführer (sagt nur eine Person Whist, zählen
  auch die Stiche der passenden Person). Fehlen dem Spielführer Stiche, schreibt jede der beiden Verteidiger-Personen (auch
  die passende) zusätzlich den Preis je fehlendem Stich. Bei verlorenem Misere schreibt jede whistende Person 10 je Stich.
* Gewährleistete Whiststiche: Bei 6 müssen die Verteidiger zusammen mindestens 4 Stiche holen, bei 7: 2, bei 8: 1, bei 9: 1,
  bei 10: 0. Fehlen welche, schreibt sich bei einer whistenden Person diese den Preis je fehlendem Stich in ihren Berg (Remis).
  Bei zwei Whistern haftet jede Person nur für ihre eigenen fehlenden Stiche gegenüber der halben Pflicht; bei Pflicht 1
  (nicht teilbar) haftet die zweite whistende Person.
* Raspasovka: kein Trumpf; wer Stiche nimmt, schreibt sie in seinen Berg, und zwar 1 pro Stich (nächste Raspasovka in Folge 2,
  dann 3 pro Stich). Wer keinen Stich nimmt, schreibt sich einen Punkt in die Pulka (ebenfalls mit diesem Faktor).
  Die Prikup-Karten werden nacheinander aufgedeckt und geben nur die Farbe der ersten zwei Stiche vor (die höchste Karte dieser
  Farbe aus den Spielerhänden gewinnt). Die Folge endet erst durch ein erfülltes Spiel ab dem 7er (Misere zählt dazu).
Die Partie endet, sobald alle Pulkas voll sind (17 Punkte). Wer seine Pulka voll hat, schreibt weitere Pulka-Punkte als «Hilfe»
in die Pulka der Person mit der größten offenen Pulka (bei Gleichstand: links von ihm) und dafür 10 Whists je Punkt auf sie. Endabrechnung je Person:
Pulkabilanz + Bergbilanz + (eigene Whists gegen andere − Whists der anderen gegen sich).
Pulkabilanz: je Paar 10 × (Pulka A − Pulka B) ÷ Spielerzahl, auf ganze Whists gerundet (A bekommt, B gibt).
Bergbilanz (klassisch): Vom Berg aller wird der kleinste Berg abgezogen (Amnestie); jede Person schreibt (Rest × 10 ÷ Spielerzahl, auf ganze
Whists gerundet) auf jede andere Person und bekommt die Beträge der anderen. Alle Bilanzen sind ganze Zahlen, die Summe aller Ergebnisse ist immer 0.
"""
import random
import uuid
from typing import Any, Dict, FrozenSet, List, Optional, Sequence, Tuple

from backend.app.games.base import BaseGameEngine, EngineContext, GameResult
from backend.app.games.durak.cards import Card, Rank, Suit, create_durak_deck
from backend.app.messages import msg, register, wire_all

# Servertexte (deutsch); die Übersetzungen stehen in frontend/js/server_texts.js
register({
    "pref.actionNotNow": "Aktion „{action}“ ist jetzt nicht möglich.",
    "pref.badBid": "Ungültiges Gebot.",
    "pref.bidTooLow": "Das Gebot muss höher sein als das bisherige.",
    "pref.misereLock": "Nach einem anderen Gebot darf kein Misere mehr geboten werden.",
    "pref.halfWhist": "{name} sagt Halbwist.",
    "pref.halfWhist.done": "Halbwist: {name} schreibt die halbe Whistnorm, das Spiel gilt als gespielt.",
    "pref.forced": "Misere und 10er-Spiel werden offen gespielt: Beide Verteidiger müssen mitspielen.",
    "pref.plays.play": "{name} spielt beide Verteidiger-Hände.",
    "pref.plays.trust": "{name} vertraut: {other} spielt beide Verteidiger-Hände.",
    "pref.undo": "{name} nimmt den Abwurf zurück.",
    "pref.proposal.declarer": "{name} schlägt vor: Der Spielführer holt alle restlichen Stiche.",
    "pref.proposal.defenders": "{name} schlägt vor: Die Verteidiger holen alle restlichen Stiche.",
    "pref.proposal.accepted": "Vorschlag angenommen: Die Hand wird so gewertet.",
    "pref.proposal.declined": "{name} lehnt den Vorschlag ab.",
    "pref.proposal.cancelled": "{name} zieht den Vorschlag zurück.",
    "pref.proposalPending": "Zuerst den Vorschlag beantworten.",
    "pref.leaves": "{name} geht ohne 3: {points} Punkte in den Berg.",
    "pref.bidPlaced": "Gebot abgegeben.",
    "pref.passed": "Gepasst.",
    "pref.discardTwo": "Wirf genau 2 Karten ab.",
    "pref.cardsOnce": "Jede Karte darf nur einmal gewählt werden.",
    "pref.badGame": "Ungültiges Spiel.",
    "pref.gameTooLow": "Das Spiel darf nicht niedriger sein als dein Gebot.",
    "pref.gameDeclared": "Spiel angesagt.",
    "pref.answerSaved": "Antwort gespeichert.",
    "pref.nobodyWhist": "Niemand sagt Whist.",
    "pref.whistDeclared": "Whist angesagt.",
    "pref.followSuit": "Du musst die Farbe bedienen.",
    "pref.mustTrump": "Du musst trumpfen.",
    "pref.played": "Karte gespielt.",
    "pref.autoPlayed": "Automatisch gespielt.",
    "pref.watching": "Du schaust zu.",
    "pref.needThree": "Preferans wird zu dritt oder zu viert gespielt.",
    "pref.round.begins": "Runde {n} beginnt. {dealer} teilt.",
    "pref.bids": "{name} bietet {bid}.",
    "pref.passes": "{name} passt.",
    "pref.takesTalon": "{name} nimmt den Prikup.",
    "pref.plays.misere": "{name} spielt Misere.",
    "pref.plays.open": "{name} spielt offen: Die Karten beider Verteidiger liegen auf dem Tisch.",
    "pref.plays.closed": "{name} spielt verdeckt.",
    "pref.modeSaved": "Spielart gespeichert.",
    "pref.help": "{name} hat die Pulka voll und hilft {to}: {points} Punkte in die Pulka, {whists} Whists auf {to}.",
    "pref.plays": "{name} spielt {game}.",
    "pref.whist": "{name} sagt Whist.",
    "pref.noWhist": "{name} passt (kein Whist).",
    "pref.takesTrick": "{name} holt den Stich.",
    "pref.raspasovka": "Alle passen – Raspasovka (×{factor}).",
    "pref.raspasovka.done": "Raspasovka beendet: {tricks} Stiche.",
    "pref.bothPass": "Beide passen – {name} schreibt {points} in die Pulka.",
    "pref.misere.won": "{name} gewinnt die Misere.",
    "pref.misere.lost": "{name} verliert die Misere.",
    "pref.contract.made": "{name} erfüllt {game} mit {tricks} Stichen.",
    "pref.contract.failed": "{name} verfehlt {game} mit {tricks} Stichen.",
    "pref.match.won": "{name} gewinnt die Partie!",
    "pref.noAutoPlay": "Diese Hand kann nicht automatisch gespielt werden.",
})

PLAYER_COUNT = 3
PLAYER_COUNTS = (3, 4)       # bei vier Personen setzt die Geberin/der Geber in jeder Hand aus
HAND_SIZE = 10
TARGET_POOL = 17            # Pulka-Punkte, bei denen die Partie endet: sobald eine Person diesen Wert erreicht

VARIANTS = ("classic",)
SUIT_CODES = (("s", Suit.SPADES), ("c", Suit.CLUBS), ("d", Suit.DIAMONDS), ("h", Suit.HEARTS), ("n", None))
CODE_SUIT: Dict[str, Optional[Suit]] = dict(SUIT_CODES)
LEVELS = (6, 7, 8, 9, 10)
PRICE = {6: 2, 7: 4, 8: 6, 9: 8, 10: 10}
MISERE = "m"
MISERE_PRICE = 10
REQUIRED_WHIST = {6: 4, 7: 2, 8: 1, 9: 1, 10: 0}
RASP = "rasp"
RASP_MAX_COEF = 3


def _build_ladder() -> List[str]:
    ladder: List[str] = []
    for level in LEVELS:
        if level == 9:
            ladder.append(MISERE)       # Misere steht zwischen 8NT und 9♠
        ladder.extend(f"{level}{code}" for code, _ in SUIT_CODES)
    return ladder


LADDER: List[str] = _build_ladder()
LADDER_INDEX: Dict[str, int] = {code: i for i, code in enumerate(LADDER)}

BOT_SAMPLES = 36            # Bot: gedachte Verteilungen der fremden Karten
BOT_BID_WIN_PROB = 0.62     # Bot: so wahrscheinlich muss ein Gewinnspiel sein, damit er es bietet
BOT_BID_MISERE_PROB = 0.80


# ---------- Gebote ----------
def bid_level(code: str) -> int:
    return 10 if code == MISERE else int(code[:-1])


def bid_price(code: str) -> int:
    return MISERE_PRICE if code == MISERE else PRICE[bid_level(code)]


def bid_trump(code: str) -> Optional[Suit]:
    return None if code == MISERE else CODE_SUIT[code[-1]]


def bid_label(code: str) -> str:
    if code == MISERE:
        return "Misere"
    level, sc = code[:-1], code[-1]
    suit = CODE_SUIT[sc]
    return f"{level} NT" if suit is None else f"{level}{suit.symbol}"


def is_valid_bid(code: Any) -> bool:
    return isinstance(code, str) and code in LADDER_INDEX


# ---------- Kartenregeln (reine Funktionen) ----------
def create_deck() -> List[Card]:
    return [c for c in create_durak_deck() if c.rank != Rank.SIX]


ALL_CARDS: List[Card] = create_deck()
# Zu jeder Karte alle höheren Karten derselben Farbe (zum Erkennen "höchster noch im Spiel befindlicher Karten")
HIGHER: Dict[str, List[str]] = {
    c.id: [o.id for o in ALL_CARDS if o.suit == c.suit and o.rank.power > c.rank.power] for c in ALL_CARDS
}


def power(card: Card) -> int:
    return card.rank.power


def legal_cards(hand: Sequence[Card], trick_cards: Sequence[Card], trump: Optional[Suit]) -> List[Card]:
    """Farbzwang; wer nicht bedienen kann, muss trumpfen (falls es einen Trumpf gibt und er einen hat)."""
    if not trick_cards:
        return list(hand)
    led = trick_cards[0].suit
    same = [c for c in hand if c.suit == led]
    if same:
        return same
    if trump is not None:
        trumps = [c for c in hand if c.suit == trump]
        if trumps:
            return trumps
    return list(hand)


def trick_winner_index(cards: Sequence[Card], trump: Optional[Suit]) -> int:
    best = 0
    for i in range(1, len(cards)):
        c, b = cards[i], cards[best]
        if c.suit == b.suit:
            if c.rank.power > b.rank.power:
                best = i
        elif trump is not None and c.suit == trump:
            best = i
    return best


def is_top(card: Card, known_ids: set) -> bool:
    """Kann keine höhere Karte derselben Farbe mehr bei den anderen sein?"""
    return all(h in known_ids for h in HIGHER[card.id])


def _suit_len(hand: Sequence[Card], suit: Suit) -> int:
    return sum(1 for c in hand if c.suit == suit)


# ---------- Bot: Kartenwahl ----------
def _choose_avoid(legal: List[Card], cards_on: List[Card], trump: Optional[Suit]) -> Card:
    """Stiche vermeiden (Misere des Spielführers, Raspasovka): möglichst die höchste Karte, die nicht sticht."""
    if not cards_on:
        return min(legal, key=power)
    losing = [c for c in legal if trick_winner_index(cards_on + [c], trump) != len(cards_on)]
    if losing:
        return max(losing, key=power)
    return max(legal, key=power)


def _choose_win(legal: List[Card], hand: Sequence[Card], trick: Sequence[Tuple[str, Card]], trump: Optional[Suit],
                known: set, allies: FrozenSet[str]) -> Card:
    cards_on = [c for _, c in trick]
    if not cards_on:
        tops = [c for c in legal if c.suit != trump and is_top(c, known)]
        if trump is not None and not allies:
            # Spielführer mit langer Trumpffarbe zieht zuerst die Trümpfe der anderen
            my_trumps = [c for c in legal if c.suit == trump]
            seen_trumps = sum(1 for cid in known if cid.endswith("_" + trump.value))
            if len(my_trumps) >= 3 and seen_trumps < 8:
                return max(my_trumps, key=power)
        if tops:
            return max(tops, key=lambda c: (_suit_len(hand, c.suit), power(c)))
        if trump is not None:
            ttops = [c for c in legal if c.suit == trump and is_top(c, known)]
            if ttops:
                return max(ttops, key=power)
        side = [c for c in legal if c.suit != trump] or legal
        suits = sorted({c.suit for c in side}, key=lambda s: s.value)
        longest = max(suits, key=lambda s: _suit_len(hand, s))
        return min((c for c in side if c.suit == longest), key=power)

    winner_pid = trick[trick_winner_index(cards_on, trump)][0]
    cheapest = lambda cs: min(cs, key=lambda c: (c.suit == trump, power(c)))
    if winner_pid in allies:
        return cheapest(legal)
    winners = [c for c in legal if trick_winner_index(cards_on + [c], trump) == len(cards_on)]
    if winners:
        return cheapest(winners)
    return cheapest(legal)


def choose_card(hand: Sequence[Card], trick: Sequence[Tuple[str, Card]], trump: Optional[Suit], mode: str,
                known: set, allies: FrozenSet[str] = frozenset()) -> Card:
    """Bot-Strategie. mode: "win" (Stiche holen), "avoid" (Stiche vermeiden), "lowest" (immer die niedrigste Karte)."""
    cards_on = [c for _, c in trick]
    legal = legal_cards(hand, cards_on, trump)
    if len(legal) == 1:
        return legal[0]
    if mode == "avoid":
        return _choose_avoid(legal, cards_on, trump)
    if mode == "lowest":
        return min(legal, key=power)
    return _choose_win(legal, hand, trick, trump, known, allies)


def play_out(hands: Dict[str, List[Card]], leader: str, order: List[str], trump: Optional[Suit],
             modes: Dict[str, str], allies: Dict[str, FrozenSet[str]]) -> Dict[str, int]:
    """Spielt alle Stiche mit der Bot-Strategie durch (nur für die Bewertung durch Bots). Gibt Stiche je Person zurück."""
    hands = {p: list(h) for p, h in hands.items()}
    played: set = set()
    tricks = {p: 0 for p in hands}
    cur = leader
    for _ in range(len(hands[leader])):
        start = order.index(cur)
        trick: List[Tuple[str, Card]] = []
        for k in range(len(order)):
            p = order[(start + k) % len(order)]
            known = played | {c.id for c in hands[p]}
            card = choose_card(hands[p], trick, trump, modes[p], known, allies.get(p, frozenset()))
            hands[p].remove(card)
            trick.append((p, card))
        winner = trick[trick_winner_index([c for _, c in trick], trump)][0]
        tricks[winner] += 1
        played.update(c.id for _, c in trick)
        cur = winner
    return tricks


def _unseen(hand: Sequence[Card]) -> List[Card]:
    mine = {c.id for c in hand}
    return [c for c in ALL_CARDS if c.id not in mine]


def _deal_samples(unseen: List[Card], sizes: Sequence[int]) -> List[List[Card]]:
    pool = list(unseen)
    random.shuffle(pool)
    out, pos = [], 0
    for s in sizes:
        out.append(pool[pos:pos + s])
        pos += s
    return out


def evaluate_bids(hand: Sequence[Card], samples: int = BOT_SAMPLES) -> Dict[str, float]:
    """Wahrscheinlichkeit, dass das Spiel gelingt, für jedes Gebot (Bot). Der Prikup ist unbekannt: pauschal ein halber Stich
    Verbesserung. Bei Misere wird nur mit den eigenen 10 Karten gerechnet."""
    unseen = _unseen(hand)
    names = ["D", "A", "B"]
    allies = {"D": frozenset(), "A": frozenset({"B"}), "B": frozenset({"A"})}
    won: Dict[str, List[int]] = {}
    for sc, trump in SUIT_CODES:
        results = []
        for _ in range(samples):
            a, b = _deal_samples(unseen, [HAND_SIZE, HAND_SIZE])
            res = play_out({"D": list(hand), "A": a, "B": b}, "D", names, trump,
                           {"D": "win", "A": "win", "B": "win"}, allies)
            results.append(res["D"] + (1 if random.random() < 0.5 else 0))
        won[sc] = results
    probs: Dict[str, float] = {}
    for code in LADDER:
        if code == MISERE:
            continue
        level, sc = bid_level(code), code[-1]
        probs[code] = sum(1 for t in won[sc] if t >= level) / samples
    zero = 0
    for _ in range(samples):
        a, b = _deal_samples(unseen, [HAND_SIZE, HAND_SIZE])
        res = play_out({"D": list(hand), "A": a, "B": b}, "D", names, None,
                       {"D": "avoid", "A": "lowest", "B": "lowest"}, allies)
        zero += 1 if res["D"] == 0 else 0
    probs[MISERE] = zero / samples
    return probs


def bot_choose_bid(probs: Dict[str, float], current: Optional[str], min_index: Optional[int] = None,
                   lock: Optional[str] = None) -> Optional[str]:
    """Niedrigstes erlaubtes Gebot, das der Bot für sicher genug hält (sonst None = passen).
    min_index: niedrigster erlaubter Platz auf der Leiter (Gleichziehen über eine passende Person); lock: "x" = hat anderes Gebot abgegeben, kein Misere mehr."""
    start = min_index if min_index is not None else (LADDER_INDEX[current] + 1 if current else 0)
    for code in LADDER[start:]:
        if lock == "x" and code == MISERE:
            continue
        need = BOT_BID_MISERE_PROB if code == MISERE else BOT_BID_WIN_PROB
        if probs.get(code, 0.0) >= need:
            return code
    return None


def _keep_value(card: Card, hand: Sequence[Card], trump: Optional[Suit]) -> float:
    v = float(card.rank.power)
    if trump is not None and card.suit == trump:
        v += 8
    if card.rank == Rank.ACE:
        v += 4
    if card.suit != trump:
        v += 0.6 * _suit_len(hand, card.suit)
    return v


def pick_discard(hand12: Sequence[Card], trump: Optional[Suit]) -> List[Card]:
    ranked = sorted(hand12, key=lambda c: (_keep_value(c, hand12, trump), c.id))
    return ranked[:2]


def bot_choose_declare(hand12: Sequence[Card], bid: str, samples: int = 26) -> Tuple[List[Card], str]:
    """Wählt Abwurf und endgültiges Spiel (mindestens das Gebot). Bei Misere: die zwei höchsten Karten abwerfen."""
    if bid == MISERE:
        return sorted(hand12, key=lambda c: (-c.rank.power, c.id))[:2], MISERE
    floor = LADDER_INDEX[bid]
    names = ["D", "A", "B"]
    allies = {"D": frozenset(), "A": frozenset({"B"}), "B": frozenset({"A"})}
    best: Optional[Tuple[float, int, str, List[Card]]] = None
    for sc, trump in SUIT_CODES:
        codes = [c for c in LADDER[floor:] if c != MISERE and c[-1] == sc]
        if not codes:
            continue
        discard = pick_discard(hand12, trump)
        keep = [c for c in hand12 if c not in discard]
        unseen = _unseen(keep)
        tricks = []
        for _ in range(samples):
            a, b = _deal_samples(unseen, [HAND_SIZE, HAND_SIZE])
            res = play_out({"D": list(keep), "A": a, "B": b}, "D", names, trump,
                           {"D": "win", "A": "win", "B": "win"}, allies)
            tricks.append(res["D"])
        for code in codes:
            level, price = bid_level(code), bid_price(code)
            score = sum(price if t >= level else -1.5 * price * (level - t) for t in tricks) / samples
            cand = (score, -LADDER_INDEX[code], code, discard)
            if best is None or cand[:2] > best[:2]:
                best = cand
    assert best is not None
    return best[3], best[2]


def bot_wants_whist(hand: Sequence[Card], contract: str, samples: int = BOT_SAMPLES) -> bool:
    """Bot: Lohnt sich Whist? Zählt eigene Stiche plus Zuschlag für fehlende Stiche des Spielführers minus Remis-Risiko."""
    trump = bid_trump(contract)
    level = bid_level(contract)
    required = REQUIRED_WHIST[level]
    unseen = _unseen(hand)
    names = ["D", "M", "P"]
    allies = {"D": frozenset(), "M": frozenset({"P"}), "P": frozenset({"M"})}
    total = 0.0
    for _ in range(samples):
        decl, partner = _deal_samples(unseen, [HAND_SIZE, HAND_SIZE])
        res = play_out({"D": decl, "M": list(hand), "P": partner}, "D", names, trump,
                       {"D": "win", "M": "win", "P": "win"}, allies)
        defenders = res["M"] + res["P"]
        total += res["M"] + max(0, level - res["D"]) - max(0, required - defenders)
    return total / samples >= 1.2


# ---------- Spielführung ----------
class PreferansEngine(BaseGameEngine):
    def __init__(self, table_id: str, player_ids: List[str], config: Optional[Dict[str, Any]] = None):
        super().__init__(table_id, player_ids, config or {})
        if len(player_ids) not in PLAYER_COUNTS:
            raise ValueError(msg("pref.needThree"))
        self.names: Dict[str, str] = dict(self.config.get("names", {}))
        try:
            self.target_pool: int = max(1, int(self.config.get("target_pool", TARGET_POOL)))
        except (TypeError, ValueError):
            self.target_pool = TARGET_POOL
        # Partieende (Tischoption): "all" = alle Pulkas voll, "one" = sobald eine Person die Punktzahl erreicht;
        # pool_help: überzählige Punkte als Hilfe weitergeben (nur sinnvoll bei "all")
        self.pool_end: str = "one" if self.config.get("pool_end") == "one" else "all"
        self.pool_help: bool = bool(self.config.get("pool_help", False))
        self.active_players: List[str] = list(player_ids)
        self.hands: Dict[str, List[Card]] = {p: [] for p in player_ids}
        self.talon: List[Card] = []
        self.discards: List[Card] = []
        self.taken_ids: List[str] = []
        self.scores: Dict[str, Dict[str, int]] = {p: {"pool": 0, "mountain": 0} for p in player_ids}
        self.whists: Dict[str, Dict[str, int]] = {p: {q: 0 for q in player_ids if q != p} for p in player_ids}
        self.phase = "bidding"
        self.dealer_index = len(player_ids) - 2
        self.hand_number = 0
        self.current_index = 0
        self.rasp_streak = 0
        self.rasp_coef = 1
        self.results: Optional[Dict[str, Dict[str, float]]] = None
        self.round_summary: Optional[Dict[str, Any]] = None
        self.game_id: str = uuid.uuid4().hex[:8]
        self._reset_hand_state()
        self._bot_cache: Dict[Tuple[int, str], Dict[str, float]] = {}

    # ---------- Hilfen ----------
    def _name(self, pid: str) -> str:
        return self.names.get(pid, pid)

    @property
    def current_player_id(self) -> Optional[str]:
        return None if self.game_over or self.phase == "hand_over" else self.player_ids[self.current_index]

    def _in_hand(self, pid: str) -> bool:
        """Spielt diese Person in der aktuellen Hand mit? Bei vier Personen setzt die Geberin/der Geber aus."""
        return len(self.player_ids) == 3 or pid != self.player_ids[self.dealer_index]

    def _order_from(self, index: int) -> List[str]:
        n = len(self.player_ids)
        return [p for p in (self.player_ids[(index + k) % n] for k in range(n)) if self._in_hand(p)]

    def _next_seat(self, index: int) -> int:
        """Nächster Platz im Uhrzeigersinn unter den Spielenden dieser Hand."""
        n = len(self.player_ids)
        i = (index + 1) % n
        while not self._in_hand(self.player_ids[i]):
            i = (i + 1) % n
        return i

    def _defenders(self) -> List[str]:
        """Die beiden anderen in Reihenfolge nach dem Spielführer."""
        order = self._order_from(self.player_ids.index(self.declarer))
        return order[1:]

    def _reset_hand_state(self) -> None:
        self.bid_value: Optional[str] = None
        self.bid_holder: Optional[str] = None
        self.bid_kinds: Dict[str, str] = {}              # je Person: "m" (hat Misere geboten) oder "x" (anderes Gebot) – gegenseitige Sperre
        self.defenders_open = False                     # offenes Spiel: Hände beider Verteidiger liegen sichtbar auf dem Tisch
        self.controller_id: Optional[str] = None        # offenes Spiel: Person, die beide Verteidiger-Hände spielt
        self.forced_open = False                        # Misere/10er-Spiel: Pflicht-Whist, erste Person wählt „Играю“/„Доверяю“
        self.half_whister: Optional[str] = None         # hat Halbwist gesagt
        self.half_pending = False                       # die erste Person entscheidet, ob sie den Whist zurückgibt
        self.returned = False                           # „Zurücknehmen“ in dieser Hand schon benutzt
        self.proposal: Optional[Dict[str, Any]] = None  # Vorschlag zum vorzeitigen Ende: {"by", "kind", "votes": {pid: None|True}}
        self.rasp_leads: List[Card] = []                # Raspasovka: noch nicht aufgedeckte Prikup-Karten
        self.trick_lead: Optional[Card] = None          # Raspasovka: aufgedeckte Prikup-Karte als Ausspiel (gehört niemandem)
        self.bids: Dict[str, str] = {}                  # letzte Ansage je Person im Reizen: Gebot-Code oder "pass" (für die Sprechblasen)
        self.auto_players: set = set()                  # Menschen, deren Karten in dieser Hand die KI spielt (Pass-Spieler: „Zuschauen/Sofort“)
        self.passed: set = set()
        self.declarer: Optional[str] = None
        self.contract: Optional[str] = None            # Gebot/Spiel (Code), RASP oder None
        self.trump: Optional[Suit] = None
        self.whist_answers: Dict[str, bool] = {}
        self.whisters: List[str] = []
        self.open_play = False
        self.awaiting_mode = False                      # genau eine Person whistet: sie wählt noch „offen“ oder „verdeckt“
        self.talon_open = False
        self.talon_shown: List[Card] = []               # die vom Spielführer genommenen Prikup-Karten (offen für alle bis zur Ansage)
        self.trick: List[Tuple[str, Card]] = []
        self.tricks_taken: Dict[str, int] = {p: 0 for p in self.player_ids}
        self.last_trick: Optional[Dict[str, Any]] = None
        self.played_ids: set = set()

    # ---------- Ablauf ----------
    def start(self) -> None:
        self.game_id = uuid.uuid4().hex[:8]
        self.game_over = False
        self.winners, self.losers, self.history = [], [], []
        self.scores = {p: {"pool": 0, "mountain": 0} for p in self.player_ids}
        self.whists = {p: {q: 0 for q in self.player_ids if q != p} for p in self.player_ids}
        self.hand_number = 0
        self.dealer_index = len(self.player_ids) - 2   # die erste Hand teilt der letzte Platz, Platz 1 beginnt
        self.rasp_streak = 0
        self.results = None
        self.round_summary = None
        self._bot_cache = {}
        self._new_hand()

    def _new_hand(self) -> None:
        self.hand_number += 1
        n = len(self.player_ids)
        self.dealer_index = (self.dealer_index + 1) % n
        self._reset_hand_state()
        deck = create_deck()
        self.hands = {p: [] for p in self.player_ids}
        first = (self.dealer_index + 1) % n
        for pid in self._order_from(first):
            self.hands[pid] = [deck.pop() for _ in range(HAND_SIZE)]
        self.talon = [deck.pop(), deck.pop()]
        self.discards = []
        self.taken_ids = []
        self.phase = "bidding"
        self.current_index = first
        self.rasp_coef = min(RASP_MAX_COEF, self.rasp_streak + 1)
        self.history.append(msg("pref.round.begins", n=self.hand_number, dealer=self._name(self.player_ids[self.dealer_index])))

    # ---------- Aktionen ----------
    def process_action(self, player_id: str, action: str, data: Dict[str, Any]) -> Tuple[bool, str]:
        if self.game_over:
            return False, msg("common.gameOver")
        if player_id not in self.hands:
            return False, msg("common.notActive")
        data = data or {}
        if action == "next_hand":
            return self._next_hand()
        if action == "undo_discard":
            return self._undo_discard(player_id)
        if action == "leave":
            return self._leave(player_id)
        if action == "propose":
            return self._propose(player_id, str(data.get("kind", "")))
        if action == "propose_vote":
            return self._vote(player_id, bool(data.get("accept")))
        if action == "propose_cancel":
            return self._cancel_proposal(player_id)
        if self.proposal and action == "play":
            return False, msg("pref.proposalPending")
        seat = self.current_player_id
        if seat is None or player_id != self._controller(seat):
            return False, msg("common.notYourTurn")
        if self.phase == "bidding" and action == "bid":
            return self._bid(player_id, data.get("bid"))
        if self.phase == "bidding" and action == "bid_pass":
            return self._bid_pass(player_id)
        if self.phase == "discard" and action == "declare":
            return self._declare(player_id, data.get("card_ids"), data.get("contract"))
        if self.phase == "whist" and self.awaiting_mode and self.forced_open and action in ("whist_play", "whist_trust"):
            return self._forced_mode(player_id, action == "whist_play")
        if self.phase == "whist" and self.awaiting_mode and not self.forced_open and action in ("whist_open", "whist_closed"):
            return self._whist_mode(player_id, action == "whist_open")
        if self.phase == "whist" and not self.awaiting_mode and action in ("whist", "whist_pass"):
            return self._whist(player_id, action == "whist")
        if self.phase == "whist" and not self.awaiting_mode and action == "whist_half":
            return self._whist_half(player_id)
        if self.phase == "play" and action == "play":
            return self._play(seat, data.get("card_id"))
        return False, msg("pref.actionNotNow", action=action)

    def _next_hand(self) -> Tuple[bool, str]:
        """Neue Karten gibt es nur auf Wunsch eines Menschen: Bots und Zugtimer lösen diese Aktion nie aus."""
        if self.phase != "hand_over":
            return False, msg("pref.actionNotNow", action="next_hand")
        self._new_hand()
        return True, msg("pref.answerSaved")

    # ----- Reizen -----
    def _bid(self, pid: str, code: Any) -> Tuple[bool, str]:
        if not is_valid_bid(code):
            return False, msg("pref.badBid")
        if self.bid_value is not None and LADDER_INDEX[code] < self._min_bid_index(pid):
            return False, msg("pref.bidTooLow")
        if code == MISERE and self.bid_kinds.get(pid) == "x":
            return False, msg("pref.misereLock")
        self.bid_kinds[pid] = "m" if code == MISERE else "x"
        self.bid_value, self.bid_holder = code, pid
        self.bids[pid] = code
        self.history.append(msg("pref.bids", name=self._name(pid), bid=bid_label(code)))
        self._advance_bidding(pid)
        return True, msg("pref.bidPlaced")

    def _forehand(self) -> str:
        return self.player_ids[(self.dealer_index + 1) % len(self.player_ids)]

    def _min_bid_index(self, pid: str) -> int:
        """Niedrigster erlaubter Leiterplatz: Die nächste Person muss überbieten; sitzt eine Person, die gepasst hat,
        unmittelbar davor, darf das Gebot wiederholt (gleichgezogen) werden."""
        if self.bid_value is None:
            return 0
        cur = LADDER_INDEX[self.bid_value]
        n = len(self.player_ids)
        i = (self.player_ids.index(pid) - 1) % n
        while not self._in_hand(self.player_ids[i]):             # vorige spielende Person (die Gebende setzt aus)
            i = (i - 1) % n
        prev = self.player_ids[i]
        return cur if (prev in self.passed and self.bid_holder != pid) else cur + 1

    def _bid_pass(self, pid: str) -> Tuple[bool, str]:
        self.passed.add(pid)
        self.bids[pid] = "pass"
        self.history.append(msg("pref.passes", name=self._name(pid)))
        self._advance_bidding(pid)
        return True, msg("pref.passed")

    def _advance_bidding(self, last_pid: str) -> None:
        active = [p for p in self.player_ids if p not in self.passed and self._in_hand(p)]
        if not active:
            self._start_raspasovka()
            return
        if len(active) == 1 and self.bid_holder == active[0]:
            self._auction_won(active[0])
            return
        for p in self._order_from(self.player_ids.index(last_pid))[1:]:
            if p in active and p != self.bid_holder:
                self.current_index = self.player_ids.index(p)
                return

    def _auction_won(self, pid: str) -> None:
        self.declarer = pid
        self.taken_ids = [c.id for c in self.talon]
        self.talon_shown = list(self.talon)
        self.hands[pid].extend(self.talon)
        self.talon = []
        self.phase = "discard"
        self.current_index = self.player_ids.index(pid)
        self.history.append(msg("pref.takesTalon", name=self._name(pid)))

    def _start_raspasovka(self) -> None:
        self.contract = RASP
        self.talon_open = True
        self.trick_lead = self.talon[0]                 # Prikup-Karten bestimmen nacheinander die Farbe der ersten zwei Stiche
        self.rasp_leads = list(self.talon[1:])
        self.talon = []
        self.history.append(msg("pref.raspasovka", factor=self.rasp_coef))
        self.phase = "play"
        self.trump = None
        self.current_index = (self.dealer_index + 1) % len(self.player_ids)

    # ----- Prikup und Ansage -----
    def _declare(self, pid: str, card_ids: Any, code: Any) -> Tuple[bool, str]:
        if not isinstance(card_ids, list) or len(card_ids) != 2:
            return False, msg("pref.discardTwo")
        ids = [str(x) for x in card_ids]
        if len(set(ids)) != 2:
            return False, msg("pref.cardsOnce")
        if self.bid_value == MISERE:
            code = MISERE                                # nach Misere-Gebot gibt es keine Wahl
        elif not is_valid_bid(code) or code == MISERE:
            return False, msg("pref.badGame")
        if LADDER_INDEX[code] < LADDER_INDEX[self.bid_value]:
            return False, msg("pref.gameTooLow")
        cards = []
        for cid in ids:
            card = next((c for c in self.hands[pid] if c.id == cid), None)
            if card is None:
                return False, msg("common.cardNotInHand")
            cards.append(card)
        for c in cards:
            self.hands[pid].remove(c)
        self.discards = cards
        self.talon_shown = []
        self.contract = code
        self.trump = bid_trump(code)
        self.history.append(msg("pref.plays", name=self._name(pid), game=bid_label(code)))
        self.phase = "whist"
        self.whist_answers = {}
        self.current_index = self.player_ids.index(self._defenders()[0])
        if code == MISERE or bid_level(code) == 10:
            # Pflicht-Whist: beide Verteidiger spielen offen, die erste Person wählt „Играю“ oder „Доверяю“
            d1, d2 = self._defenders()
            self.whist_answers = {d1: True, d2: True}
            self.whisters = [d1, d2]
            self.forced_open = True
            self.awaiting_mode = True
            self.history.append(msg("pref.forced"))
        return True, msg("pref.gameDeclared")

    # ----- Vorschlag „Предложить“: Hand vorzeitig beenden -----
    def _can_propose(self) -> bool:
        return bool(self.phase == "play" and self.contract not in (None, RASP) and self.proposal is None
                    and not self.trick and self.declarer and self.hands.get(self.declarer))

    def _propose(self, pid: str, kind: str) -> Tuple[bool, str]:
        if pid not in self.player_ids or not self._in_hand(pid) or kind not in ("declarer", "defenders") or not self._can_propose():
            return False, msg("pref.actionNotNow", action="propose")
        self.proposal = {"by": pid, "kind": kind,
                         "votes": {p: (True if p == pid else None) for p in self.player_ids if self._in_hand(p)}}
        self.history.append(msg("pref.proposal." + kind, name=self._name(pid)))
        return True, msg("pref.answerSaved")

    def _vote(self, pid: str, accept: bool) -> Tuple[bool, str]:
        pr = self.proposal
        if not pr or pid not in pr["votes"] or pr["votes"][pid] is not None:
            return False, msg("pref.actionNotNow", action="propose_vote")
        if not accept:
            self.history.append(msg("pref.proposal.declined", name=self._name(pid)))
            self.proposal = None
            return True, msg("pref.answerSaved")
        pr["votes"][pid] = True
        if all(v is True for v in pr["votes"].values()):
            self._apply_proposal()
        return True, msg("pref.answerSaved")

    def _cancel_proposal(self, pid: str) -> Tuple[bool, str]:
        if not self.proposal or self.proposal["by"] != pid:
            return False, msg("pref.actionNotNow", action="propose_cancel")
        self.history.append(msg("pref.proposal.cancelled", name=self._name(pid)))
        self.proposal = None
        return True, msg("pref.answerSaved")

    def _apply_proposal(self) -> None:
        """Alle haben zugestimmt: Die restlichen Stiche gehen an den Spielführer oder an die Verteidiger, dann wird gewertet."""
        pr, self.proposal = self.proposal, None
        remaining = len(self.hands[self.declarer])
        if pr["kind"] == "declarer":
            self.tricks_taken[self.declarer] += remaining
        else:
            takers = self.whisters or self._defenders()
            for i in range(remaining):
                self.tricks_taken[takers[i % len(takers)]] += 1
        for p in self.player_ids:
            self.hands[p] = []
        self.history.append(msg("pref.proposal.accepted"))
        self._finish_hand(played=True)

    def _bot_vote(self, pid: str) -> bool:
        """Bots stimmen nur zu, wenn der Vorschlag für sie sicher nicht schlechter ist."""
        pr = self.proposal
        level = bid_level(self.contract)
        d_tricks = self.tricks_taken[self.declarer]
        if pid == self.declarer:
            return pr["kind"] == "declarer" or (self.contract != MISERE and d_tricks >= level)
        if pr["kind"] == "defenders":
            return True
        return False

    def _undo_discard(self, pid: str) -> Tuple[bool, str]:
        """„Вернуть“: Abwurf zurücknehmen und neu ansagen – einmal je Hand, solange noch niemand Whist/Pass gesagt hat."""
        if (self.phase != "whist" or pid != self.declarer or self.returned or self.forced_open
                or self.whist_answers or not self.discards):
            return False, msg("pref.actionNotNow", action="undo_discard")
        self.hands[pid].extend(self.discards)
        self.talon_shown = [c for c in self.hands[pid] if c.id in self.taken_ids]
        self.discards = []
        self.contract = None
        self.trump = None
        self.returned = True
        self.phase = "discard"
        self.current_index = self.player_ids.index(pid)
        self.history.append(msg("pref.undo", name=self._name(pid)))
        return True, msg("pref.answerSaved")

    def _leave(self, pid: str) -> Tuple[bool, str]:
        """„Уйти без 3-х“: Vor der Ansage aufgeben; drei fehlende Stiche zum Preis des Gebots gehen in den Berg."""
        if self.phase != "discard" or pid != self.declarer:
            return False, msg("pref.actionNotNow", action="leave")
        before = self._snapshot()
        points = bid_price(self.bid_value) * 3
        self.scores[pid]["mountain"] += points
        self.history.append(msg("pref.leaves", name=self._name(pid), points=points))
        self.contract = self.bid_value
        info: Dict[str, Any] = {
            "round": self.hand_number, "kind": "left", "declarer": pid, "contract": self.bid_value,
            "tricks": dict(self.tricks_taken), "whisters": [], "made": False,
            "price": bid_price(self.bid_value), "level": bid_level(self.bid_value), "required": 0,
            "rasp_coef": self.rasp_coef, "last_trick": None,
        }
        self._close_hand(info, before)
        return True, msg("pref.answerSaved")

    # ----- Whist -----
    def _whist(self, pid: str, yes: bool) -> Tuple[bool, str]:
        d1, d2 = self._defenders()
        dealer = self.player_ids[self.dealer_index]
        name = self._name(pid)
        if self.half_pending:                             # Reaktion auf den Halbwist von d2 (erst d1, zu viert danach Geber/in)
            self.history.append(msg("pref.whist" if yes else "pref.noWhist", name=name))
            if yes:                                       # Whist zurückgegeben: d2 verliert das Recht auf Whist
                self.half_pending = False
                self.half_whister = None
                self.whist_answers = {d1: True, d2: False} if pid == d1 else {d1: False, d2: False, dealer: True}
                return self._whist_done()
            if len(self.player_ids) == 4 and pid == d1:   # zu viert darf nach Pass von d1 noch die Gebende/der Gebende übernehmen
                self.current_index = self.dealer_index
                return True, msg("pref.answerSaved")
            self.half_pending = False
            self._finish_hand(played=False, half=d2)
            return True, msg("pref.halfWhist.done", name=self._name(d2))
        self.whist_answers[pid] = yes
        self.history.append(msg("pref.whist" if yes else "pref.noWhist", name=name))
        if pid == d1:
            self.current_index = self.player_ids.index(d2)
            return True, msg("pref.answerSaved")
        return self._whist_done()

    def _whist_half(self, pid: str) -> Tuple[bool, str]:
        d1, d2 = self._defenders()
        if (pid != d2 or self.whist_answers.get(d1) is not False or pid in self.whist_answers
                or bid_level(self.contract) not in (6, 7)):
            return False, msg("pref.actionNotNow", action="whist_half")
        self.half_whister = pid
        self.half_pending = True
        self.whist_answers[pid] = False
        self.history.append(msg("pref.halfWhist", name=self._name(pid)))
        self.current_index = self.player_ids.index(d1)
        return True, msg("pref.answerSaved")

    def _whist_done(self) -> Tuple[bool, str]:
        pool_order = list(self._defenders())
        if len(self.player_ids) == 4:
            pool_order.append(self.player_ids[self.dealer_index])
        self.whisters = [p for p in pool_order if self.whist_answers.get(p)]
        if not self.whisters:
            self._finish_hand(played=False)
            return True, msg("pref.nobodyWhist")
        if len(self.whisters) == 1:
            # Eine Person whistet allein: sie wählt, ob offen oder verdeckt gespielt wird
            self.awaiting_mode = True
            self.current_index = self.player_ids.index(self.whisters[0])
            return True, msg("pref.whistDeclared")
        self._begin_play()
        return True, msg("pref.whistDeclared")

    def _whist_mode(self, pid: str, open_play: bool) -> Tuple[bool, str]:
        self.awaiting_mode = False
        self.open_play = open_play
        self.controller_id = pid if open_play else None
        self.history.append(msg("pref.plays.open" if open_play else "pref.plays.closed", name=self._name(pid)))
        self._begin_play()
        return True, msg("pref.modeSaved")

    def _forced_mode(self, pid: str, play: bool) -> Tuple[bool, str]:
        d1, d2 = self._defenders()
        self.awaiting_mode = False
        self.open_play = True
        self.controller_id = d1 if play else d2
        if play:
            self.history.append(msg("pref.plays.play", name=self._name(d1)))
        else:
            self.history.append(msg("pref.plays.trust", name=self._name(d1), other=self._name(d2)))
        self._begin_play()
        return True, msg("pref.modeSaved")

    def _controls(self, actor: str, seat: Optional[str]) -> bool:
        """Offenes Spiel: Die whistende Person spielt auch die Karten der passenden Person."""
        return seat is not None and actor != seat and self._controller(seat) == actor

    def _controller(self, seat: str) -> str:
        if (self.phase == "play" and self.open_play and self.controller_id and seat != self.controller_id
                and self.declarer and seat in self._defenders()):
            return self.controller_id
        return seat

    def _begin_play(self) -> None:
        self.phase = "play"
        self.trump = bid_trump(self.contract)
        first = (self.dealer_index + 1) % len(self.player_ids)       # die Vorhand spielt aus
        self.current_index = first
        # Offenes Spiel: Spielt der Spielführer zuerst aus, liegen die Verteidiger-Hände nach seinem Ausspiel offen, sonst sofort
        self.defenders_open = bool(self.open_play and self.player_ids[first] != self.declarer)

    # ----- Spiel -----
    def _trick_cards(self) -> List[Card]:
        lead = [self.trick_lead] if self.trick_lead is not None else []
        return lead + [c for _, c in self.trick]

    def legal_for(self, pid: str) -> List[Card]:
        if self.phase != "play" or pid != self.current_player_id:
            return []
        return legal_cards(self.hands[pid], self._trick_cards(), self.trump)

    def _play(self, pid: str, card_id: Any) -> Tuple[bool, str]:
        card = next((c for c in self.hands[pid] if c.id == str(card_id)), None)
        if card is None:
            return False, msg("common.cardNotInHand")
        if card not in self.legal_for(pid):
            led = self._trick_cards()[0].suit
            if any(c.suit == led for c in self.hands[pid]):
                return False, msg("pref.followSuit")
            return False, msg("pref.mustTrump")
        self.hands[pid].remove(card)
        self.trick.append((pid, card))
        if self.open_play and not self.defenders_open:
            self.defenders_open = True                 # nach dem ersten Ausspielen des Spielführers legen die Verteidiger auf
        if len(self.trick) == sum(1 for p in self.player_ids if self._in_hand(p)):
            self._resolve_trick()
        else:
            self.current_index = self._next_seat(self.current_index)
        return True, msg("pref.played")

    def _resolve_trick(self) -> None:
        cards = [c for _, c in self.trick]
        lead = self.trick_lead
        if lead is not None:
            # Raspasovka mit Prikup-Karte: sie gibt nur die Farbe vor, die Stiche gewinnt die höchste Karte dieser Farbe
            cand = [i for i, c in enumerate(cards) if c.suit == lead.suit]
            idx = max(cand, key=lambda i: cards[i].rank.power) if cand else 0
            winner = self.trick[idx][0]
            if len(self.player_ids) == 4 and (not cand or lead.rank.power > cards[idx].rank.power):
                # Zu viert gehört die Prikup-Karte der Geberin/dem Geber: gewinnt sie, geht der Stich an ihn (in den Berg)
                winner = self.player_ids[self.dealer_index]
                idx = -1
        else:
            idx = trick_winner_index(cards, self.trump)
            winner = self.trick[idx][0]
        self.tricks_taken[winner] += 1
        self.played_ids.update(c.id for c in cards)
        if lead is not None:
            self.played_ids.add(lead.id)
        self.last_trick = {
            "plays": [{"player_id": p, "card": c.to_dict()} for p, c in self.trick],
            "winner_id": winner, "top_index": idx,
            "lead": lead.to_dict() if lead is not None else None,
        }
        self.trick_lead = self.rasp_leads.pop(0) if self.rasp_leads else None
        self.history.append(msg("pref.takesTrick", name=self._name(winner)))
        self.trick = []
        self.current_index = self.player_ids.index(winner)
        if self.contract == RASP and sum(self.tricks_taken.values()) < 3:
            self.current_index = (self.dealer_index + 1) % len(self.player_ids)   # Raspasovka: Stich 1–3 spielt immer die Vorhand aus
        if all(len(h) == 0 for h in self.hands.values()):
            self._finish_hand(played=True)

    # ---------- Wertung ----------
    def _snapshot(self) -> Dict[str, Dict[str, int]]:
        return {p: {"pool": self.scores[p]["pool"], "mountain": self.scores[p]["mountain"],
                    "whist": sum(self.whists[p].values()), "pairs": dict(self.whists[p])} for p in self.player_ids}

    def _pool_write(self, pid: str, points: int) -> None:
        """Schreibt Pulka-Punkte. Ist die Pulka voll (target_pool), wird jeder weitere Punkt als „Hilfe“ in die Pulka der Person
        mit der größten noch offenen Pulka geschrieben (bei Gleichstand: links vom Helfenden); der Helfende schreibt dafür
        10 Whists auf sie. Die Partie endet, wenn alle Pulkas voll sind."""
        if not self.pool_help or self.pool_end == "one":
            self.scores[pid]["pool"] += int(points)          # ohne Hilfe: die Pulka läuft über die Zielpunktzahl hinaus weiter
            return
        helps: Dict[Tuple[str, str], int] = {}
        n = len(self.player_ids)
        for _ in range(int(points)):
            cur = pid
            while True:
                if self.scores[cur]["pool"] < self.target_pool:
                    self.scores[cur]["pool"] += 1
                    break
                open_ = [p for p in self.player_ids if p != cur and self.scores[p]["pool"] < self.target_pool]
                if not open_:
                    break
                left = self.player_ids[(self.player_ids.index(cur) + 1) % n]
                best = max(open_, key=lambda p: (self.scores[p]["pool"], p == left))
                self.whists[cur][best] += 10
                helps[(cur, best)] = helps.get((cur, best), 0) + 1
                cur = best
        for (helper, to), k in helps.items():
            self.history.append(msg("pref.help", name=self._name(helper), to=self._name(to), points=k, whists=10 * k))

    def _finish_hand(self, played: bool, half: Optional[str] = None) -> None:
        before = self._snapshot()
        code = self.contract
        d = self.declarer
        info: Dict[str, Any] = {
            "round": self.hand_number, "kind": "rasp", "declarer": d, "contract": code,
            "tricks": dict(self.tricks_taken), "whisters": list(self.whisters), "made": None,
            "price": 0, "level": 0, "required": 0, "rasp_coef": self.rasp_coef,
        }
        if code == RASP:
            for p in self.player_ids:
                if self.tricks_taken[p] == 0:
                    if self._in_hand(p):
                        self._pool_write(p, self.rasp_coef)        # kein Stich: ein Pulka-Punkt
                else:
                    self.scores[p]["mountain"] += self.rasp_coef * self.tricks_taken[p]
            self.rasp_streak += 1
            self.history.append(msg("pref.raspasovka.done", tricks=", ".join(
                f"{self._name(p)} {self.tricks_taken[p]}" for p in self.player_ids)))
        else:
            price, level = bid_price(code), bid_level(code)
            info.update(price=price, level=level)
            if code == MISERE:
                info["kind"] = "misere"
                dt = self.tricks_taken[d]
                info["made"] = dt == 0
                if dt == 0:
                    self._pool_write(d, price)
                else:
                    self.scores[d]["mountain"] += price * dt        # Berg für den Spielführer, Whists je Stich an Verteidiger (zu viert auch Geber/in)
                    receivers = list(self.whisters)
                    if len(self.player_ids) == 4:
                        receivers.append(self.player_ids[self.dealer_index])
                    for w in receivers:
                        self.whists[w][d] += price * dt
            elif not played:
                info["kind"] = "passed"
                info["made"] = True
                self._pool_write(d, price)
                if half:                                   # Halbwist: halbe Norm (6: 2 Stiche, 7: 1 Stich), ohne Spiel
                    info["kind"] = "halfwhist"
                    info["whisters"] = [half]
                    self.whists[half][d] += price * (2 if level == 6 else 1)
            else:
                info["kind"] = "contract"
                dt = self.tricks_taken[d]
                def_tricks = sum(self.tricks_taken[p] for p in self._defenders())
                required = REQUIRED_WHIST[level]
                info["required"] = required
                info["made"] = dt >= level
                if dt >= level:
                    self._pool_write(d, price)
                else:
                    self.scores[d]["mountain"] += price * (level - dt)
                for w in self.whisters:
                    own = def_tricks if len(self.whisters) == 1 else self.tricks_taken[w]
                    self.whists[w][d] += price * own
                if dt < level:
                    receivers = list(self._defenders())
                    if len(self.player_ids) == 4:
                        receivers.append(self.player_ids[self.dealer_index])      # zu viert schreibt auch die Gebende/der Gebende
                    for q in receivers:          # fehlende Stiche des Spielführers: an beide Verteidiger, auch an die passende Person
                        self.whists[q][d] += price * (level - dt)
                if def_tricks < required and self.whisters:
                    if len(self.whisters) == 1:
                        self.scores[self.whisters[0]]["mountain"] += price * (required - def_tricks)
                    else:
                        half = required // 2
                        if half:                         # jede Person haftet nur für ihre eigenen fehlenden Stiche (halbe Pflicht)
                            for w in self.whisters:
                                self.scores[w]["mountain"] += price * max(0, half - self.tricks_taken[w])
                        else:                            # Pflicht 1 ist nicht teilbar: die zweite whistende Person haftet
                            self.scores[self.whisters[-1]]["mountain"] += price * (required - def_tricks)
        # Raspasovka-Serie endet nur durch ein gespieltes Spiel ab dem 7er (Misere zählt dazu)
        if code != RASP and info.get("made") and info["level"] >= 7:
            self.rasp_streak = 0
        self._close_hand(info, before)

    def _close_hand(self, info: Dict[str, Any], before: Dict[str, Dict[str, int]]) -> None:
        after = self._snapshot()
        # Letzter Stich der Hand: Er bleibt in der Rundenwertung erhalten
        info["last_trick"] = self.last_trick
        info["deltas"] = {p: {k: after[p][k] - before[p][k] for k in ("pool", "mountain", "whist")}
                          for p in self.player_ids}
        # Whist-Änderung je Paar (Whists von p auf q) für die Anzeige „Wert (+Änderung)“ im Pulka-Blatt
        info["whist_pairs"] = {p: {q: after[p]["pairs"][q] - before[p]["pairs"][q] for q in after[p]["pairs"]}
                               for p in self.player_ids}
        info["totals"] = {p: {k: after[p][k] for k in ("pool", "mountain", "whist")} for p in self.player_ids}
        self.round_summary = info
        self._log_summary(info)
        self.phase = "hand_over"                      # Pause, bis ein Mensch die nächste Hand startet
        self.hands = {p: [] for p in self.player_ids}
        self.trick = []
        self.proposal = None
        self.auto_players = set()
        reached = [self.scores[p]["pool"] >= self.target_pool for p in self.player_ids]
        if (any(reached) if self.pool_end == "one" else all(reached)):
            self._end_game()

    def _log_summary(self, info: Dict[str, Any]) -> None:
        d = info["declarer"]
        if info["kind"] == "passed":
            self.history.append(msg("pref.bothPass", name=self._name(d), points=info['price']))
        elif info["kind"] == "misere":
            self.history.append(msg("pref.misere.won" if info["made"] else "pref.misere.lost", name=self._name(d)))
        elif info["kind"] == "halfwhist":
            self.history.append(msg("pref.halfWhist.done", name=self._name(info["whisters"][0])))
        elif info["kind"] == "contract":
            n = info["tricks"][d]
            self.history.append(msg("pref.contract.made" if info["made"] else "pref.contract.failed",
                                   name=self._name(d), game=bid_label(info['contract']), tricks=n))

    def mountain_balance(self) -> Dict[str, int]:
        """Bergbilanz in Whists (klassischer Algorithmus): kleinster Berg wird allen abgezogen (Amnestie); jede Person schreibt
        (Rest × 10 ÷ Spielerzahl) auf jede andere Person, kaufmännisch auf ganze Whists gerundet (46,6 → 47)."""
        n = len(self.player_ids)
        low = min(self.scores[p]["mountain"] for p in self.player_ids)
        give = {p: (20 * (self.scores[p]["mountain"] - low) + n) // (2 * n) for p in self.player_ids}   # Rest × 10 ÷ n, halbe aufwärts
        return {p: sum(give[q] for q in self.player_ids if q != p) - (n - 1) * give[p] for p in self.player_ids}

    def pool_balance(self) -> Dict[str, int]:
        """Pulkabilanz in Whists: je Paar 10 × (Pulka A − Pulka B) ÷ Spielerzahl, kaufmännisch gerundet (halbe von null weg);
        A bekommt den Betrag, B gibt ihn. Dadurch ganze Zahlen und Summe 0."""
        n = len(self.player_ids)
        out = {p: 0 for p in self.player_ids}
        for i, a in enumerate(self.player_ids):
            for b in self.player_ids[i + 1:]:
                x = 10 * (self.scores[a]["pool"] - self.scores[b]["pool"])
                d = (2 * abs(x) + n) // (2 * n) * (1 if x >= 0 else -1)
                out[a] += d
                out[b] -= d
        return out

    def final_results(self) -> Dict[str, Dict[str, float]]:
        mount = self.mountain_balance()
        pools = self.pool_balance()
        out: Dict[str, Dict[str, float]] = {}
        for p in self.player_ids:
            pool = float(pools[p])
            mountain = float(mount[p])
            whist = sum(self.whists[p][q] - self.whists[q][p] for q in self.player_ids if q != p)
            out[p] = {"pool": round(pool, 1), "mountain": round(mountain, 1), "whist": round(float(whist), 1),
                      "total": round(pool + mountain + whist, 1)}
        return out

    def _end_game(self) -> None:
        self.game_over = True
        self.trick = []
        self.results = self.final_results()
        top = max(r["total"] for r in self.results.values())
        self.winners = [p for p in self.player_ids if self.results[p]["total"] == top]
        self.losers = [p for p in self.player_ids if self.results[p]["total"] < 0 and p not in self.winners]
        self.history.append(msg("pref.match.won", name=', '.join(self._name(p) for p in self.winners)))

    def is_game_over(self) -> bool:
        return self.game_over

    def result_for(self, player_id: str) -> GameResult:
        if player_id in self.losers:
            outcome = "lost"
        elif not self.losers:
            outcome = "draw"
        elif player_id in self.winners:
            outcome = "won"
        else:
            outcome = "not_lost"
        # Wertung = eigener Endstand (gerundet, bei Plus mindestens 1); 0 oder Minus regelt scoring.award_result
        total = self.results.get(player_id, {}).get("total", 0)
        points = max(1, int(total + 0.5)) if total > 0 else 0
        return GameResult(outcome="lost" if total <= 0 else outcome, final_points=points)

    def _can_auto_at_table(self, pid: str, ctx: EngineContext) -> bool:
        return self.can_auto(pid) and all(ctx.is_bot(p) for p in self.player_ids if p != pid)

    def view_extras(self, player_id: str, ctx: EngineContext) -> Dict[str, Any]:
        return {"auto": {"can": self._can_auto_at_table(player_id, ctx), "on": player_id in self.auto_players}}

    def meta_action(
        self, player_id: str, action: str, data: Dict[str, Any], ctx: EngineContext
    ) -> Optional[Tuple[bool, str]]:
        if action != "auto_play":
            return None
        if not self._can_auto_at_table(player_id, ctx):
            return False, msg("pref.noAutoPlay")
        mode = "instant" if (data or {}).get("mode") == "instant" else "watch"
        self.auto_players.add(player_id)
        if mode == "instant":
            hand, game = self.hand_number, self.game_id
            for _ in range(200):                      # eine Hand hat höchstens 30 Karten
                if self.game_over or self.hand_number != hand or self.game_id != game or self.phase != "play":
                    break
                if not self.bot_turn(ctx.is_bot):
                    break
                ctx.note_move()
        return True, msg("pref.autoPlayed") if mode == "instant" else msg("pref.watching")

    # ---------- Ansichten ----------
    def _role(self, pid: str) -> Optional[str]:
        """Rolle für die Anzeige: Spielführer, Whist, Pass (nur bei Antwort „kein Whist“) oder Verteidiger bei Misere."""
        if self.declarer is None or self.contract in (None, RASP):
            return None
        if pid == self.declarer:
            return "declarer"
        if self.contract == MISERE:
            return "defender"
        if pid in self.whisters:
            return "whist"
        if self.whist_answers.get(pid) is False:
            return "pass"
        return None

    def first_player_id(self) -> Optional[str]:
        """Wer in dieser Hand als Erste/r „geht“: die Person links vom Geber (Vorhand), sie spielt auch aus."""
        return self.player_ids[(self.dealer_index + 1) % len(self.player_ids)]

    def can_auto(self, pid: str) -> bool:
        """Pass-Spieler (Whist abgelehnt, ein anderer sagt Whist): Seine Karten kann die KI spielen."""
        return (not self.game_over and self.phase == "play" and pid in self.hands
                and self.contract not in (None, RASP, MISERE) and pid != self.declarer
                and self.whist_answers.get(pid) is False and bool(self.whisters)
                and not self.open_play and pid not in self.auto_players)

    def _public(self) -> Dict[str, Any]:
        cur = self.current_player_id
        in_play = self.phase == "play" and not self.game_over
        exposed = None
        if in_play and self.declarer and self.open_play and self.defenders_open:
            # V otkrytuju bzw. Misere nach dem ersten Ausspielen: die Hände beider Verteidiger liegen offen
            exposed = [{"player_id": p, "cards": [c.to_dict() for c in self.hands[p]]} for p in self._defenders()]
        return {
            "game_type": "preferans",
            "game_id": self.game_id,
            "table_id": self.table_id,
            "variant": "classic",
            "round_number": self.hand_number,
            "game_over": self.game_over,
            "phase": self.phase,
            "ladder": LADDER,
            "target_pool": self.target_pool,
            "pool_end": self.pool_end,
            "pool_help": self.pool_help,
            "pool_total": sum(self.scores[p]["pool"] for p in self.player_ids),
            "dealer_id": self.player_ids[self.dealer_index],
            "current_player_id": cur,
            "actor_id": self._controller(cur) if cur else None,     # wer jetzt klicken darf (bei offenem Spiel die whistende Person)
            "whist_choice": self.awaiting_mode,
            "forced_open": self.forced_open,
            "half_whister": self.half_whister,
            "half_pending": self.half_pending,
            "can_half": bool(self.phase == "whist" and not self.awaiting_mode and not self.half_pending and self.contract
                             and self.contract not in (RASP, MISERE) and bid_level(self.contract) in (6, 7)
                             and cur == self._defenders()[1] and self.whist_answers.get(self._defenders()[0]) is False),
            "can_undo": bool(self.phase == "whist" and not self.returned and not self.forced_open and not self.whist_answers
                             and self.discards),
            "can_leave": self.phase == "discard",
            "can_propose": self._can_propose(),
            "proposal": ({"by": self.proposal["by"], "kind": self.proposal["kind"],
                          "votes": {p: v for p, v in self.proposal["votes"].items()}} if self.proposal else None),
            "trick_lead": self.trick_lead.to_dict() if self.trick_lead is not None else None,
            "bidding": {
                "current_bid": self.bid_value, "holder_id": self.bid_holder, "passed": sorted(self.passed),
                "min_index": self._min_bid_index(cur) if (self.bid_value and cur) else 0,
                "bids": dict(self.bids),
            },
            "first_player_id": self.first_player_id(),
            "contract": self.contract,
            "declarer_id": self.declarer,
            "price": bid_price(self.contract) if self.contract not in (None, RASP) else 0,
            "required_whist": REQUIRED_WHIST[bid_level(self.contract)] if self.contract not in (None, RASP, MISERE) else 0,
            "whisters": list(self.whisters),
            "whist_answers": dict(self.whist_answers),
            "open_play": self.open_play,
            "exposed": exposed,
            "rasp_coef": self.rasp_coef,
            "trump_suit": self.trump.value if self.trump else None,
            "talon": self._talon_view(),
            "trick": [{"player_id": p, "card": c.to_dict()} for p, c in self.trick],
            "last_trick": self.last_trick if not self.trick else None,
            "tricks_taken": dict(self.tricks_taken),
            "players": [
                {"id": pid, "card_count": len(self.hands[pid]), "is_current": pid == cur, "is_active": True,
                 "tricks": self.tricks_taken[pid], "role": self._role(pid),
                 "passed": pid in self.passed and self.phase == "bidding",
                 "is_dealer": pid == self.player_ids[self.dealer_index],
                 "sits_out": not self._in_hand(pid)}
                for pid in self.player_ids
            ],
            "scores": {p: {"pool": self.scores[p]["pool"], "mountain": self.scores[p]["mountain"],
                           "whist": sum(self.whists[p].values())} for p in self.player_ids},
            "whists": {p: dict(self.whists[p]) for p in self.player_ids},
            "round_summary": self.round_summary,
            "results": self.results,
            "winners": self.winners,
            "losers": self.losers,
            "history": wire_all(self.history[-14:]),
        }

    def _talon_view(self) -> Dict[str, Any]:
        if self.talon_shown and self.phase == "discard":
            # Der Spielführer hat den Prikup genommen: beide Karten liegen für alle offen, bis er sein Spiel ansagt
            return {"count": 0, "open": True, "cards": [c.to_dict() for c in self.talon_shown], "taken": True}
        if self.contract == RASP:
            return {"count": 0, "open": True, "cards": [c.to_dict() for c in self.rasp_leads]}
        return {"count": len(self.talon) if self.phase == "bidding" and not self.talon_open else 0,
                "open": self.talon_open,
                "cards": [c.to_dict() for c in self.talon] if self.talon_open else []}

    def get_player_view(self, player_id: str) -> Dict[str, Any]:
        view = self._public()
        view["my_hand"] = [c.to_dict() for c in self.hands.get(player_id, [])]
        view["my_legal"] = [c.id for c in self.legal_for(player_id)]
        seat = self.current_player_id
        view["bid_lock"] = self.bid_kinds.get(player_id)
        view["control"] = None
        if self.phase == "play" and self._controls(player_id, seat):
            view["control"] = {"player_id": seat, "legal": [
                c.id for c in legal_cards(self.hands[seat], self._trick_cards(), self.trump)]}
        view["taken_ids"] = list(self.taken_ids) if self.phase == "discard" and player_id == self.declarer else []
        return view

    def get_spectator_view(self) -> Dict[str, Any]:
        view = self._public()
        view["my_hand"] = []
        view["my_legal"] = []
        view["bid_lock"] = None
        view["control"] = None
        view["taken_ids"] = []
        return view

    # ---------- Bot ----------
    def _bot_probs(self, pid: str) -> Dict[str, float]:
        key = (self.hand_number, pid)
        if key not in self._bot_cache:
            self._bot_cache = {k: v for k, v in self._bot_cache.items() if k[0] == self.hand_number}
            self._bot_cache[key] = evaluate_bids(self.hands[pid])
        return self._bot_cache[key]

    def _bot_card(self, pid: str) -> Card:
        hand = self.hands[pid]
        known = set(self.played_ids) | {c.id for c in hand} | {c.id for _, c in self.trick}
        if self.talon_open:
            known |= {c.id for c in self.talon} | {c.id for c in self.rasp_leads}
        trick = list(self.trick)
        if self.trick_lead is not None:
            known.add(self.trick_lead.id)
            trick = [("__talon__", self.trick_lead)] + trick
        if self.contract == RASP:
            mode, allies = "avoid", frozenset()
        elif self.contract == MISERE:
            mode, allies = ("avoid" if pid == self.declarer else "lowest"), frozenset()
        else:
            mode = "win"
            allies = frozenset() if pid == self.declarer else frozenset(p for p in self._defenders() if p != pid)
        return choose_card(hand, trick, self.trump, mode, known, allies)

    def waiting_actor(self) -> Optional[str]:
        seat = self.current_player_id
        if self.game_over or seat is None:
            return None
        if self.proposal:                                 # zuerst die ausstehende Antwort auf den Vorschlag
            return next((p for p, v in self.proposal["votes"].items() if v is None), None)
        return self._controller(seat)

    def turn_signature(self) -> Any:
        return (self.hand_number, self.phase, self.current_index, len(self.history), len(self.trick),
                sum(self.tricks_taken.values()), self.awaiting_mode, self.half_pending, bool(self.proposal))

    def timeout_move(self) -> bool:
        """Zeitüberschreitung: Die KI führt den Zug der handelnden Person aus (ein Vorschlag wird abgelehnt)."""
        if self.proposal:
            voter = self.waiting_actor()
            return bool(voter) and self._vote(voter, False)[0]
        return self.bot_turn(lambda p: True)

    def bot_turn(self, is_bot) -> bool:
        if self.proposal:                                 # offener Vorschlag: Bots antworten, Menschen entscheiden selbst
            for p, v in self.proposal["votes"].items():
                if v is None and is_bot(p):
                    return self._vote(p, self._bot_vote(p))[0]
            return False
        pid = self.current_player_id
        if pid is None:
            return False
        actor = self._controller(pid)       # bei offenem Spiel zieht die whistende Person für die passende Person
        if not (is_bot(actor) or actor in self.auto_players):
            return False
        ok = False
        if self.phase == "bidding":
            code = bot_choose_bid(self._bot_probs(pid), self.bid_value, self._min_bid_index(pid), self.bid_kinds.get(pid))
            ok, _ = self.process_action(pid, "bid", {"bid": code}) if code else self.process_action(pid, "bid_pass", {})
            if not ok:
                ok, _ = self.process_action(pid, "bid_pass", {})
        elif self.phase == "discard":
            discard, code = bot_choose_declare(self.hands[pid], self.bid_value)
            ok, _ = self.process_action(pid, "declare", {"card_ids": [c.id for c in discard], "contract": code})
            if not ok:    # Sicherheitsnetz: niedrigste Karten abwerfen, Gebot unverändert spielen
                low = sorted(self.hands[pid], key=power)[:2]
                fallback = self.bid_value
                ok, _ = self.process_action(pid, "declare", {"card_ids": [c.id for c in low], "contract": fallback})
        elif self.phase == "whist" and self.awaiting_mode:
            if self.forced_open:
                ok, _ = self.process_action(pid, "whist_play", {})
            else:
                ok, _ = self.process_action(pid, "whist_open" if bid_level(self.contract) >= 7 else "whist_closed", {})
        elif self.phase == "whist":
            if self.half_pending and not self._in_hand(pid):
                ok, _ = self.process_action(pid, "whist_pass", {})
            else:
                yes = bot_wants_whist(self.hands[pid], self.contract)
                if yes or self.half_pending:
                    ok, _ = self.process_action(pid, "whist" if yes else "whist_pass", {})
                elif self._public()["can_half"]:
                    ok, _ = self.process_action(pid, "whist_half", {})   # Halbwist ist besser als Pass
                else:
                    ok, _ = self.process_action(pid, "whist_pass", {})
        elif self.phase == "play":
            card = self._bot_card(pid)
            ok, _ = self.process_action(actor, "play", {"card_id": card.id})
            if not ok:
                legal = self.legal_for(pid)
                if legal:
                    ok, _ = self.process_action(actor, "play", {"card_id": legal[0].id})
        return ok
