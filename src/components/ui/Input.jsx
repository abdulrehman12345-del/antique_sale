import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  type = 'text',
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-brown mb-1.5 font-body">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-bronze" />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          className={`
            w-full px-4 py-3 bg-white border rounded-lg
            font-body text-charcoal placeholder-charcoal/40
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-antique-gold/30 focus:border-antique-gold
            ${error ? 'border-red-500 focus:ring-red-500/30 focus:border-red-500' : 'border-vintage-beige'}
            ${Icon ? 'pl-10' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500 font-body">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
