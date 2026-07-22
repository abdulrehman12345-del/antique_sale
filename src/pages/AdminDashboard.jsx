import { motion } from 'framer-motion';
import {
  DollarSign, ShoppingBag, Package, Users, TrendingUp,
  ArrowUpRight, ArrowDownRight, MoreHorizontal
} from 'lucide-react';
import AdminSidebar from '../components/layout/AdminSidebar';

const stats = [
  { icon: DollarSign, label: 'Total Revenue', value: '$1,284,500', change: '+12.5%', positive: true },
  { icon: ShoppingBag, label: 'Total Orders', value: '1,847', change: '+8.2%', positive: true },
  { icon: Package, label: 'Products Listed', value: '2,456', change: '+3.1%', positive: true },
  { icon: Users, label: 'Active Users', value: '12,847', change: '-2.4%', positive: false }
];

const recentOrders = [
  { id: '#ORD-2024-001', customer: 'Alexander Hamilton', product: 'Victorian Mahogany Desk', amount: '$8,500', status: 'Delivered' },
  { id: '#ORD-2024-002', customer: 'Elizabeth Bennett', product: 'Renaissance Oil Painting', amount: '$12,000', status: 'In Transit' },
  { id: '#ORD-2024-003', customer: 'Jay Gatsby', product: 'Art Deco Diamond Necklace', amount: '$45,000', status: 'Processing' },
  { id: '#ORD-2024-004', customer: 'Sherlock Holmes', product: 'Antique Brass Telescope', amount: '$3,200', status: 'Pending' },
  { id: '#ORD-2024-005', customer: 'Scarlett O\'Hara', product: 'Georgian Silver Tea Set', amount: '$6,800', status: 'Delivered' }
];

const topProducts = [
  { name: 'Victorian Mahogany Writing Desk', sales: 234, revenue: '$1,989,000', trend: '+15%' },
  { name: 'Renaissance Oil Painting', sales: 189, revenue: '$1,701,000', trend: '+22%' },
  { name: 'Art Deco Diamond Necklace', sales: 156, revenue: '$7,020,000', trend: '+8%' },
  { name: 'Georgian Silver Tea Set', sales: 145, revenue: '$1,740,000', trend: '-3%' },
  { name: '18th Century Porcelain Vase', sales: 123, revenue: '$738,000', trend: '+11%' }
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-ivory flex">
      <AdminSidebar />
      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="bg-white border-b border-vintage-beige/30 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading text-dark-brown font-semibold">Dashboard</h1>
              <p className="text-sm text-bronze font-body">Welcome back, Admin</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-bronze font-body">Last updated</p>
                <p className="text-sm text-dark-brown font-body font-medium">2 minutes ago</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-ivory transition-colors">
                <MoreHorizontal size={20} className="text-bronze" />
              </button>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-vintage-beige/30 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-antique-gold/10 flex items-center justify-center">
                    <stat.icon size={24} className="text-antique-gold" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-body ${
                    stat.positive ? 'text-deep-emerald' : 'text-red-500'
                  }`}>
                    {stat.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {stat.change}
                  </div>
                </div>
                <p className="text-2xl font-heading font-bold text-dark-brown mb-1">{stat.value}</p>
                <p className="text-sm text-bronze font-body">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-vintage-beige/30">
              <div className="flex items-center justify-between p-6 border-b border-vintage-beige/30">
                <h2 className="text-lg font-heading text-dark-brown font-semibold">Recent Orders</h2>
                <button className="text-sm text-antique-gold font-body font-medium hover:underline">View All</button>
              </div>
              <div className="divide-y divide-vintage-beige/30">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-4 flex items-center justify-between hover:bg-ivory/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-heading text-dark-brown font-semibold truncate">{order.product}</p>
                      <p className="text-xs text-bronze font-body">{order.customer} • {order.id}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm font-heading font-bold text-dark-brown">{order.amount}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-body ${
                        order.status === 'Delivered' ? 'bg-deep-emerald/10 text-deep-emerald' :
                        order.status === 'In Transit' ? 'bg-antique-gold/10 text-antique-gold' :
                        order.status === 'Processing' ? 'bg-bronze/10 text-bronze' :
                        'bg-ivory text-bronze'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-xl border border-vintage-beige/30">
              <div className="flex items-center justify-between p-6 border-b border-vintage-beige/30">
                <h2 className="text-lg font-heading text-dark-brown font-semibold">Top Products</h2>
                <button className="text-sm text-antique-gold font-body font-medium hover:underline">View All</button>
              </div>
              <div className="divide-y divide-vintage-beige/30">
                {topProducts.map((product) => (
                  <div key={product.name} className="p-4 flex items-center justify-between hover:bg-ivory/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-heading text-dark-brown font-semibold truncate">{product.name}</p>
                      <p className="text-xs text-bronze font-body">{product.sales} sales</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm font-heading font-bold text-dark-brown">{product.revenue}</p>
                      <span className={`text-xs font-body ${
                        product.trend.startsWith('+') ? 'text-deep-emerald' : 'text-red-500'
                      }`}>
                        {product.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Chart Placeholder */}
          <div className="bg-white rounded-xl border border-vintage-beige/30 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-heading text-dark-brown font-semibold">Revenue Overview</h2>
                <p className="text-sm text-bronze font-body">Monthly revenue for the current year</p>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-deep-emerald" />
                <span className="text-sm text-deep-emerald font-body font-medium">+12.5% vs last month</span>
              </div>
            </div>
            <div className="h-64 bg-gradient-to-t from-antique-gold/5 to-transparent rounded-lg flex items-center justify-center border border-dashed border-vintage-beige/50">
              <p className="text-bronze font-body text-sm">Revenue chart visualization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
