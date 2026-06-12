import type { Candle } from "@/types";

export function sma(data: Candle[], period: number) {
  const out: { time: number; value: number }[] = [];
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i].close;
    if (i >= period) sum -= data[i - period].close;
    if (i >= period - 1) out.push({ time: data[i].time, value: +(sum / period).toFixed(4) });
  }
  return out;
}

export function ema(data: Candle[], period: number) {
  const out: { time: number; value: number }[] = [];
  const k = 2 / (period + 1);
  let prev = data[0]?.close ?? 0;
  for (let i = 0; i < data.length; i++) {
    const v = i === 0 ? data[i].close : data[i].close * k + prev * (1 - k);
    prev = v;
    if (i >= period - 1) out.push({ time: data[i].time, value: +v.toFixed(4) });
  }
  return out;
}

export function rsi(data: Candle[], period = 14) {
  const out: { time: number; value: number }[] = [];
  let gains = 0, losses = 0;
  for (let i = 1; i < data.length; i++) {
    const diff = data[i].close - data[i - 1].close;
    const g = Math.max(0, diff), l = Math.max(0, -diff);
    if (i <= period) {
      gains += g; losses += l;
      if (i === period) {
        const rs = gains / (losses || 1e-9);
        out.push({ time: data[i].time, value: +(100 - 100 / (1 + rs)).toFixed(2) });
      }
    } else {
      gains = (gains * (period - 1) + g) / period;
      losses = (losses * (period - 1) + l) / period;
      const rs = gains / (losses || 1e-9);
      out.push({ time: data[i].time, value: +(100 - 100 / (1 + rs)).toFixed(2) });
    }
  }
  return out;
}

export function bollinger(data: Candle[], period = 20, mult = 2) {
  const upper: { time: number; value: number }[] = [];
  const lower: { time: number; value: number }[] = [];
  const mid: { time: number; value: number }[] = [];
  for (let i = period - 1; i < data.length; i++) {
    const slice = data.slice(i - period + 1, i + 1);
    const mean = slice.reduce((a, b) => a + b.close, 0) / period;
    const variance = slice.reduce((a, b) => a + (b.close - mean) ** 2, 0) / period;
    const sd = Math.sqrt(variance);
    upper.push({ time: data[i].time, value: +(mean + mult * sd).toFixed(4) });
    lower.push({ time: data[i].time, value: +(mean - mult * sd).toFixed(4) });
    mid.push({ time: data[i].time, value: +mean.toFixed(4) });
  }
  return { upper, lower, mid };
}
