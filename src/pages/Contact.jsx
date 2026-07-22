import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: '47 Bond Street, London, W1S 1DJ, United Kingdom' },
  { icon: Phone, label: 'Call Us', value: '+44 (0) 20 7495 1234' },
  { icon: Mail, label: 'Email Us', value: 'concierge@heritageantiques.com' },
  { icon: Clock, label: 'Opening Hours', value: 'Mon-Fri: 10am-7pm | Sat: 11am-5pm | Sun: By appointment' }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for your message. Our concierge team will respond within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} dark />
          <h1 className="text-4xl md:text-5xl font-heading text-ivory mt-4">Contact Us</h1>
          <p className="text-ivory/60 font-body mt-2 max-w-xl">Our dedicated concierge team is here to assist you with any inquiries, appraisals, or collecting needs.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-vintage-beige/30 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-antique-gold/10 flex items-center justify-center flex-shrink-0">
                    <info.icon size={24} className="text-antique-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-dark-brown font-semibold mb-1">{info.label}</h3>
                    <p className="text-bronze font-body text-sm">{info.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <div className="bg-white rounded-xl border border-vintage-beige/30 p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-antique-gold mx-auto mb-2" />
                <p className="text-sm text-bronze font-body">47 Bond Street, London</p>
                <p className="text-xs text-bronze/60 font-body">View on Google Maps</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border border-vintage-beige/30 p-8"
            >
              <h2 className="text-2xl font-heading text-dark-brown mb-2">Send Us a Message</h2>
              <p className="text-bronze font-body text-sm mb-8">
                Whether you have a question about a specific piece, need an appraisal, or wish to schedule a private viewing, we're here to help.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="John D. Rockefeller" required />
                  <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
                </div>
                <Input label="Subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we help you?" required />
                <div>
                  <label className="block text-sm font-body font-medium text-dark-brown mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us about your inquiry..."
                    className="w-full px-4 py-3 bg-ivory border border-vintage-beige/30 rounded-lg text-dark-brown placeholder-bronze/50 font-body text-sm focus:outline-none focus:ring-2 focus:ring-antique-gold/30 resize-none"
                    required
                  />
                </div>
                <Button variant="primary" size="lg" type="submit">
                  <Send size={18} />
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
