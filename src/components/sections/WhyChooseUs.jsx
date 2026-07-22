 import { motion } from 'framer-motion';
import { Shield, Award, Lock, Globe, Search, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Authentic Products',
    description: 'Every item is rigorously verified by our expert team of historians and appraisers'
  },
  {
    icon: Award,
    title: 'Certified Originals',
    description: 'All pieces come with Certificates of Authenticity and detailed provenance documentation'
  },
  {
    icon: Lock,
    title: 'Secure Payments',
    description: 'Bank-grade encryption and secure payment processing for complete peace of mind'
  },
  {
    icon: Globe,
    title: 'Worldwide Shipping',
    description: 'White-glove delivery service with climate-controlled packaging and full insurance'
  },
  {
    icon: Search,
    title: 'Expert Verification',
    description: 'Independent authentication by leading museum curators and industry specialists'
  },
  {
    icon: Headphones,
    title: '24/7 Concierge',
    description: 'Dedicated personal assistant for all your collecting needs, anytime, anywhere'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-dark-brown relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-antique-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bronze rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-antique-gold font-body text-sm tracking-widest uppercase">Why Heritage</span>
          <h2 className="text-4xl md:text-5xl font-heading text-ivory mt-3 mb-4">
            Why Collectors Choose Us
          </h2>
          <div className="w-20 h-0.5 bg-antique-gold mx-auto" />
          <p className="text-ivory/60 font-body mt-4 max-w-2xl mx-auto">
            For over three decades, we've built our reputation on trust, expertise, and an unwavering commitment to excellence
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group p-8 rounded-xl border border-ivory/10 hover:border-antique-gold/30 hover:bg-ivory/5 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-antique-gold/10 flex items-center justify-center mb-6 group-hover:bg-antique-gold/20 transition-colors">
                <feature.icon size={28} className="text-antique-gold" />
              </div>
              <h3 className="text-xl font-heading text-ivory mb-3">{feature.title}</h3>
              <p className="text-ivory/60 font-body text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
