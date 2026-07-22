import { motion } from 'framer-motion';
import { Award, Shield, Users, Globe, Quote } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Years of Excellence', value: '30+' },
  { label: 'Authenticated Pieces', value: '50,000+' },
  { label: 'Global Collectors', value: '100,000+' },
  { label: 'Expert Appraisers', value: '50+' }
];

const values = [
  {
    icon: Award,
    title: 'Uncompromising Quality',
    description: 'Every piece in our collection undergoes rigorous authentication by our team of expert historians and appraisers.'
  },
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description: 'We provide detailed provenance documentation and Certificates of Authenticity with every purchase.'
  },
  {
    icon: Users,
    title: 'Expert Curation',
    description: 'Our curators travel the world to source exceptional pieces from private collections, estates, and auctions.'
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'We serve discerning collectors in over 50 countries with white-glove delivery and personal concierge service.'
  }
];

const team = [
  { name: 'Alexander Thornton', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' },
  { name: 'Victoria Ashford', role: 'Head Curator', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200' },
  { name: 'James Whitmore', role: 'Chief Appraiser', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200' },
  { name: 'Eleanor Crawford', role: 'Director of Collections', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200' }
];

export default function About() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=1600" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/90 to-dark-brown/70" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About' }]} dark />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-heading text-ivory mb-6">Our Legacy of Excellence</h1>
            <p className="text-xl text-ivory/70 font-body leading-relaxed">
              For over three decades, Heritage Antiques has been the world's most trusted name in authenticated antique treasures, connecting discerning collectors with pieces that transcend time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-brown">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-heading text-antique-gold font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-ivory/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Our Story</span>
              <h2 className="text-4xl font-heading text-dark-brown mt-3 mb-6">A Tradition of Distinction</h2>
              <div className="space-y-4 text-bronze font-body leading-relaxed">
                <p>Founded in 1995 by Alexander Thornton, Heritage Antiques began as a small gallery in London's Bond Street, born from a passion for preserving historical treasures and connecting them with those who would cherish them.</p>
                <p>Today, we are one of the world's leading antique dealers, with an international clientele that includes museums, private collectors, and interior designers. Our team of expert curators and appraisers brings centuries of combined experience to every piece we handle.</p>
                <p>We believe that every antique has a story to tell, and we are honored to be the custodians of these narratives, passing them on to the next generation of collectors.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800" alt="" className="rounded-2xl shadow-xl" />
              <div className="absolute -bottom-6 -left-6 bg-antique-gold text-ivory p-6 rounded-xl shadow-lg">
                <Quote size={32} className="mb-2" />
                <p className="font-heading text-lg font-semibold">"Every piece tells a story – we're just the narrators."</p>
                <p className="text-sm text-ivory/70 mt-2 font-body">— Alexander Thornton, Founder</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Our Values</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark-brown mt-3 mb-4">What We Stand For</h2>
            <div className="luxury-divider" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-xl border border-vintage-beige/30 hover:shadow-lg hover:shadow-dark-brown/5 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-xl bg-antique-gold/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} className="text-antique-gold" />
                </div>
                <h3 className="text-xl font-heading text-dark-brown font-semibold mb-4">{value.title}</h3>
                <p className="text-bronze font-body text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Our Team</span>
            <h2 className="text-4xl md:text-5xl font-heading text-dark-brown mt-3 mb-4">Meet the Experts</h2>
            <div className="luxury-divider" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4 border-4 border-antique-gold/20">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-heading text-dark-brown font-semibold">{member.name}</h3>
                <p className="text-bronze font-body text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark-brown">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading text-ivory mb-4">Visit Our Gallery</h2>
          <p className="text-ivory/60 font-body mb-8 max-w-lg mx-auto">
            Experience our collection in person at our Bond Street gallery. Schedule a private viewing with our expert curators.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-antique-gold text-ivory font-body font-semibold rounded-lg hover:bg-antique-gold/90 transition-all"
          >
            Schedule a Visit
          </Link>
        </div>
      </section>
    </div>
  );
}
