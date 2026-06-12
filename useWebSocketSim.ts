"use client";
import { useMemo } from "react";
import { useStockStore } from "@/store/useStockStore";

export function useFilteredStocks() {
  const stocks = useStockStore((s) => s.stocks);
  const f = useStockStore((s) => s.filters);
  return useMemo(() => {
    const q = f.search.trim().toUpperCase();
    const sectorSet = f.sectors.length ? new Set(f.sectors) : null;
    return stocks.filter((s) => {
      if (q && !s.symbol.includes(q) && !s.name.toUpperCase().includes(q)) return false;
      if (sectorSet && !sectorSet.has(s.sector)) return false;
      if (f.priceMin != null && s.price < f.priceMin) return false;
      if (f.priceMax != null && s.price > f.priceMax) return false;
      if (f.marketCapMin != null && s.marketCap < f.marketCapMin) return false;
      if (f.marketCapMax != null && s.marketCap > f.marketCapMax) return false;
      if (f.changeMin != null && s.changePct < f.changeMin) return false;
      if (f.changeMax != null && s.changePct > f.changeMax) return false;
      return true;
    });
  }, [stocks, f]);
}
