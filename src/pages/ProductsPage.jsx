import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { products, categories, regions, spiceLevels } from '../data/products';
import ProductCard from '../components/ProductCard';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'rating',   label: 'Top Rated' },
  { value: 'price_asc',label: 'Price: Low to High' },
  { value: 'price_desc',label: 'Price: High to Low' },
  { value: 'newest',   label: 'Newest First' },
  { value: 'reviews',  label: 'Most Reviewed' },
];

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full font-semibold text-gray-900 text-sm mb-3"
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && children}
    </div>
  );
}

function FilterSidebar({ filters, setFilters, onClose }) {
  const toggle = (key, val) => {
    setFilters(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val],
    }));
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-gray-900">Filters</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setFilters({ categories: [], regions: [], spice: [], price: [0, 500] })}
            className="text-xs text-primary font-semibold hover:underline"
          >
            Clear All
          </button>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 text-gray-400">
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <FilterSection title="Category">
        <div className="space-y-2">
          {categories.map(c => (
            <label key={c.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(c.id)}
                onChange={() => toggle('categories', c.id)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900 flex items-center gap-1.5">
                {c.emoji} {c.label}
                <span className="text-xs text-gray-400">({c.count})</span>
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="space-y-3">
          <input
            type="range" min={0} max={500} step={10}
            value={filters.price[1]}
            onChange={e => setFilters(f => ({ ...f, price: [0, +e.target.value] }))}
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>₹0</span>
            <span className="font-semibold text-gray-900">Up to ₹{filters.price[1]}</span>
            <span>₹500</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Spice Level">
        <div className="space-y-2">
          {spiceLevels.map(s => (
            <label key={s} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.spice.includes(s)}
                onChange={() => toggle('spice', s)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className={`text-sm ${
                s === 'Extra Hot' ? 'text-red-600' :
                s === 'Hot'      ? 'text-orange-600' :
                s === 'Medium'   ? 'text-yellow-700' :
                'text-green-700'
              }`}>
                🌶️ {s}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Region">
        <div className="space-y-2">
          {regions.map(r => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.regions.includes(r)}
                onChange={() => toggle('regions', r)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">{r}</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort]           = useState(searchParams.get('sort') || 'featured');
  const [search, setSearch]       = useState(searchParams.get('search') || '');
  const [mobileFilter, setMobileFilter] = useState(false);
  const [filters, setFilters]     = useState({
    categories: searchParams.get('cat') ? [searchParams.get('cat')] : [],
    regions:    [],
    spice:      [],
    price:      [0, 500],
  });

  // Sync cat param
  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat && !filters.categories.includes(cat)) {
      setFilters(f => ({ ...f, categories: [cat] }));
    }
    const s = searchParams.get('search');
    if (s) setSearch(s);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (filters.categories.length) result = result.filter(p => filters.categories.includes(p.category));
    if (filters.regions.length)    result = result.filter(p => filters.regions.includes(p.region));
    if (filters.spice.length)      result = result.filter(p => filters.spice.includes(p.spiceLevel));
    result = result.filter(p => p.price <= filters.price[1]);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    // Sort
    switch (sort) {
      case 'rating':    result.sort((a, b) => b.rating - a.rating); break;
      case 'price_asc': result.sort((a, b) => a.price - b.price); break;
      case 'price_desc':result.sort((a, b) => b.price - a.price); break;
      case 'reviews':   result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      default: break;
    }
    return result;
  }, [filters, sort, search]);

  const activeCount = filters.categories.length + filters.regions.length + filters.spice.length + (filters.price[1] < 500 ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">
          {searchParams.get('cat')
            ? `${categories.find(c => c.id === searchParams.get('cat'))?.label || 'Category'} Pickles`
            : 'All Pickles'
          }
        </h1>
        <p className="text-sm text-gray-500 mt-1">{filtered.length} products found</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - desktop */}
        <aside className="hidden lg:block w-60 flex-shrink-0">
          <div className="sticky top-24 card p-5">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {/* Search */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 flex-1 max-w-xs">
              <Search size={15} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search pickles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="text-sm outline-none flex-1"
              />
              {search && <button onClick={() => setSearch('')}><X size={13} className="text-gray-400" /></button>}
            </div>

            {/* Mobile filter */}
            <button
              onClick={() => setMobileFilter(true)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium"
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeCount > 0 && (
                <span className="bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{activeCount}</span>
              )}
            </button>

            {/* Sort */}
            <div className="ml-auto flex items-center gap-2">
              <span className="text-sm text-gray-500 hidden sm:inline">Sort:</span>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none bg-white cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active filters */}
          {activeCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.categories.map(c => (
                <span key={c} className="flex items-center gap-1 text-xs bg-primary/10 text-primary font-medium px-3 py-1 rounded-full">
                  {categories.find(x => x.id === c)?.label}
                  <button onClick={() => setFilters(f => ({ ...f, categories: f.categories.filter(x => x !== c) }))}>
                    <X size={12} />
                  </button>
                </span>
              ))}
              {filters.spice.map(s => (
                <span key={s} className="flex items-center gap-1 text-xs bg-orange-50 text-orange-700 font-medium px-3 py-1 rounded-full">
                  🌶️ {s}
                  <button onClick={() => setFilters(f => ({ ...f, spice: f.spice.filter(x => x !== s) }))}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🥒</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No pickles found</h3>
              <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search term</p>
              <button
                onClick={() => { setFilters({ categories: [], regions: [], spice: [], price: [0, 500] }); setSearch(''); }}
                className="btn-outline"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilter(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto p-5 animate-slide-up">
            <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileFilter(false)} />
            <button onClick={() => setMobileFilter(false)} className="btn-primary w-full mt-4">
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
