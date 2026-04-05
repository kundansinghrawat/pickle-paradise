import { Star } from 'lucide-react';

export function StarDisplay({ rating, size = 14, showValue = false }) {
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
        />
      ))}
      {showValue && <span className="text-sm font-semibold text-gray-700 ml-1">{rating}</span>}
    </span>
  );
}

export function StarInput({ value, onChange }) {
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <button key={i} type="button" onClick={() => onChange(i)}>
          <Star
            size={24}
            className={`cursor-pointer transition-colors ${
              i <= value ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-300'
            } hover:text-amber-400 hover:fill-amber-400`}
          />
        </button>
      ))}
    </span>
  );
}

export default StarDisplay;
