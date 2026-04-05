import { useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut, Edit2, Check, X, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { StarDisplay } from '../components/StarRating';
import { products } from '../data/products';

function ProfileInfo({ user, updateUser }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '' });
  const save = () => { updateUser({ name: form.name, phone: form.phone, avatar: form.name.charAt(0).toUpperCase() }); setEditing(false); };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-black text-gray-900">Personal Information</h2>
        {!editing
          ? <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 text-sm text-primary font-semibold"><Edit2 size={14} /> Edit</button>
          : <div className="flex gap-2">
              <button onClick={save} className="flex items-center gap-1.5 text-sm text-green-600 font-semibold"><Check size={14} /> Save</button>
              <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 text-sm text-red-500 font-semibold"><X size={14} /> Cancel</button>
            </div>
        }
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-300 flex items-center justify-center text-2xl font-black text-primary">
          {user.avatar || user.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg">{user.name}</p>
          <p className="text-sm text-gray-400">{user.email}</p>
          <p className="text-xs text-gray-300 mt-0.5">Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Full Name</label>
          {editing
            ? <input className="input-field" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            : <p className="text-sm font-medium text-gray-900">{user.name}</p>
          }
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Email</label>
          <p className="text-sm font-medium text-gray-900">{user.email}</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Mobile</label>
          {editing
            ? <input className="input-field" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g,'').slice(0,10) }))} placeholder="10-digit number" />
            : <p className="text-sm font-medium text-gray-900">{user.phone || 'Not set'}</p>
          }
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Account Status</label>
          <span className="text-xs bg-green-100 text-green-700 font-semibold px-2.5 py-1 rounded-full">✓ Verified</span>
        </div>
      </div>
    </div>
  );
}

