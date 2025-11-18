'use client';

import { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi, UTCTimestamp } from 'lightweight-charts';
import { CandleData } from '@/types/trading';
import { motion } from 'framer-motion';

interface EnhancedCandlestickChartProps {
  initialData: CandleData[];
  enableRealtime?: boolean;
}

export default function EnhancedCandlestickChart({ 
  initialData,
  enableRealtime = true 
}: EnhancedCandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const [data, setData] = useState(initialData);

  // Real-time candle updates with proper UTCTimestamp
  useEffect(() => {
    if (!enableRealtime) return;

    const interval = setInterval(() => {
      setData(prevData => {
        const lastCandle = prevData[prevData.length - 1];
        
        // Get last timestamp (it's already UTCTimestamp type)
        const lastTime = lastCandle.time as number;
        
        // Add 1 hour (3600 seconds)
        const newTimestamp = (lastTime + 3600) as UTCTimestamp;
        
        const volatility = 0.01;
        const change = (Math.random() - 0.5) * lastCandle.close * volatility;
        const newClose = lastCandle.close + change;
        const newHigh = Math.max(lastCandle.close, newClose) * (1 + Math.random() * 0.005);
        const newLow = Math.min(lastCandle.close, newClose) * (1 - Math.random() * 0.005);
        
        const newCandle: CandleData = {
          time: newTimestamp,
          open: lastCandle.close,
          high: parseFloat(newHigh.toFixed(2)),
          low: parseFloat(newLow.toFixed(2)),
          close: parseFloat(newClose.toFixed(2)),
          volume: parseFloat((1000 + Math.random() * 2000).toFixed(2)),
        };

        return [...prevData.slice(-99), newCandle];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [enableRealtime]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 550,
      layout: {
        background: { color: 'transparent' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { 
          color: '#1e293b',
          style: 1,
        },
        horzLines: { 
          color: '#1e293b',
          style: 1,
        },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#6366f1',
          width: 1,
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
        horzLine: {
          color: '#6366f1',
          width: 1,
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
      },
      timeScale: {
        borderColor: '#334155',
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: '#334155',
      },
    });

    // Candlestick series
    const candleSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    });

    // Volume histogram
    const volumeSeries = chart.addHistogramSeries({
      color: '#6366f1',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: '',
    });

    // Apply scaleMargins
    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.8,
        bottom: 0,
      },
    });

    candleSeries.setData(data);
    volumeSeries.setData(
      data.map(d => ({
        time: d.time,
        value: d.volume || 0,
        color: d.close >= d.open ? '#10b98133' : '#ef444433',
      }))
    );

    chart.timeScale().fitContent();

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;

    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  // Update chart with new data
  useEffect(() => {
    if (candleSeriesRef.current && volumeSeriesRef.current) {
      candleSeriesRef.current.setData(data);
      volumeSeriesRef.current.setData(
        data.map(d => ({
          time: d.time,
          value: d.volume || 0,
          color: d.close >= d.open ? '#10b98133' : '#ef444433',
        }))
      );
    }
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50" />
      
      <div ref={chartContainerRef} className="relative z-10 w-full rounded-2xl overflow-hidden" />
      
      {enableRealtime && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-green-500/30"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-xs text-green-400 font-semibold">Real-time</span>
        </motion.div>
      )}
    </motion.div>
  );
}
