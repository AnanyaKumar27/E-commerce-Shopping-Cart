import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts, useDebounce } from '../../hooks';
import ProductCard from '../../components/ProductCard/ProductCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import './Products.css';

/* ✅ ADDED: category mapping */
const mapCategory = (cat) => {
  if (["beauty", "fragrances", "skin-care"].includes(cat)) return "beauty";
  
  if ([
    "mens-shirts","mens-shoes","mens-watches",
    "womens-dresses","womens-shoes","womens-watches",
    "womens-bags","womens-jewellery","tops","sunglasses"
  ].includes(cat)) return "fashion";

  if ([
    "smartphones","laptops","tablets","mobile-accessories"
  ].includes(cat)) return "electronics";

  if ([
    "furniture","home-decoration","kitchen-accessories","groceries"
  ].includes(cat)) return "home";

  if (["sports-accessories"].includes(cat)) return "accessories";

  if (["motorcycle","vehicle"].includes(cat)) return "vehicles";

  return "other";
};

/* ✅ ADDED: clean labels */
const CATEGORY_LABELS = {
  all: "All",
  beauty: "Beauty",
  fashion: "Fashion",
  electronics: "Electronics",
  home: "Home",
  accessories: "Accessories",
  vehicles: "Vehicles"
};

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under ₹8,000', value: '0-100' },
  { label: '₹8k – ₹40k', value: '100-500' },
  { label: '₹40k – ₹80k', value: '500-1000' },
  { label: '₹80k+', value: '1000+' },
];

const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
];

const filterByPrice = (products, range) => {
  if (range === 'all') return products;
  if (range === '0-100') return products.filter(p => p.price <= 100);
  if (range === '100-500') return products.filter(p => p.price > 100 && p.price <= 500);
  if (range === '500-1000') return products.filter(p => p.price > 500 && p.price <= 1000);
  if (range === '1000+') return products.filter(p => p.price > 1000);
  return products;
};

const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
  return sorted;
};

export default function Products() {
  const { products, categories, loading, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');

  const debouncedSearch = useDebounce(search, 350);

  useEffect(() => {
    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (activeCategory !== 'all') params.category = activeCategory;
    if (sortBy !== 'default') params.sort = sortBy;
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, activeCategory, sortBy]);

  const filtered = useMemo(() => {
    let result = products;

    /* ✅ FIXED: category filtering */
    if (activeCategory !== 'all') {
      result = result.filter(p => mapCategory(p.category) === activeCategory);
    }

    if (debouncedSearch) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    result = filterByPrice(result, priceRange);
    result = sortProducts(result, sortBy);
    return result;
  }, [products, activeCategory, debouncedSearch, priceRange, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setPriceRange('all');
    setSortBy('default');
  };

  const hasActiveFilters = search || activeCategory !== 'all' || priceRange !== 'all' || sortBy !== 'default';

  if (error) return (
    <div className="error-state container">
      <h2>⚠️ Failed to load products</h2>
      <p>{error}</p>
      <button className="btn-primary" onClick={refetch}>Try Again</button>
    </div>
  );

  return (
    <div className="products-page">

      <div className="products-header">
        <div className="container products-header__inner">
          <div>
            <h1 className="products-page__title">All Products</h1>
            <p className="products-page__count">
              {loading ? 'Loading…' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      {/* ✅ FIXED: category UI */}
      <div className="filter-bar-wrap">
        <div className="container filter-bar">
          <div className="filter-bar__section">
            <span className="filter-bar__label">Category</span>
            <div className="filter-chips">
              {["all", ...new Set(categories.map(mapCategory))].map((cat, i) => (
                <button
                  key={`cat-${i}`}
                  className={`chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {CATEGORY_LABELS[cat] || cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-bar__row">
            <div className="filter-bar__section filter-bar__section--inline">
              <span className="filter-bar__label">Price</span>
              <div className="filter-chips">
                {PRICE_RANGES.map(r => (
                  <button
                    key={r.value}
                    className={`chip ${priceRange === r.value ? 'active' : ''}`}
                    onClick={() => setPriceRange(r.value)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-bar__section filter-bar__section--inline">
              <span className="filter-bar__label">Sort</span>
              <div className="filter-chips">
                {SORT_OPTIONS.map(s => (
                  <button
                    key={s.value}
                    className={`chip ${sortBy === s.value ? 'active' : ''}`}
                    onClick={() => setSortBy(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button className="reset-all-btn" onClick={resetFilters}>✕ Reset</button>
            )}
          </div>
        </div>
      </div>

      <div className="container products-grid-wrap">
        {loading ? (
          <div className="prod-skeleton-grid">
            {Array.from({ length: 12 }).map((_, i) => <div key={i} className="skeleton-card" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <span>🔍</span>
            <h3>No products found</h3>
            <button className="btn-primary" onClick={resetFilters}>Clear Filters</button>
          </div>
        ) : (
          <motion.div className="prod-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </motion.div>
        )}
      </div>
    </div>
  );
}