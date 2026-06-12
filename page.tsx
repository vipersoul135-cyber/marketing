# Stock Screener — Next.js 14 Real-Time Terminal

High-performance fintech stock screener built per the spec.

## Stack
- Next.js 14 (App Router) + React 18 + TypeScript (strict)
- Zustand (global state)
- TanStack Table + TanStack Virtual (5,000+ rows, virtualized)
- lightweight-charts (TradingView) for candlesticks + indicators
- Simulated WebSocket layer (`hooks/useWebSocketSim.ts`)

## Run
```bash
npm install     # or: pnpm install / bun install
npm run dev
# open http://localhost:3000
```

## Features
- 5,000 generated stocks with sector, price, volume, market cap, % change
- Filters (search, sectors, price, market cap, % change) — sub-200ms
- Virtualized grid, sticky sortable headers, no full re-renders on price ticks
- Live price flashes (green/red) on changes; tick every ~700ms for ~3% of rows
- Click any row → candlestick chart with MA20, EMA50, Bollinger Bands, Volume, RSI14
- Watchlist, filter presets, CSV export, instant search

## Structure
```
/app          App Router pages and global CSS
/components   Dashboard, FiltersPanel, StockGrid, ChartDrawer, Watchlist, PriceCell
/hooks        useFilteredStocks, useWebSocketSim, useCandles
/store        useStockStore (Zustand)
/lib          generateStocks, indicators, format
/types        Stock, Filters, Candle, Sector
```
