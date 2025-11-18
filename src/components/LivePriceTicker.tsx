'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LivePriceTickerProps {
  symbol: string;
  initialPrice: number;
}

export default function LivePriceTicker({ symbol, initialPrice }: LivePriceTickerProps) {
  const [price, setPrice] = useState(initialPrice);
  const [prevPrice, setPrevPrice] = useState(initialPrice);
  const [isIncreasing, setIsIncreasing] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevPrice(price);
      const change = (Math.random() - 0.48) * 50; // Slight upward bias
      const newPrice = price + change;
      setPrice(newPrice);
      setIsIncreasing(newPrice > price);
    }, 2000);

    return () => clearInterval(interval);
  }, [price]);

  return (
    <motion.div
      className="flex items-center gap-4 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-6 shadow-2xl border border-slate-600/50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex-1">
        <div className="text-sm text-gray-400 mb-1">{symbol}</div>
        <div className="flex items-baseline gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={price}
              initial={{ opacity: 0, y: isIncreasing ? 10 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: isIncreasing ? -10 : 10 }}
              transition={{ duration: 0.3 }}
              className={`text-4xl font-bold ${
                isIncreasing ? 'text-green-400' : 'text-red-400'
              }`}
            >
              ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </motion.div>
          </AnimatePresence>
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5] 
            }}
            transition={{ 
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 1.5 
            }}
            className={`text-sm font-semibold ${
              isIncreasing ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {isIncreasing ? '↑' : '↓'} {Math.abs(price - prevPrice).toFixed(2)}
          </motion.div>
        </div>
      </div>

      {/* Live indicator */}
      <div className="flex items-center gap-2">
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5] 
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity 
          }}
          className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50"
        />
        <span className="text-sm text-gray-400 font-medium">LIVE</span>
      </div>
    </motion.div>
  );
}
