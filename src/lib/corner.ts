// The value shown in the corner of each card image in the Images view (price, set, rarity...).
import { ownedPrice } from "./search.js";
import { cap, dollars, money, ownedValue, type Card } from "./cards.ts";

export const CORNERS = [
  ["none", "Nothing"],
  ["usd", "Price (USD)"],
  ["eur", "Price (EUR)"],
  ["value", "Value owned"],
  ["set", "Set / number"],
  ["rarity", "Rarity"],
  ["mv", "Mana value"],
  ["pt", "Power / toughness"],
  ["edhrec", "EDHREC rank"],
  ["released", "Release year"],
  ["artist", "Artist"],
] as const;
export type Corner = (typeof CORNERS)[number][0];

/** Corner choices that only make sense for owned cards. */
export const OWNED_ONLY: readonly Corner[] = ["value"];

const KEY = "manabin-corner";

/** The corner value chosen last time, remembered in this browser. */
export function savedCorner(): Corner {
  try {
    const s = localStorage.getItem(KEY);
    if (CORNERS.some(([k]) => k === s)) return s as Corner;
  } catch { /* storage blocked */ }
  return "none";
}

export function saveCorner(c: Corner) {
  try { localStorage.setItem(KEY, c); } catch { /* private window: keep it for this visit */ }
}

const face = (c: Card, k: string) => c[k] ?? c.card_faces?.find((f) => f[k as "power"] != null)?.[k as "power"];

/** Text for a card's corner, or "" when the card has nothing to show. */
export function cornerText(c: Card, corner: Corner): string {
  switch (corner) {
    case "usd": return money(ownedPrice(c, "usd"));
    case "eur": {
      const p = ownedPrice(c, "eur");
      return p == null ? "" : "€" + p.toFixed(2);
    }
    case "value": return c.owned ? dollars(ownedValue(c)) : "";
    case "set": return `${c.set.toUpperCase()} #${c.collector_number}`;
    case "rarity": return cap(c.rarity);
    case "mv": return c.cmc == null ? "" : `MV ${c.cmc}`;
    case "pt": {
      const p = face(c, "power"), t = face(c, "toughness"), l = face(c, "loyalty");
      return p != null && t != null ? `${p}/${t}` : l != null ? `Loyalty ${l}` : "";
    }
    case "edhrec": return c.edhrec_rank ? `#${c.edhrec_rank.toLocaleString("en-US")}` : "";
    case "released": return (c.released_at || "").slice(0, 4);
    case "artist": return c.artist || "";
    default: return "";
  }
}
