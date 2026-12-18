import random
import unittest

from backend.app.games.durak.cards import Card, Rank, Suit
from backend.app.games.preferans.engine import (
    PreferansEngine, LADDER, LADDER_INDEX, MISERE, RASP, bid_level, bid_price, bid_label, legal_cards,
    trick_winner_index, create_deck, choose_card, evaluate_bids, bot_choose_bid, REQUIRED_WHIST,
)

S, H, D, C = Suit.SPADES, Suit.HEARTS, Suit.DIAMONDS, Suit.CLUBS
IDS = ["a", "b", "c"]


def card(rank: str, suit: Suit) -> Card:
    return Card(suit, Rank(rank))


def cards(*specs):
    return [card(r, s) for r, s in specs]


def auto_turn(e, is_bot=lambda p: True):
    """Ein Bot-Zug; zwischen zwei Händen drückt stellvertretend ein Mensch „Nächste Hand“."""
    if e.phase == "hand_over":
        return e.process_action("a", "next_hand", {})[0]
    return e.bot_turn(is_bot)


def fresh():
    e = PreferansEngine("t", IDS, {"names": {"a": "Anna", "b": "Boris", "c": "Clara"}})
    e.start()
    return e


def act(e, pid, action, **data):
    return e.process_action(pid, action, data)


def to_discard(e, bid="6s"):
    """a bietet, b und c passen -> a hat den Prikup (12 Karten)."""
    assert act(e, "a", "bid", bid=bid)[0]
    assert act(e, "b", "bid_pass")[0]
    assert act(e, "c", "bid_pass")[0]
    assert e.phase == "discard"


def declare_low(e, code):
    discard = [c.id for c in sorted(e.hands["a"], key=lambda c: c.rank.power)[:2]]
    return act(e, "a", "declare", card_ids=discard, contract=code)


class TestBiddingRulesAndMisereOpen(unittest.TestCase):
    def test_equal_bid_only_across_a_passer(self):
        e = fresh()                                           # Vorhand a, dann b, dann c
        self.assertTrue(act(e, "a", "bid", bid="6s")[0])
        self.assertTrue(act(e, "b", "bid", bid="6c")[0])
        self.assertFalse(act(e, "c", "bid", bid="6c")[0])      # direkt hinter dem Bietenden: nur überbieten
        self.assertTrue(act(e, "c", "bid_pass")[0])
        self.assertEqual(e.get_player_view("a")["bidding"]["min_index"], LADDER_INDEX["6c"])    # c hat gepasst: Wiederholung erlaubt
        self.assertTrue(act(e, "a", "bid", bid="6c")[0])
        self.assertEqual(e.bid_holder, "a")
        self.assertEqual(e.get_player_view("b")["bidding"]["min_index"], LADDER_INDEX["6c"] + 1)
        self.assertFalse(act(e, "b", "bid", bid="6c")[0])

    def test_no_equal_bid_without_a_passer_in_between(self):
        e = fresh()
        act(e, "a", "bid", bid="6s")
        act(e, "b", "bid", bid="6c")
        act(e, "c", "bid", bid="6d")
        self.assertEqual(e.get_player_view("a")["bidding"]["min_index"], LADDER_INDEX["6d"] + 1)
        self.assertFalse(act(e, "a", "bid", bid="6d")[0])

    def test_forehand_cannot_match_its_own_bid(self):
        e = fresh()
        self.assertTrue(act(e, "a", "bid", bid="6s")[0])
        act(e, "b", "bid_pass")
        act(e, "c", "bid_pass")
        self.assertEqual(e.phase, "discard")

    def test_misere_not_allowed_after_another_bid(self):
        e = fresh()
        self.assertTrue(act(e, "a", "bid", bid="6s")[0])
        self.assertTrue(act(e, "b", "bid", bid=MISERE)[0])
        act(e, "c", "bid_pass")
        ok, text = act(e, "a", "bid", bid=MISERE)              # a bot schon ein anderes Gebot
        self.assertFalse(ok)
        self.assertIn("Misere", text)
        self.assertEqual(e.get_player_view("a")["bid_lock"], "x")
        self.assertTrue(act(e, "a", "bid", bid="9s")[0])
        self.assertTrue(act(e, "b", "bid", bid="10s")[0])      # umgekehrt gibt es keine Sperre

    def test_bot_respects_the_lock(self):
        probs = {code: 1.0 for code in LADDER}
        self.assertNotEqual(bot_choose_bid(probs, None, None, "x"), MISERE)
        self.assertEqual(bot_choose_bid(probs, "6s", None, "m"), "6c")
        self.assertEqual(bot_choose_bid(probs, "6s"), "6c")
        self.assertEqual(bot_choose_bid(probs, "6s", LADDER_INDEX["6s"]), "6s")


class TestRules(unittest.TestCase):
    def test_ladder_order_and_prices(self):
        self.assertEqual(len(LADDER), 26)
        self.assertEqual(LADDER[:6], ["6s", "6c", "6d", "6h", "6n", "7s"])
        self.assertEqual(LADDER[LADDER_INDEX[MISERE] - 1], "8n")
        self.assertEqual(LADDER[LADDER_INDEX[MISERE] + 1], "9s")
        self.assertEqual(LADDER[-1], "10n")
        self.assertEqual([bid_price(f"{lv}s") for lv in (6, 7, 8, 9, 10)], [2, 4, 6, 8, 10])
        self.assertEqual(bid_price(MISERE), 10)
        self.assertEqual(bid_level("8h"), 8)
        self.assertEqual(bid_label("6n"), "6 NT")
        self.assertEqual(bid_label("7h"), "7♥")
        self.assertEqual(len(create_deck()), 32)
        self.assertNotIn(Rank.SIX, {c.rank for c in create_deck()})

    def test_legal_cards_follow_suit_then_trump(self):
        hand = cards(("7", S), ("A", S), ("K", H), ("8", D))
        self.assertEqual(len(legal_cards(hand, [], H)), 4)
        self.assertEqual({c.id for c in legal_cards(hand, cards(("9", S)), H)}, {"7_spades", "A_spades"})
        self.assertEqual([c.id for c in legal_cards(hand, cards(("9", C)), H)], ["K_hearts"])   # Trumpfzwang
        self.assertEqual(len(legal_cards(hand, cards(("9", C)), None)), 4)                        # ohne Trumpf frei
        self.assertEqual(len(legal_cards(cards(("7", S), ("8", D)), cards(("9", C)), H)), 2)      # weder Farbe noch Trumpf

    def test_trick_winner(self):
        self.assertEqual(trick_winner_index(cards(("9", S), ("A", S), ("K", S)), None), 1)
        self.assertEqual(trick_winner_index(cards(("9", S), ("A", D), ("K", D)), None), 0)       # Fremdfarbe sticht nicht
        self.assertEqual(trick_winner_index(cards(("A", S), ("7", H), ("K", H)), H), 2)          # höchster Trumpf
        self.assertEqual(trick_winner_index(cards(("A", S), ("7", H), ("K", S)), H), 1)


