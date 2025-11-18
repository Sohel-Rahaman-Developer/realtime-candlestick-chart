import { UTCTimestamp } from 'lightweight-charts';

export interface CandleData {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface OrderData {
  id: string;
  type: 'buy' | 'sell';
  price: number;
  amount: number;
  time: string;
}

export interface TradeStats {
  currentPrice: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
}
