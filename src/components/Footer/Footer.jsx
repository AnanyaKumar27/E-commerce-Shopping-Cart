import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="logo-mark">🛍️</span>
            <span className="logo-text">UrbanBuy</span>
          </div>
          <p>Your curated destination for premium products across all categories.</p>
          <div className="footer__social">
            <a href="#" aria-label="GitHub"><FiGithub size={18} /></a>
            <a href="#" aria-label="Twitter"><FiTwitter size={18} /></a>
            <a href="#" aria-label="Instagram"><FiInstagram size={18} /></a>
          </div>
        </div>

        <div className="footer__links">
          <div>
            <h5>Shop</h5>
            <Link to="/products">All Products</Link>
            <Link to="/products?category=electronics">Electronics</Link>
            <Link to="/products?category=jewelery">Jewelry</Link>
            <Link to="/products?category=men's clothing">Men's</Link>
            <Link to="/products?category=women's clothing">Women's</Link>
          </div>
          <div>
            <h5>Account</h5>
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/checkout">Checkout</Link>
          </div>
          <div>
            <h5>Info</h5>
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <span>© 2025 ShopIQ. Built with React & FakeStore API.</span>
        </div>
      </div>
    </footer>
  );
}
