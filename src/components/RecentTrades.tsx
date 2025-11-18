'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Trade {
  price: number;
  amount: number;
  time: string;
  type: 'buy' | 'sell';
}

interface RecentTradesProps {
  initialTrades: Trade[];
}

export default function RecentTrades({ initialTrades }: RecentTradesProps) {
  const [trades, setTrades] = useState(initialTrades);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTrade: Trade = {
        price: 45000 + Math.random() * 500,
        amount: Math.random() * 1,
        time: new Date().toTimeString().split(' ')[0],
        type: Math.random() > 0.5 ? 'buy' : 'sell',
      };

      setTrades(prev => [newTrade, ...prev.slice(0, 14)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 shadow-2xl"
    >
      <h3 className="text-xl font-bold text-white mb-6">Recent Trades</h3>

      {/* Header */}
      <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 font-semibold mb-3 px-2">
        <div>Price (USD)</div>
        <div className="text-right">Amount (BTC)</div>
        <div className="text-right">Time</div>
      </div>

      {/* Trades List */}
      <div className="space-y-1 max-h-[400px] overflow-y-auto custom-scrollbar">
        <AnimatePresence initial={false}>
          {trades.map((trade, index) => (
            <motion.div
              key={`${trade.time}-${index}`}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`grid grid-cols-3 gap-2 text-sm py-2 px-2 rounded-lg ${
                trade.type === 'buy' ? 'bg-green-500/5' : 'bg-red-500/5'
              }`}
            >
              <div className={`font-mono font-semibold ${
                trade.type === 'buy' ? 'text-green-400' : 'text-red-400'
              }`}>
                {trade.price.toFixed(2)}
              </div>
              <div className="text-gray-300 text-right font-mono">
                {trade.amount.toFixed(4)}
              </div>
              <div className="text-gray-500 text-right text-xs">
                {trade.time.substring(0, 8)}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
