import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <div className="w-32 h-32 rounded-full bg-antique-gold/10 flex items-center justify-center mx-auto mb-8">
          <span className="text-6xl font-heading text-antique-gold font-bold">404</span>
        </div>
        <h1 className="text-4xl font-heading text-dark-brown mb-4">Page Not Found</h1>
        <p className="text-bronze font-body mb-8">
          The page you're looking for doesn't exist or has been moved. 
          Perhaps it's a rare piece that was just acquired by another collector.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            <Home size={18} />
            Return Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
