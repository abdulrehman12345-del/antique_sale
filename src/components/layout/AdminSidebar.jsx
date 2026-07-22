import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, ShoppingBag, Package, Users, Star,
  Settings, LogOut, Tags, BarChart3, FileText, ShoppingCart
} from 'lucide-react';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
  { name: 'Products', path: '/admin/products', icon: Package },
  { name: 'Categories', path: '/admin/categories', icon: Tags },
  { name: 'Users', path: '/admin/users', icon: Users },
  { name: 'Reviews', path: '/admin/reviews', icon: Star },
  { name: 'Inventory', path: '/admin/inventory', icon: FileText },
  { name: 'Settings', path: '/admin/settings', icon: Settings }
];

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-dark-brown min-h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-ivory/10">
        <Link to="/admin" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-antique-gold to-bronze flex items-center justify-center">
            <span className="text-ivory font-heading font-bold text-lg">H</span>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-ivory">Heritage</h2>
            <p className="text-[8px] text-antique-gold tracking-[0.2em] uppercase font-body">Admin</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-antique-gold/20 text-antique-gold'
                  : 'text-ivory/60 hover:text-ivory hover:bg-ivory/5'
              }`}
            >
              <link.icon size={20} />
              <span className="text-sm font-medium font-body">{link.name}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-1 h-6 bg-antique-gold rounded-full ml-auto"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-ivory/10 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-ivory/60 hover:text-ivory hover:bg-ivory/5 transition-all text-sm font-body"
        >
          <ShoppingCart size={18} />
          Back to Store
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all text-sm font-body">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
