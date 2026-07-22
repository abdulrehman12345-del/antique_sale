import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Heart, ShoppingBag, User, Menu, X, ChevronDown
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  {
    name: 'Categories',
    path: '#',
    dropdown: [
      { name: 'Antique Furniture', path: '/shop?category=antique-furniture' },
      { name: 'Vintage Clocks', path: '/shop?category=vintage-clocks' },
      { name: 'Paintings', path: '/shop?category=paintings' },
      { name: 'Rare Coins', path: '/shop?category=rare-coins' },
      { name: 'Sculptures', path: '/shop?category=sculptures' },
      { name: 'Jewelry', path: '/shop?category=jewelry' },
      { name: 'Books & Manuscripts', path: '/shop?category=books-manuscripts' },
      { name: 'Ceramics', path: '/shop?category=ceramics' },
      { name: 'Home Decor', path: '/shop?category=home-decor' }
    ]
  },
  { name: 'Collections', path: '/shop?featured=true' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, user } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="hidden lg:block bg-dark-brown text-ivory/80 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span>Free worldwide shipping on orders over $1,000</span>
          <span>Authenticity guaranteed on every purchase</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="glass border-b border-vintage-beige/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-dark-brown hover:bg-dark-brown/5"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-antique-gold to-bronze flex items-center justify-center">
                <span className="text-ivory font-heading font-bold text-lg">H</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading text-xl font-bold text-dark-brown leading-tight">Heritage</h1>
                <p className="text-[10px] text-bronze tracking-[0.2em] uppercase font-body">Antiques</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setDropdownOpen(link.name)}
                  onMouseLeave={() => setDropdownOpen(null)}
                >
                  {link.dropdown ? (
                    <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-dark-brown hover:text-antique-gold transition-colors rounded-lg hover:bg-dark-brown/5">
                      {link.name}
                      <ChevronDown size={14} className={`transition-transform ${dropdownOpen === link.name ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className="inline-flex px-4 py-2 text-sm font-medium text-dark-brown hover:text-antique-gold transition-colors rounded-lg hover:bg-dark-brown/5"
                    >
                      {link.name}
                    </Link>
                  )}
                  {link.dropdown && (
                    <AnimatePresence>
                      {dropdownOpen === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-vintage-beige/20 py-2"
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              to={item.path}
                              className="block px-4 py-2.5 text-sm text-bronze hover:text-dark-brown hover:bg-ivory transition-colors"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-lg text-dark-brown hover:bg-dark-brown/5 transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 rounded-lg text-dark-brown hover:bg-dark-brown/5 transition-colors"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-antique-gold text-ivory text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 rounded-lg text-dark-brown hover:bg-dark-brown/5 transition-colors"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-antique-gold text-ivory text-xs rounded-full flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User */}
              <Link
                to={isAuthenticated ? '/dashboard' : '/login'}
                className="p-2 rounded-lg text-dark-brown hover:bg-dark-brown/5 transition-colors"
              >
                {isAuthenticated && user?.avatar ? (
                  <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <User size={20} />
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-vintage-beige/20 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div key={link.name}>
                    <button className="w-full flex items-center justify-between px-4 py-3 text-dark-brown font-medium rounded-lg hover:bg-ivory transition-colors">
                      {link.name}
                      <ChevronDown size={16} />
                    </button>
                    <div className="ml-4 space-y-1 pb-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className="block px-4 py-2 text-sm text-bronze hover:text-dark-brown rounded-lg hover:bg-ivory transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-dark-brown font-medium rounded-lg hover:bg-ivory transition-colors"
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white border-b border-vintage-beige/20 shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-bronze" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search antiques, collectibles, art..."
                  className="w-full pl-12 pr-4 py-3 bg-ivory rounded-xl border border-vintage-beige/30 text-dark-brown placeholder-bronze/50 font-body focus:outline-none focus:ring-2 focus:ring-antique-gold/30"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-bronze hover:text-dark-brown"
                >
                  <X size={20} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
