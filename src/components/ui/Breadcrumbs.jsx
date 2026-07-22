import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], className = '' }) {
  return (
    <nav className={`flex items-center gap-1 text-sm font-body ${className}`}>
      <Link
        to="/"
        className="flex items-center gap-1 text-bronze hover:text-antique-gold transition-colors"
      >
        <Home size={16} />
        <span>Home</span>
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1">
          <ChevronRight size={14} className="text-bronze/50" />
          {item.to ? (
            <Link
              to={item.to}
              className="text-bronze hover:text-antique-gold transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-dark-brown font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
