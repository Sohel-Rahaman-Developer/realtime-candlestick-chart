'use client';

import { OrderData } from '@/types/trading';
import { motion } from 'framer-motion';

interface EnhancedOrderBookProps {
  orders: OrderData[];
}

export default function EnhancedOrderBook({ orders }: EnhancedOrderBookProps) {
  const sellOrders = orders.filter(o => o.type === 'sell').reverse();
  const buyOrders = orders.filter(o => o.type === 'buy');

  const maxAmount = Math.max(...orders.map(o => o.amount));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Order Book</h3>
        <div className="flex gap-2 text-xs">
          <span className="text-gray-400">Depth</span>
        </div>
      </div>

      {/* Header */}
      <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 font-semibold mb-3 px-2">
        <div>Price (USD)</div>
        <div className="text-right">Amount (BTC)</div>
        <div className="text-right">Total</div>
      </div>

      {/* Sell Orders */}
      <div className="space-y-1 mb-4">
        {sellOrders.map((order, index) => {
          const depthPercentage = (order.amount / maxAmount) * 100;
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative grid grid-cols-3 gap-2 text-sm py-2 px-2 rounded-lg overflow-hidden group hover:bg-red-900/20 transition-colors cursor-pointer"
            >
              {/* Depth bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${depthPercentage}%` }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="absolute right-0 top-0 h-full bg-red-500/10"
              />
              
              <div className="relative z-10 text-red-400 font-mono">
                {order.price.toLocaleString()}
              </div>
              <div className="relative z-10 text-gray-300 text-right font-mono">
                {order.amount.toFixed(3)}
              </div>
              <div className="relative z-10 text-gray-500 text-right font-mono text-xs">
                ${(order.price * order.amount).toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Spread */}
      <motion.div
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="flex items-center justify-between bg-slate-700/50 rounded-lg px-4 py-3 mb-4"
      >
        <span className="text-xs text-gray-400">Spread</span>
        <span className="text-sm font-bold text-yellow-400">
          ${(sellOrders[sellOrders.length - 1]?.price - buyOrders[0]?.price).toFixed(2)}
        </span>
      </motion.div>

      {/* Buy Orders */}
      <div className="space-y-1">
        {buyOrders.map((order, index) => {
          const depthPercentage = (order.amount / maxAmount) * 100;
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + sellOrders.length) * 0.05 }}
              className="relative grid grid-cols-3 gap-2 text-sm py-2 px-2 rounded-lg overflow-hidden group hover:bg-green-900/20 transition-colors cursor-pointer"
            >
              {/* Depth bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${depthPercentage}%` }}
                transition={{ duration: 0.5, delay: (index + sellOrders.length) * 0.05 }}
                className="absolute right-0 top-0 h-full bg-green-500/10"
              />
              
              <div className="relative z-10 text-green-400 font-mono">
                {order.price.toLocaleString()}
              </div>
              <div className="relative z-10 text-gray-300 text-right font-mono">
                {order.amount.toFixed(3)}
              </div>
              <div className="relative z-10 text-gray-500 text-right font-mono text-xs">
                ${(order.price * order.amount).toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
