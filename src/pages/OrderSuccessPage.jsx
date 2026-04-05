import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, ArrowRight } from 'lucide-react';

const STEPS = [
  { icon: CheckCircle, label: 'Order Confirmed',     done: true },
  { icon: Package,     label: 'Processing',           done: true },
  { icon: Truck,       label: 'Out for Delivery',     done: false },
  { icon: Home,        label: 'Delivered',             done: false },
];

export default function OrderSuccessPage() {
  const [params] = useSearchParams();
  const orderId   = params.get('orderId') || `ORD${Date.now()}`;
  const paymentId = params.get('paymentId');
  const isCOD     = params.get('cod') === 'true';

  const estimatedDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    .toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      {/* Success Animation */}
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle">
        <CheckCircle size={48} className="text-green-600" />
      </div>

      <h1 className="text-3xl font-black text-gray-900 mb-2">Order Placed! 🎉</h1>
      <p className="text-gray-500 text-base mb-6">
        Your pickle order is confirmed and is being prepared with love.
      </p>

      {/* Order Card */}
      <div className="card p-6 mb-6 text-left">
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Order ID</p>
            <p className="font-black text-gray-900 text-sm mt-0.5">{orderId}</p>
          </div>
          {paymentId && !isCOD && (
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Payment ID</p>
              <p className="font-mono text-xs text-gray-700 mt-0.5 truncate">{paymentId}</p>
            </div>
          )}
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Payment</p>
            <p className="text-sm font-semibold text-gray-900 mt-0.5">
              {isCOD ? '💵 Cash on Delivery' : '✅ Paid via Razorpay'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Estimated Delivery</p>
            <p className="text-sm font-bold text-accent mt-0.5">{estimatedDate}</p>
          </div>
        </div>

        {/* Tracking Steps */}
        <div className="relative">
          <div className="absolute top-3 left-3 right-3 h-0.5 bg-gray-100 z-0" />
          <div className="flex justify-between relative z-10">
            {STEPS.map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-2 w-20">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i < 2 ? 'bg-green-500 text-white' :
                  i === 2 ? 'bg-gray-200 text-gray-500' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {i < 2 ? '✓' : i + 1}
                </div>
                <p className="text-xs text-center text-gray-600 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info box */}
      <div className="bg-amber-50 rounded-2xl p-4 mb-6 text-left">
        <p className="text-sm font-bold text-amber-900 mb-1">📧 Confirmation sent</p>
        <p className="text-xs text-amber-800">
          A confirmation email has been sent to your registered email address with your order details and tracking information.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/profile?tab=orders" className="btn-primary flex-1 flex items-center justify-center gap-2">
          <Package size={16} /> Track Order
        </Link>
        <Link to="/products" className="btn-outline flex-1 flex items-center justify-center gap-2">
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>

      {/* Coupon Tip */}
      <div className="mt-8 card p-4">
        <p className="text-sm text-gray-600">
          🎁 Loved our pickle? Share with friends and they get{' '}
          <strong className="text-primary">₹50 off</strong> with code{' '}
          <strong className="text-primary">PICKLE10</strong>
        </p>
      </div>
    </div>
  );
}
