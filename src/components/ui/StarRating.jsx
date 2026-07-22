import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, maxRating = 5, size = 16, showValue = false }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={`${
            i < Math.floor(rating)
              ? 'fill-antique-gold text-antique-gold'
              : i < rating
              ? 'fill-antique-gold/50 text-antique-gold'
              : 'text-vintage-beige'
          } transition-colors`}
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm font-medium text-dark-brown font-body">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