class TestBidding(unittest.TestCase):
    def test_deal(self):
        e = fresh()
        self.assertEqual([len(e.hands[p]) for p in IDS], [10, 10, 10])
        self.assertEqual(len(e.talon), 2)
        self.assertEqual(len({c.id for p in IDS for c in e.hands[p]} | {c.id for c in e.talon}), 32)
        self.assertEqual(e.phase, "bidding")
        self.assertEqual(e.current_player_id, "a")
        self.assertEqual(e.player_ids[e.dealer_index], "c")

    def test_turn_order_and_invalid_bids(self):
        e = fresh()
        self.assertFalse(act(e, "b", "bid", bid="6s")[0])            # nicht am Zug
        self.assertFalse(act(e, "a", "bid", bid="11s")[0])
        self.assertFalse(act(e, "a", "play", card_id="x")[0])         # falsche Phase
        self.assertTrue(act(e, "a", "bid", bid="7h")[0])
        self.assertFalse(act(e, "b", "bid", bid="7h")[0])            # nicht höher
        self.assertFalse(act(e, "b", "bid", bid="7d")[0])
        self.assertTrue(act(e, "b", "bid", bid="7n")[0])
        self.assertEqual(e.current_player_id, "c")

    def test_auction_goes_back_to_the_previous_bidder(self):
        e = fresh()
        act(e, "a", "bid", bid="6s")
        act(e, "b", "bid", bid="6c")
        act(e, "c", "bid_pass")
        self.assertEqual(e.current_player_id, "a")                   # a darf überbieten oder passen
        act(e, "a", "bid", bid="6d")
        self.assertEqual(e.current_player_id, "b")
        act(e, "b", "bid_pass")
        self.assertEqual(e.phase, "discard")
        self.assertEqual(e.declarer, "a")
        self.assertEqual(e.contract, None)
        self.assertEqual(len(e.hands["a"]), 12)

    def test_last_player_may_take_the_minimum(self):
        e = fresh()
        act(e, "a", "bid_pass")
        act(e, "b", "bid_pass")
        self.assertEqual(e.current_player_id, "c")
        self.assertTrue(act(e, "c", "bid", bid="6s")[0])
        self.assertEqual(e.declarer, "c")
        self.assertEqual(e.phase, "discard")

    def test_all_pass_starts_raspasovka(self):
        e = fresh()
        for p in IDS:
            self.assertTrue(act(e, p, "bid_pass")[0])
        self.assertEqual(e.contract, RASP)
        self.assertEqual(e.phase, "play")
        self.assertTrue(e.talon_open)
        self.assertEqual(e.current_player_id, "a")
        self.assertIsNone(e.trump)


