import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Package, Heart, MapPin, Settings, LogOut,
  ShoppingBag, CreditCard, Clock, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const sidebarLinks = [
  { icon: User, label: 'Profile', path: '/dashboard' },
  { icon: Package, label: 'Orders', path: '/orders' },
  { icon: Heart, label: 'Wishlist', path: '/wishlist' },
  { icon: MapPin, label: 'Addresses', path: '#' },
  { icon: CreditCard, label: 'Payment Methods', path: '#' },
  { icon: Settings, label: 'Settings', path: '#' }
];

const recentOrders = [
  { id: '#ORD-2024-001', date: 'Dec 15, 2024', items: 2, total: 12500, status: 'Delivered' },
  { id: '#ORD-2024-002', date: 'Nov 28, 2024', items: 1, total: 8900, status: 'In Transit' },
  { id: '#ORD-2024-003', date: 'Nov 10, 2024', items: 3, total: 23400, status: 'Processing' }
];

export default function UserDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Dashboard' }]} dark />
          <h1 className="text-4xl font-heading text-ivory mt-4">My Dashboard</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-vintage-beige/30 p-6 sticky top-24">
              <div className="text-center mb-6 pb-6 border-b border-vintage-beige/30">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-antique-gold to-bronze flex items-center justify-center mx-auto mb-4">
                  <User size={36} className="text-ivory" />
                </div>
                <h3 className="font-heading text-dark-brown font-semibold">{user?.firstName || 'Collector'}</h3>
                <p className="text-sm text-bronze font-body">{user?.email || 'collector@heritage.com'}</p>
              </div>
              <nav className="space-y-1">
                {sidebarLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-bronze hover:text-dark-brown hover:bg-ivory transition-all font-body"
                  >
                    <link.icon size={18} />
                    {link.label}
                  </Link>
                ))}
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-all font-body"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: ShoppingBag, label: 'Total Orders', value: '12' },
                { icon: Heart, label: 'Wishlist Items', value: '8' },
                { icon: Clock, label: 'Member Since', value: '2024' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl border border-vintage-beige/30 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-antique-gold/10 flex items-center justify-center">
                      <stat.icon size={24} className="text-antique-gold" />
                    </div>
                    <div>
                      <p className="text-2xl font-heading font-bold text-dark-brown">{stat.value}</p>
                      <p className="text-sm text-bronze font-body">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-vintage-beige/30">
              <div className="flex items-center justify-between p-6 border-b border-vintage-beige/30">
                <h2 className="text-xl font-heading text-dark-brown font-semibold">Recent Orders</h2>
                <Link to="/orders" className="text-sm text-antique-gold font-body font-medium hover:underline flex items-center gap-1">
                  View All <ChevronRight size={14} />
                </Link>
              </div>
              <div className="divide-y divide-vintage-beige/30">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-6 flex items-center justify-between hover:bg-ivory/50 transition-colors">
                    <div>
                      <p className="font-heading text-dark-brown font-semibold text-sm">{order.id}</p>
                      <p className="text-xs text-bronze font-body mt-1">{order.date} • {order.items} {order.items === 1 ? 'item' : 'items'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-bold text-dark-brown">${order.total.toLocaleString()}</p>
                      <span className={`text-xs px-2 py-1 rounded-full font-body ${
                        order.status === 'Delivered' ? 'bg-deep-emerald/10 text-deep-emerald' :
                        order.status === 'In Transit' ? 'bg-antique-gold/10 text-antique-gold' :
                        'bg-bronze/10 text-bronze'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
