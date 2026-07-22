import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Left - Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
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
            <h1 className="text-3xl font-heading text-dark-brown mb-2">Welcome Back</h1>
            <p className="text-bronze font-body">Sign in to your Heritage account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-bronze/60 hover:text-bronze"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-bronze font-body cursor-pointer">
                <input type="checkbox" className="rounded border-vintage-beige text-antique-gold focus:ring-antique-gold" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-antique-gold font-body hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button variant="primary" size="lg" type="submit" loading={loading} className="w-full">
              <LogIn size={18} />
              Sign In
            </Button>
          </form>

          <p className="text-center mt-6 text-sm text-bronze font-body">
            Don't have an account?{' '}
            <Link to="/register" className="text-antique-gold font-medium hover:underline">Create one</Link>
          </p>

          <div className="mt-8 p-4 bg-white rounded-xl border border-vintage-beige/30">
            <p className="text-xs text-bronze/60 font-body text-center">
              Demo credentials: demo@heritage.com / password123
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right - Image */}
      <div className="hidden lg:block flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1549483434-2b3945a7c1a7?w=800"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-dark-brown/60 to-transparent" />
        <div className="absolute bottom-12 left-12 text-ivory">
          <h2 className="text-3xl font-heading mb-2">Discover Timeless Beauty</h2>
          <p className="text-ivory/70 font-body">Access your personal collection manager</p>
        </div>
      </div>
    </div>
  );
}
