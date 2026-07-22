import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-dark-brown to-bronze text-ivory hover:shadow-lg hover:shadow-dark-brown/30',
  gold: 'bg-gradient-to-r from-antique-gold to-yellow-600 text-ivory hover:shadow-lg hover:shadow-antique-gold/30',
  outline: 'border-2 border-dark-brown text-dark-brown bg-transparent hover:bg-dark-brown hover:text-ivory',
  ghost: 'text-dark-brown bg-transparent hover:bg-dark-brown/5',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  ivory: 'bg-ivory text-dark-brown border border-vintage-beige hover:bg-vintage-beige/30'
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-xl'
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-semibold rounded-lg
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-antique-gold/50 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : Icon && iconPosition === 'left' ? (
        <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />
      ) : null}
      {children}
      {Icon && iconPosition === 'right' && !loading && (
        <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />
      )}
    </motion.button>
  );
}
