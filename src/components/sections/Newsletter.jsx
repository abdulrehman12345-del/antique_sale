import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Welcome to the Heritage Collector\'s Circle!');
      setEmail('');
    }
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/95 via-dark-brown/90 to-dark-brown/95" />
      </div>

      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 left-20 w-40 h-40 border border-antique-gold rounded-full" />
        <div className="absolute bottom-20 right-20 w-60 h-60 border border-antique-gold/50 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-20 h-20 border border-antique-gold/30 rotate-45" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-full bg-antique-gold/10 flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles size={32} className="text-antique-gold" />
          </motion.div>

          <span className="text-antique-gold font-body text-sm tracking-widest uppercase block mb-4">
            Stay Connected
          </span>
          <h2 className="text-4xl md:text-5xl font-heading text-ivory mb-4">
            Join Our Collector's Circle
          </h2>
          <p className="text-ivory/60 font-body mb-8 max-w-lg mx-auto">
            Be the first to discover rare finds, exclusive collections, and private auction previews delivered to your inbox
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3.5 bg-ivory/10 border border-ivory/20 rounded-lg text-ivory placeholder-ivory/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-antique-gold/50 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-antique-gold text-ivory font-body font-semibold rounded-lg hover:bg-antique-gold/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Send size={16} />
              Subscribe
            </button>
          </form>

          <p className="text-ivory/40 text-xs font-body mt-4">
            No spam, only treasures. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
