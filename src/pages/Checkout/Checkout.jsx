import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiShoppingBag, FiLock } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { formatPrice, calcCartTotal, calcTax } from '../../utils/helpers';
import './Checkout.css';

const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().matches(/^[0-9+\-\s()]{7,15}$/, 'Invalid phone number').required('Phone is required'),
  address: yup.string().min(5, 'Address too short').required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zip: yup.string().matches(/^\d{4,10}$/, 'Invalid ZIP').required('ZIP is required'),
  cardName: yup.string().required('Name on card is required'),
  cardNumber: yup.string().matches(/^\d{16}$/, 'Must be 16 digits').required('Card number is required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format: MM/YY').required('Expiry is required'),
  cvv: yup.string().matches(/^\d{3,4}$/, 'Invalid CVV').required('CVV is required'),
});

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCartContext();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = calcCartTotal(cart);
  const tax = calcTax(subtotal);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  if (cart.length === 0 && !orderPlaced) return (
    <div className="container empty-checkout">
      <h2>No items to checkout</h2>
      <Link to="/products" className="btn-primary">Continue Shopping</Link>
    </div>
  );

  const onSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1500)); // simulate API
    clearCart();
    setOrderPlaced(true);
    setIsSubmitting(false);
  };

  if (orderPlaced) return (
    <div className="container order-success">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }}>
        <div className="success-icon"><FiCheck size={48} /></div>
        <h1>Order Placed!</h1>
        <p>Thank you for your purchase. You'll receive a confirmation email shortly.</p>
        <div className="success-actions">
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/products" className="btn-outline">Continue Shopping</Link>
        </div>
      </motion.div>
    </div>
  );

  const Field = ({ label, name, type = 'text', placeholder }) => (
    <div className="field">
      <label>{label}</label>
      <input type={type} placeholder={placeholder} {...register(name)} className={errors[name] ? 'error' : ''} />
      {errors[name] && <span className="field-error">{errors[name].message}</span>}
    </div>
  );

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-body">
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
            <section className="form-section">
              <h3 className="form-section-title">Shipping Information</h3>
              <div className="field-row">
                <Field label="First Name" name="firstName" placeholder="John" />
                <Field label="Last Name" name="lastName" placeholder="Doe" />
              </div>
              <Field label="Email Address" name="email" type="email" placeholder="john@example.com" />
              <Field label="Phone Number" name="phone" placeholder="+1 234 567 8900" />
              <Field label="Street Address" name="address" placeholder="123 Main Street" />
              <div className="field-row">
                <Field label="City" name="city" placeholder="New York" />
                <Field label="State" name="state" placeholder="NY" />
                <Field label="ZIP Code" name="zip" placeholder="10001" />
              </div>
            </section>

            <section className="form-section">
              <h3 className="form-section-title">
                <FiLock size={16} /> Payment Details
              </h3>
              <Field label="Name on Card" name="cardName" placeholder="John Doe" />
              <Field label="Card Number" name="cardNumber" placeholder="1234567890123456" />
              <div className="field-row">
                <Field label="Expiry (MM/YY)" name="expiry" placeholder="09/27" />
                <Field label="CVV" name="cvv" placeholder="123" />
              </div>
              <div className="secure-note">
                <FiLock size={12} /> Your payment details are encrypted and secure
              </div>
            </section>

            <button type="submit" className="place-order-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <><span className="spinner" /> Processing…</>
              ) : (
                <><FiShoppingBag size={18} /> Place Order — {formatPrice(total)}</>
              )}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3 className="summary-title">Order Summary</h3>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.productId} className="checkout-item">
                  <div className="checkout-item__img">
                    <img src={item.image} alt={item.title} />
                    <span className="checkout-item__qty">{item.quantity}</span>
                  </div>
                  <span className="checkout-item__name">{item.title.slice(0, 40)}…</span>
                  <span className="checkout-item__price">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-totals">
              <div className="total-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="total-row"><span>Shipping</span><span className={shipping === 0 ? 'free-text' : ''}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
              <div className="total-row"><span>Tax (8%)</span><span>{formatPrice(tax)}</span></div>
              <div className="total-row total-final"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
