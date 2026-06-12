export type Sector =
  | "Technology" | "Healthcare" | "Financials" | "Energy"
  | "Consumer" | "Industrials" | "Utilities" | "Materials"
  | "Communication" | "Real Estate";

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  prevPrice: number;
  volume: number;
  marketCap: number;
  changePct: number;
  sector: Sector;
}

export interface Filters {
  search: string;
  sectors: Sector[];
  priceMin: number | null;
  priceMax: number | null;
  marketCapMin: number | null;
  marketCapMax: number | null;
  changeMin: number | null;
  changeMax: number | null;
}

export interface Candle {
  time: number; // unix seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
