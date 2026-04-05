import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, User, Heart, Menu, X, ChevronDown, LogOut, Package, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { products } from '../data/products';

export default function Navbar() {
  const { count }              = useCart();
  const { user, logout }       = useAuth();
  const navigate               = useNavigate();
  const location               = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => { setMobileOpen(false); }, [location]);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchResults([]);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (q.length < 2) { setSearchResults([]); return; }
    const results = products.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(q.toLowerCase()) ||
      p.region.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 5);
    setSearchResults(results);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  const navLinks = [
    { label: 'Shop All', to: '/products' },
    { label: 'Mango',    to: '/products?cat=mango' },
    { label: 'Regional', to: '/products?cat=regional' },
    { label: 'Combos',   to: '/products' },
    { label: 'Gifting',  to: '/products' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-accent text-white text-center text-xs py-2 font-medium tracking-wide">
        🚚 Free shipping on orders above ₹499 &nbsp;|&nbsp; 🥒 100% Natural &amp; Preservative-Free &nbsp;|&nbsp; 📦 Pan India Delivery
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <span className="text-2xl">🥒</span>
              <div>
                <span className="text-xl font-black text-gray-900 tracking-tight">Pickle</span>
                <span className="text-xl font-black text-primary tracking-tight">Paradise</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map(l => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(o => !o)}
                  className="p-2 text-gray-600 hover:text-primary transition-colors"
                >
                  <Search size={20} />
                </button>

                {searchOpen && (
                  <div className="absolute right-0 top-full mt-1 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 animate-fade-in z-50">
                    <form onSubmit={handleSearchSubmit}>
                      <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                        <Search size={16} className="text-gray-400" />
                        <input
                          autoFocus
                          type="text"
                          placeholder="Search pickles..."
                          value={searchQuery}
                          onChange={e => handleSearch(e.target.value)}
                          className="flex-1 text-sm outline-none"
                        />
                        {searchQuery && (
                          <button type="button" onClick={() => { setSearchQuery(''); setSearchResults([]); }}>
                            <X size={14} className="text-gray-400" />
                          </button>
                        )}
                      </div>
                    </form>
                    {searchResults.length > 0 && (
                      <div className="mt-2 divide-y divide-gray-50">
                        {searchResults.map(p => (
                          <Link
                            key={p.id}
                            to={`/product/${p.id}`}
                            onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                            className="flex items-center gap-3 py-2 px-1 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <span className="text-2xl">{p.emoji}</span>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                              <p className="text-xs text-gray-400">{p.region} · ₹{p.price}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                    {searchQuery.length >= 2 && searchResults.length === 0 && (
                      <p className="text-sm text-gray-400 text-center py-3">No pickles found 😢</p>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist */}
              {user && (
                <Link to="/profile?tab=wishlist" className="hidden sm:flex p-2 text-gray-600 hover:text-primary transition-colors relative">
                  <Heart size={20} />
                  {user.wishlist?.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                      {user.wishlist.length}
                    </span>
                  )}
                </Link>
              )}

              {/* Cart */}
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary transition-colors">
                <ShoppingCart size={20} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </Link>

              {/* User */}
              {user ? (
                <div ref={userMenuRef} className="relative hidden sm:block">
                  <button
                    onClick={() => setUserMenuOpen(o => !o)}
                    className="flex items-center gap-2 py-1.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                      {user.avatar || user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-20 truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-fade-in z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                      {[
                        { icon: User, label: 'My Profile', to: '/profile' },
                        { icon: Package, label: 'My Orders', to: '/profile?tab=orders' },
                        { icon: Heart, label: 'Wishlist', to: '/profile?tab=wishlist' },
                        { icon: MapPin, label: 'Addresses', to: '/profile?tab=addresses' },
                      ].map(({ icon: Icon, label, to }) => (
                        <Link
                          key={label}
                          to={to}
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Icon size={15} className="text-gray-400" />
                          {label}
                        </Link>
                      ))}
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false); navigate('/'); }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                        >
                          <LogOut size={15} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:flex items-center gap-1.5 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary-600 transition-colors"
                >
                  <User size={15} />
                  Login
                </Link>
              )}

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(o => !o)}
                className="md:hidden p-2 text-gray-600"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(l => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="block py-2.5 text-sm font-medium text-gray-700 hover:text-primary border-b border-gray-50"
                >
                  {l.label}
                </Link>
              ))}
              {!user ? (
                <div className="pt-2 flex gap-2">
                  <Link to="/login" className="flex-1 btn-primary text-center text-sm py-2.5">Login</Link>
                  <Link to="/register" className="flex-1 btn-outline text-center text-sm py-2.5">Register</Link>
                </div>
              ) : (
                <div className="pt-2 space-y-1">
                  <Link to="/profile" className="block py-2 text-sm text-gray-700">My Profile</Link>
                  <Link to="/profile?tab=orders" className="block py-2 text-sm text-gray-700">My Orders</Link>
                  <button onClick={() => { logout(); navigate('/'); }} className="block py-2 text-sm text-red-600 w-full text-left">Sign Out</button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
