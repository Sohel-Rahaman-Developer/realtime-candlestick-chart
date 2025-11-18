import { OrderData } from '@/types/trading';

interface OrderBookProps {
  orders: OrderData[];
}

export default function OrderBook({ orders }: OrderBookProps) {
  const buyOrders = orders.filter((o) => o.type === 'buy');
  const sellOrders = orders.filter((o) => o.type === 'sell');

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Order Book</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-red-400 mb-2">Sell Orders</h4>
          <div className="space-y-1">
            {sellOrders.map((order) => (
              <div
                key={order.id}
                className="flex justify-between text-sm bg-red-900/20 p-2 rounded"
              >
                <span className="text-red-400">${order.price.toLocaleString()}</span>
                <span className="text-gray-400">{order.amount} BTC</span>
                <span className="text-gray-500">{order.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-700 pt-4">
          <h4 className="text-sm font-semibold text-green-400 mb-2">Buy Orders</h4>
          <div className="space-y-1">
            {buyOrders.map((order) => (
              <div
                key={order.id}
                className="flex justify-between text-sm bg-green-900/20 p-2 rounded"
              >
                <span className="text-green-400">${order.price.toLocaleString()}</span>
                <span className="text-gray-400">{order.amount} BTC</span>
                <span className="text-gray-500">{order.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
