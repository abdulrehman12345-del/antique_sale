 import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-ivory">
        <div className="bg-dark-brown py-12">
          <div className="max-w-7xl mx-auto px-4">
            <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shopping Cart' }]} dark />
            <h1 className="text-4xl font-heading text-ivory mt-4">Shopping Cart</h1>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            description="Discover our curated collection of authenticated antiques and add your favorite pieces to your cart."
            action={
              <Link to="/shop">
                <Button variant="primary" size="lg">
                  Browse Collection
                  <ArrowRight size={18} />
                </Button>
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shopping Cart' }]} dark />
          <h1 className="text-4xl font-heading text-ivory mt-4">Shopping Cart</h1>
          <p className="text-ivory/60 font-body mt-2">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl border border-vintage-beige/30 p-4 flex gap-4"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-bronze font-body mb-1">{item.product.category}</p>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-heading text-sm font-semibold text-dark-brown hover:text-antique-gold transition-colors line-clamp-1">
                          {item.product.title}
                        </h3>
                      </Link>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="p-1 text-bronze/60 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-vintage-beige/30 rounded-lg">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-2 hover:bg-ivory transition-colors">
                        <Minus size={14} className="text-dark-brown" />
                      </button>
                      <span className="px-4 py-2 text-sm font-body text-dark-brown font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-2 hover:bg-ivory transition-colors">
                        <Plus size={14} className="text-dark-brown" />
                      </button>
                    </div>
                    <span className="text-lg font-heading font-bold text-dark-brown">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="flex justify-between items-center pt-4">
              <button onClick={clearCart} className="text-sm text-bronze/60 hover:text-red-500 font-body transition-colors">
                Clear Cart
              </button>
              <Link to="/shop" className="text-sm text-antique-gold font-body font-medium hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-vintage-beige/30 p-6 sticky top-24">
              <h2 className="font-heading text-xl text-dark-brown font-semibold mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-bronze font-body">Subtotal</span>
                  <span className="text-dark-brown font-body font-medium">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-bronze font-body">Shipping</span>
                  <span className="text-deep-emerald font-body font-medium">Free</span>
                </div>
                <div className="border-t border-vintage-beige/30 pt-3">
                  <div className="flex justify-between">
                    <span className="text-dark-brown font-body font-semibold">Total</span>
                    <span className="text-xl font-heading font-bold text-dark-brown">${cartTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <Link to="/checkout">
                <Button variant="primary" size="lg" className="w-full mb-4">
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <div className="flex items-center gap-2 text-xs text-bronze/60 font-body">
                <Shield size={14} className="text-deep-emerald" />
                Secure checkout protected by 256-bit SSL encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
