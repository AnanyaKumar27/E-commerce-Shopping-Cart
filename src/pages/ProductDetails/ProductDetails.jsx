import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHeart, FiShoppingCart, FiStar, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { FaHeart, FaStar } from 'react-icons/fa';
import { useProduct } from '../../hooks';
import { useCartContext } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCartContext();

  if (loading) return (
    <div className="container pd-skeleton">
      <div className="pd-skeleton__img" />
      <div className="pd-skeleton__info">
        {[200, 300, 150, 100, 180].map((w, i) => (
          <div key={i} className="pd-skeleton__line" style={{ width: w }} />
        ))}
      </div>
    </div>
  );

  if (error || !product) return (
    <div className="container error-state">
      <h2>Product not found</h2>
      <button className="btn-primary" onClick={() => navigate('/products')}>Back to Products</button>
    </div>
  );

  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const stars = Math.round(product.rating?.rate || 0);

  return (
    <div className="pd-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span className="breadcrumb__current">{product.category}</span>
        </nav>

        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft size={16} /> Back
        </button>

        <div className="pd-content">
          {/* Image */}
          <motion.div className="pd-image-wrap" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="pd-image-box">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="pd-image-actions">
              <button
                className={`wishlist-lg-btn ${wishlisted ? 'wishlisted' : ''}`}
                onClick={() => toggleWishlist(product.id)}
              >
                {wishlisted ? <FaHeart size={18} /> : <FiHeart size={18} />}
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div className="pd-info" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <span className="pd-category">{product.category}</span>
            <h1 className="pd-title">{product.title}</h1>

            <div className="pd-rating">
              <div className="pd-stars">
                {Array.from({ length: 5 }).map((_, i) =>
                  i < stars
                    ? <FaStar key={i} size={16} color="var(--accent)" />
                    : <FiStar key={i} size={16} color="var(--border)" />
                )}
              </div>
              <span className="pd-rating-val">{product.rating?.rate}</span>
              <span className="pd-rating-count">({product.rating?.count} reviews)</span>
            </div>

            <div className="pd-price">{formatPrice(product.price)}</div>

            <div className="pd-divider" />

            <p className="pd-description">{product.description}</p>

            <div className="pd-divider" />

            <div className="pd-cta">
              <button
                className={`pd-add-cart ${inCart ? 'in-cart' : ''}`}
                onClick={() => addToCart(product)}
              >
                <FiShoppingCart size={18} />
                {inCart ? 'Added to Cart' : 'Add to Cart'}
              </button>
              {inCart && (
                <Link to="/cart" className="pd-view-cart">View Cart →</Link>
              )}
            </div>

            {/* Trust badges */}
            <div className="pd-badges">
              <div className="pd-badge">
                <FiTruck size={18} />
                <span>Free Shipping</span>
              </div>
              <div className="pd-badge">
                <FiShield size={18} />
                <span>Secure Payment</span>
              </div>
              <div className="pd-badge">
                <FiRefreshCw size={18} />
                <span>Easy Returns</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
