import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from '../ui/Badge';

export default function BestSellers() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-antique-gold" />
              <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Popular</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading text-dark-brown">Best Sellers</h2>
          </div>
          <Link
            to="/shop?sort=bestseller"
            className="hidden sm:inline-flex items-center text-dark-brown font-body font-semibold hover:text-antique-gold transition-colors"
          >
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="product-card bg-white rounded-xl border border-vintage-beige/30 group"
            >
              <div className="product-image relative aspect-square overflow-hidden rounded-t-xl">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.discount > 0 && (
                    <Badge variant="discount">-{product.discount}%</Badge>
                  )}
                  {product.isBestSeller && <Badge variant="gold">#1 Best Seller</Badge>}
                </div>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <Heart
                    size={18}
                    className={`${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-charcoal'}`}
                  />
                </button>
                <div className="product-overlay absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent flex items-end p-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-antique-gold text-ivory py-2.5 rounded-lg text-sm font-semibold hover:bg-antique-gold/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-heading text-sm font-semibold text-dark-brown mb-2 line-clamp-2 hover:text-antique-gold transition-colors min-h-[2.5rem]">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center gap-1 mb-2">
                  <Star size={12} className="fill-antique-gold text-antique-gold" />
                  <span className="text-xs text-bronze font-body">{product.rating}</span>
                  <span className="text-xs text-bronze/60 font-body">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-heading font-bold text-dark-brown">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-bronze/60 line-through font-body">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
