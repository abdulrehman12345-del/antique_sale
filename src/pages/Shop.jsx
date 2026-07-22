import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, SlidersHorizontal, Grid3X3, List, ChevronDown,
  X, Heart, ShoppingCart, Star, Eye
} from 'lucide-react';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Badge from '../components/ui/Badge';
import Pagination from '../components/ui/Pagination';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

const ITEMS_PER_PAGE = 12;
const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'bestseller', label: 'Best Sellers' }
];

const priceRanges = [
  { label: 'Under $1,000', min: 0, max: 1000 },
  { label: '$1,000 - $5,000', min: 1000, max: 5000 },
  { label: '$5,000 - $20,000', min: 5000, max: 20000 },
  { label: '$20,000 - $50,000', min: 20000, max: 50000 },
  { label: 'Over $50,000', min: 50000, max: Infinity }
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [currentPage, setCurrentPage] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const activeCategory = searchParams.get('category') || '';
  const activeSort = searchParams.get('sort') || 'newest';
  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (activeCategory) {
      result = result.filter(p => p.category.toLowerCase().replace(/ /g, '-') === activeCategory);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (activeSort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'bestseller': result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0)); break;
      default: result.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)); break;
    }

    return result;
  }, [activeCategory, activeSort, searchQuery, priceRange]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: activeCategory ? categories.find(c => c.slug === activeCategory)?.name || 'Shop' : 'Shop' }
            ]}
            dark
          />
          <h1 className="text-4xl md:text-5xl font-heading text-ivory mt-4">
            {activeCategory
              ? categories.find(c => c.slug === activeCategory)?.name || 'Shop'
              : 'The Collection'}
          </h1>
          {searchQuery && (
            <p className="text-ivory/60 font-body mt-2">
              Search results for &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Categories */}
              <div className="bg-white rounded-xl border border-vintage-beige/30 p-6">
                <h3 className="font-heading text-dark-brown font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => updateFilter('category', '')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-colors ${
                      !activeCategory ? 'bg-antique-gold/10 text-antique-gold' : 'text-bronze hover:bg-ivory'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateFilter('category', cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-colors ${
                        activeCategory === cat.slug ? 'bg-antique-gold/10 text-antique-gold' : 'text-bronze hover:bg-ivory'
                      }`}
                    >
                      {cat.name} ({cat.productCount})
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white rounded-xl border border-vintage-beige/30 p-6">
                <h3 className="font-heading text-dark-brown font-semibold mb-4">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.label}
                      onClick={() => setPriceRange([range.min, range.max])}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-colors ${
                        priceRange[0] === range.min && priceRange[1] === range.max
                          ? 'bg-antique-gold/10 text-antique-gold'
                          : 'text-bronze hover:bg-ivory'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 bg-white rounded-xl border border-vintage-beige/30 p-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 text-sm text-bronze font-body"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
                <p className="text-sm text-bronze font-body">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={activeSort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                    className="appearance-none bg-ivory border border-vintage-beige/30 rounded-lg px-4 py-2 pr-8 text-sm text-dark-brown font-body focus:outline-none focus:ring-2 focus:ring-antique-gold/30"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-bronze pointer-events-none" />
                </div>

                {/* View Toggle */}
                <div className="hidden sm:flex items-center border border-vintage-beige/30 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-dark-brown text-ivory' : 'text-bronze hover:bg-ivory'}`}
                  >
                    <Grid3X3 size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-dark-brown text-ivory' : 'text-bronze hover:bg-ivory'}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(activeCategory || searchQuery) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {activeCategory && (
                  <button
                    onClick={() => updateFilter('category', '')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-antique-gold/10 text-antique-gold rounded-full text-sm font-body"
                  >
                    {categories.find(c => c.slug === activeCategory)?.name}
                    <X size={14} />
                  </button>
                )}
                {searchQuery && (
                  <button
                    onClick={() => updateFilter('search', '')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-antique-gold/10 text-antique-gold rounded-full text-sm font-body"
                  >
                    "{searchQuery}"
                    <X size={14} />
                  </button>
                )}
              </div>
            )}

            {/* Products Grid/List */}
            {paginatedProducts.length > 0 ? (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                : 'space-y-4'
              }>
                {paginatedProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={viewMode === 'grid'
                      ? 'product-card bg-white rounded-xl border border-vintage-beige/30 group'
                      : 'product-card bg-white rounded-xl border border-vintage-beige/30 group flex'
                    }
                  >
                    {viewMode === 'grid' ? (
                      <>
                        <div className="product-image relative aspect-square overflow-hidden rounded-t-xl">
                          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                          <div className="absolute top-3 left-3 flex flex-col gap-2">
                            {product.discount > 0 && <Badge variant="discount">-{product.discount}%</Badge>}
                            {product.isNew && <Badge variant="new">New</Badge>}
                          </div>
                          <button
                            onClick={() => toggleWishlist(product)}
                            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg"
                          >
                            <Heart size={16} className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-charcoal'} />
                          </button>
                          <div className="product-overlay absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent flex items-end p-4">
                            <div className="flex gap-2 w-full">
                              <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-antique-gold text-ivory py-2.5 rounded-lg text-sm font-semibold hover:bg-antique-gold/90 transition-colors flex items-center justify-center gap-2"
                              >
                                <ShoppingCart size={16} />
                                Add to Cart
                              </button>
                              <Link to={`/product/${product.id}`} className="p-2.5 bg-white/20 backdrop-blur-sm rounded-lg text-ivory hover:bg-white/30 transition-colors">
                                <Eye size={18} />
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                          <Link to={`/product/${product.id}`}>
                            <h3 className="font-heading text-sm font-semibold text-dark-brown mb-2 line-clamp-1 hover:text-antique-gold">{product.title}</h3>
                          </Link>
                          <div className="flex items-center gap-1 mb-2">
                            <Star size={12} className="fill-antique-gold text-antique-gold" />
                            <span className="text-xs text-bronze font-body">{product.rating} ({product.reviews})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-heading font-bold text-dark-brown">${product.price.toLocaleString()}</span>
                            {product.originalPrice > product.price && (
                              <span className="text-sm text-bronze/60 line-through font-body">${product.originalPrice.toLocaleString()}</span>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col sm:flex-row w-full">
                        <div className="sm:w-48 h-48 relative overflow-hidden rounded-l-xl">
                          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                          {product.discount > 0 && (
                            <Badge variant="discount" className="absolute top-3 left-3">-{product.discount}%</Badge>
                          )}
                        </div>
                        <div className="flex-1 p-6 flex flex-col justify-between">
                          <div>
                            <p className="text-xs text-bronze font-body mb-1">{product.category}</p>
                            <Link to={`/product/${product.id}`}>
                              <h3 className="font-heading text-lg font-semibold text-dark-brown mb-2 hover:text-antique-gold">{product.title}</h3>
                            </Link>
                            <p className="text-sm text-bronze/70 font-body line-clamp-2 mb-4">{product.description}</p>
                            <div className="flex items-center gap-1 mb-2">
                              <Star size={14} className="fill-antique-gold text-antique-gold" />
                              <span className="text-sm text-bronze font-body">{product.rating} ({product.reviews} reviews)</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-heading font-bold text-dark-brown">${product.price.toLocaleString()}</span>
                              {product.originalPrice > product.price && (
                                <span className="text-sm text-bronze/60 line-through font-body">${product.originalPrice.toLocaleString()}</span>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => toggleWishlist(product)}
                                className="p-2 rounded-lg border border-vintage-beige/30 text-bronze hover:bg-ivory transition-colors"
                              >
                                <Heart size={18} className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''} />
                              </button>
                              <button
                                onClick={() => addToCart(product)}
                                className="px-4 py-2 bg-antique-gold text-ivory rounded-lg text-sm font-semibold hover:bg-antique-gold/90 transition-colors"
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-vintage-beige/30 flex items-center justify-center mx-auto mb-6">
                  <Search size={40} className="text-bronze" />
                </div>
                <h3 className="text-xl font-heading text-dark-brown mb-2">No items found</h3>
                <p className="text-bronze font-body">Try adjusting your filters or search query</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-dark-brown/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading text-lg text-dark-brown font-semibold">Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X size={20} className="text-bronze" />
              </button>
            </div>
            {/* Mobile Categories */}
            <div className="mb-6">
              <h4 className="font-heading text-dark-brown font-semibold mb-3">Categories</h4>
              <div className="space-y-2">
                <button
                  onClick={() => { updateFilter('category', ''); setMobileFiltersOpen(false); }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body ${!activeCategory ? 'bg-antique-gold/10 text-antique-gold' : 'text-bronze'}`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { updateFilter('category', cat.slug); setMobileFiltersOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body ${activeCategory === cat.slug ? 'bg-antique-gold/10 text-antique-gold' : 'text-bronze'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
