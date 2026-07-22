import { motion } from 'framer-motion';
import { Package, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';

const orders = [
  { id: '#ORD-2024-001', date: 'Dec 15, 2024', items: [{ name: 'Victorian Mahogany Writing Desk', qty: 1, price: 8500 }, { name: 'Antique Brass Carriage Clock', qty: 1, price: 4000 }], total: 12500, status: 'Delivered', tracking: 'FX123456789' },
  { id: '#ORD-2024-002', date: 'Nov 28, 2024', items: [{ name: 'Renaissance Oil Painting', qty: 1, price: 8900 }], total: 8900, status: 'In Transit', tracking: 'FX987654321' },
  { id: '#ORD-2024-003', date: 'Nov 10, 2024', items: [{ name: 'Georgian Silver Tea Set', qty: 1, price: 12000 }, { name: '18th Century Porcelain Vase', qty: 2, price: 5700 }], total: 23400, status: 'Processing', tracking: null }
];

const statusStyles = {
  'Delivered': 'bg-deep-emerald/10 text-deep-emerald',
  'In Transit': 'bg-antique-gold/10 text-antique-gold',
  'Processing': 'bg-bronze/10 text-bronze',
  'Cancelled': 'bg-red-50 text-red-500'
};

export default function OrderHistory() {
  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Orders' }]} dark />
          <h1 className="text-4xl font-heading text-ivory mt-4">Order History</h1>
          <p className="text-ivory/60 font-body mt-2">Track and manage your orders</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-vintage-beige/30 overflow-hidden"
              >
                <div className="p-6 border-b border-vintage-beige/30">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-heading text-dark-brown font-semibold">{order.id}</p>
                      <p className="text-sm text-bronze font-body mt-1">Placed on {order.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-medium ${statusStyles[order.status]}`}>
                        {order.status}
                      </span>
                      <Link to={`/orders/${order.id}`} className="p-2 text-bronze hover:text-dark-brown transition-colors">
                        <Eye size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-dark-brown font-body">{item.name} × {item.qty}</span>
                        <span className="text-dark-brown font-heading font-semibold">${(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-vintage-beige/30 mt-4 pt-4 flex items-center justify-between">
                    <span className="text-sm text-bronze font-body">
                      {order.tracking ? `Tracking: ${order.tracking}` : 'Tracking number pending'}
                    </span>
                    <span className="text-lg font-heading font-bold text-dark-brown">${order.total.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="Your order history will appear here once you make your first purchase."
            action={<Link to="/shop"><Button variant="primary" size="lg">Start Shopping</Button></Link>}
          />
        )}
      </div>
    </div>
  );
}
