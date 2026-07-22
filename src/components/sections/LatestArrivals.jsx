import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ShoppingCart, Star } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from '../ui/Badge';

export default function LatestArrivals() {
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const newProducts = products.filter(p => p.isNew);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <span className="text-antique-gold font-body text-sm tracking-widest uppercase">New Additions</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark-brown mt-3">
              Latest Arrivals
            </h2>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-xl border border-vintage-beige text-bronze hover:bg-dark-brown hover:text-ivory hover:border-dark-brown transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-xl border border-vintage-beige text-bronze hover:bg-dark-brown hover:text-ivory hover:border-dark-brown transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {newProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="min-w-[300px] lg:min-w-[320px] snap-start"
              >
                <div className="product-card bg-white rounded-xl border border-vintage-beige/30 group">
                  <div className="product-image relative aspect-[4/3] overflow-hidden rounded-t-xl">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="new">New Arrival</Badge>
                    </div>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                    >
                      <Heart
                        size={16}
                        className={`${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-charcoal'}`}
                      />
                    </button>
                    <div className="product-overlay absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent flex items-end p-4">
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-antique-gold text-ivory py-2.5 rounded-lg text-sm font-semibold hover:bg-antique-gold/90 transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-heading text-base font-semibold text-dark-brown mb-1 line-clamp-1 hover:text-antique-gold transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-1 mb-2">
                      <Star size={12} className="fill-antique-gold text-antique-gold" />
                      <span className="text-xs text-bronze font-body">{product.rating}</span>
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
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
