import { Link } from 'react-router-dom';
import {
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  Mail, Phone, MapPin, ChevronRight, CreditCard
} from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'Youtube' }
  ];

  const paymentMethods = [
    'Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay'
  ];

  return (
    <footer className="bg-dark-brown text-ivory/80">
      {/* Newsletter Section */}
      <div className="border-b border-ivory/10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-heading text-ivory mb-2">Join Our Collector's Circle</h3>
              <p className="text-ivory/60 font-body text-sm">
                Receive exclusive access to new arrivals, private collections, and members-only events.
              </p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-ivory/10 border border-ivory/20 rounded-lg text-ivory placeholder-ivory/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-antique-gold/50"
              />
              <button className="px-6 py-3 bg-antique-gold text-ivory font-body font-semibold rounded-lg hover:bg-antique-gold/90 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-antique-gold to-bronze flex items-center justify-center">
                <span className="text-ivory font-heading font-bold text-xl">H</span>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-ivory">Heritage</h3>
                <p className="text-[10px] text-antique-gold tracking-[0.2em] uppercase font-body">Antiques</p>
              </div>
            </div>
            <p className="text-ivory/60 text-sm font-body leading-relaxed">
              Since 1995, Heritage Antiques has been the world's premier destination for authenticated antique treasures, connecting collectors with pieces that tell stories.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-antique-gold flex-shrink-0" />
                <span className="font-body">47 Bond Street, London, W1S 1DJ</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-antique-gold flex-shrink-0" />
                <span className="font-body">+44 (0) 20 7495 1234</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-antique-gold flex-shrink-0" />
                <span className="font-body">concierge@heritageantiques.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-ivory mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Shop All', path: '/shop' },
                { name: 'New Arrivals', path: '/shop?sort=newest' },
                { name: 'Best Sellers', path: '/shop?sort=bestseller' },
                { name: 'Collections', path: '/shop?featured=true' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-ivory/60 hover:text-antique-gold transition-colors font-body group"
                  >
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading text-lg text-ivory mb-6">Categories</h4>
            <ul className="space-y-3">
              {[
                'Antique Furniture', 'Vintage Clocks', 'Paintings', 'Rare Coins',
                'Sculptures', 'Jewelry', 'Books & Manuscripts', 'Ceramics', 'Home Decor'
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                    className="text-sm text-ivory/60 hover:text-antique-gold transition-colors font-body"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-heading text-lg text-ivory mb-6">Customer Service</h4>
            <ul className="space-y-3">
              {[
                { name: 'Help Center', path: '#' },
                { name: 'Shipping Information', path: '#' },
                { name: 'Returns & Exchanges', path: '#' },
                { name: 'Authenticity Guarantee', path: '#' },
                { name: 'Privacy Policy', path: '#' },
                { name: 'Terms & Conditions', path: '#' },
                { name: 'FAQ', path: '#' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-ivory/60 hover:text-antique-gold transition-colors font-body"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center text-ivory/60 hover:text-antique-gold hover:border-antique-gold transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-ivory/40 font-body text-center">
              &copy; {new Date().getFullYear()} Heritage Antiques. All rights reserved. Every item is guaranteed authentic.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              <CreditCard size={20} className="text-ivory/40" />
              <div className="flex items-center gap-2">
                {paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="text-xs text-ivory/40 font-body border border-ivory/20 px-2 py-1 rounded"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
