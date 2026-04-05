import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CreditCard, ChevronDown, ChevronUp, Truck, ShieldCheck, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa',
  'Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal',
];

function AddressForm({ value, onChange, errors }) {
  const f = (key, val) => onChange({ ...value, [key]: val });
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">Full Name *</label>
          <input
            placeholder="Arjun Kapoor"
            value={value.name}
            onChange={e => f('name', e.target.value)}
            className={`input-field ${errors?.name ? 'border-red-300' : ''}`}
          />
          {errors?.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">Mobile Number *</label>
          <input
            placeholder="9876543210"
            value={value.phone}
            onChange={e => f('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
            className={`input-field ${errors?.phone ? 'border-red-300' : ''}`}
          />
          {errors?.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700 mb-1 block">Address Line 1 *</label>
        <input
          placeholder="House/Flat No., Building Name, Street"
          value={value.line1}
          onChange={e => f('line1', e.target.value)}
          className={`input-field ${errors?.line1 ? 'border-red-300' : ''}`}
        />
        {errors?.line1 && <p className="text-xs text-red-500 mt-1">{errors.line1}</p>}
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700 mb-1 block">Address Line 2</label>
        <input
          placeholder="Locality, Area (Optional)"
          value={value.line2}
          onChange={e => f('line2', e.target.value)}
          className="input-field"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">City *</label>
          <input
            placeholder="New Delhi"
            value={value.city}
            onChange={e => f('city', e.target.value)}
            className={`input-field ${errors?.city ? 'border-red-300' : ''}`}
          />
          {errors?.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">State *</label>
          <select
            value={value.state}
            onChange={e => f('state', e.target.value)}
            className={`input-field ${errors?.state ? 'border-red-300' : ''}`}
          >
            <option value="">Select State</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors?.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">Pincode *</label>
          <input
            placeholder="110001"
            value={value.pincode}
            onChange={e => f('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
            className={`input-field ${errors?.pincode ? 'border-red-300' : ''}`}
          />
          {errors?.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Address Type</label>
        <div className="flex gap-3">
          {['Home', 'Work', 'Other'].map(t => (
            <button
              key={t}
              type="button"
              onClick={() => f('type', t)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                value.type === t
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const EMPTY_ADDR = { name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', type: 'Home' };

export default function CheckoutPage() {
  const { items, subtotal, shipping, discount, total, coupon, clearCart } = useCart();
  const { user, addOrder, addAddress } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress]       = useState(
    user?.addresses?.[0] || { ...EMPTY_ADDR, name: user?.name || '', phone: user?.phone || '' }
  );
  const [addrErrors, setAddrErrors] = useState({});
  const [saveAddr, setSaveAddr]     = useState(false);
  const [payMethod, setPayMethod]   = useState('razorpay');
  const [processing, setProcessing] = useState(false);
  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);

  if (!user) { navigate('/login?redirect=/checkout'); return null; }
  if (items.length === 0) { navigate('/cart'); return null; }

  const validateAddress = () => {
    const e = {};
    if (!address.name.trim()) e.name = 'Required';
    if (!/^\d{10}$/.test(address.phone)) e.phone = 'Enter valid 10-digit number';
    if (!address.line1.trim()) e.line1 = 'Required';
    if (!address.city.trim()) e.city = 'Required';
    if (!address.state) e.state = 'Required';
    if (!/^\d{6}$/.test(address.pincode)) e.pincode = 'Enter valid 6-digit pincode';
    setAddrErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRazorpay = () => {
    if (!validateAddress()) return;
    setProcessing(true);

    const options = {
      key: 'rzp_test_REPLACE_WITH_YOUR_KEY', // Replace with your Razorpay test key
      amount: total * 100, // paise
      currency: 'INR',
      name: 'Pickle Paradise',
      description: `Order for ${items.length} item(s)`,
      image: '🥒',
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone || address.phone,
      },
      notes: {
        address: `${address.line1}, ${address.city}, ${address.state} - ${address.pincode}`,
      },
      theme: { color: '#FF6B2B' },
      handler: (response) => {
        const order = {
          id: `ORD${Date.now()}`,
          items: [...items],
          address: { ...address },
          subtotal, shipping, discount, total,
          couponCode: coupon?.code || null,
          paymentId: response.razorpay_payment_id,
          status: 'Confirmed',
          placedAt: new Date().toISOString(),
          estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        };
        addOrder(order);
        if (saveAddr && !user.addresses?.find(a => a.pincode === address.pincode && a.line1 === address.line1)) {
          addAddress(address);
        }
        clearCart();
        navigate(`/order-success?orderId=${order.id}&paymentId=${response.razorpay_payment_id}`);
      },
      modal: {
        ondismiss: () => setProcessing(false),
      },
    };

    // Check if Razorpay is available (script loaded)
    if (window.Razorpay) {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      // Simulate payment for demo if Razorpay not available
      setTimeout(() => {
        const fakePaymentId = `pay_demo_${Date.now()}`;
        const order = {
          id: `ORD${Date.now()}`,
          items: [...items],
          address: { ...address },
          subtotal, shipping, discount, total,
          couponCode: coupon?.code || null,
          paymentId: fakePaymentId,
          status: 'Confirmed',
          placedAt: new Date().toISOString(),
          estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        };
        addOrder(order);
        if (saveAddr) addAddress(address);
        clearCart();
        navigate(`/order-success?orderId=${order.id}&paymentId=${fakePaymentId}`);
      }, 1500);
    }
  };

  const handleCOD = () => {
    if (!validateAddress()) return;
    setProcessing(true);
    setTimeout(() => {
      const order = {
        id: `ORD${Date.now()}`,
        items: [...items],
        address: { ...address },
        subtotal, shipping, discount, total,
        couponCode: coupon?.code || null,
        paymentId: null,
        paymentMethod: 'COD',
        status: 'Confirmed',
        placedAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      };
      addOrder(order);
      if (saveAddr) addAddress(address);
      clearCart();
      navigate(`/order-success?orderId=${order.id}&cod=true`);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Lock size={18} className="text-accent" />
        <h1 className="text-2xl font-black text-gray-900">Secure Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Address + Payment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Address */}
          <div className="card p-6">
            <h2 className="font-black text-gray-900 text-lg mb-5 flex items-center gap-2">
              <MapPin size={18} className="text-primary" />
              Delivery Address
            </h2>

            {/* Saved Addresses */}
            {user.addresses?.length > 0 && (
              <div className="mb-5 space-y-2">
                <p className="text-sm font-semibold text-gray-600 mb-2">Saved Addresses</p>
                {user.addresses.map(a => (
                  <label key={a.id} className="flex items-start gap-3 p-3 border rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
                    <input
                      type="radio"
                      name="savedAddr"
                      onChange={() => setAddress(a)}
                      checked={address.id === a.id}
                      className="mt-0.5 accent-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{a.name} · {a.type}</p>
                      <p className="text-xs text-gray-500">{a.line1}, {a.city}, {a.state} – {a.pincode}</p>
                    </div>
                  </label>
                ))}
                <p className="text-xs text-primary font-medium cursor-pointer hover:underline mt-1" onClick={() => setAddress({ ...EMPTY_ADDR, name: user.name, phone: user.phone })}>
                  + Add a new address
                </p>
              </div>
            )}

            <AddressForm value={address} onChange={setAddress} errors={addrErrors} />

            <label className="flex items-center gap-2 mt-4 cursor-pointer">
              <input
                type="checkbox"
                checked={saveAddr}
                onChange={e => setSaveAddr(e.target.checked)}
                className="accent-primary"
              />
              <span className="text-sm text-gray-600">Save this address for future orders</span>
            </label>
          </div>

          {/* Payment */}
          <div className="card p-6">
            <h2 className="font-black text-gray-900 text-lg mb-5 flex items-center gap-2">
              <CreditCard size={18} className="text-primary" />
              Payment Method
            </h2>

            <div className="space-y-3">
              {[
                {
                  id: 'razorpay',
                  title: 'Pay Online',
                  subtitle: 'UPI, Cards, Net Banking, Wallets — via Razorpay',
                  badge: 'Recommended',
                  icons: ['💳', '🏦', '📱'],
                },
                {
                  id: 'cod',
                  title: 'Cash on Delivery',
                  subtitle: 'Pay in cash when your order arrives',
                  badge: null,
                  icons: ['💵'],
                },
              ].map(m => (
                <label
                  key={m.id}
                  className={`flex items-start gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                    payMethod === m.id ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.id}
                    checked={payMethod === m.id}
                    onChange={() => setPayMethod(m.id)}
                    className="mt-1 accent-primary"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">{m.title}</span>
                      {m.badge && (
                        <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full">{m.badge}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{m.subtitle}</p>
                    <div className="flex gap-1 mt-1.5">{m.icons.map(i => <span key={i} className="text-lg">{i}</span>)}</div>
                  </div>
                </label>
              ))}
            </div>

            {/* Place Order */}
            <div className="mt-6">
              <button
                onClick={payMethod === 'razorpay' ? handleRazorpay : handleCOD}
                disabled={processing}
                className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base disabled:opacity-70"
              >
                {processing ? (
                  <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                ) : (
                  <><Lock size={16} /> Place Order · ₹{total.toLocaleString()}</>
                )}
              </button>
              <p className="text-xs text-gray-400 text-center mt-2 flex items-center justify-center gap-1">
                <ShieldCheck size={12} /> Your information is encrypted & secure
              </p>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="space-y-4">
          {/* Toggle on mobile */}
          <button
            onClick={() => setOrderSummaryOpen(o => !o)}
            className="lg:hidden w-full card p-4 flex items-center justify-between text-sm font-bold text-gray-900"
          >
            <span>Order Summary ({items.length} items)</span>
            <span className="flex items-center gap-1">
              ₹{total.toLocaleString()} {orderSummaryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </button>

          <div className={`card p-5 ${!orderSummaryOpen ? 'hidden lg:block' : ''}`}>
            <h3 className="font-black text-gray-900 mb-4">Order Summary</h3>

            {/* Items */}
            <div className="space-y-3 mb-4 max-h-52 overflow-y-auto">
              {items.map(item => (
                <div key={item.key} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.product.gradient} flex items-center justify-center text-xl flex-shrink-0`}>
                    {item.product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-400">{item.weight} × {item.qty}</p>
                  </div>
                  <p className="text-sm font-bold">₹{(item.price * item.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1"><Truck size={12} /> Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-700">
                  <span>Coupon ({coupon?.code})</span>
                  <span>−₹{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="border-t border-gray-100 pt-2.5 flex justify-between font-black text-gray-900 text-base">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="card p-4 space-y-2">
            {[
              { icon: Truck, text: '3–5 business day delivery' },
              { icon: ShieldCheck, text: 'Secure, tamper-proof packaging' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
                <Icon size={14} className="text-primary" />{text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
