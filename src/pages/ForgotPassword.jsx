import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success('Reset link sent to your email!');
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-antique-gold to-bronze flex items-center justify-center">
              <span className="text-ivory font-heading font-bold text-lg">H</span>
            </div>
          </Link>
          <h1 className="text-3xl font-heading text-dark-brown mb-2">Forgot Password</h1>
          <p className="text-bronze font-body">
            {sent ? 'Check your email for reset instructions' : "Enter your email and we'll send you a reset link"}
          </p>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              icon={Mail}
              required
            />
            <Button variant="primary" size="lg" type="submit" className="w-full">
              Send Reset Link
            </Button>
          </form>
        ) : (
          <div className="text-center p-8 bg-white rounded-xl border border-vintage-beige/30">
            <div className="w-16 h-16 rounded-full bg-deep-emerald/10 flex items-center justify-center mx-auto mb-4">
              <Mail size={32} className="text-deep-emerald" />
            </div>
            <p className="text-sm text-bronze font-body mb-2">Email sent to <strong className="text-dark-brown">{email}</strong></p>
            <p className="text-xs text-bronze/60 font-body">Please check your inbox and follow the instructions</p>
          </div>
        )}

        <div className="text-center mt-6">
          <Link to="/login" className="inline-flex items-center gap-2 text-sm text-antique-gold font-body hover:underline">
            <ArrowLeft size={14} />
            Back to Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
