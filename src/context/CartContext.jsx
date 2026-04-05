import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

const CART_KEY = 'pp_cart';
const COUPON_CODES = {
  PICKLE10: { discount: 10, type: 'percent', label: '10% off' },
  WELCOME50: { discount: 50, type: 'flat',    label: '₹50 off' },
  FIRSTBITE: { discount: 15, type: 'percent', label: '15% off your first order' },
  SPICY20:   { discount: 20, type: 'percent', label: '20% off' },
};

export function CartProvider({ children }) {
  const [items, setItems]     = useState([]);
  const [coupon, setCoupon]   = useState(null);
  const [toasts, setToasts]   = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const dismissToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  const addItem = (product, weight = null, qty = 1) => {
    const selectedWeight = weight || product.weights[0];
    const key = `${product.id}_${selectedWeight}`;
    setItems(prev => {
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { key, productId: product.id, product, weight: selectedWeight, qty, price: product.price }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const removeItem = (key) => {
    setItems(prev => prev.filter(i => i.key !== key));
    showToast('Item removed from cart', 'info');
  };

  const updateQty = (key, qty) => {
    if (qty <= 0) { removeItem(key); return; }
    setItems(prev => prev.map(i => i.key === key ? { ...i, qty } : i));
  };

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
    localStorage.removeItem(CART_KEY);
  };

  const applyCoupon = (code) => {
    const c = COUPON_CODES[code.toUpperCase()];
    if (!c) return { success: false, error: 'Invalid coupon code' };
    setCoupon({ code: code.toUpperCase(), ...c });
    return { success: true, label: c.label };
  };

  const removeCoupon = () => setCoupon(null);

  const count       = items.reduce((s, i) => s + i.qty, 0);
  const subtotal    = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping    = subtotal >= 499 ? 0 : 49;
  let discount      = 0;
  if (coupon) {
    discount = coupon.type === 'percent'
      ? Math.round(subtotal * coupon.discount / 100)
      : coupon.discount;
  }
  const total       = subtotal + shipping - discount;

  return (
    <CartContext.Provider value={{
      items, count, subtotal, shipping, discount, total, coupon, toasts,
      addItem, removeItem, updateQty, clearCart, applyCoupon, removeCoupon, dismissToast,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
