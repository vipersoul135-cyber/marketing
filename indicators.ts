import type { Stock, Sector } from "@/types";

const SECTORS: Sector[] = [
  "Technology","Healthcare","Financials","Energy","Consumer",
  "Industrials","Utilities","Materials","Communication","Real Estate"
];

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function generateStocks(count = 5000): Stock[] {
  const r = rand(42);
  const stocks: Stock[] = [];
  const used = new Set<string>();
  for (let i = 0; i < count; i++) {
    let sym = "";
    do {
      const len = 3 + Math.floor(r() * 2);
      sym = "";
      for (let j = 0; j < len; j++) sym += LETTERS[Math.floor(r() * 26)];
    } while (used.has(sym));
    used.add(sym);
    const price = +(2 + r() * 998).toFixed(2);
    const changePct = +((r() - 0.5) * 10).toFixed(2);
    stocks.push({
      symbol: sym,
      name: `${sym} Corp`,
      price,
      prevPrice: price,
      volume: Math.floor(r() * 50_000_000),
      marketCap: Math.floor(r() * 2_000_000_000_000) + 1_000_000_000,
      changePct,
      sector: SECTORS[Math.floor(r() * SECTORS.length)],
    });
  }
  return stocks;
}

export const ALL_SECTORS = SECTORS;
