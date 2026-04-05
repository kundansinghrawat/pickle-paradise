import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Leaf, Truck, Award, ChevronLeft, ChevronRight, Star, Users, Package } from 'lucide-react';
import { products, categories, getFeaturedProducts, homepageReviews } from '../data/products';
import ProductCard from '../components/ProductCard';
import { StarDisplay } from '../components/StarRating';
import { useCart } from '../context/CartContext';

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  const { addItem } = useCart();
  const featured = products[0];
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-accent-50 overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full" />
      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-5">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Pan India Delivery · Since 2018
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-5">
              India's Finest
              <span className="block text-primary">Handcrafted</span>
              <span className="block">Pickles.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-md mb-8 leading-relaxed">
              From the mustard-oil mangoes of Delhi to the fiery Gongura of Andhra — every jar tells a story of authentic Indian tradition.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary flex items-center gap-2 text-base">
                Shop All Pickles <ArrowRight size={18} />
              </Link>
              <Link to="/products?cat=regional" className="btn-outline text-base">
                Regional Specials
              </Link>
            </div>
            {/* Mini trust */}
            <div className="flex items-center gap-6 mt-8 pt-6 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">50K+</p>
                <p className="text-xs text-gray-500">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">16+</p>
                <p className="text-xs text-gray-500">Varieties</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">4.8★</p>
                <p className="text-xs text-gray-500">Avg. Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Product Visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-300 rounded-3xl rotate-6 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-200 rounded-3xl flex items-center justify-center">
                <span className="text-9xl lg:text-[10rem] select-none">🥭</span>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2">
                <span className="text-amber-400 text-lg">⭐</span>
                <div>
                  <p className="text-xs font-bold text-gray-900">Bestseller</p>
                  <p className="text-xs text-gray-400">2847 reviews</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-2.5">
                <p className="text-sm font-bold text-gray-900">Aam ka Achaar</p>
                <p className="text-primary font-black">₹199</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Categories ───────────────────────────────────────────────────────────────
