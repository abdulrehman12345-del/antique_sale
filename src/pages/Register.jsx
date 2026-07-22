import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName
      });
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex">
      <div className="hidden lg:block flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1569949381669-ecf31ae8f613?w=800"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/60 to-transparent" />
        <div className="absolute bottom-12 left-12 text-ivory">
          <h2 className="text-3xl font-heading mb-2">Join the Heritage Community</h2>
          <p className="text-ivory/70 font-body">Access exclusive collections and private auctions</p>
        </div>
      </div>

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
            <h1 className="text-3xl font-heading text-dark-brown mb-2">Create Account</h1>
            <p className="text-bronze font-body">Begin your collecting journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
              <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
            </div>
            <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
            <div className="relative">
              <Input label="Password" type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} placeholder="Create a password" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[38px] text-bronze/60 hover:text-bronze">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <Input label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" required />

            <label className="flex items-start gap-2 text-sm text-bronze font-body">
              <input type="checkbox" required className="mt-1 rounded border-vintage-beige text-antique-gold focus:ring-antique-gold" />
              <span>I agree to the <Link to="#" className="text-antique-gold hover:underline">Terms of Service</Link> and <Link to="#" className="text-antique-gold hover:underline">Privacy Policy</Link></span>
            </label>

            <Button variant="primary" size="lg" type="submit" loading={loading} className="w-full">
              <UserPlus size={18} />
              Create Account
            </Button>
          </form>

          <p className="text-center mt-6 text-sm text-bronze font-body">
            Already have an account?{' '}
            <Link to="/login" className="text-antique-gold font-medium hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
