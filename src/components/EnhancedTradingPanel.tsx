'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function EnhancedTradingPanel() {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [orderMode, setOrderMode] = useState<'limit' | 'market'>('limit');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ orderType, amount, price, orderMode });
    alert(`${orderType.toUpperCase()} ${orderMode.toUpperCase()} order placed!\nAmount: ${amount} BTC at $${price}`);
    setAmount('');
    if (orderMode === 'limit') setPrice('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 shadow-2xl"
    >
      {/* Buy/Sell Tabs */}
      <div className="flex gap-2 mb-6 bg-slate-900/50 p-1 rounded-xl">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOrderType('buy')}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
            orderType === 'buy'
              ? 'bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg shadow-green-500/30'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Buy
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOrderType('sell')}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
            orderType === 'sell'
              ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-500/30'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Sell
        </motion.button>
      </div>

      {/* Order Mode */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setOrderMode('limit')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
            orderMode === 'limit'
              ? 'bg-slate-700 text-white'
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Limit
        </button>
        <button
          onClick={() => setOrderMode('market')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
            orderMode === 'market'
              ? 'bg-slate-700 text-white'
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Market
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {orderMode === 'limit' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <label className="block text-sm text-gray-400 mb-2 font-medium">
              Price (USD)
            </label>
            <div className="relative">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="45200.00"
                className="w-full bg-slate-900/50 text-white rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700/50 font-mono transition"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                USD
              </span>
            </div>
          </motion.div>
        )}

        <div>
          <label className="block text-sm text-gray-400 mb-2 font-medium">
            Amount (BTC)
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.0001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.5000"
              className="w-full bg-slate-900/50 text-white rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700/50 font-mono transition"
              required
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
              BTC
            </span>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {['25%', '50%', '75%', '100%'].map((percent) => (
            <motion.button
              key={percent}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setAmount((parseFloat((Math.random() * 2).toFixed(4))).toString())}
              className="py-2 bg-slate-700/50 hover:bg-slate-700 text-gray-300 rounded-lg text-xs font-medium transition"
            >
              {percent}
            </motion.button>
          ))}
        </div>

        {/* Total */}
        {amount && price && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50"
          >
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Total</span>
              <span className="text-white font-bold font-mono">
                ${(parseFloat(amount || '0') * parseFloat(price || '0')).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </motion.div>
        )}

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className={`w-full py-4 rounded-xl font-semibold text-white transition-all shadow-lg ${
            orderType === 'buy'
              ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 shadow-green-500/30'
              : 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 shadow-red-500/30'
          }`}
        >
          {orderType === 'buy' ? 'Buy' : 'Sell'} BTC
        </motion.button>
      </form>

      {/* Balance Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 pt-6 border-t border-slate-700/50"
      >
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Available Balance</span>
          <span className="text-white font-semibold">$10,000.00</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">BTC Balance</span>
          <span className="text-white font-semibold">0.2150 BTC</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
