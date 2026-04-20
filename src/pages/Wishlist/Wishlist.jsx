import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { useProducts } from '../../hooks';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useCartContext();
  const { products } = useProducts();
  const wishlisted = products.filter(p => wishlist.includes(p.id));

  if (wishlist.length === 0) return (
    <div className="container empty-wish">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="empty-wish__icon"><FiHeart size={56} /></div>
        <h2>Your wishlist is empty</h2>
        <p>Save items you love and come back to them any time.</p>
        <Link to="/products" className="btn-primary">Explore Products</Link>
      </motion.div>
    </div>
  );

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1 className="wishlist-title">My Wishlist</h1>
          <span className="wishlist-count">{wishlisted.length} item{wishlisted.length !== 1 ? 's' : ''}</span>
        </div>
        <AnimatePresence>
          <div className="wishlist-grid">
            {wishlisted.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}
