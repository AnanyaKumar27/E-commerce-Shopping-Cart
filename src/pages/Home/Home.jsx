import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts } from '../../hooks';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

const HERO_CATEGORIES = [
  { name: "electronics", icon: "⚡", desc: "Gadgets & Devices" },
  { name: "jewelery", icon: "💎", desc: "Fine Accessories" },
  { name: "clothing", icon: "👔", desc: "Fashion" },
  //{ name: "clothing", icon: "👗", desc: "Women's Fashion" },
];

export default function Home() {
  const { products, loading } = useProducts();
  const featured = products.slice(0, 8);
  const topRated = [...products].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)).slice(0, 4);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <motion.div className="hero__content" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="hero__tag">New Collection 2026</span>
            <h1 className="hero__title">
              <em>Everything you need, in one place</em>
            </h1>
            <p className="hero__subtitle">Smart shopping made simple with speed, style, and convenience combined.</p>
            <div className="hero__actions">
              <Link to="/products" className="btn-primary">Shop Now</Link>
              <Link to="/wishlist" className="btn-outline">My Wishlist</Link>
            </div>
          </motion.div>
         
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <Link to="/products" className="section-link">View All →</Link>
        </div>
        <div className="categories-grid">
          {HERO_CATEGORIES.map((cat, i) => (
            <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link to={`/products?category=${encodeURIComponent(cat.name)}`} className="category-card">
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}</span>
                <span className="category-desc">{cat.desc}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <Link to="/products" className="section-link">See All →</Link>
        </div>
        {loading ? (
          <div className="skeleton-grid">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton-card" />)}
          </div>
        ) : (
          <div className="products-grid">
            {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </section>

      {/* Top Rated */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Top Rated</h2>
          <Link to="/products?sort=rating" className="section-link">View More →</Link>
        </div>
        <div className="products-grid products-grid--4">
          {topRated.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner container">
        <div className="promo-banner__inner">
          <h2>Free Shipping on Orders Over $50</h2>
          <p>Shop any of our categories and get free delivery right to your door.</p>
          <Link to="/products" className="btn-primary">Start Shopping</Link>
        </div>
      </section>
    </div>
  );
}
