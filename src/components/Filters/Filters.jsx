import './Filters.css';

const CATEGORY_GROUPS = {
  all: "All",
  beauty: "Beauty",
  fashion: "Fashion",
  electronics: "Electronics",
  home: "Home",
  accessories: "Accessories",
  vehicles: "Vehicles"
};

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

  if ([
    "sports-accessories"
  ].includes(cat)) return "accessories";

  if ([
    "motorcycle","vehicle"
  ].includes(cat)) return "vehicles";

  return "other";
};

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under $100', value: '0-100' },
  
];

const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
];

export default function Filters({ categories, activeCategory, setActiveCategory, priceRange, setPriceRange, sortBy, setSortBy }) {
  const uniqueCategories = ["all", ...new Set(categories.map(mapCategory))];

  return (
    <aside className="filters">
      <div className="filter-section">
        <h4 className="filter-title">Categories</h4>
        <ul className="filter-list">
          {uniqueCategories.map((cat, i) => (
            <li key={`cat-${i}`}>
              <button
                className={`filter-item ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {CATEGORY_GROUPS[cat] || cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Price Range</h4>
        <ul className="filter-list">
          {PRICE_RANGES.map(r => (
            <li key={r.value}>
              <button
                className={`filter-item ${priceRange === r.value ? 'active' : ''}`}
                onClick={() => setPriceRange(r.value)}
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Sort By</h4>
        <ul className="filter-list">
          {SORT_OPTIONS.map(s => (
            <li key={s.value}>
              <button
                className={`filter-item ${sortBy === s.value ? 'active' : ''}`}
                onClick={() => setSortBy(s.value)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
