"use client";
import { create } from "zustand";
import type { Stock, Filters } from "@/types";
import { generateStocks } from "@/lib/generateStocks";

interface State {
  stocks: Stock[];
  filters: Filters;
  selectedSymbol: string | null;
  watchlist: string[];
  presets: Record<string, Filters>;
  setFilters: (p: Partial<Filters>) => void;
  resetFilters: () => void;
  applyPriceUpdates: (updates: { symbol: string; price: number }[]) => void;
  toggleWatch: (s: string) => void;
  setSelected: (s: string | null) => void;
  savePreset: (name: string) => void;
  loadPreset: (name: string) => void;
}

const defaultFilters: Filters = {
  search: "",
  sectors: [],
  priceMin: null, priceMax: null,
  marketCapMin: null, marketCapMax: null,
  changeMin: null, changeMax: null,
};

export const useStockStore = create<State>((set, get) => ({
  stocks: generateStocks(5000),
  filters: defaultFilters,
  selectedSymbol: null,
  watchlist: [],
  presets: {},
  setFilters: (p) => set((s) => ({ filters: { ...s.filters, ...p } })),
  resetFilters: () => set({ filters: defaultFilters }),
  applyPriceUpdates: (updates) =>
    set((s) => {
      const map = new Map(updates.map((u) => [u.symbol, u.price]));
      const next = s.stocks.map((stk) => {
        const np = map.get(stk.symbol);
        if (np === undefined) return stk;
        const changePct = +(((np - stk.prevPrice) / stk.prevPrice) * 100 + stk.changePct * 0.0).toFixed(2);
        // keep changePct moving slightly based on new price
        const newChange = +(stk.changePct + ((np - stk.price) / stk.price) * 100).toFixed(2);
        return { ...stk, prevPrice: stk.price, price: np, changePct: newChange };
      });
      return { stocks: next };
    }),
  toggleWatch: (sym) =>
    set((s) => ({
      watchlist: s.watchlist.includes(sym)
        ? s.watchlist.filter((x) => x !== sym)
        : [...s.watchlist, sym],
    })),
  setSelected: (s) => set({ selectedSymbol: s }),
  savePreset: (name) => set((s) => ({ presets: { ...s.presets, [name]: s.filters } })),
  loadPreset: (name) => {
    const p = get().presets[name];
    if (p) set({ filters: p });
  },
}));
