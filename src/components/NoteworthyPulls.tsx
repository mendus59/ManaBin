// The five most noteworthy cards a collection added lately: $10 or more, newest week first, then by price.
import { dollars, images, type Card } from "../lib/cards";
import type { Pull } from "../lib/dashboard";

/** "Dec 6" for a YYYY-MM-DD date, read as a local day (not UTC midnight). */
const day = (d: string) => {
  const [y, m, n] = d.split("-").map(Number);
  return new Date(y, m - 1, n).toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export function NoteworthyPulls({ pulls, onOpen }: { pulls: Pull[]; onOpen: (card: Card) => void }) {
  if (!pulls.length) return null;
  return (
    <section class="pulls" aria-label="Recent noteworthy pulls">
      <h2>Recent noteworthy pulls <span class="muted small">cards worth $10 or more, latest week first</span></h2>
      <ul>
        {pulls.map(({ entry: e, card: c, price }) => {
          const img = images(c, "normal")[0];
          return (
            <li key={`${e.p}|${e.f}`}>
              <button type="button" title={`${c.name} (${c.set_name})`} onClick={() => onOpen(c)}>
                <span class="pull-img">
                  {img ? <img src={img} alt={c.name} loading="lazy" /> : <span class="noimg">{c.name}</span>}
                  {e.f !== "nonfoil" && <span class="finish">{e.f === "foil" ? "Foil" : "Etched"}</span>}
                </span>
                <span class="pull-price">{dollars(price)}</span>
                <span class="muted small">{day(e.a)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
