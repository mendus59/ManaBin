import { test } from "node:test";
import assert from "node:assert/strict";
import { cornerText } from "./corner.ts";
import type { Card } from "./cards";

const card = (extra: Partial<Card> = {}): Card => ({
  id: "x", name: "Test", set: "neo", collector_number: "12", rarity: "mythic", legalities: {},
  prices: { usd: "1.5", usd_foil: "4", eur: "1.2" }, cmc: 3, released_at: "2022-02-18",
  edhrec_rank: 12345, artist: "Someone", power: "2", toughness: "3", ...extra,
});

test("prices", () => {
  assert.equal(cornerText(card(), "usd"), "$1.50");
  assert.equal(cornerText(card(), "eur"), "€1.20");
  assert.equal(cornerText(card({ owned: { qty: 1, foil: 1, etched: 0 } }), "usd"), "$4.00");
  assert.equal(cornerText(card({ prices: {} }), "usd"), "");
  assert.equal(cornerText(card({ owned: { qty: 3, foil: 1, etched: 0 } }), "value"), "$7.00");
  assert.equal(cornerText(card(), "value"), "");
});

test("card details", () => {
  assert.equal(cornerText(card(), "set"), "NEO #12");
  assert.equal(cornerText(card(), "rarity"), "Mythic");
  assert.equal(cornerText(card(), "mv"), "MV 3");
  assert.equal(cornerText(card(), "pt"), "2/3");
  assert.equal(cornerText(card({ power: undefined, toughness: undefined, loyalty: "4" }), "pt"), "Loyalty 4");
  assert.equal(cornerText(card({ power: undefined, toughness: undefined, card_faces: [{ name: "a" }, { name: "b", power: "1", toughness: "1" }] }), "pt"), "1/1");
  assert.equal(cornerText(card(), "edhrec"), "#12,345");
  assert.equal(cornerText(card(), "released"), "2022");
  assert.equal(cornerText(card(), "artist"), "Someone");
  assert.equal(cornerText(card(), "none"), "");
});
