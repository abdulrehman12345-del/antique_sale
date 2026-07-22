import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart, ShoppingCart, Share2, Shield, Truck, RotateCcw,
  Star, Minus, Plus, ChevronLeft, ChevronRight
} from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import StarRating from '../components/ui/StarRating';
import toast from 'react-hot-toast';

const productImages = [
  'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800',
  'https://images.unsplash.com/photo-1549483434-2b3945a7c1a7?w=800',
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
  'https://images.unsplash.com/photo-1569949381669-ecf31ae8f613?w=800'
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  const product = products.find(p => p.id === parseInt(id));
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-heading text-dark-brown mb-4">Product not found</h2>
          <Link to="/shop" className="text-antique-gold font-body hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[
          { label: 'Home', path: '/' },
          { label: 'Shop', path: '/shop' },
          { label: product.category, path: `/shop?category=${product.category.toLowerCase().replace(/ /g, '-')}` },
          { label: product.title }
        ]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
          {/* Image Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-vintage-beige/30 mb-4 cursor-crosshair"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={productImages[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover"
                style={zoom ? {
                  transform: 'scale(2)',
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                } : {}}
              />
              {product.discount > 0 && (
                <Badge variant="discount" className="absolute top-4 left-4 text-lg px-4 py-1.5">
                  -{product.discount}% OFF
                </Badge>
              )}
            </motion.div>

            <div className="flex gap-3">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-antique-gold' : 'border-vintage-beige/30 hover:border-bronze/50'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-bronze font-body">{product.category}</span>
                <span className="text-bronze/30">|</span>
                <span className="text-sm text-deep-emerald font-body font-medium">In Stock</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-heading text-dark-brown mb-4">{product.title}</h1>

              <div className="flex items-center gap-4 mb-6">
                <StarRating rating={product.rating} />
                <span className="text-sm text-bronze font-body">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl font-heading font-bold text-dark-brown">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xl text-bronze/60 line-through font-body">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.discount > 0 && (
                  <Badge variant="discount">Save {product.discount}%</Badge>
                )}
              </div>

              <p className="text-bronze font-body leading-relaxed mb-8">{product.description}</p>

              {/* Product Details */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-white rounded-xl border border-vintage-beige/30">
                <div>
                  <p className="text-xs text-bronze/60 font-body uppercase tracking-wider">Material</p>
                  <p className="text-dark-brown font-body font-medium">{product.material || 'Various'}</p>
                </div>
                <div>
                  <p className="text-xs text-bronze/60 font-body uppercase tracking-wider">Age</p>
                  <p className="text-dark-brown font-body font-medium">{product.age || '19th Century'}</p>
                </div>
                <div>
                  <p className="text-xs text-bronze/60 font-body uppercase tracking-wider">Origin</p>
                  <p className="text-dark-brown font-body font-medium">{product.origin || 'Europe'}</p>
                </div>
                <div>
                  <p className="text-xs text-bronze/60 font-body uppercase tracking-wider">Condition</p>
                  <p className="text-dark-brown font-body font-medium">{product.condition || 'Excellent'}</p>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-vintage-beige/30 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-ivory transition-colors"
                  >
                    <Minus size={16} className="text-dark-brown" />
                  </button>
                  <span className="px-6 py-3 font-body text-dark-brown font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-ivory transition-colors"
                  >
                    <Plus size={16} className="text-dark-brown" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) addToCart(product);
                    toast.success('Added to cart!');
                  }}
                  className="flex-1"
                >
                  <ShoppingCart size={18} />
                  Add to Cart - ${(product.price * quantity).toLocaleString()}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    toggleWishlist(product);
                    toast.success(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist!');
                  }}
                >
                  <Heart size={18} className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''} />
                </Button>
                <Button variant="ghost" size="lg">
                  <Share2 size={18} />
                </Button>
              </div>

              {/* Features */}
              <div className="space-y-3 p-6 bg-white rounded-xl border border-vintage-beige/30">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-deep-emerald" />
                  <span className="text-sm text-dark-brown font-body">Authenticity Guaranteed with Certificate</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck size={18} className="text-deep-emerald" />
                  <span className="text-sm text-dark-brown font-body">Free worldwide shipping & white-glove delivery</span>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw size={18} className="text-deep-emerald" />
                  <span className="text-sm text-dark-brown font-body">30-day return policy for complete satisfaction</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-heading text-dark-brown mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  to={`/product/${related.id}`}
                  className="product-card bg-white rounded-xl border border-vintage-beige/30 group"
                >
                  <div className="product-image relative aspect-square overflow-hidden rounded-t-xl">
                    <img src={related.image} alt={related.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-sm font-semibold text-dark-brown mb-1 line-clamp-1 group-hover:text-antique-gold transition-colors">
                      {related.title}
                    </h3>
                    <div className="flex items-center gap-1 mb-1">
                      <Star size={12} className="fill-antique-gold text-antique-gold" />
                      <span className="text-xs text-bronze font-body">{related.rating}</span>
                    </div>
                    <span className="text-lg font-heading font-bold text-dark-brown">
                      ${related.price.toLocaleString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
