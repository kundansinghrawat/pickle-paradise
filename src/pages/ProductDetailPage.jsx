import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Heart, ArrowLeft, Truck, ShieldCheck, RotateCcw,
  ChevronDown, ChevronUp, Share2, Minus, Plus, Star
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { StarDisplay, StarInput } from '../components/StarRating';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function ReviewItem({ review }) {
  return (
    <div className="border-b border-gray-100 pb-5 mb-5 last:border-0 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-sm font-bold text-primary">
            {review.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">{review.name}</p>
            <p className="text-xs text-gray-400">{review.city}</p>
          </div>
        </div>
        <div className="text-right">
          <StarDisplay rating={review.rating} size={13} />
          <p className="text-xs text-gray-400 mt-0.5">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
      <div className="flex items-center gap-4 mt-3">
        {review.verified && (
          <span className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">✓ Verified Purchase</span>
        )}
        <span className="text-xs text-gray-400">{review.helpful} people found this helpful</span>
      </div>
    </div>
  );
}

function WriteReview({ product }) {
  const { user } = useAuth();
  const [rating, setRating]     = useState(0);
  const [comment, setComment]   = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || !comment.trim()) return;
    setSubmitted(true);
  };

  if (!user) return (
    <div className="bg-gray-50 rounded-2xl p-6 text-center">
      <p className="text-gray-600 mb-3">Please login to write a review</p>
      <Link to="/login" className="btn-primary text-sm px-5 py-2">Login to Review</Link>
    </div>
  );

  if (submitted) return (
    <div className="bg-green-50 rounded-2xl p-6 text-center">
      <p className="text-2xl mb-2">🎉</p>
      <p className="font-bold text-green-800">Review submitted! Thank you.</p>
      <p className="text-sm text-green-600 mt-1">It will appear after our team reviews it.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="card p-6">
      <h4 className="font-bold text-gray-900 mb-4">Write a Review</h4>
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Your Rating</p>
        <StarInput value={rating} onChange={setRating} />
      </div>
      <textarea
        placeholder="Share your experience with this pickle..."
        value={comment}
        onChange={e => setComment(e.target.value)}
        rows={4}
        className="input-field resize-none mb-4"
        required
      />
      <button type="submit" disabled={!rating} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
        Submit Review
      </button>
    </form>
  );
}

