export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = ''
}) {
  const variants = {
    default: 'bg-dark-brown text-ivory',
    gold: 'bg-antique-gold text-ivory',
    emerald: 'bg-deep-emerald text-ivory',
    ivory: 'bg-ivory text-dark-brown border border-vintage-beige',
    discount: 'bg-red-500 text-white',
    new: 'bg-antique-gold text-ivory',
    sold: 'bg-charcoal text-ivory',
    sale: 'bg-red-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-500 text-charcoal'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.sm}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
