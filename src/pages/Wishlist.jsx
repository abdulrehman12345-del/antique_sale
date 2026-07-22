import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success('Added to cart!');
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-ivory">
        <div className="bg-dark-brown py-12">
          <div className="max-w-7xl mx-auto px-4">
            <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Wishlist' }]} dark />
            <h1 className="text-4xl font-heading text-ivory mt-4">My Wishlist</h1>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Start saving your favorite antique treasures to your wishlist for later."
            action={
              <Link to="/shop">
                <Button variant="primary" size="lg">Explore Collection</Button>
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
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Wishlist' }]} dark />
          <div className="flex items-center justify-between mt-4">
            <div>
              <h1 className="text-4xl font-heading text-ivory">My Wishlist</h1>
              <p className="text-ivory/60 font-body mt-2">{wishlist.length} saved items</p>
            </div>
            <button onClick={clearWishlist} className="text-sm text-ivory/60 hover:text-red-400 font-body transition-colors">
              Clear All
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="product-card bg-white rounded-xl border border-vintage-beige/30 group"
            >
              <div className="product-image relative aspect-square overflow-hidden rounded-t-xl">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-heading text-sm font-semibold text-dark-brown mb-2 line-clamp-1 hover:text-antique-gold transition-colors">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-heading font-bold text-dark-brown">${product.price.toLocaleString()}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="p-2 bg-antique-gold text-ivory rounded-lg hover:bg-antique-gold/90 transition-colors"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