export default function ProductDetailPage() {
  const { id }           = useParams();
  const navigate         = useNavigate();
  const product          = getProductById(id);
  const { addItem }      = useCart();
  const { user, toggleWishlist } = useAuth();

  const [selectedWeight, setSelectedWeight] = useState(product?.weights[0]);
  const [qty, setQty]     = useState(1);
  const [activeTab, setActiveTab] = useState('about');
  const [pincode, setPincode]     = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState(null);

  if (!product) return (
    <div className="text-center py-24">
      <p className="text-4xl mb-4">😢</p>
      <h2 className="text-xl font-bold text-gray-900 mb-3">Pickle not found</h2>
      <Link to="/products" className="btn-primary">Browse All Pickles</Link>
    </div>
  );

  const related   = getRelatedProducts(product);
  const isWished  = user?.wishlist?.includes(product.id);
  const discount  = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const checkDelivery = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setDeliveryInfo(`Delivery to ${pincode} in 3–5 business days. Free delivery!`);
    }
  };

  const tabs = [
    { id: 'about',       label: 'About' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'nutrition',   label: 'Nutrition' },
    { id: 'howtouse',    label: 'How to Use' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-gray-600">Products</Link>
        <span>/</span>
        <span className="text-gray-700">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
        {/* Product Visual */}
        <div>
          <div className={`relative rounded-3xl bg-gradient-to-br ${product.gradient} aspect-square flex items-center justify-center overflow-hidden group`}>
            <span className="text-[12rem] select-none group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
            {product.badge && (
              <span className={`absolute top-5 left-5 badge text-white ${product.badgeColor} text-sm px-3 py-1`}>
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="absolute top-5 right-5 badge bg-primary text-white text-sm px-3 py-1">
                {discount}% OFF
              </span>
            )}
          </div>
          {/* Thumbnail strip (decorative) */}
          <div className="flex gap-3 mt-3">
            {[product.emoji, '🫙', '🌿', '✨'].map((e, i) => (
              <div
                key={i}
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-2xl cursor-pointer border-2 ${i === 0 ? 'border-primary' : 'border-transparent'} hover:border-primary transition-colors`}
              >
                {e}
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-gray-400 uppercase tracking-wide font-medium mb-1">{product.region}</p>
          <h1 className="text-3xl font-black text-gray-900 leading-tight">{product.name}</h1>
          <p className="text-base text-gray-500 mt-1">{product.subtitle}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <StarDisplay rating={product.rating} size={16} showValue />
            <span className="text-sm text-gray-500">({product.reviewCount.toLocaleString()} reviews)</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
              product.spiceLevel === 'Extra Hot' ? 'bg-red-100 text-red-700' :
              product.spiceLevel === 'Hot'       ? 'bg-orange-100 text-orange-700' :
              product.spiceLevel === 'Medium'    ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              🌶️ {product.spiceLevel}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mt-5 pb-5 border-b border-gray-100">
            <span className="text-3xl font-black text-gray-900">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
                <span className="text-sm font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                  Save ₹{product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>

          {/* Weight */}
          <div className="mt-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">Pack Size</p>
            <div className="flex gap-2">
              {product.weights.map(w => (
                <button
                  key={w}
                  onClick={() => setSelectedWeight(w)}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                    selectedWeight === w
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Qty */}
          <div className="mt-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold text-gray-900">{qty}</span>
                <button
                  onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              {product.stock <= 30 && (
                <span className="text-xs text-orange-600 font-medium">Only {product.stock} left in stock!</span>
              )}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => addItem(product, selectedWeight, qty)}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={() => user && toggleWishlist(product.id)}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                isWished ? 'border-red-400 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400'
              }`}
            >
              <Heart size={20} className={isWished ? 'fill-current' : ''} />
            </button>
            <button className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-300 transition-all">
              <Share2 size={18} />
            </button>
          </div>

          {/* Delivery Check */}
          <div className="mt-5 bg-gray-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><Truck size={15} /> Check Delivery</p>
            <form onSubmit={checkDelivery} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                placeholder="Enter pincode"
                value={pincode}
                onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                className="input-field flex-1 py-2 text-sm"
              />
              <button type="submit" className="btn-primary py-2 text-sm px-4">Check</button>
            </form>
            {deliveryInfo && <p className="text-xs text-green-700 mt-2 font-medium">✓ {deliveryInfo}</p>}
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[
              { icon: Truck,       label: 'Free Shipping', sub: 'Above ₹499' },
              { icon: ShieldCheck, label: 'FSSAI Safe',     sub: 'Certified' },
              { icon: RotateCcw,   label: 'Easy Returns',   sub: '7 day policy' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center p-2.5 rounded-xl bg-gray-50">
                <Icon size={18} className="text-primary mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-900">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-12">
        <div className="border-b border-gray-200 mb-6">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 -mb-px ${
                  activeTab === t.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-3xl">
          {activeTab === 'about' && (
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{product.longDescription}</p>
              <div className="flex items-center gap-3 bg-amber-50 rounded-xl px-4 py-3">
                <span className="text-amber-500 text-lg">⏱️</span>
                <p className="text-sm text-amber-800"><strong>Shelf Life:</strong> {product.shelfLife}</p>
              </div>
            </div>
          )}
          {activeTab === 'ingredients' && (
            <div>
              <p className="text-sm text-gray-500 mb-4">All ingredients are natural and sourced responsibly. No artificial colors or preservatives.</p>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map(ing => (
                  <span key={ing} className="px-3 py-1.5 bg-green-50 text-green-800 rounded-full text-sm font-medium">
                    🌿 {ing}
                  </span>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'nutrition' && (
            <div>
              <p className="text-sm text-gray-500 mb-4">Nutritional values per 100g serving (approximate).</p>
              <div className="max-w-xs space-y-2">
                {Object.entries(product.nutritionPer100g).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600 capitalize">{k}</span>
                    <span className="text-sm font-semibold text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'howtouse' && (
            <div className="bg-orange-50 rounded-2xl p-5">
              <p className="text-2xl mb-3">🍽️</p>
              <p className="text-gray-700 leading-relaxed">{product.howToUse}</p>
              <div className="mt-4 p-3 bg-white rounded-xl">
                <p className="text-xs font-semibold text-gray-500 mb-1">PRO TIP</p>
                <p className="text-sm text-gray-600">Always use a dry, clean spoon to scoop pickle. Moisture from wet spoons can reduce shelf life.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div className="mb-14">
        <h2 className="text-2xl font-black text-gray-900 mb-6">
          Customer Reviews
          <span className="text-base font-normal text-gray-400 ml-2">({product.reviewCount.toLocaleString()})</span>
        </h2>

        {/* Rating summary */}
        <div className="card p-6 mb-6 max-w-sm">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-5xl font-black text-gray-900">{product.rating}</p>
              <StarDisplay rating={product.rating} size={18} />
              <p className="text-xs text-gray-400 mt-1">{product.reviewCount.toLocaleString()} reviews</p>
            </div>
            <div className="flex-1 space-y-1">
              {[5, 4, 3, 2, 1].map(star => {
                const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-2">{star}</span>
                    <Star size={11} className="text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 w-6">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            {product.reviews.map(r => <ReviewItem key={r.id} review={r} />)}
          </div>
          <div>
            <WriteReview product={product} />
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-black text-gray-900 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