function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-primary font-semibold text-sm mb-1">Explore by Type</p>
          <h2 className="text-3xl font-black text-gray-900">Shop by Category</h2>
        </div>
        <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
          View All <ArrowRight size={15} />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/products?cat=${cat.id}`}
            className="group card p-4 text-center hover:border-primary/20 transition-all"
          >
            <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform`}>
              {cat.emoji}
            </div>
            <p className="text-sm font-bold text-gray-900">{cat.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{cat.count} products</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── Featured Products ─────────────────────────────────────────────────────
function FeaturedProducts() {
  const featured = getFeaturedProducts();
  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary font-semibold text-sm mb-1">Editor's Picks</p>
            <h2 className="text-3xl font-black text-gray-900">Featured Pickles</h2>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
            View All <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="mt-8 text-center">
          <Link to="/products" className="btn-outline inline-flex items-center gap-2">
            Browse All 16+ Varieties <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Why Us ───────────────────────────────────────────────────────────────
function WhyUs() {
  const reasons = [
    { icon: Leaf,       title: 'Pure Ingredients',      desc: 'Zero artificial additives, colors, or preservatives. What you see is what you get.',       color: 'text-green-600 bg-green-50' },
    { icon: ShieldCheck,title: 'FSSAI Certified',        desc: 'All our products are licensed and certified. Safe, hygienic, and production-verified.',      color: 'text-blue-600 bg-blue-50' },
    { icon: Truck,      title: 'Pan India Delivery',     desc: 'We deliver to all 28 states and 8 UTs. Your pickle reaches you in 3-5 business days.',       color: 'text-orange-600 bg-orange-50' },
    { icon: Award,      title: 'Heritage Recipes',       desc: 'Every recipe is sourced from master achaar makers with generations of expertise.',           color: 'text-purple-600 bg-purple-50' },
    { icon: Users,      title: '50,000+ Customers',      desc: 'India\'s fastest-growing artisan pickle brand with a 4.8-star average rating.',             color: 'text-teal-600 bg-teal-50' },
    { icon: Package,    title: 'Secure Packaging',       desc: 'Leak-proof glass jars with tamper-evident seals. Arrives intact, every time.',              color: 'text-red-600 bg-red-50' },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-10">
        <p className="text-primary font-semibold text-sm mb-1">Why 50,000+ families choose us</p>
        <h2 className="text-3xl font-black text-gray-900">The Pickle Paradise Promise</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {reasons.map(r => (
          <div key={r.title} className="card p-6 flex gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${r.color}`}>
              <r.icon size={22} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">{r.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Brand Story ───────────────────────────────────────────────────────────
function BrandStory() {
  return (
    <section className="bg-accent text-white py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent-200 font-semibold text-sm mb-3">Our Story</p>
            <h2 className="text-3xl font-black mb-5 leading-tight">
              Born in the Lanes of<br />Old Delhi
            </h2>
            <p className="text-accent-100 leading-relaxed mb-4">
              Pickle Paradise started in 2018 in the spice-scented bylanes of Khari Baoli, Chandni Chowk — Asia's largest spice market. Our founder Arjun Kapoor grew up watching his dadi meticulously prepare achaar each summer, selecting the finest mangoes from UP and the purest mustard oil.
            </p>
            <p className="text-accent-100 leading-relaxed mb-6">
              We realized that authentic achaar was disappearing from kitchens — replaced by factory-made substitutes loaded with preservatives. Pickle Paradise was founded to preserve these traditions, working with master achaar makers from across India to bring you genuine, handcrafted pickles.
            </p>
            <Link to="/products" className="inline-flex items-center gap-2 bg-white text-accent font-bold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">
              Explore Our Range <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { emoji: '🌾', label: 'Farm Sourced', desc: 'Direct from partner farms' },
              { emoji: '👴', label: 'Heritage Recipes', desc: '3rd generation masters' },
              { emoji: '🏺', label: 'Hand Crafted', desc: 'Small batch quality' },
              { emoji: '📦', label: 'Delivered Fresh', desc: 'Pan India in 3-5 days' },
            ].map(i => (
              <div key={i.label} className="bg-white/10 rounded-2xl p-5 text-center backdrop-blur-sm">
                <span className="text-4xl">{i.emoji}</span>
                <p className="font-bold mt-2">{i.label}</p>
                <p className="text-xs text-accent-200 mt-0.5">{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews Carousel ──────────────────────────────────────────────────────
function ReviewsCarousel() {
  const [current, setCurrent] = useState(0);
  const reviews = homepageReviews;
  const prev = () => setCurrent(c => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent(c => (c + 1) % reviews.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  const visible = [
    reviews[current % reviews.length],
    reviews[(current + 1) % reviews.length],
    reviews[(current + 2) % reviews.length],
  ];

  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary font-semibold text-sm mb-1">What Customers Say</p>
            <h2 className="text-3xl font-black text-gray-900">Real Reviews from Real Pickle Lovers</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((r, i) => (
            <div key={`${r.id}-${i}`} className="card p-6 animate-fade-in">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-xl font-bold text-primary">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.city} · {r.date}</p>
                </div>
                <div className="ml-auto">
                  <StarDisplay rating={r.rating} size={13} />
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-3">"{r.comment}"</p>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full font-medium">
                  ✓ Purchased: {r.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === current ? 'w-6 bg-primary' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ───────────────────────────────────────────────────────────
function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email) { setSent(true); setEmail(''); }
  };
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="bg-gradient-to-br from-primary-50 to-orange-50 rounded-3xl px-8 py-12 text-center">
        <p className="text-4xl mb-4">📬</p>
        <h2 className="text-2xl font-black text-gray-900 mb-2">Get ₹50 Off Your First Order</h2>
        <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm">
          Subscribe to get exclusive deals, new launch alerts, and achaar recipes straight to your inbox.
        </p>
        {sent ? (
          <div className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold">
            🎉 You're subscribed! Use code <strong>WELCOME50</strong> for ₹50 off
          </div>
        ) : (
          <form onSubmit={submit} className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary flex-shrink-0">Subscribe</button>
          </form>
        )}
        <p className="text-xs text-gray-400 mt-3">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <WhyUs />
      <BrandStory />
      <ReviewsCarousel />
      <Newsletter />
    </>
  );
}
