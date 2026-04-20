import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { FaHeart, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useCartContext } from '../../context/CartContext';
import { formatPrice, truncate } from '../../utils/helpers';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCartContext();
  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const stars = Math.round(product.rating?.rate || 0);

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <div className="product-card__image-wrap">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-card__img" loading="lazy" />
        </Link>
        <button className={`wishlist-btn ${wishlisted ? 'wishlisted' : ''}`} onClick={() => toggleWishlist(product.id)}>
          {wishlisted ? <FaHeart size={15} /> : <FiHeart size={15} />}
        </button>
        <span className="product-card__category">{product.category}</span>
      </div>

      <div className="product-card__body">
        <Link to={`/products/${product.id}`}>
          <h3 className="product-card__title">{truncate(product.title, 50)}</h3>
        </Link>

        <div className="product-card__rating">
          {Array.from({ length: 5 }).map((_, i) =>
            i < stars
              ? <FaStar key={i} size={12} className="star filled" />
              : <FiStar key={i} size={12} className="star" />
          )}
          <span className="rating-count">({product.rating?.count})</span>
        </div>

        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <button
            className={`add-cart-btn ${inCart ? 'in-cart' : ''}`}
            onClick={() => addToCart(product)}
          >
            <FiShoppingCart size={14} />
            {inCart ? 'In Cart' : 'Add'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
