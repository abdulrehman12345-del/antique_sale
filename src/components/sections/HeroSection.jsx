import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=1600',
  'https://images.unsplash.com/photo-1549483434-2b3945a7c1a7?w=1600',
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600'
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Images */}
      {heroImages.map((img, index) => (
        <div
          key={img}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: currentImage === index ? 1 : 0 }}
        >
          <img
            src={img}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/80 via-dark-brown/50 to-transparent" />
        </div>
      ))}

      {/* Decorative Vintage Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Ornamental corners */}
        <div className="absolute top-20 left-20 w-32 h-32 border-t-2 border-l-2 border-antique-gold/30" />
        <div className="absolute top-20 right-20 w-32 h-32 border-t-2 border-r-2 border-antique-gold/30" />
        <div className="absolute bottom-20 left-20 w-32 h-32 border-b-2 border-l-2 border-antique-gold/30" />
        <div className="absolute bottom-20 right-20 w-32 h-32 border-b-2 border-r-2 border-antique-gold/30" />

        {/* Floating decorative elements */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-1/4 w-16 h-16 border border-antique-gold/20 rounded-full"
        />
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 left-1/4 w-12 h-12 border border-antique-gold/20 rotate-45"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-antique-gold" />
                <span className="text-antique-gold font-body text-sm tracking-widest uppercase">
                  Established 1995
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading text-ivory leading-tight mb-6"
            >
              Timeless Treasures
              <br />
              <span className="text-antique-gold">for Every Collector</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg sm:text-xl text-ivory/80 font-body max-w-xl mb-10 leading-relaxed"
            >
              Discover our curated collection of authenticated antiques, from Victorian furniture to Renaissance masterpieces. Each piece tells a story.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-antique-gold text-ivory font-body font-semibold rounded-lg hover:bg-antique-gold/90 transition-all duration-300 shadow-lg shadow-antique-gold/25"
              >
                Shop Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/shop?featured=true"
                className="inline-flex items-center px-8 py-4 border-2 border-ivory/30 text-ivory font-body font-semibold rounded-lg hover:bg-ivory/10 transition-all duration-300"
              >
                Explore Collections
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              currentImage === index
                ? 'w-12 bg-antique-gold'
                : 'w-8 bg-ivory/30 hover:bg-ivory/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