class TestDeclareAndWhist(unittest.TestCase):
    def test_declare_validation(self):
        e = fresh()
        to_discard(e, "7h")
        hand = [c.id for c in e.hands["a"]]
        self.assertFalse(act(e, "a", "declare", card_ids=hand[:1], contract="7h")[0])
        self.assertFalse(act(e, "a", "declare", card_ids=[hand[0], hand[0]], contract="7h")[0])
        self.assertFalse(act(e, "a", "declare", card_ids=hand[:2], contract="6n")[0])     # niedriger als das Gebot
        self.assertFalse(act(e, "a", "declare", card_ids=hand[:2], contract=MISERE)[0])
        self.assertFalse(act(e, "a", "declare", card_ids=["x_y", hand[1]], contract="7h")[0])
        ok, msg = act(e, "a", "declare", card_ids=hand[:2], contract="8s")             # höher ist erlaubt
        self.assertTrue(ok, msg)
        self.assertEqual(len(e.hands["a"]), 10)
        self.assertEqual(e.contract, "8s")
        self.assertEqual(e.trump, S)
        self.assertEqual(e.phase, "whist")
        self.assertEqual(e.current_player_id, "b")

    def test_both_pass_scores_the_price_without_playing(self):
        e = fresh()
        to_discard(e, "6s")
        self.assertTrue(declare_low(e, "7c")[0])
        self.assertTrue(act(e, "b", "whist_pass")[0])
        self.assertEqual(e.current_player_id, "c")
        self.assertTrue(act(e, "c", "whist_pass")[0])
        self.assertEqual(e.scores["a"]["pool"], 4)
        self.assertEqual(e.round_summary["kind"], "passed")
        self.assertEqual((e.phase, e.hand_number), ("hand_over", 1))                  # keine neuen Karten ohne Menschen

    def test_single_whist_asks_for_open_or_closed(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist_pass")
        act(e, "c", "whist")
        self.assertEqual(e.phase, "whist")
        self.assertTrue(e.awaiting_mode)
        self.assertEqual(e.current_player_id, "c")
        self.assertTrue(e.get_player_view("c")["whist_choice"])
        self.assertFalse(act(e, "c", "whist")[0])                  # jetzt zählt nur die Wahl der Spielart
        self.assertFalse(act(e, "a", "whist_open")[0])             # nur die whistende Person
        self.assertTrue(act(e, "c", "whist_closed")[0])
        self.assertEqual(e.phase, "play")
        self.assertFalse(e.open_play)
        self.assertIsNone(e.get_player_view("b")["exposed"])
        self.assertEqual(e.current_player_id, "a")

    def test_open_play_shows_both_defender_hands_and_whister_plays_both(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist_pass")
        act(e, "c", "whist")
        self.assertTrue(act(e, "c", "whist_open")[0])
        self.assertEqual(e.phase, "play")
        self.assertTrue(e.open_play)
        self.assertEqual(e.whisters, ["c"])
        self.assertIsNone(e.get_player_view("b")["exposed"])                 # a (Spielführer) spielt zuerst aus: erst danach offen
        # a spielt aus, dann ist b an der Reihe, aber c zieht für b
        a_card = e.legal_for("a")[0]
        self.assertTrue(act(e, "a", "play", card_id=a_card.id)[0])
        for viewer in ("a", "b", "c"):
            exposed = e.get_player_view(viewer)["exposed"]
            self.assertEqual([x["player_id"] for x in exposed], ["b", "c"])
            self.assertEqual(len(next(x for x in exposed if x["player_id"] == "c")["cards"]), 10)
        self.assertEqual({c["id"] for c in e.get_spectator_view()["exposed"][0]["cards"]}, {c.id for c in e.hands["b"]})
        self.assertEqual(e.current_player_id, "b")
        self.assertEqual(e.get_player_view("c")["actor_id"], "c")
        ctrl = e.get_player_view("c")["control"]
        self.assertEqual(ctrl["player_id"], "b")
        self.assertTrue(ctrl["legal"])
        self.assertIsNone(e.get_player_view("b")["control"])
        b_card = next(c for c in e.hands["b"] if c.id == ctrl["legal"][0])
        self.assertFalse(act(e, "b", "play", card_id=b_card.id)[0])        # die passende Person darf nicht ziehen
        self.assertFalse(act(e, "a", "play", card_id=b_card.id)[0])
        self.assertFalse(e.can_auto("b"))
        ok, text = act(e, "c", "play", card_id=b_card.id)
        self.assertTrue(ok, text)
        self.assertEqual(len(e.hands["b"]), 9)
        self.assertEqual(e.current_player_id, "c")

    def test_prikup_is_shown_open_until_the_declaration(self):
        e = fresh()
        talon = {c.id for c in e.talon}
        to_discard(e, "6s")
        for viewer in ("a", "b", "c"):
            tal = e.get_player_view(viewer)["talon"]
            self.assertTrue(tal["open"])
            self.assertEqual({c["id"] for c in tal["cards"]}, talon)
        self.assertEqual({c["id"] for c in e.get_spectator_view()["talon"]["cards"]}, talon)
        self.assertTrue(declare_low(e, "6s")[0])
        self.assertEqual(e.get_player_view("b")["talon"]["cards"], [])
        self.assertFalse(e.get_player_view("b")["talon"]["open"])

    def test_two_whisters_play_closed(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist")
        act(e, "c", "whist")
        self.assertFalse(e.open_play)
        self.assertFalse(e.awaiting_mode)
        self.assertEqual(e.phase, "play")
        self.assertIsNone(e.get_player_view("b")["exposed"])
        self.assertEqual(e.get_player_view("b")["players"][1]["role"], "whist")

    def test_misere_takes_the_talon_and_plays_open_with_forced_whist(self):
        e = fresh()
        act(e, "a", "bid", bid=MISERE)
        act(e, "b", "bid_pass")
        act(e, "c", "bid_pass")
        self.assertEqual(e.phase, "discard")
        self.assertEqual(len(e.hands["a"]), 12)
        ids = [c.id for c in e.hands["a"][:2]]
        self.assertTrue(act(e, "a", "declare", card_ids=ids, contract="6s")[0])      # nach Misere-Gebot: immer Misere
        self.assertEqual(e.contract, MISERE)
        self.assertEqual(e.phase, "whist")
        self.assertTrue(e.forced_open and e.awaiting_mode)
        self.assertEqual(e.whisters, ["b", "c"])
        self.assertEqual(e.current_player_id, "b")
        self.assertFalse(act(e, "c", "whist_play")[0])
        self.assertFalse(act(e, "b", "whist_pass")[0])
        self.assertTrue(act(e, "b", "whist_trust")[0])                              # „Доверяю“: c spielt beide Hände
        self.assertEqual(e.phase, "play")
        self.assertTrue(e.open_play)
        self.assertEqual(e.controller_id, "c")
        self.assertEqual(e.current_player_id, "a")                                   # die Vorhand spielt aus
        self.assertIsNone(e.get_player_view("b")["exposed"])
        act(e, "a", "play", card_id=e.legal_for("a")[0].id)
        self.assertEqual(len(e.get_player_view("a")["exposed"]), 2)
        self.assertEqual(e.get_player_view("c")["control"]["player_id"], "b")
        self.assertFalse(act(e, "b", "play", card_id=e.hands["b"][0].id)[0])

    def test_ten_trick_game_is_forced_open_and_player_can_keep_it(self):
        e = fresh()
        act(e, "a", "bid", bid="10s")
        act(e, "b", "bid_pass")
        act(e, "c", "bid_pass")
        ids = [c.id for c in e.hands["a"][:2]]
        self.assertTrue(act(e, "a", "declare", card_ids=ids, contract="10s")[0])
        self.assertTrue(e.forced_open)
        self.assertTrue(act(e, "b", "whist_play")[0])
        self.assertEqual(e.controller_id, "b")
        self.assertEqual(e.get_player_view("a")["required_whist"], 0)

    def test_the_forehand_leads_the_first_trick(self):
        e = fresh()                                                                  # Geber c, Vorhand a
        act(e, "a", "bid_pass")
        act(e, "b", "bid", bid="6s")
        act(e, "c", "bid_pass")
        self.assertEqual(e.declarer, "b")
        act(e, "b", "declare", card_ids=[c.id for c in e.hands["b"][:2]], contract="6s")
        act(e, "c", "whist")
        act(e, "a", "whist")
        self.assertEqual(e.phase, "play")
        self.assertEqual(e.current_player_id, "a")

    def test_half_whist_for_six_and_seven(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        self.assertFalse(act(e, "b", "whist_half")[0])                              # nur nach Pass der ersten Person und als zweite Person
        act(e, "b", "whist_pass")
        self.assertTrue(e.get_player_view("c")["can_half"])
        self.assertTrue(act(e, "c", "whist_half")[0])
        self.assertTrue(e.half_pending)
        self.assertEqual(e.current_player_id, "b")
        self.assertTrue(act(e, "b", "whist_pass")[0])                               # Halbwist akzeptiert
        self.assertEqual(e.round_summary["kind"], "halfwhist")
        self.assertEqual(e.round_summary["deltas"]["a"]["pool"], 2)
        self.assertEqual(e.round_summary["deltas"]["c"]["whist"], 2 * 2)             # 6: halbe Norm = 2 Stiche
        pairs = e.round_summary["whist_pairs"]                                       # Änderung je Paar (Anzeige „Wert (+Änderung)“)
        self.assertEqual(pairs["c"]["a"], 2 * 2)
        self.assertEqual(sum(pairs["c"].values()), e.round_summary["deltas"]["c"]["whist"])
        self.assertEqual(pairs["b"]["a"], 0)
        self.assertEqual((e.phase, e.hand_number), ("hand_over", 1))                  # keine neuen Karten ohne Menschen

    def test_half_whist_can_be_returned_and_not_on_eight(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist_pass")
        act(e, "c", "whist_half")
        self.assertTrue(act(e, "b", "whist")[0])                                    # Whist zurückgegeben
        self.assertEqual(e.whisters, ["b"])
        self.assertTrue(e.awaiting_mode)
        e = fresh()
        act(e, "a", "bid", bid="8s")
        act(e, "b", "bid_pass")
        act(e, "c", "bid_pass")
        act(e, "a", "declare", card_ids=[c.id for c in e.hands["a"][:2]], contract="8s")
        act(e, "b", "whist_pass")
        self.assertFalse(e.get_player_view("c")["can_half"])
        self.assertFalse(act(e, "c", "whist_half")[0])

    def test_take_back_the_discard_once_and_leave_without_three(self):
        e = fresh()
        to_discard(e, "6s")
        self.assertTrue(e.get_player_view("a")["can_leave"])
        declare_low(e, "6s")
        self.assertTrue(e.get_player_view("a")["can_undo"])
        self.assertFalse(act(e, "b", "undo_discard")[0])                            # nur der Spielführer
        self.assertTrue(act(e, "a", "undo_discard")[0])
        self.assertEqual(e.phase, "discard")
        self.assertEqual(len(e.hands["a"]), 12)
        self.assertEqual(len(e.get_player_view("b")["talon"]["cards"]), 2)          # der Prikup liegt wieder offen
        declare_low(e, "6s")
        self.assertFalse(act(e, "a", "undo_discard")[0])                            # nur einmal je Hand
        e = fresh()
        to_discard(e, "6s")
        self.assertTrue(act(e, "a", "leave")[0])
        self.assertEqual(e.round_summary["kind"], "left")
        self.assertEqual(e.round_summary["deltas"]["a"]["mountain"], 2 * 3)
        self.assertEqual((e.phase, e.hand_number), ("hand_over", 1))                  # keine neuen Karten ohne Menschen
        self.assertFalse(act(e, "a", "leave")[0])


class TestPoolSettings(unittest.TestCase):
    def made_six(self, cfg, pools, declarer="a"):
        e = PreferansEngine("t", ["a", "b", "c"], dict(cfg))
        e.start()
        for pid, v in zip("abc", pools):
            e.scores[pid]["pool"] = v
        e.contract, e.declarer = "6s", declarer
        e.tricks_taken = {declarer: 6, **{p: 2 for p in "abc" if p != declarer}}
        e.whisters = [p for p in "abc" if p != declarer]
        e._finish_hand(played=True)
        return e

    def test_defaults_are_17_for_all_without_help(self):
        e = PreferansEngine("t", ["a", "b", "c"], {})
        self.assertEqual((e.target_pool, e.pool_end, e.pool_help), (17, "all", False))

    def test_end_when_one_player_reaches_the_points(self):
        e = self.made_six({"pool_end": "one"}, (16, 6, 4))                            # a: 18 – ohne Deckel, ohne Hilfe
        self.assertEqual(e.scores["a"]["pool"], 18)
        self.assertEqual((e.scores["b"]["pool"], e.scores["c"]["pool"]), (6, 4))
        self.assertEqual(e.whists["a"]["b"], 0)
        self.assertTrue(e.game_over)

    def test_all_players_without_help_pool_keeps_growing(self):
        e = self.made_six({"pool_help": False}, (17, 5, 5))
        self.assertEqual(e.scores["a"]["pool"], 19)                                   # läuft über die 17 hinaus
        self.assertEqual((e.scores["b"]["pool"], e.scores["c"]["pool"]), (5, 5))
        self.assertEqual(e.whists["a"]["b"], 0)                                       # keine Hilfe, keine Whists
        self.assertFalse(e.game_over)
        e = self.made_six({"pool_help": False}, (17, 17, 16))
        self.assertTrue(e.game_over is False)
        e.scores["c"]["pool"] = 17
        e.contract, e.declarer, e.tricks_taken, e.whisters = "6s", "c", {"a": 2, "b": 2, "c": 6}, ["a", "b"]
        e._finish_hand(played=True)
        self.assertTrue(e.game_over)

    def test_target_is_configurable_and_invalid_values_fall_back(self):
        e = self.made_six({"target_pool": "25"}, (16, 17, 17))
        self.assertEqual(e.scores["a"]["pool"], 18)
        self.assertFalse(e.game_over)                                                  # erst bei 25 für alle
        e = PreferansEngine("t", ["a", "b", "c"], {"target_pool": "abc"})
        self.assertEqual(e.target_pool, 17)
        self.assertEqual(e.get_player_view("a")["pool_end"], "all")


class TestPoolHelp(unittest.TestCase):
    def made_six(self, pools, declarer="a"):
        e = fresh()
        e.pool_help = True                    # Standard ist „ohne Hilfe“
        for pid, v in zip("abc", pools):
            e.scores[pid]["pool"] = v
        e.contract, e.declarer, e.tricks_taken = "6s", declarer, {declarer: 6, **{p: 2 for p in "abc" if p != declarer}}
        e.whisters = [p for p in "abc" if p != declarer]
        e._finish_hand(played=True)
        return e

    def test_overflow_is_help_to_the_largest_open_pool(self):
        e = self.made_six((16, 6, 4))                                                   # a: 1 Punkt zur Pulka, 1 Punkt Hilfe
        self.assertEqual(e.scores["a"]["pool"], 17)
        self.assertEqual(e.scores["b"]["pool"], 7)                                      # b hat die größere offene Pulka
        self.assertEqual(e.scores["c"]["pool"], 4)
        self.assertEqual(e.whists["a"]["b"], 10)                                        # 10 Whists je Hilfspunkt
        self.assertFalse(e.game_over)

    def test_tie_goes_to_the_player_on_the_left(self):
        e = self.made_six((17, 5, 5))                                                   # a voll: Hilfe an b (links von a)
        self.assertEqual((e.scores["b"]["pool"], e.scores["c"]["pool"]), (7, 5))
        e = self.made_six((5, 5, 17), declarer="c")                                     # c voll: links von c sitzt a
        self.assertEqual((e.scores["a"]["pool"], e.scores["b"]["pool"]), (7, 5))

    def test_help_chain_and_game_end(self):
        e = self.made_six((17, 16, 15))                                                 # a: 1. Punkt an b (16→17), 2. Punkt an c (15→16)
        self.assertEqual([e.scores[p]["pool"] for p in "abc"], [17, 17, 16])
        self.assertEqual((e.whists["a"]["b"], e.whists["a"]["c"]), (10, 10))
        self.assertFalse(e.game_over)
        e = self.made_six((17, 17, 16))                                                 # nur noch c offen: Punkt 1 füllt c, Punkt 2 geht verloren
        self.assertEqual([e.scores[p]["pool"] for p in "abc"], [17, 17, 17])
        self.assertTrue(e.game_over)

    def test_rasp_first_three_tricks_are_led_by_the_forehand(self):
        e = fresh()
        for pid in ("a", "b", "c"):
            act(e, pid, "bid_pass")
        leaders = []
        for trick in range(4):
            leaders.append(e.current_player_id)
            for _ in range(3):
                act(e, e.current_player_id, "play", card_id=e.legal_for(e.current_player_id)[0].id)
        self.assertEqual(leaders[:3], ["a", "a", "a"])


class TestFourPlayers(unittest.TestCase):
    def fresh4(self):
        e = PreferansEngine("t4", ["a", "b", "c", "d"], {})
        e.start()
        return e

    def test_dealer_sits_out_and_gets_no_cards(self):
        e = self.fresh4()                                                            # Geber d, Vorhand a
        self.assertEqual(e.player_ids[e.dealer_index], "d")
        self.assertEqual([len(e.hands[p]) for p in "abcd"], [10, 10, 10, 0])
        view = e.get_player_view("a")
        self.assertTrue(next(x for x in view["players"] if x["id"] == "d")["sits_out"])
        self.assertEqual(e.current_player_id, "a")
        self.assertFalse(act(e, "d", "bid", bid="6s")[0])

    def test_bidding_skips_the_dealer_and_the_dealer_rotates(self):
        e = self.fresh4()
        act(e, "a", "bid_pass")
        act(e, "b", "bid_pass")
        self.assertEqual(e.current_player_id, "c")
        act(e, "c", "bid", bid="6s")
        self.assertEqual(e.declarer, "c")                                            # a, b gepasst: c ist die letzte aktive Person
        self.assertEqual(len(e.hands["c"]), 12)
        act(e, "c", "declare", card_ids=[c.id for c in e.hands["c"][:2]], contract="6s")
        self.assertEqual(e._defenders(), ["a", "b"])                                 # nach c kommt a (d setzt aus)
        act(e, "a", "whist")
        act(e, "b", "whist")
        self.assertEqual(e.phase, "play")
        self.assertEqual(e.current_player_id, "a")                                   # Vorhand spielt aus
        for expected in ("a", "b", "c"):                                             # drei Spielende je Stich, d setzt aus
            self.assertEqual(e.current_player_id, expected)
            act(e, expected, "play", card_id=e.legal_for(expected)[0].id)
        self.assertEqual(len(e.hands["d"]), 0)

    def test_next_hand_moves_the_dealer_one_seat(self):
        e = self.fresh4()
        e._new_hand()
        self.assertEqual(e.player_ids[e.dealer_index], "a")
        self.assertEqual(e.current_player_id, "b")                                   # Vorhand ist links vom Geber
        self.assertEqual([len(e.hands[p]) for p in "abcd"], [0, 10, 10, 10])

    def test_dealer_gets_the_consolation_and_owns_the_talon_card(self):
        e = self.fresh4()
        e.contract, e.declarer = "6s", "a"
        e.whisters = ["b", "c"]
        e.tricks_taken = {"a": 4, "b": 3, "c": 3, "d": 0}
        e._finish_hand(played=True)                                                  # 2 Stiche fehlen, Preis 2
        self.assertEqual(e.whists["d"]["a"], 2 * 2)                                  # auch die Gebende/der Gebende schreibt
        e = self.fresh4()
        for pid in ("a", "b", "c"):
            act(e, pid, "bid_pass")
        self.assertEqual(e.contract, RASP)
        e.trick_lead, e.rasp_leads = cards(("A", H))[0], []                          # Prikup-Ass schlägt die Spielerkarten
        e.hands = {"a": cards(("K", H)), "b": cards(("9", H)), "c": cards(("7", H)), "d": []}
        e.current_index = 0
        for pid in "abc":
            act(e, pid, "play", card_id=e.hands[pid][0].id)
        self.assertEqual(e.round_summary["tricks"]["d"], 1)                          # der Stich geht an die Geberin/den Geber
        self.assertEqual(e.round_summary["last_trick"]["top_index"], -1)

    def test_dealer_can_return_half_whist_or_pass(self):
        # Fall 1: d1 passt, d2 sagt Halbwist, d1 passt erneut, Gebender d gibt Whist zurück und spielt offen
        e = self.fresh4()
        act(e, "a", "bid", bid="6s")
        act(e, "b", "bid_pass")
        act(e, "c", "bid_pass")
        act(e, "a", "declare", card_ids=[c.id for c in e.hands["a"][:2]], contract="6s")
        act(e, "b", "whist_pass")
        act(e, "c", "whist_half")
        self.assertTrue(e.half_pending)
        self.assertEqual(e.current_player_id, "b")
        act(e, "b", "whist_pass")
        self.assertTrue(e.half_pending)
        self.assertEqual(e.current_player_id, "d")                                   # Gebender d darf zurückgeben
        act(e, "d", "whist")
        self.assertFalse(e.half_pending)
        self.assertEqual(e.whisters, ["d"])
        self.assertTrue(e.awaiting_mode)
        self.assertEqual(e.current_player_id, "d")
        act(e, "d", "whist_open")
        self.assertEqual(e.phase, "play")
        self.assertTrue(e.open_play)
        self.assertEqual(e.controller_id, "d")
        # a führt aus, danach spielt d für b und c
        act(e, "a", "play", card_id=e.legal_for("a")[0].id)
        self.assertEqual(e.current_player_id, "b")
        self.assertEqual(e.get_player_view("d")["actor_id"], "d")
        act(e, "d", "play", card_id=e.legal_for("b")[0].id)
        self.assertEqual(e.current_player_id, "c")
        act(e, "d", "play", card_id=e.legal_for("c")[0].id)

        # Fall 2: Gebender d lehnt ab -> Halbwist zählt ohne Spiel
        e2 = self.fresh4()
        act(e2, "a", "bid", bid="6s")
        act(e2, "b", "bid_pass")
        act(e2, "c", "bid_pass")
        act(e2, "a", "declare", card_ids=[c.id for c in e2.hands["a"][:2]], contract="6s")
        act(e2, "b", "whist_pass")
        act(e2, "c", "whist_half")
        act(e2, "b", "whist_pass")
        act(e2, "d", "whist_pass")
        self.assertFalse(e2.half_pending)
        self.assertEqual(e2.round_summary["kind"], "halfwhist")
        self.assertEqual(e2.whists["c"]["a"], 4)

    def test_dealer_writes_whists_on_failed_misere_with_four_players(self):
        e = self.fresh4()
        e.contract, e.declarer = MISERE, "a"
        e.whisters = ["b", "c"]
        e.tricks_taken = {"a": 2, "b": 4, "c": 4, "d": 0}
        e._finish_hand(played=True)
        self.assertEqual(e.scores["a"]["mountain"], 20)
        for p in ("b", "c", "d"):
            self.assertEqual(e.whists[p]["a"], 20)

        e2 = self.fresh4()
        e2.contract, e2.declarer = MISERE, "a"
        e2.whisters = ["b", "c"]
        e2.tricks_taken = {"a": 0, "b": 5, "c": 5, "d": 0}
        e2._finish_hand(played=True)
        self.assertEqual(e2.scores["a"]["pool"], 10)
        for p in ("b", "c", "d"):
            self.assertEqual(e2.whists[p]["a"], 0)

    def test_full_bot_games_with_four_players(self):
        import random
        for seed in range(3):
            random.seed(seed)
            e = self.fresh4()
            for _ in range(8000):
                if e.game_over:
                    break
                self.assertTrue(auto_turn(e))
            self.assertTrue(e.game_over)
            self.assertAlmostEqual(sum(r["total"] for r in e.results.values()), 0, delta=0.5)


class TestProposal(unittest.TestCase):
    def playing(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist")
        act(e, "c", "whist")
        self.assertEqual(e.phase, "play")
        return e

    def test_cannot_propose_in_the_middle_of_a_trick(self):
        e = self.playing()
        self.assertTrue(e.get_player_view("b")["can_propose"])
        act(e, "a", "play", card_id=e.legal_for("a")[0].id)
        self.assertFalse(e.get_player_view("b")["can_propose"])
        self.assertFalse(act(e, "b", "propose", kind="declarer")[0])

    def test_agreed_proposal_ends_the_hand(self):
        e = self.playing()
        self.assertTrue(act(e, "b", "propose", kind="declarer")[0])                  # b: der Spielführer holt den Rest
        self.assertEqual(e.get_player_view("a")["proposal"]["by"], "b")
        self.assertFalse(act(e, "a", "play", card_id=e.legal_for("a")[0].id)[0])      # bis zur Antwort steht das Spiel
        self.assertTrue(act(e, "a", "propose_vote", accept=True)[0])
        self.assertEqual(e.hand_number, 1)
        self.assertTrue(act(e, "c", "propose_vote", accept=True)[0])
        self.assertEqual((e.phase, e.hand_number), ("hand_over", 1))                  # keine neuen Karten ohne Menschen
        self.assertEqual(e.round_summary["tricks"]["a"], 10)
        self.assertEqual(e.round_summary["deltas"]["a"]["pool"], 2)

    def test_defenders_take_the_rest_and_a_decline_cancels(self):
        e = self.playing()
        act(e, "a", "propose", kind="defenders")
        self.assertTrue(act(e, "b", "propose_vote", accept=False)[0])
        self.assertIsNone(e.proposal)
        self.assertEqual(e.hand_number, 1)
        act(e, "a", "propose", kind="defenders")
        self.assertTrue(act(e, "b", "propose_vote", accept=True)[0])
        act(e, "c", "propose_vote", accept=True)
        self.assertEqual(e.round_summary["tricks"], {"a": 0, "b": 5, "c": 5})
        self.assertEqual(e.round_summary["deltas"]["a"]["mountain"], 2 * 6)          # 6 Stiche fehlen, Preis 2

    def test_proposer_can_cancel_and_cannot_vote_twice(self):
        e = self.playing()
        act(e, "b", "propose", kind="declarer")
        self.assertFalse(act(e, "b", "propose_vote", accept=True)[0])
        self.assertFalse(act(e, "a", "propose_cancel")[0])
        self.assertTrue(act(e, "b", "propose_cancel")[0])
        self.assertIsNone(e.proposal)

    def test_bots_answer_and_timeout_declines(self):
        e = self.playing()
        act(e, "c", "propose", kind="defenders")
        bots = lambda p: p == "a"
        self.assertTrue(e.bot_turn(bots))                                            # a (Spielführer, noch nicht erfüllt) lehnt ab
        self.assertIsNone(e.proposal)
        e = self.playing()
        act(e, "c", "propose", kind="declarer")
        self.assertEqual(e.waiting_actor(), "a")
        self.assertTrue(e.timeout_move())                                            # Zeit abgelaufen: Ablehnung
        self.assertIsNone(e.proposal)


class TestTurnTimerHooks(unittest.TestCase):
    def test_waiting_actor_and_timeout_move_play_for_the_human(self):
        e = fresh()
        self.assertEqual(e.waiting_actor(), "a")
        sig = e.turn_signature()
        self.assertTrue(e.timeout_move())                                            # a lässt die Zeit ablaufen: die KI reizt für a
        self.assertNotEqual(e.turn_signature(), sig)
        self.assertEqual(e.waiting_actor(), "b")

    def test_waiting_actor_is_the_controller_in_open_play(self):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, "6s")
        act(e, "b", "whist_pass")
        act(e, "c", "whist")
        act(e, "c", "whist_open")
        act(e, "a", "play", card_id=e.legal_for("a")[0].id)
        self.assertEqual(e.current_player_id, "b")
        self.assertEqual(e.waiting_actor(), "c")                                    # c zieht für die offene Hand von b
        n = len(e.hands["b"])
        self.assertTrue(e.timeout_move())
        self.assertEqual(len(e.hands["b"]), n - 1)

    def test_no_actor_after_game_over(self):
        e = fresh()
        e.game_over = True
        self.assertIsNone(e.waiting_actor())


class TestRaspasovkaTalonLeads(unittest.TestCase):
    def rasp(self):
        e = fresh()
        for pid in ("a", "b", "c"):
            act(e, pid, "bid_pass")
        self.assertEqual(e.contract, RASP)
        return e

    def test_talon_cards_lead_the_first_two_tricks_and_only_give_the_suit(self):
        e = self.rasp()
        self.assertIsNotNone(e.trick_lead)
        self.assertEqual(len(e.rasp_leads), 1)
        self.assertEqual(e.get_player_view("a")["trick_lead"]["id"], e.trick_lead.id)
        self.assertEqual(len(e.get_player_view("b")["talon"]["cards"]), 1)
        e.trick_lead, e.rasp_leads = cards(("8", H))[0], []
        e.hands = {"a": cards(("K", H)), "b": cards(("9", H)), "c": cards(("A", S))}
        e.current_index = 0
        act(e, "a", "play", card_id=e.hands["a"][0].id)
        act(e, "b", "play", card_id=e.hands["b"][0].id)
        act(e, "c", "play", card_id=e.hands["c"][0].id)
        trick = e.round_summary["last_trick"]                                        # letzter Stich der Hand
        self.assertEqual(trick["winner_id"], "a")                                    # höchste Karte der vorgegebenen Farbe
        self.assertEqual(trick["lead"]["rank"], "8")

    def test_follow_suit_of_the_talon_card_and_void_trick_goes_to_the_first_player(self):
        e = self.rasp()
        e.trick_lead, e.rasp_leads = cards(("8", H))[0], []
        e.hands = {"a": cards(("A", S), ("7", D)), "b": cards(("7", H), ("9", D)), "c": cards(("10", H), ("8", S))}
        e.current_index = 0
        self.assertTrue(act(e, "a", "play", card_id=e.hands["a"][0].id)[0])
        self.assertFalse(act(e, "b", "play", card_id=e.hands["b"][1].id)[0])             # b muss Herz bedienen
        self.assertTrue(act(e, "b", "play", card_id=e.hands["b"][0].id)[0])
        self.assertTrue(act(e, "c", "play", card_id=e.hands["c"][0].id)[0])
        self.assertEqual(e.last_trick["winner_id"], "c")                             # 10♥ ist die höchste Herz-Karte


class TestPlay(unittest.TestCase):
    def prepared(self, trump_code="6h"):
        e = fresh()
        to_discard(e, "6s")
        declare_low(e, trump_code)
        act(e, "b", "whist")
        act(e, "c", "whist")
        e.hands["a"] = cards(("A", S), ("7", S), ("K", D), ("8", D), ("9", C), ("10", C), ("7", H), ("8", H), ("9", H), ("A", C))
        e.hands["b"] = cards(("K", S), ("8", S), ("A", D), ("9", D), ("D", C), ("B", C), ("10", H), ("B", H), ("D", H), ("7", C))
        e.hands["c"] = cards(("9", S), ("10", S), ("7", D), ("10", D), ("8", C), ("K", C), ("K", H), ("A", H), ("D", S), ("B", S))
        return e

    def test_follow_suit_and_trump_rules_are_enforced(self):
        e = self.prepared("6h")
        self.assertTrue(act(e, "a", "play", card_id="A_spades")[0])
        ok, msg = act(e, "b", "play", card_id="A_diamonds")
        self.assertFalse(ok)
        self.assertEqual(msg, "Du musst die Farbe bedienen.")
        self.assertFalse(act(e, "b", "play", card_id="7_clubs")[0])
        self.assertTrue(act(e, "b", "play", card_id="K_spades")[0])
        self.assertFalse(act(e, "a", "play", card_id="7_spades")[0])               # nicht am Zug
        self.assertTrue(act(e, "c", "play", card_id="D_spades")[0])
        self.assertEqual(e.tricks_taken["a"], 1)                                     # A♠ holt den Stich
        self.assertEqual(e.current_player_id, "a")

    def test_must_trump_when_void(self):
        e = self.prepared("6h")
        e.hands["c"] = cards(("7", D), ("K", H), ("A", C), ("8", C), ("9", C), ("10", C), ("B", C), ("D", C), ("K", C), ("7", C))
        act(e, "a", "play", card_id="A_spades")
        act(e, "b", "play", card_id="K_spades")
        ok, msg = act(e, "c", "play", card_id="7_diamonds")
        self.assertFalse(ok)
        self.assertEqual(msg, "Du musst trumpfen.")
        self.assertTrue(act(e, "c", "play", card_id="K_hearts")[0])
        self.assertEqual(e.tricks_taken["c"], 1)
        self.assertEqual(e.current_player_id, "c")

    def test_legal_ids_in_player_view(self):
        e = self.prepared("6h")
        act(e, "a", "play", card_id="A_spades")
        self.assertEqual(e.get_player_view("a")["my_legal"], [])                    # a ist nicht am Zug
        self.assertEqual(set(e.get_player_view("b")["my_legal"]), {"K_spades", "8_spades"})
        self.assertEqual(e.get_spectator_view()["my_legal"], [])


class TestScoring(unittest.TestCase):
    def finish(self, contract, declarer, tricks, whisters):
        e = fresh()
        e.contract, e.declarer, e.whisters = contract, declarer, list(whisters)
        e.tricks_taken = dict(tricks)
        e._finish_hand(played=True)
        return e

    def test_failed_contract_with_two_whisters(self):
        e = self.finish("7h", "a", {"a": 6, "b": 2, "c": 2}, ["b", "c"])
        self.assertEqual(e.scores["a"], {"pool": 0, "mountain": 4})                  # 1 fehlender Stich × 4
        self.assertEqual(e.whists["b"]["a"], 4 * 2 + 4 * 1)                          # eigene Stiche + Zuschlag
        self.assertEqual(e.whists["c"]["a"], 12)
        self.assertFalse(e.round_summary["made"])

    def test_made_contract(self):
        e = self.finish("7h", "a", {"a": 7, "b": 2, "c": 1}, ["b", "c"])
        self.assertEqual(e.scores["a"], {"pool": 4, "mountain": 0})
        self.assertEqual(e.whists["b"]["a"], 8)
        self.assertEqual(e.whists["c"]["a"], 4)
        self.assertTrue(e.round_summary["made"])
        self.assertEqual(e.scores["b"]["mountain"], 0)

    def test_whisters_remiz_when_guaranteed_tricks_are_missed(self):
        self.assertEqual(REQUIRED_WHIST[6], 4)
        e = self.finish("6s", "a", {"a": 7, "b": 2, "c": 1}, ["b", "c"])
        self.assertEqual(e.scores["a"]["pool"], 2)
        # b holte 2, c 1 Stich: halbe Pflicht 2, b fehlt 0, c fehlt 1 → nur c schreibt 1 × 2 in den Berg (kein doppelter Abzug)
        self.assertEqual(e.scores["b"]["mountain"], 0)
        self.assertEqual(e.scores["c"]["mountain"], 2)

    def test_whist_penalty_is_split_between_two_whisters(self):
        e = self.finish("6s", "a", {"a": 8, "b": 1, "c": 1}, ["b", "c"])            # Pflicht 4, geholt 2, halbe Pflicht 2
        self.assertEqual(e.scores["b"]["mountain"], 2)
        self.assertEqual(e.scores["c"]["mountain"], 2)
        self.assertEqual(e.scores["b"]["mountain"] + e.scores["c"]["mountain"], 2 * (4 - 2))   # zusammen genau der Fehlbetrag
        e = self.finish("8s", "a", {"a": 9, "b": 0, "c": 1}, ["b", "c"])            # Pflicht 1 nicht teilbar … c holte einen Stich
        self.assertEqual([e.scores[p]["mountain"] for p in "bc"], [0, 0])
        e = self.finish("8s", "a", {"a": 10, "b": 0, "c": 0}, ["b", "c"])           # nichts geholt: die zweite whistende Person haftet
        self.assertEqual([e.scores[p]["mountain"] for p in "bc"], [0, 6])

    def test_undertricks_are_paid_to_the_passing_defender_too(self):
        e = self.finish("7h", "a", {"a": 6, "b": 3, "c": 1}, ["b"])                 # b whistet allein, c passt; 1 Stich fehlt
        self.assertEqual(e.whists["b"]["a"], 4 * 4 + 4 * 1)                          # alle 4 Verteidigerstiche + Zuschlag
        self.assertEqual(e.whists["c"]["a"], 4 * 1)                                  # die passende Person bekommt den Zuschlag auch
        e = self.finish("7h", "a", {"a": 7, "b": 2, "c": 1}, ["b"])                 # erfüllt: kein Zuschlag
        self.assertEqual(e.whists["c"]["a"], 0)

    def test_single_whister_gets_all_defender_tricks(self):
        e = self.finish("8s", "a", {"a": 8, "b": 1, "c": 1}, ["b"])
        self.assertEqual(e.whists["b"]["a"], 6 * 2)
        self.assertEqual(e.whists["c"]["a"], 0)
        self.assertEqual(e.scores["b"]["mountain"], 0)

    def test_misere(self):
        e = self.finish(MISERE, "a", {"a": 2, "b": 4, "c": 4}, ["b", "c"])
        self.assertEqual(e.scores["a"], {"pool": 0, "mountain": 20})
        self.assertEqual(e.whists["b"]["a"], 20)                                     # 10 Whists je Stich des Spielführers an jede Whist-Person
        self.assertEqual(e.whists["c"]["a"], 20)
        e = self.finish(MISERE, "b", {"a": 5, "b": 0, "c": 5}, ["a", "c"])
        self.assertEqual(e.scores["b"]["pool"], 10)
        self.assertTrue(e.round_summary["made"])

    def test_raspasovka_counts_tricks_with_rising_coefficient(self):
        e = self.finish(RASP, None, {"a": 5, "b": 3, "c": 2}, [])
        self.assertTrue(act(e, "a", "next_hand")[0])
        self.assertEqual([e.scores[p]["mountain"] for p in IDS], [5, 3, 2])
        self.assertEqual([e.scores[p]["pool"] for p in IDS], [0, 0, 0])
        self.assertEqual(e.rasp_coef, 2)                                             # nächste Raspasovka in Folge zählt doppelt
        e.contract, e.declarer, e.tricks_taken = RASP, None, {"a": 0, "b": 10, "c": 0}
        e._finish_hand(played=True)
        self.assertTrue(act(e, "a", "next_hand")[0])
        self.assertEqual(e.scores["b"]["mountain"], 3 + 20)
        self.assertEqual([e.scores[p]["pool"] for p in IDS], [2, 0, 2])             # a und c ohne Stich: ein Pulka-Punkt × Faktor 2
        self.assertEqual(e.rasp_coef, 3)
        e.contract, e.declarer, e.tricks_taken = "6s", "a", {"a": 6, "b": 2, "c": 2}
        e.whisters = ["b", "c"]
        e._finish_hand(played=True)
        self.assertTrue(act(e, "a", "next_hand")[0])
        self.assertEqual(e.rasp_coef, 3)                                             # ein Sechser-Spiel beendet die Folge nicht
        e.contract, e.declarer, e.tricks_taken = "7s", "a", {"a": 7, "b": 2, "c": 1}
        e._finish_hand(played=True)
        self.assertTrue(act(e, "a", "next_hand")[0])
        self.assertEqual(e.rasp_coef, 1)                                             # gespieltes Spiel ab dem 7er beendet sie

    def test_game_ends_when_pools_reach_the_target(self):
        e = fresh()
        e.scores["a"]["pool"], e.scores["b"]["pool"], e.scores["c"]["pool"] = 16, 17, 17        # a schließt mit +2 als Letzter die Pulka
        e.contract, e.declarer, e.whisters = "6s", "a", ["b", "c"]
        e.tricks_taken = {"a": 6, "b": 2, "c": 2}
        e._finish_hand(played=True)
        self.assertTrue(e.game_over)
        self.assertTrue(e.winners)
        self.assertAlmostEqual(sum(r["total"] for r in e.results.values()), 0, delta=0.3)
        self.assertEqual(e.get_player_view("a")["results"], e.results)
        self.assertFalse(act(e, "a", "bid", bid="6s")[0])

    def test_final_results_formula(self):
        e = fresh()
        e.scores = {"a": {"pool": 9, "mountain": 0}, "b": {"pool": 6, "mountain": 6}, "c": {"pool": 3, "mountain": 0}}
        e.whists["b"]["a"], e.whists["c"]["a"], e.whists["a"]["b"] = 8, 4, 2
        r = e.final_results()
        self.assertEqual(r["a"]["pool"], 30.0)                                      # 10 × (9 − 6)
        self.assertEqual(r["b"]["pool"], 0.0)
        self.assertEqual(r["c"]["pool"], -30.0)
        self.assertEqual(r["b"]["mountain"], -40.0)                                 # −10 × (6 − 2)
        self.assertEqual(r["a"]["mountain"], 20.0)
        self.assertEqual(r["a"]["whist"], (2 - 8) + (0 - 4))
        self.assertAlmostEqual(sum(v["total"] for v in r.values()), 0, delta=0.3)

    def test_mountain_balance_classic_amnesty_and_rounding(self):
        e = fresh()
        e.scores = {"a": {"pool": 0, "mountain": 1}, "b": {"pool": 0, "mountain": 4}, "c": {"pool": 0, "mountain": 5}}
        self.assertEqual(e.mountain_balance(), {"a": 23, "b": -7, "c": -16})            # Rest 0/3/4: 10 bzw. 13 (40/3 gerundet) je Person
        r = e.final_results()
        self.assertEqual([r[p]["total"] for p in "abc"], [23.0, -7.0, -16.0])
        e.scores = {"a": {"pool": 0, "mountain": 20}, "b": {"pool": 0, "mountain": 34}, "c": {"pool": 0, "mountain": 50}}
        self.assertEqual(e.mountain_balance(), {"a": 147, "b": 6, "c": -153})           # Beispiel der klassischen Regel (46,6 → 47)
        self.assertEqual(sum(e.mountain_balance().values()), 0)

    def test_final_results_are_whole_numbers_and_sum_to_zero(self):
        import itertools
        e = fresh()
        for pools in itertools.product(range(0, 18, 3), repeat=3):
            for mounts in ((0, 0, 0), (1, 4, 5), (7, 2, 9), (20, 34, 50)):
                e.scores = {p: {"pool": pools[i], "mountain": mounts[i]} for i, p in enumerate("abc")}
                e.whists = {p: {q: (3 * i + 7 * j) % 11 for j, q in enumerate("abc") if q != p} for i, p in enumerate("abc")}
                r = e.final_results()
                self.assertEqual(sum(v["total"] for v in r.values()), 0, (pools, mounts))
                self.assertTrue(all(v["total"] == int(v["total"]) for v in r.values()))


class TestAccountScoring(unittest.TestCase):
    def test_outcomes_for_the_account_score(self):
        from backend.app import scoring
        e = fresh()
        e.scores = {"a": {"pool": 9, "mountain": 0}, "b": {"pool": 6, "mountain": 3}, "c": {"pool": 3, "mountain": 9}}
        e._end_game()
        out = {p: scoring.outcome_for("preferans", p, e.winners, e.losers) for p in IDS}
        self.assertEqual(out["a"], "won")
        self.assertEqual(out["c"], "lost")
        self.assertIn(out["b"], ("not_lost", "lost"))


class TestBots(unittest.TestCase):
    def test_bot_strategy_basics(self):
        # Misere/Raspasovka: möglichst die höchste Karte, die den Stich nicht holt
        hand = cards(("7", S), ("9", S), ("A", S), ("K", H))
        pick = choose_card(hand, [("b", card("10", S))], None, "avoid", set())
        self.assertEqual(pick.id, "9_spades")
        self.assertEqual(choose_card(hand, [], None, "avoid", set()).id, "7_spades")
        # Wer ohnehin stechen muss, wirft die höchste Karte
        self.assertEqual(choose_card(cards(("K", S), ("A", S)), [("b", card("7", S))], None, "avoid", set()).id, "A_spades")
        # Verteidiger: billigste Karte, die den Stich holt
        win = choose_card(cards(("K", S), ("A", S), ("8", S)), [("a", card("9", S))], None, "win", set(), frozenset({"c"}))
        self.assertEqual(win.id, "K_spades")

    def test_strong_hand_is_bid_weak_hand_passes(self):
        random.seed(7)
        strong = cards(("A", S), ("K", S), ("D", S), ("B", S), ("10", S), ("A", H), ("K", H), ("A", D), ("K", D), ("A", C))
        probs = evaluate_bids(strong, samples=24)
        self.assertTrue(probs["6s"] > 0.9)
        self.assertEqual(bot_choose_bid(probs, None), "6s")
        weak = cards(("7", S), ("9", S), ("10", H), ("8", D), ("K", D), ("7", C), ("D", C), ("B", H), ("8", H), ("9", D))
        self.assertIsNone(bot_choose_bid(evaluate_bids(weak, samples=24), "6s"))

    def test_bots_play_complete_games_without_getting_stuck(self):
        random.seed(11)
        for _ in range(3):
            e = fresh()
            steps = 0
            while not e.is_game_over() and steps < 3000:
                self.assertTrue(auto_turn(e), (e.phase, e.history[-3:]))
                steps += 1
            self.assertTrue(e.is_game_over())
            self.assertTrue(e.winners)
            self.assertGreaterEqual(sum(e.scores[p]["pool"] for p in IDS), e.target_pool)
            self.assertAlmostEqual(sum(r["total"] for r in e.results.values()), 0, delta=0.3)

    def test_bot_turn_ignores_humans(self):
        e = fresh()
        self.assertFalse(e.bot_turn(lambda p: False))
        self.assertTrue(e.bot_turn(lambda p: p == "a"))

    def test_hands_are_hidden_from_others(self):
        e = fresh()
        view = e.get_player_view("a")
        self.assertEqual(len(view["my_hand"]), 10)
        self.assertNotIn("hands", view)
        self.assertEqual([p["card_count"] for p in view["players"]], [10, 10, 10])
        self.assertEqual(view["talon"], {"count": 2, "open": False, "cards": []})
        self.assertEqual(e.get_spectator_view()["my_hand"], [])

class BidsFirstAndAutoTest(unittest.TestCase):
    def test_bids_are_tracked_per_player_and_reset_each_hand(self):
        e = fresh()
        self.assertEqual(e.get_player_view("a")["bidding"]["bids"], {})
        act(e, "a", "bid", bid="6s")
        act(e, "b", "bid_pass")
        self.assertEqual(e.get_player_view("c")["bidding"]["bids"], {"a": "6s", "b": "pass"})
        e._new_hand()
        self.assertEqual(e.get_player_view("a")["bidding"]["bids"], {})

    def test_first_player_is_forehand_then_declarer(self):
        e = fresh()
        forehand = IDS[(e.dealer_index + 1) % 3]
        self.assertEqual(e.get_player_view("a")["first_player_id"], forehand)
        cur = e.current_player_id
        act(e, cur, "bid", bid="6s")
        for p in IDS:
            if p != cur:
                act(e, e.current_player_id, "bid_pass")
        self.assertEqual(e.phase, "discard")
        self.assertEqual(e.get_player_view("a")["first_player_id"], cur)

    def test_pass_player_can_be_auto_played(self):
        random.seed(5)
        e = fresh()
        isbot = lambda p: p != "a"
        guard = 0
        while not e.game_over and guard < 4000 and not (e.phase == "play" and e.can_auto("a")):
            guard += 1
            cur = e.current_player_id
            if cur == "a":
                if e.phase == "bidding":
                    act(e, "a", "bid_pass")
                elif e.phase == "whist":
                    act(e, "a", "whist_pass")
                elif e.phase == "discard":
                    act(e, "a", "declare", card_ids=[c.id for c in e.hands["a"][:2]], contract=e.bid_value)
                elif e._controller("a") != "a":       # offenes Spiel: die whistende KI zieht für mich
                    e.bot_turn(isbot)
                else:
                    act(e, "a", "play", card_id=e.legal_for("a")[0].id)
            else:
                auto_turn(e, isbot)
        self.assertTrue(e.can_auto("a"))
        hand = e.hand_number
        e.auto_players.add("a")
        self.assertFalse(e.can_auto("a"))
        while e.phase != "hand_over" and not e.game_over:
            self.assertTrue(e.bot_turn(isbot))
        self.assertEqual(e.auto_players, set())          # gilt nur für diese Hand
        self.assertIsNotNone(e.round_summary)

    def test_next_hand_only_on_request(self):
        e = fresh()
        self.assertFalse(act(e, "a", "next_hand")[0])                                # mitten in der Hand
        while e.phase != "hand_over":
            self.assertTrue(e.timeout_move())                                        # Zeit abgelaufen: KI spielt die Hand zu Ende
        self.assertFalse(e.timeout_move())
        self.assertFalse(e.bot_turn(lambda p: True))
        self.assertIsNone(e.waiting_actor())
        self.assertEqual(e.hand_number, 1)
        self.assertEqual(e.get_player_view("a")["my_hand"], [])
        self.assertFalse(act(e, "x", "next_hand")[0])                                # nicht am Tisch
        self.assertTrue(act(e, "b", "next_hand")[0])
        self.assertEqual((e.phase, e.hand_number, len(e.hands["a"])), ("bidding", 2, 10))
        self.assertFalse(act(e, "a", "next_hand")[0])                                # zweiter Klick

    def test_declarer_and_whister_cannot_auto(self):
        e = fresh()
        self.assertFalse(e.can_auto("a"))
        self.assertFalse(e.can_auto("b"))


if __name__ == "__main__":
    unittest.main()
