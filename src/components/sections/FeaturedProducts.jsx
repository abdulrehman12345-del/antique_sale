import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Curated Selection</span>
          <h2 className="text-4xl md:text-5xl font-heading text-dark-brown mt-3 mb-4">
            Featured Treasures
          </h2>
          <div className="luxury-divider" />
          <p className="text-bronze font-body mt-4 max-w-xl mx-auto">
            Exceptional pieces handpicked by our expert curators for discerning collectors
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants} className="product-card bg-white rounded-xl border border-vintage-beige/30 group">
              {/* Image */}
              <div className="product-image relative aspect-square overflow-hidden rounded-t-xl">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.discount > 0 && (
                    <Badge variant="discount">-{product.discount}%</Badge>
                  )}
                  {product.isNew && <Badge variant="new">New</Badge>}
                  {product.isBestSeller && <Badge variant="gold">Best Seller</Badge>}
                </div>
                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <Heart
                    size={18}
                    className={`${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-charcoal'}`}
                  />
                </button>
                {/* Overlay */}
                <div className="product-overlay absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent flex items-end p-4">
                  <div className="flex gap-2 w-full">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-antique-gold text-ivory py-2.5 rounded-lg text-sm font-semibold hover:bg-antique-gold/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="p-2.5 bg-white/20 backdrop-blur-sm rounded-lg text-ivory hover:bg-white/30 transition-colors"
                    >
                      <Eye size={18} />
                    </Link>
                  </div>
                </div>
              </div>
              {/* Info */}
              <div className="p-4">
                <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-heading text-base font-semibold text-dark-brown mb-2 line-clamp-1 hover:text-antique-gold transition-colors">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center gap-1 mb-2">
                  <Star size={14} className="fill-antique-gold text-antique-gold" />
                  <span className="text-sm text-bronze font-body">{product.rating}</span>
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/shop">
            <Button variant="primary" size="lg">
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
