import { CandleData, OrderData, TradeStats } from '@/types/trading';
import { UTCTimestamp } from 'lightweight-charts';

export const generateRealisticCandles = (count: number = 100): CandleData[] => {
  const candles: CandleData[] = [];
  let basePrice = 45000;
  const startDate = Math.floor(new Date('2024-01-01T00:00:00Z').getTime() / 1000);

  for (let i = 0; i < count; i++) {
    const timestamp = (startDate + (i * 3600)) as UTCTimestamp;
    
    const volatility = 0.02;
    const trend = Math.sin(i / 10) * 0.01;
    const randomChange = (Math.random() - 0.5) * volatility;
    
    const open = basePrice;
    const priceChange = basePrice * (trend + randomChange);
    const close = basePrice + priceChange;
    
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = 1000 + Math.random() * 2000;
    
    candles.push({
      time: timestamp,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: parseFloat(volume.toFixed(2)),
    });
    
    basePrice = close;
  }
  
  return candles;
};

export const dummyCandleData = generateRealisticCandles(100);

export const dummyOrderBook: OrderData[] = [
  { id: '1', type: 'sell', price: 45280, amount: 0.89, time: '14:30:25' },
  { id: '2', type: 'sell', price: 45250, amount: 1.52, time: '14:30:22' },
  { id: '3', type: 'sell', price: 45220, amount: 2.15, time: '14:30:20' },
  { id: '4', type: 'sell', price: 45200, amount: 0.67, time: '14:30:18' },
  { id: '5', type: 'sell', price: 45180, amount: 1.89, time: '14:30:15' },
  { id: '6', type: 'buy', price: 45170, amount: 0.95, time: '14:30:12' },
  { id: '7', type: 'buy', price: 45150, amount: 1.45, time: '14:30:10' },
  { id: '8', type: 'buy', price: 45120, amount: 2.34, time: '14:30:08' },
  { id: '9', type: 'buy', price: 45100, amount: 0.78, time: '14:30:05' },
  { id: '10', type: 'buy', price: 45080, amount: 1.67, time: '14:30:02' },
];

export const dummyRecentTrades = [
  { price: 45195, amount: 0.125, time: '14:30:28', type: 'buy' as const },
  { price: 45190, amount: 0.450, time: '14:30:25', type: 'sell' as const },
  { price: 45200, amount: 0.780, time: '14:30:22', type: 'buy' as const },
  { price: 45185, amount: 0.320, time: '14:30:18', type: 'sell' as const },
  { price: 45210, amount: 0.560, time: '14:30:15', type: 'buy' as const },
  { price: 45180, amount: 0.890, time: '14:30:12', type: 'sell' as const },
  { price: 45175, amount: 0.245, time: '14:30:10', type: 'sell' as const },
  { price: 45190, amount: 0.670, time: '14:30:08', type: 'buy' as const },
];

export const dummyTradeStats: TradeStats = {
  currentPrice: 45195,
  change24h: 3.45,
  high24h: 46200,
  low24h: 43800,
  volume24h: 15670,
};