function OrderHistory({ user }) {
  if (!user.orders?.length) return (
    <div className="card p-12 text-center">
      <p className="text-4xl mb-3">📦</p>
      <h3 className="font-bold text-gray-900 mb-2">No orders yet</h3>
      <p className="text-sm text-gray-500 mb-4">Your pickle journey starts here!</p>
      <Link to="/products" className="btn-primary text-sm inline-flex">Start Shopping</Link>
    </div>
  );

  return (
    <div className="space-y-4">
      {[...user.orders].reverse().map(order => (
        <div key={order.id} className="card p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="font-black text-gray-900 text-sm">{order.id}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Placed on {new Date(order.placedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <div className="text-right">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                order.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                order.status === 'Delivered' ? 'bg-accent/10 text-accent' :
                'bg-gray-100 text-gray-600'
              }`}>
                {order.status}
              </span>
              <p className="text-sm font-black text-gray-900 mt-1">₹{order.total?.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {order.items?.slice(0, 4).map(item => (
              <div key={item.key} className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5">
                <span className="text-base">{item.product.emoji}</span>
                <span className="text-xs font-medium text-gray-700">{item.product.name}</span>
                <span className="text-xs text-gray-400">×{item.qty}</span>
              </div>
            ))}
            {order.items?.length > 4 && (
              <div className="flex items-center bg-gray-50 rounded-lg px-2.5 py-1.5">
                <span className="text-xs text-gray-400">+{order.items.length - 4} more</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-50">
            <p className="text-xs text-gray-500">
              {order.paymentMethod === 'COD' ? '💵 Cash on Delivery' : `✅ Paid · ${order.paymentId?.slice(0, 20)}...`}
            </p>
            <div className="flex gap-2">
              <button className="text-xs text-primary font-semibold hover:underline">Track</button>
              <button className="text-xs text-gray-500 hover:text-gray-700 font-medium">Reorder</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Wishlist({ user }) {
  const { toggleWishlist } = useAuth();
  const { addItem } = useCart();

  const wishedProducts = products.filter(p => user.wishlist?.includes(p.id));

  if (!wishedProducts.length) return (
    <div className="card p-12 text-center">
      <p className="text-4xl mb-3">❤️</p>
      <h3 className="font-bold text-gray-900 mb-2">Your wishlist is empty</h3>
      <p className="text-sm text-gray-500 mb-4">Save your favourite pickles for later</p>
      <Link to="/products" className="btn-primary text-sm inline-flex">Explore Pickles</Link>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {wishedProducts.map(p => (
        <div key={p.id} className="card overflow-hidden">
          <Link to={`/product/${p.id}`}>
            <div className={`h-36 bg-gradient-to-br ${p.gradient} flex items-center justify-center text-6xl`}>
              {p.emoji}
            </div>
          </Link>
          <div className="p-4">
            <Link to={`/product/${p.id}`}>
              <p className="font-bold text-gray-900 text-sm">{p.name}</p>
              <StarDisplay rating={p.rating} size={12} />
              <p className="font-black text-gray-900 mt-1">₹{p.price}</p>
            </Link>
            <div className="flex gap-2 mt-3">
              <Link to={`/product/${p.id}`} className="btn-primary flex-1 text-xs py-2 text-center">
                Add to Cart
              </Link>
              <button
                onClick={() => toggleWishlist(p.id)}
                className="p-2 border border-gray-200 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Addresses({ user, addAddress }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: user.name, phone: '', line1: '', city: '', state: '', pincode: '', type: 'Home' });

  const handleAdd = () => {
    addAddress(form);
    setAdding(false);
    setForm({ name: user.name, phone: '', line1: '', city: '', state: '', pincode: '', type: 'Home' });
  };

  return (
    <div className="space-y-4">
      {user.addresses?.map(a => (
        <div key={a.id} className="card p-4 flex items-start justify-between">
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
              {a.type === 'Home' ? '🏠' : a.type === 'Work' ? '🏢' : '📍'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-bold text-gray-900 text-sm">{a.name}</p>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{a.type}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{a.line1}</p>
              <p className="text-xs text-gray-500">{a.city}, {a.state} – {a.pincode}</p>
              <p className="text-xs text-gray-400 mt-0.5">📱 {a.phone}</p>
            </div>
          </div>
        </div>
      ))}

      {!adding ? (
        <button onClick={() => setAdding(true)} className="card p-4 w-full flex items-center gap-2 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors border-dashed border-2 border-primary/20">
          <Plus size={16} /> Add New Address
        </button>
      ) : (
        <div className="card p-5">
          <h4 className="font-bold text-gray-900 mb-4">Add New Address</h4>
          <div className="space-y-3">
            {[
              { key: 'name',    label: 'Full Name',    placeholder: 'Name' },
              { key: 'phone',   label: 'Phone',        placeholder: '10-digit mobile' },
              { key: 'line1',   label: 'Address',      placeholder: 'Street, Building' },
              { key: 'city',    label: 'City',         placeholder: 'City' },
              { key: 'state',   label: 'State',        placeholder: 'State' },
              { key: 'pincode', label: 'Pincode',      placeholder: '6-digit pincode' },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-semibold text-gray-600 block mb-1">{f.label}</label>
                <input
                  className="input-field py-2 text-sm"
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleAdd} className="btn-primary flex-1 text-sm py-2.5">Save Address</button>
            <button onClick={() => setAdding(false)} className="btn-outline flex-1 text-sm py-2.5">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  const { user, logout, updateUser, addAddress } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';

  if (!user) { navigate('/login'); return null; }

  const tabs = [
    { id: 'profile',   icon: User,    label: 'Profile' },
    { id: 'orders',    icon: Package, label: 'Orders', count: user.orders?.length },
    { id: 'wishlist',  icon: Heart,   label: 'Wishlist', count: user.wishlist?.length },
    { id: 'addresses', icon: MapPin,  label: 'Addresses', count: user.addresses?.length },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="card p-5 sticky top-24">
            {/* User Avatar */}
            <div className="text-center pb-5 border-b border-gray-100 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-300 flex items-center justify-center text-2xl font-black text-primary mx-auto mb-2">
                {user.avatar || user.name.charAt(0)}
              </div>
              <p className="font-bold text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>

            <nav className="space-y-1">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSearchParams({ tab: t.id })}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === t.id
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <t.icon size={16} />
                    {t.label}
                  </span>
                  {t.count > 0 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{t.count}</span>
                  )}
                </button>
              ))}
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all mt-2"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Main */}
        <div className="lg:col-span-3">
          {activeTab === 'profile'   && <ProfileInfo user={user} updateUser={updateUser} />}
          {activeTab === 'orders'    && <><h2 className="text-xl font-black text-gray-900 mb-4">My Orders</h2><OrderHistory user={user} /></>}
          {activeTab === 'wishlist'  && <><h2 className="text-xl font-black text-gray-900 mb-4">My Wishlist</h2><Wishlist user={user} /></>}
          {activeTab === 'addresses' && <><h2 className="text-xl font-black text-gray-900 mb-4">Saved Addresses</h2><Addresses user={user} addAddress={addAddress} /></>}
        </div>
      </div>
    </div>
  );
}
