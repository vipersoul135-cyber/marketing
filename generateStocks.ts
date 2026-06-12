"use client";
import { useEffect, useRef, useState } from "react";
import type { Candle } from "@/types";

function seedFromSymbol(sym: string) {
  let h = 0; for (let i = 0; i < sym.length; i++) h = (h * 31 + sym.charCodeAt(i)) | 0;
  return Math.abs(h) || 1;
}

export function useCandles(symbol: string | null, currentPrice: number | null) {
  const [candles, setCandles] = useState<Candle[]>([]);
  const lastRef = useRef<number>(0);

  useEffect(() => {
    if (!symbol) { setCandles([]); return; }
    const seed = seedFromSymbol(symbol);
    let s = seed;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const out: Candle[] = [];
    let price = (currentPrice ?? 50 + rnd() * 200);
    const now = Math.floor(Date.now() / 1000);
    const start = now - 300 * 60; // 300 candles, 1m each
    for (let i = 0; i < 300; i++) {
      const open = price;
      const change = (rnd() - 0.5) * price * 0.02;
      const close = Math.max(0.5, open + change);
      const high = Math.max(open, close) + rnd() * Math.abs(change);
      const low = Math.min(open, close) - rnd() * Math.abs(change);
      out.push({
        time: start + i * 60,
        open: +open.toFixed(2), high: +high.toFixed(2),
        low: +low.toFixed(2), close: +close.toFixed(2),
        volume: Math.floor(rnd() * 1_000_000),
      });
      price = close;
    }
    lastRef.current = out[out.length - 1].time;
    setCandles(out);
  }, [symbol]);

  // append live candle from currentPrice
  useEffect(() => {
    if (!symbol || currentPrice == null) return;
    setCandles((prev) => {
      if (!prev.length) return prev;
      const now = Math.floor(Date.now() / 1000);
      const last = prev[prev.length - 1];
      if (now - last.time >= 60) {
        const c: Candle = {
          time: last.time + 60,
          open: last.close,
          high: Math.max(last.close, currentPrice),
          low: Math.min(last.close, currentPrice),
          close: currentPrice,
          volume: Math.floor(Math.random() * 1_000_000),
        };
        return [...prev.slice(-499), c];
      } else {
        const updated: Candle = {
          ...last,
          close: currentPrice,
          high: Math.max(last.high, currentPrice),
          low: Math.min(last.low, currentPrice),
        };
        return [...prev.slice(0, -1), updated];
      }
    });
  }, [currentPrice, symbol]);

  return candles;
}
