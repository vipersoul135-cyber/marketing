"use client";
import { useEffect } from "react";
import { useStockStore } from "@/store/useStockStore";

// Simulated WebSocket: every 700ms, push price updates for ~3% of stocks.
export function useWebSocketSim() {
  const apply = useStockStore((s) => s.applyPriceUpdates);
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (!alive) return;
      const stocks = useStockStore.getState().stocks;
      const n = Math.max(20, Math.floor(stocks.length * 0.03));
      const updates: { symbol: string; price: number }[] = [];
      for (let i = 0; i < n; i++) {
        const s = stocks[Math.floor(Math.random() * stocks.length)];
        const drift = (Math.random() - 0.5) * 0.01; // +/-0.5%
        const np = Math.max(0.01, +(s.price * (1 + drift)).toFixed(2));
        updates.push({ symbol: s.symbol, price: np });
      }
      apply(updates);
    };
    const id = setInterval(tick, 700);
    return () => { alive = false; clearInterval(id); };
  }, [apply]);
}
