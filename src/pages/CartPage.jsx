import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag, ShoppingBag, ArrowRight, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const { items, count, subtotal, shipping, discount, total, coupon, updateQty, removeItem, applyCoupon, removeCoupon } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError]   = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleApplyCoupon = () => {
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponSuccess(`Coupon applied: ${res.label}`);
      setCouponError('');
    } else {
      setCouponError(res.error);
      setCouponSuccess('');
    }
  };

  const handleCheckout = () => {
    if (!user) navigate('/login?redirect=/checkout');
    else navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-7xl mb-6">🛒</p>
        <h2 className="text-2xl font-black text-gray-900 mb-3">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some delicious pickles to your cart!</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          <ShoppingBag size={18} /> Browse Pickles
        </Link>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {['🥭 Aam ka Achaar', '🌶️ Gongura', '🧄 Garlic Pickle'].map(item => (
            <div key={item} className="bg-gray-50 rounded-xl p-3 text-sm font-medium text-gray-600">{item}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-black text-gray-900 mb-6">
        Shopping Cart <span className="text-gray-400 font-normal text-lg">({count} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.key} className="card p-4 flex gap-4">
              {/* Thumb */}
              <div className={`w-20 h-20 rounded-2xl flex-shrink-0 bg-gradient-to-br ${item.product.gradient} flex items-center justify-center text-4xl`}>
                {item.product.emoji}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to={`/product/${item.productId}`} className="font-bold text-gray-900 hover:text-primary transition-colors text-sm sm:text-base">
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-gray-400 mt-0.5">{item.weight} · {item.product.region}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Qty */}
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQty(item.key, item.qty - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-10 text-center text-sm font-bold">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-black text-gray-900">₹{(item.price * item.qty).toLocaleString()}</p>
                    {item.qty > 1 && (
                      <p className="text-xs text-gray-400">₹{item.price} × {item.qty}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Continue Shopping */}
          <Link to="/products" className="flex items-center gap-2 text-sm text-primary font-semibold hover:gap-3 transition-all py-2">
            <ArrowRight size={15} className="rotate-180" /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Tag size={16} className="text-primary" /> Apply Coupon
            </h3>
            {coupon ? (
              <div className="flex items-center justify-between bg-green-50 rounded-xl px-3 py-2.5">
                <div>
                  <p className="text-sm font-bold text-green-800">{coupon.code}</p>
                  <p className="text-xs text-green-600">{coupon.label}</p>
                </div>
                <button onClick={() => { removeCoupon(); setCouponSuccess(''); }} className="text-red-400 hover:text-red-600 text-xs font-medium">Remove</button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value.toUpperCase())}
                    className="input-field flex-1 py-2 text-sm uppercase"
                  />
                  <button onClick={handleApplyCoupon} className="btn-primary py-2 px-4 text-sm">Apply</button>
                </div>
                {couponError   && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-xs text-green-600 mt-1">✓ {couponSuccess}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['PICKLE10', 'WELCOME50', 'SPICY20'].map(c => (
                    <button
                      key={c}
                      onClick={() => { setCouponInput(c); }}
                      className="text-xs bg-gray-50 hover:bg-primary/5 text-gray-600 hover:text-primary border border-gray-100 px-2 py-1 rounded-lg transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({count} items)</span>
                <span className="font-medium">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1">
                  <Truck size={13} /> Shipping
                </span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({coupon?.code})</span>
                  <span className="font-medium">- ₹{discount.toLocaleString()}</span>
                </div>
              )}
              {shipping > 0 && (
                <p className="text-xs text-orange-600 bg-orange-50 rounded-lg px-3 py-2">
                  Add ₹{499 - subtotal} more for free shipping!
                </p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-black text-gray-900 text-base">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-400">Inclusive of all taxes</p>
            </div>

            <button
              onClick={handleCheckout}
              className="btn-primary w-full mt-4 flex items-center justify-center gap-2 py-3.5"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>

            {!user && (
              <p className="text-xs text-gray-400 text-center mt-2">
                You'll be asked to login before checkout
              </p>
            )}
          </div>

          {/* Trust */}
          <div className="card p-4 space-y-2">
            {[
              { icon: ShieldCheck, text: 'Secure payment with SSL encryption' },
              { icon: Truck,       text: 'Pan India delivery in 3–5 business days' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-xs text-gray-500">
                <Icon size={14} className="text-primary flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
