import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">
          Crypto Trading System
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Dummy candlestick trading platform built with Next.js 16
        </p>
        
        <Link
          href="/trading"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition shadow-lg hover:shadow-xl"
        >
          Start Trading →
        </Link>

        <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-400">+8.5%</div>
            <div className="text-sm text-gray-400 mt-2">24h Change</div>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-white">$49.2K</div>
            <div className="text-sm text-gray-400 mt-2">BTC Price</div>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-400">25.6K</div>
            <div className="text-sm text-gray-400 mt-2">Volume 24h</div>
          </div>
        </div>
      </div>
    </div>
  );
}
