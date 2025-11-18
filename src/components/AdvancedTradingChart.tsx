'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { 
  createChart, 
  IChartApi, 
  ISeriesApi, 
  UTCTimestamp,
  LineStyle,
  CrosshairMode
} from 'lightweight-charts';
import { CandleData } from '@/types/trading';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  calculateEMA, 
  calculateRSI, 
  calculateMACD,
  calculateBollingerBands 
} from '@/utils/indicators';
import { Maximize2, Minimize2, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface AdvancedTradingChartProps {
  initialData: CandleData[];
  enableRealtime?: boolean;
}

type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1D';

const TIMEFRAME_INTERVALS: Record<Timeframe, number> = {
  '1m': 60,
  '5m': 300,
  '15m': 900,
  '1h': 3600,
  '4h': 14400,
  '1D': 86400,
};

const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  '1m': '1 Minute',
  '5m': '5 Minutes',
  '15m': '15 Minutes',
  '1h': '1 Hour',
  '4h': '4 Hours',
  '1D': '1 Day',
};

const generateDataForTimeframe = (timeframe: Timeframe, count: number = 100): CandleData[] => {
  const candles: CandleData[] = [];
  let basePrice = 45000;
  const now = Math.floor(Date.now() / 1000);
  const interval = TIMEFRAME_INTERVALS[timeframe];
  const startTime = now - (count * interval);

  for (let i = 0; i < count; i++) {
    const timestamp = (startTime + (i * interval)) as UTCTimestamp;
    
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

export default function AdvancedTradingChart({ 
  initialData,
  enableRealtime = true 
}: AdvancedTradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const rsiContainerRef = useRef<HTMLDivElement>(null);
  const macdContainerRef = useRef<HTMLDivElement>(null);
  const fullscreenContainerRef = useRef<HTMLDivElement>(null);
  
  const mainChartRef = useRef<IChartApi | null>(null);
  const rsiChartRef = useRef<IChartApi | null>(null);
  const macdChartRef = useRef<IChartApi | null>(null);
  
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const ema20SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const ema50SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbUpperRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbMiddleRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbLowerRef = useRef<ISeriesApi<'Line'> | null>(null);
  const rsiSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const macdLineRef = useRef<ISeriesApi<'Line'> | null>(null);
  const signalLineRef = useRef<ISeriesApi<'Line'> | null>(null);
  const macdHistogramRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  
  const isDisposedRef = useRef(false);
  const intraCandleIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const newCandleIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const [data, setData] = useState(() => generateDataForTimeframe('1m', 100));
  const [timeframe, setTimeframe] = useState<Timeframe>('1m');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentCandle, setCurrentCandle] = useState<CandleData | null>(null);
  const [livePrice, setLivePrice] = useState<number>(45000);
  const [candleTimer, setCandleTimer] = useState<string>('00:00');
  const [candleProgress, setCandleProgress] = useState<number>(0);
  const [showIndicators, setShowIndicators] = useState({
    ema20: true,
    ema50: true,
    bb: false,
    rsi: true,
    macd: false,
  });

  // Regenerate data when timeframe changes
  useEffect(() => {
    const newData = generateDataForTimeframe(timeframe, 100);
    setData(newData);
    setLivePrice(newData[newData.length - 1].close);
  }, [timeframe]);

  // Format time for display
  const formatTime = useCallback((timestamp: UTCTimestamp): string => {
    const date = new Date(timestamp * 1000);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    switch(timeframe) {
      case '1m':
      case '5m':
      case '15m':
        return `${hours}:${minutes}:${seconds}`;
      case '1h':
      case '4h':
        return `${hours}:${minutes} ${day}/${month}`;
      case '1D':
        return `${day}/${month}/${year}`;
      default:
        return `${hours}:${minutes}`;
    }
  }, [timeframe]);

  // Real-time countdown timer
  useEffect(() => {
    if (!enableRealtime) return;

    const timerInterval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const candleInterval = TIMEFRAME_INTERVALS[timeframe];
      
      const currentCandleStart = now - (now % candleInterval);
      const elapsed = now - currentCandleStart;
      const remaining = candleInterval - elapsed;
      
      if (remaining <= 0) {
        setCandleTimer('00:00');
        setCandleProgress(100);
      } else {
        const minutes = Math.floor(remaining / 60);
        const seconds = remaining % 60;
        setCandleTimer(
          `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
        setCandleProgress((elapsed / candleInterval) * 100);
      }
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [timeframe, enableRealtime]);

  // Real-time INTRA-CANDLE updates
  useEffect(() => {
    if (!enableRealtime) return;

    if (intraCandleIntervalRef.current) {
      clearInterval(intraCandleIntervalRef.current);
    }
    if (newCandleIntervalRef.current) {
      clearInterval(newCandleIntervalRef.current);
    }

    const candleInterval = TIMEFRAME_INTERVALS[timeframe];

    // Update within current candle every second
    intraCandleIntervalRef.current = setInterval(() => {
      if (isDisposedRef.current || !candleSeriesRef.current) return;

      setData(prevData => {
        const lastCandle = prevData[prevData.length - 1];
        
        const tickSize = 0.0005;
        const momentum = Math.sin(Date.now() / 5000) * tickSize;
        const randomTick = (Math.random() - 0.5) * tickSize;
        const priceChange = lastCandle.close * (momentum + randomTick);
        
        const newPrice = lastCandle.close + priceChange;
        setLivePrice(newPrice);
        
        const updatedCandle: CandleData = {
          time: lastCandle.time,
          open: lastCandle.open,
          high: Math.max(lastCandle.high, newPrice),
          low: Math.min(lastCandle.low, newPrice),
          close: parseFloat(newPrice.toFixed(2)),
          volume: lastCandle.volume,
        };

        setCurrentCandle(updatedCandle);
        
        const newData = [...prevData.slice(0, -1), updatedCandle];
        return newData;
      });
    }, 1000);

    // Create new candle at timeframe interval
    newCandleIntervalRef.current = setInterval(() => {
      if (isDisposedRef.current || !candleSeriesRef.current) return;

      setData(prevData => {
        const lastCandle = prevData[prevData.length - 1];
        const nextCandleTime = ((lastCandle.time as number) + candleInterval) as UTCTimestamp;
        
        const newCandle: CandleData = {
          time: nextCandleTime,
          open: lastCandle.close,
          high: lastCandle.close,
          low: lastCandle.close,
          close: lastCandle.close,
          volume: parseFloat((1000 + Math.random() * 2000).toFixed(2)),
        };

        return [...prevData.slice(-149), newCandle];
      });
    }, candleInterval * 1000);

    return () => {
      if (intraCandleIntervalRef.current) {
        clearInterval(intraCandleIntervalRef.current);
      }
      if (newCandleIntervalRef.current) {
        clearInterval(newCandleIntervalRef.current);
      }
    };
  }, [enableRealtime, timeframe]);

  // Initialize charts
  useEffect(() => {
    if (!chartContainerRef.current) return;

    isDisposedRef.current = false;
    const chartHeight = isFullscreen ? window.innerHeight - 250 : 500;

    const commonOptions = {
      layout: {
        background: { color: 'transparent' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { color: '#1e293b' },
        horzLines: { color: '#1e293b' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: '#6366f1',
          style: LineStyle.Dashed,
          labelBackgroundColor: '#6366f1',
        },
        horzLine: {
          color: '#6366f1',
          style: LineStyle.Dashed,
          labelBackgroundColor: '#6366f1',
        },
      },
      timeScale: {
        borderColor: '#334155',
        timeVisible: true,
        secondsVisible: timeframe === '1m' || timeframe === '5m',
        rightOffset: 12,
        barSpacing: timeframe === '1m' ? 8 : timeframe === '5m' ? 10 : 12,
        fixLeftEdge: false,
        fixRightEdge: false,
      },
      rightPriceScale: {
        borderColor: '#334155',
        scaleMargins: {
          top: 0.1,
          bottom: 0.1,
        },
      },
      localization: {
        timeFormatter: (time: UTCTimestamp) => formatTime(time),
      },
    };

    const mainChart = createChart(chartContainerRef.current, {
      ...commonOptions,
      width: chartContainerRef.current.clientWidth,
      height: chartHeight,
    });

    const candleSeries = mainChart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    });

    const volumeSeries = mainChart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    });
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    const ema20Series = mainChart.addLineSeries({
      color: '#3b82f6',
      lineWidth: 2,
    });

    const ema50Series = mainChart.addLineSeries({
      color: '#f59e0b',
      lineWidth: 2,
    });

    const bbUpper = mainChart.addLineSeries({
      color: '#8b5cf6',
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
    });

    const bbMiddle = mainChart.addLineSeries({
      color: '#8b5cf6',
      lineWidth: 1,
    });

    const bbLower = mainChart.addLineSeries({
      color: '#8b5cf6',
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
    });

    mainChartRef.current = mainChart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;
    ema20SeriesRef.current = ema20Series;
    ema50SeriesRef.current = ema50Series;
    bbUpperRef.current = bbUpper;
    bbMiddleRef.current = bbMiddle;
    bbLowerRef.current = bbLower;

    candleSeries.setData(data);
    volumeSeries.setData(
      data.map(d => ({
        time: d.time,
        value: d.volume || 0,
        color: d.close >= d.open ? '#10b98133' : '#ef444433',
      }))
    );

    if (showIndicators.ema20) {
      const ema20 = calculateEMA(data, 20);
      ema20Series.setData(ema20.filter(d => d.value !== null) as any);
    }

    if (showIndicators.ema50) {
      const ema50 = calculateEMA(data, 50);
      ema50Series.setData(ema50.filter(d => d.value !== null) as any);
    }

    if (showIndicators.bb) {
      const bb = calculateBollingerBands(data, 20, 2);
      bbUpper.setData(bb.upper.filter(d => d.value !== null) as any);
      bbMiddle.setData(bb.middle.filter(d => d.value !== null) as any);
      bbLower.setData(bb.lower.filter(d => d.value !== null) as any);
    }

    mainChart.timeScale().fitContent();

    mainChart.subscribeCrosshairMove((param) => {
      if (param.time && param.seriesData.get(candleSeries)) {
        const candleData = param.seriesData.get(candleSeries) as any;
        if (candleData && typeof param.time === 'number') {
          setCurrentCandle({
            time: param.time as UTCTimestamp,
            open: candleData.open,
            high: candleData.high,
            low: candleData.low,
            close: candleData.close,
            volume: 0,
          });
        }
      }
    });

    // RSI Chart
    if (showIndicators.rsi && rsiContainerRef.current) {
      const rsiChart = createChart(rsiContainerRef.current, {
        ...commonOptions,
        width: rsiContainerRef.current.clientWidth,
        height: 150,
      });

      const rsiSeries = rsiChart.addLineSeries({
        color: '#a855f7',
        lineWidth: 2,
      });

      const rsiUpper = rsiChart.addLineSeries({
        color: '#ef444444',
        lineWidth: 1,
        lineStyle: LineStyle.Dashed,
      });

      const rsiLower = rsiChart.addLineSeries({
        color: '#10b98144',
        lineWidth: 1,
        lineStyle: LineStyle.Dashed,
      });

      const rsi = calculateRSI(data, 14);
      rsiSeries.setData(rsi.filter(d => d.value !== null) as any);
      rsiUpper.setData(data.map(d => ({ time: d.time, value: 70 })));
      rsiLower.setData(data.map(d => ({ time: d.time, value: 30 })));

      rsiChart.timeScale().fitContent();
      rsiChartRef.current = rsiChart;
      rsiSeriesRef.current = rsiSeries;

      mainChart.timeScale().subscribeVisibleTimeRangeChange((timeRange) => {
        if (timeRange && rsiChartRef.current) {
          try {
            rsiChart.timeScale().setVisibleRange(timeRange);
          } catch (e) {}
        }
      });
    }

    // MACD Chart
    if (showIndicators.macd && macdContainerRef.current) {
      const macdChart = createChart(macdContainerRef.current, {
        ...commonOptions,
        width: macdContainerRef.current.clientWidth,
        height: 150,
      });

      const macdLineSeries = macdChart.addLineSeries({
        color: '#3b82f6',
        lineWidth: 2,
      });

      const signalLineSeries = macdChart.addLineSeries({
        color: '#f59e0b',
        lineWidth: 2,
      });

      const macdHistogramSeries = macdChart.addHistogramSeries({
        priceFormat: { type: 'price', precision: 4 },
      });

      const macd = calculateMACD(data);
      macdLineSeries.setData(macd.macdLine.filter(d => d.value !== null) as any);
      signalLineSeries.setData(macd.signalLine.filter(d => d.value !== null) as any);
      macdHistogramSeries.setData(macd.histogram as any);

      macdChart.timeScale().fitContent();
      macdChartRef.current = macdChart;
      macdLineRef.current = macdLineSeries;
      signalLineRef.current = signalLineSeries;
      macdHistogramRef.current = macdHistogramSeries;

      mainChart.timeScale().subscribeVisibleTimeRangeChange((timeRange) => {
        if (timeRange && macdChartRef.current) {
          try {
            macdChart.timeScale().setVisibleRange(timeRange);
          } catch (e) {}
        }
      });
    }

    const handleResize = () => {
      if (mainChartRef.current && chartContainerRef.current) {
        try {
          mainChartRef.current.applyOptions({
            width: chartContainerRef.current.clientWidth,
          });
        } catch (e) {}
      }
      if (rsiChartRef.current && rsiContainerRef.current) {
        try {
          rsiChartRef.current.applyOptions({
            width: rsiContainerRef.current.clientWidth,
          });
        } catch (e) {}
      }
      if (macdChartRef.current && macdContainerRef.current) {
        try {
          macdChartRef.current.applyOptions({
            width: macdContainerRef.current.clientWidth,
          });
        } catch (e) {}
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      isDisposedRef.current = true;
      window.removeEventListener('resize', handleResize);
      
      try { mainChart.remove(); } catch (e) {}
      try { rsiChartRef.current?.remove(); } catch (e) {}
      try { macdChartRef.current?.remove(); } catch (e) {}
      
      mainChartRef.current = null;
      rsiChartRef.current = null;
      macdChartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
      ema20SeriesRef.current = null;
      ema50SeriesRef.current = null;
      bbUpperRef.current = null;
      bbMiddleRef.current = null;
      bbLowerRef.current = null;
      rsiSeriesRef.current = null;
      macdLineRef.current = null;
      signalLineRef.current = null;
      macdHistogramRef.current = null;
    };
  }, [data, showIndicators, isFullscreen, timeframe, formatTime]);

  // Update chart data
  useEffect(() => {
    if (isDisposedRef.current || !candleSeriesRef.current) return;

    try {
      const lastCandle = data[data.length - 1];
      candleSeriesRef.current.update(lastCandle as any);

      if (volumeSeriesRef.current) {
        volumeSeriesRef.current.update({
          time: lastCandle.time,
          value: lastCandle.volume || 0,
          color: lastCandle.close >= lastCandle.open ? '#10b98133' : '#ef444433',
        } as any);
      }

      if (showIndicators.ema20 && ema20SeriesRef.current) {
        const ema20 = calculateEMA(data, 20);
        const lastEma = ema20[ema20.length - 1];
        if (lastEma.value !== null) {
          ema20SeriesRef.current.update(lastEma as any);
        }
      }

      if (showIndicators.ema50 && ema50SeriesRef.current) {
        const ema50 = calculateEMA(data, 50);
        const lastEma = ema50[ema50.length - 1];
        if (lastEma.value !== null) {
          ema50SeriesRef.current.update(lastEma as any);
        }
      }

      if (showIndicators.bb && bbUpperRef.current && bbMiddleRef.current && bbLowerRef.current) {
        const bb = calculateBollingerBands(data, 20, 2);
        const lastUpper = bb.upper[bb.upper.length - 1];
        const lastMiddle = bb.middle[bb.middle.length - 1];
        const lastLower = bb.lower[bb.lower.length - 1];
        
        if (lastUpper.value !== null) bbUpperRef.current.update(lastUpper as any);
        if (lastMiddle.value !== null) bbMiddleRef.current.update(lastMiddle as any);
        if (lastLower.value !== null) bbLowerRef.current.update(lastLower as any);
      }

      if (showIndicators.rsi && rsiSeriesRef.current) {
        const rsi = calculateRSI(data, 14);
        const lastRsi = rsi[rsi.length - 1];
        if (lastRsi.value !== null) {
          rsiSeriesRef.current.update(lastRsi as any);
        }
      }

      if (showIndicators.macd && macdLineRef.current && signalLineRef.current && macdHistogramRef.current) {
        const macd = calculateMACD(data);
        const lastMacd = macd.macdLine[macd.macdLine.length - 1];
        const lastSignal = macd.signalLine[macd.signalLine.length - 1];
        const lastHist = macd.histogram[macd.histogram.length - 1];
        
        if (lastMacd.value !== null) macdLineRef.current.update(lastMacd as any);
        if (lastSignal.value !== null) signalLineRef.current.update(lastSignal as any);
        macdHistogramRef.current.update(lastHist as any);
      }
    } catch (error) {
      console.warn('Chart update skipped');
    }
  }, [data, showIndicators]);

  const toggleFullscreen = () => {
    if (!fullscreenContainerRef.current) return;

    if (!isFullscreen) {
      if (fullscreenContainerRef.current.requestFullscreen) {
        fullscreenContainerRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  const timeframes: Timeframe[] = ['1m', '5m', '15m', '1h', '4h', '1D'];

  return (
    <div ref={fullscreenContainerRef} className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-6 overflow-y-auto' : ''}`}>
      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400 font-semibold hidden sm:block">Timeframe:</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className="bg-slate-700/50 border-slate-600/50 hover:bg-slate-700 text-white font-semibold"
              >
                {TIMEFRAME_LABELS[timeframe]}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="start" 
              className="bg-slate-800 border-slate-700 text-white min-w-[180px]"
            >
              <DropdownMenuLabel className="text-gray-400">Select Timeframe</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-slate-700" />
              {timeframes.map((tf) => (
                <DropdownMenuItem
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`cursor-pointer ${
                    timeframe === tf
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {TIMEFRAME_LABELS[tf]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Live Price Display */}
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900/80 rounded-lg border border-slate-700/50"
          >
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Live</span>
              <span className={`text-lg font-bold font-mono ${
                currentCandle && livePrice >= currentCandle.open ? 'text-green-400' : 'text-red-400'
              }`}>
                ${livePrice.toFixed(2)}
              </span>
            </div>
          </motion.div>

          {currentCandle && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden xl:flex items-center gap-4 px-4 py-2 bg-slate-900/50 rounded-lg border border-slate-700/50"
            >
              <div className="text-xs">
                <span className="text-gray-400">Time: </span>
                <span className="text-white font-mono">{formatTime(currentCandle.time)}</span>
              </div>
              <div className="text-xs">
                <span className="text-gray-400">O: </span>
                <span className="text-white font-mono">{currentCandle.open.toFixed(2)}</span>
              </div>
              <div className="text-xs">
                <span className="text-gray-400">H: </span>
                <span className="text-green-400 font-mono">{currentCandle.high.toFixed(2)}</span>
              </div>
              <div className="text-xs">
                <span className="text-gray-400">L: </span>
                <span className="text-red-400 font-mono">{currentCandle.low.toFixed(2)}</span>
              </div>
              <div className="text-xs">
                <span className="text-gray-400">C: </span>
                <span className={`font-mono ${currentCandle.close >= currentCandle.open ? 'text-green-400' : 'text-red-400'}`}>
                  {currentCandle.close.toFixed(2)}
                </span>
              </div>
            </motion.div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-400 font-semibold hidden md:block">Indicators:</span>
          {[
            { key: 'ema20', label: 'EMA 20', color: 'bg-blue-600/20 border-blue-500/50 text-blue-400' },
            { key: 'ema50', label: 'EMA 50', color: 'bg-yellow-600/20 border-yellow-500/50 text-yellow-400' },
            { key: 'bb', label: 'BB', color: 'bg-purple-600/20 border-purple-500/50 text-purple-400' },
            { key: 'rsi', label: 'RSI', color: 'bg-pink-600/20 border-pink-500/50 text-pink-400' },
            { key: 'macd', label: 'MACD', color: 'bg-green-600/20 border-green-500/50 text-green-400' },
          ].map((ind) => (
            <motion.button
              key={ind.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setShowIndicators((prev) => ({
                  ...prev,
                  [ind.key]: !prev[ind.key as keyof typeof showIndicators],
                }))
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                showIndicators[ind.key as keyof typeof showIndicators]
                  ? ind.color
                  : 'bg-slate-700/30 text-gray-500 hover:text-gray-300 border-transparent'
              }`}
            >
              {ind.label}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {enableRealtime && (
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-lg border border-green-500/30"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-xs text-green-400 font-semibold">LIVE</span>
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleFullscreen}
            className="p-2 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5 text-gray-300" />
            ) : (
              <Maximize2 className="w-5 h-5 text-gray-300" />
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Chart with Timer Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-sm border border-slate-700/50 shadow-2xl"
      >
        <div ref={chartContainerRef} className="w-full" />
        
        {/* Candle Timer Overlay */}
        {enableRealtime && (
          <motion.div
            animate={{ 
              scale: candleProgress > 95 ? [1, 1.1, 1] : 1,
            }}
            transition={{ 
              duration: 0.3,
              repeat: candleProgress > 95 ? Infinity : 0 
            }}
            className="absolute top-4 right-4 z-30"
          >
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white px-4 py-2 rounded-xl shadow-2xl">
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <span className="text-xs opacity-80">Next</span>
                  <span className="text-2xl font-bold font-mono">{candleTimer}</span>
                </div>
              </div>
              <div className="mt-2 w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${candleProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* RSI Indicator */}
      <AnimatePresence>
        {showIndicators.rsi && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-sm border border-slate-700/50 shadow-xl"
          >
            <div className="p-3">
              <div className="text-sm font-semibold text-purple-400 mb-2">RSI (14)</div>
              <div ref={rsiContainerRef} className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MACD Indicator */}
      <AnimatePresence>
        {showIndicators.macd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-sm border border-slate-700/50 shadow-xl"
          >
            <div className="p-3">
              <div className="text-sm font-semibold text-blue-400 mb-2">MACD (12, 26, 9)</div>
              <div ref={macdContainerRef} className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
