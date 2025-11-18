'use client';

import { useState } from 'react';

export default function TradingPanel() {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ orderType, amount, price });
    alert(`${orderType.toUpperCase()} order placed! Amount: ${amount} BTC at $${price}`);
    setAmount('');
    setPrice('');
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setOrderType('buy')}
          className={`flex-1 py-3 rounded-lg font-semibold transition ${
            orderType === 'buy'
              ? 'bg-green-600 text-white'
              : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setOrderType('sell')}
          className={`flex-1 py-3 rounded-lg font-semibold transition ${
            orderType === 'sell'
              ? 'bg-red-600 text-white'
              : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
          }`}
        >
          Sell
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Price (USD)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="49200"
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Amount (BTC)</label>
          <input
            type="number"
            step="0.0001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.5"
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className={`w-full py-4 rounded-lg font-semibold text-white transition ${
            orderType === 'buy'
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          {orderType === 'buy' ? 'Buy BTC' : 'Sell BTC'}
        </button>
      </form>

      <div className="mt-4 text-sm text-gray-500 text-center">
        Available Balance: $10,000.00
      </div>
    </div>
  );
}
