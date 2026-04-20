import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCartContext();

  return (
    <div className="cart-item">
      <div className="cart-item__img-wrap">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item__info">
        <p className="cart-item__title">{item.title}</p>
        <p className="cart-item__unit-price">{formatPrice(item.price)} each</p>
      </div>
      <div className="cart-item__controls">
        <div className="qty-control">
          <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} disabled={item.quantity <= 1}>
            <FiMinus size={14} />
          </button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
            <FiPlus size={14} />
          </button>
        </div>
        <p className="cart-item__total">{formatPrice(item.price * item.quantity)}</p>
        <button className="remove-btn" onClick={() => removeFromCart(item.productId)}>
          <FiTrash2 size={15} />
        </button>
      </div>
    </div>
  );
}
