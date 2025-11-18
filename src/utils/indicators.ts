import { CandleData } from '@/types/trading';

export function calculateSMA(data: CandleData[], period: number) {
  const result = [];
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push({ time: data[i].time, value: null });
      continue;
    }
    
    let sum = 0;
    for (let j = 0; j < period; j++) {
      sum += data[i - j].close;
    }
    
    result.push({
      time: data[i].time,
      value: sum / period,
    });
  }
  
  return result;
}

export function calculateEMA(data: CandleData[], period: number) {
  const result = [];
  const multiplier = 2 / (period + 1);
  
  let ema = 0;
  for (let i = 0; i < period; i++) {
    ema += data[i].close;
  }
  ema = ema / period;
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push({ time: data[i].time, value: null });
      continue;
    }
    
    if (i === period - 1) {
      result.push({ time: data[i].time, value: ema });
    } else {
      ema = (data[i].close - ema) * multiplier + ema;
      result.push({ time: data[i].time, value: ema });
    }
  }
  
  return result;
}

export function calculateRSI(data: CandleData[], period: number = 14) {
  const result = [];
  const changes = [];
  
  for (let i = 1; i < data.length; i++) {
    changes.push(data[i].close - data[i - 1].close);
  }
  
  for (let i = 0; i < data.length; i++) {
    if (i < period) {
      result.push({ time: data[i].time, value: null });
      continue;
    }
    
    let gains = 0;
    let losses = 0;
    
    for (let j = i - period; j < i; j++) {
      const change = changes[j - 1];
      if (change > 0) {
        gains += change;
      } else {
        losses += Math.abs(change);
      }
    }
    
    const avgGain = gains / period;
    const avgLoss = losses / period;
    
    const rs = avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));
    
    result.push({
      time: data[i].time,
      value: rsi,
    });
  }
  
  return result;
}

export function calculateMACD(data: CandleData[], fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const fastEMA = calculateEMA(data, fastPeriod);
  const slowEMA = calculateEMA(data, slowPeriod);
  
  const macdLine = [];
  for (let i = 0; i < data.length; i++) {
    if (fastEMA[i].value === null || slowEMA[i].value === null) {
      macdLine.push({ time: data[i].time, value: null });
    } else {
      macdLine.push({
        time: data[i].time,
        value: fastEMA[i].value! - slowEMA[i].value!,
      });
    }
  }
  
  const signalLine = [];
  const multiplier = 2 / (signalPeriod + 1);
  let ema = 0;
  let emaStarted = false;
  
  for (let i = 0; i < macdLine.length; i++) {
    if (macdLine[i].value === null) {
      signalLine.push({ time: data[i].time, value: null });
      continue;
    }
    
    if (!emaStarted) {
      let sum = 0;
      let count = 0;
      for (let j = i; j < Math.min(i + signalPeriod, macdLine.length); j++) {
        if (macdLine[j].value !== null) {
          sum += macdLine[j].value!;
          count++;
        }
      }
      
      if (count === signalPeriod) {
        ema = sum / signalPeriod;
        emaStarted = true;
        signalLine.push({ time: data[i].time, value: ema });
      } else {
        signalLine.push({ time: data[i].time, value: null });
      }
    } else {
      ema = (macdLine[i].value! - ema) * multiplier + ema;
      signalLine.push({ time: data[i].time, value: ema });
    }
  }
  
  const histogram = [];
  for (let i = 0; i < data.length; i++) {
    if (macdLine[i].value === null || signalLine[i].value === null) {
      histogram.push({ time: data[i].time, value: 0, color: '#6366f144' });
    } else {
      const value = macdLine[i].value! - signalLine[i].value!;
      histogram.push({
        time: data[i].time,
        value: value,
        color: value >= 0 ? '#10b98144' : '#ef444444',
      });
    }
  }
  
  return { macdLine, signalLine, histogram };
}

export function calculateBollingerBands(data: CandleData[], period: number = 20, stdDev: number = 2) {
  const sma = calculateSMA(data, period);
  const upper = [];
  const lower = [];
  
  for (let i = 0; i < data.length; i++) {
    if (sma[i].value === null) {
      upper.push({ time: data[i].time, value: null });
      lower.push({ time: data[i].time, value: null });
      continue;
    }
    
    let sumSquares = 0;
    for (let j = 0; j < period; j++) {
      const diff = data[i - j].close - sma[i].value!;
      sumSquares += diff * diff;
    }
    
    const standardDeviation = Math.sqrt(sumSquares / period);
    
    upper.push({
      time: data[i].time,
      value: sma[i].value! + (standardDeviation * stdDev),
    });
    
    lower.push({
      time: data[i].time,
      value: sma[i].value! - (standardDeviation * stdDev),
    });
  }
  
  return { middle: sma, upper, lower };
}
