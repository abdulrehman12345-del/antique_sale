import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Shield, Truck, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zipCode: '', country: 'US',
    cardNumber: '', expiry: '', cvv: '', nameOnCard: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      toast.success('Order placed successfully! Thank you for your purchase.');
      clearCart();
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-heading text-dark-brown mb-4">Your cart is empty</h2>
          <Link to="/shop" className="text-antique-gold font-body hover:underline">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-dark-brown py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Home', path: '/' },
            { label: 'Cart', path: '/cart' },
            { label: 'Checkout' }
          ]} dark />
          <h1 className="text-4xl font-heading text-ivory mt-4">Checkout</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Steps Indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {['Shipping', 'Payment', 'Confirmation'].map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-body font-medium ${
                step > index + 1 ? 'bg-deep-emerald text-ivory' :
                step === index + 1 ? 'bg-antique-gold text-ivory' :
                'bg-vintage-beige/50 text-bronze'
              }`}>
                {step > index + 1 ? '✓' : index + 1}
              </div>
              <span className={`text-sm font-body ${step === index + 1 ? 'text-dark-brown font-medium' : 'text-bronze/60'}`}>
                {label}
              </span>
              {index < 2 && <div className="w-16 h-px bg-vintage-beige/50 mx-2" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl border border-vintage-beige/30 p-8"
              >
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-heading text-dark-brown mb-6">Shipping Information</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                      <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                      <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
                      <Input label="Phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                      <div className="sm:col-span-2">
                        <Input label="Address" name="address" value={formData.address} onChange={handleChange} required />
                      </div>
                      <Input label="City" name="city" value={formData.city} onChange={handleChange} required />
                      <Input label="State" name="state" value={formData.state} onChange={handleChange} required />
                      <Input label="ZIP Code" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
                      <Input label="Country" name="country" value={formData.country} onChange={handleChange} required />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-heading text-dark-brown mb-6">Payment Details</h2>
                    <div className="flex items-center gap-2 mb-6 text-sm text-bronze font-body">
                      <Lock size={14} className="text-deep-emerald" />
                      Your payment is secured with 256-bit SSL encryption
                    </div>
                    <div className="space-y-4">
                      <Input label="Card Number" name="cardNumber" value={formData.cardNumber} onChange={handleChange}
                        placeholder="1234 5678 9012 3456" required />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiry Date" name="expiry" value={formData.expiry} onChange={handleChange}
                          placeholder="MM/YY" required />
                        <Input label="CVV" name="cvv" value={formData.cvv} onChange={handleChange}
                          placeholder="123" required />
                      </div>
                      <Input label="Name on Card" name="nameOnCard" value={formData.nameOnCard} onChange={handleChange} required />
                    </div>
                    <div className="flex items-center gap-3 mt-6 p-4 bg-ivory rounded-lg">
                      <CreditCard size={20} className="text-bronze" />
                      <span className="text-sm text-bronze font-body">We accept Visa, Mastercard, American Express, and PayPal</span>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-deep-emerald/10 flex items-center justify-center mx-auto mb-6">
                      <Shield size={32} className="text-deep-emerald" />
                    </div>
                    <h2 className="text-2xl font-heading text-dark-brown mb-4">Review Your Order</h2>
                    <p className="text-bronze font-body mb-8">Please review your order before placing it</p>
                    <div className="space-y-4 text-left">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex items-center gap-4 p-4 bg-ivory rounded-lg">
                          <img src={item.product.image} alt={item.product.title} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="text-sm font-heading text-dark-brown font-semibold">{item.product.title}</h4>
                            <p className="text-xs text-bronze font-body">Qty: {item.quantity}</p>
                          </div>
                          <span className="text-sm font-heading font-bold text-dark-brown">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-vintage-beige/30 mt-6 pt-6">
                      <div className="flex justify-between text-lg">
                        <span className="font-heading font-semibold text-dark-brown">Total</span>
                        <span className="font-heading font-bold text-dark-brown">${cartTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-6 border-t border-vintage-beige/30">
                  {step > 1 ? (
                    <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
                  ) : (
                    <Link to="/cart"><Button variant="outline">Back to Cart</Button></Link>
                  )}
                  <Button variant="primary" type="submit">
                    {step === 3 ? 'Place Order' : 'Continue'}
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-vintage-beige/30 p-6 sticky top-24">
                <h3 className="font-heading text-lg text-dark-brown font-semibold mb-4">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img src={item.product.image} alt={item.product.title} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-dark-brown font-body truncate">{item.product.title}</p>
                        <p className="text-xs text-bronze font-body">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-heading font-bold text-dark-brown">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-vintage-beige/30 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-bronze font-body">Subtotal</span>
                    <span className="text-dark-brown font-body">${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-bronze font-body">Shipping</span>
                    <span className="text-deep-emerald font-body">Free</span>
                  </div>
                  <div className="border-t border-vintage-beige/30 pt-2">
                    <div className="flex justify-between">
                      <span className="text-dark-brown font-body font-semibold">Total</span>
                      <span className="text-xl font-heading font-bold text-dark-brown">${cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-6 text-xs text-bronze/60 font-body">
                  <Truck size={14} className="text-deep-emerald" />
                  Free white-glove delivery on all orders
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
