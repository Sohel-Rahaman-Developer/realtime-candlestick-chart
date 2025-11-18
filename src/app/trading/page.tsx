'use client';

import AdvancedTradingChart from '@/components/AdvancedTradingChart';
import EnhancedTradingPanel from '@/components/EnhancedTradingPanel';
import EnhancedOrderBook from '@/components/EnhancedOrderBook';
import RecentTrades from '@/components/RecentTrades';
import LivePriceTicker from '@/components/LivePriceTicker';
import {
  dummyCandleData,
  dummyOrderBook,
  dummyRecentTrades,
  dummyTradeStats,
} from '@/data/dummyData';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function TradingPage() {
  const stats = dummyTradeStats;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-[1900px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Link 
            href="/" 
            className="text-blue-400 hover:text-blue-300 transition flex items-center gap-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Trading Terminal
          </h1>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-gray-400 text-sm">Market Open</span>
          </div>
        </div>

        {/* Live Price Ticker */}
        <div className="mb-6">
          <LivePriceTicker symbol="BTC/USD" initialPrice={stats.currentPrice} />
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {[
            { label: '24h Change', value: `${stats.change24h >= 0 ? '+' : ''}${stats.change24h}%`, color: stats.change24h >= 0 ? 'text-green-400' : 'text-red-400', bg: stats.change24h >= 0 ? 'from-green-500/20' : 'from-red-500/20' },
            { label: '24h High', value: `$${stats.high24h.toLocaleString()}`, color: 'text-white', bg: 'from-blue-500/20' },
            { label: '24h Low', value: `$${stats.low24h.toLocaleString()}`, color: 'text-white', bg: 'from-purple-500/20' },
            { label: '24h Volume', value: `${stats.volume24h.toLocaleString()} BTC`, color: 'text-white', bg: 'from-yellow-500/20' },
            { label: 'Market Cap', value: '$850.2B', color: 'text-white', bg: 'from-pink-500/20' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.bg} to-transparent backdrop-blur-sm rounded-xl p-4 border border-slate-700/50`}
            >
              <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
              <div className={`text-xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Trading Area */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel - Trading Controls */}
          <div className="col-span-3 space-y-6">
            <EnhancedTradingPanel />
          </div>

          {/* Center - Advanced Chart with Indicators */}
          <div className="col-span-6">
            <AdvancedTradingChart 
              initialData={dummyCandleData} 
              enableRealtime={true}
            />
          </div>

          {/* Right Panel - Order Book & Trades */}
          <div className="col-span-3 space-y-6">
            <EnhancedOrderBook orders={dummyOrderBook} />
            <RecentTrades initialTrades={dummyRecentTrades} />
          </div>
        </div>
      </div>
    </div>
  );
}
