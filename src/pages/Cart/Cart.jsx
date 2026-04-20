import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiArrowRight, FiTrash2 } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import CartItem from '../../components/CartItem/CartItem';
import { formatPrice, calcCartTotal, calcTax } from '../../utils/helpers';
import './Cart.css';

export default function Cart() {
  const { cart, clearCart } = useCartContext();
  const subtotal = calcCartTotal(cart);
  const tax = calcTax(subtotal);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  if (cart.length === 0) return (
    <div className="container empty-cart">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="empty-cart__icon"><FiShoppingCart size={56} /></div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </motion.div>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="cart-title">Shopping Cart</h1>
          <button className="clear-cart-btn" onClick={clearCart}>
            <FiTrash2 size={14} /> Clear All
          </button>
        </div>

        <div className="cart-body">
          {/* Items */}
          <div className="cart-items">
            <AnimatePresence>
              {cart.map(item => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <CartItem item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({cart.reduce((a, i) => a + i.quantity, 0)} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'free-text' : ''}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="free-ship-hint">Add {formatPrice(50 - subtotal)} more for free shipping</p>
              )}
              <div className="summary-row">
                <span>Estimated Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout <FiArrowRight size={16} />
            </Link>
            <Link to="/products" className="continue-btn">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
