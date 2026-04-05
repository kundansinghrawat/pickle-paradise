import { useCart } from '../context/CartContext';
import { CheckCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, dismissToast } = useCart();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium animate-slide-up pointer-events-auto max-w-xs ${
            t.type === 'success' ? 'bg-accent' : 'bg-gray-700'
          }`}
        >
          {t.type === 'success' ? <CheckCircle size={16} /> : <Info size={16} />}
          <span className="flex-1">{t.message}</span>
          <button onClick={() => dismissToast(t.id)} className="ml-1 opacity-70 hover:opacity-100">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
