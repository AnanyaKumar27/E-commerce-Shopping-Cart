import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const { cartCount, wishlist } = useCartContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
    { to: '/wishlist', label: 'Wishlist' },
  ];

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="logo-mark">🛍️</span>
          <span className="logo-text" style={{ color: "black" }}>
            UrbanBuy
          </span>
        </Link>

        <nav className="navbar__links">
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button className="icon-btn" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
            <FiSearch size={20} />
          </button>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <FiHeart size={20} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <FiShoppingCart size={20} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <button className="icon-btn menu-toggle" onClick={() => setMenuOpen(s => !s)}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className="search-bar-overlay" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <form onSubmit={handleSearch} className="search-bar-form container">
              <FiSearch size={20} />
              <input autoFocus value={searchVal} onChange={e => setSearchVal(e.target.value)} placeholder="Search products…" />
              <button type="submit" className="search-submit-btn">Search</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween' }}>
            <button className="mobile-menu__close" onClick={() => setMenuOpen(false)}><FiX size={24} /></button>
            {navLinks.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/cart" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Cart {cartCount > 0 && `(${cartCount})`}</NavLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
