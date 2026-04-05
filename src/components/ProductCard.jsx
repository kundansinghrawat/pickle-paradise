import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Zap } from 'lucide-react';
import { StarDisplay } from './StarRating';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { user, toggleWishlist } = useAuth();

  const isWished = user?.wishlist?.includes(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleWishlist = (e) => {
    e.preventDefault();
    if (user) toggleWishlist(product.id);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group card block overflow-hidden">
      {/* Image Area */}
      <div className={`relative h-48 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-7xl group-hover:scale-110 transition-transform duration-300 select-none">
          {product.emoji}
        </span>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.badge && (
            <span className={`badge text-white ${product.badgeColor} text-xs`}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="badge bg-primary text-white">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
            isWished
              ? 'bg-red-500 text-white'
              : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart size={14} className={isWished ? 'fill-current' : ''} />
        </button>

        {/* Stock warning */}
        {product.stock <= 30 && (
          <div className="absolute bottom-2 left-3 flex items-center gap-1 text-xs font-semibold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
            <Zap size={10} />
            Only {product.stock} left
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">{product.region}</p>
        <h3 className="font-bold text-gray-900 text-base leading-tight">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{product.subtitle}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <StarDisplay rating={product.rating} size={12} />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Spice & Weight */}
        <div className="flex items-center gap-2 mt-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            product.spiceLevel === 'Extra Hot' ? 'bg-red-100 text-red-700' :
            product.spiceLevel === 'Hot'       ? 'bg-orange-100 text-orange-700' :
            product.spiceLevel === 'Medium'    ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>
            🌶️ {product.spiceLevel}
          </span>
          <span className="text-xs text-gray-400">{product.weights[0]}</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through ml-1.5">₹{product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-primary text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-primary-600 transition-all active:scale-95"
          >
            <ShoppingCart size={13} />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
}
