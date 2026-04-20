import { createContext, useContext, useReducer, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.productId === action.payload.id);
      let newCart;
      if (existing) {
        newCart = state.cart.map(i =>
          i.productId === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        newCart = [...state.cart, { productId: action.payload.id, title: action.payload.title, price: action.payload.price, image: action.payload.image, quantity: 1 }];
      }
      return { ...state, cart: newCart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.productId !== action.payload) };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity < 1) {
        return { ...state, cart: state.cart.filter(i => i.productId !== action.payload.productId) };
      }
      return {
        ...state,
        cart: state.cart.map(i =>
          i.productId === action.payload.productId ? { ...i, quantity: action.payload.quantity } : i
        )
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: exists ? state.wishlist.filter(id => id !== action.payload) : [...state.wishlist, action.payload]
      };
    }
    case 'LOAD_STORAGE':
      return action.payload;
    default:
      return state;
  }
};

const initialState = { cart: [], wishlist: [] };

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    try {
      const saved = localStorage.getItem('shopState');
      return saved ? JSON.parse(saved) : initialState;
    } catch { return initialState; }
  });

  useEffect(() => {
    localStorage.setItem('shopState', JSON.stringify(state));
  }, [state]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast.success(`"${product.title.slice(0, 30)}..." added to cart!`);
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    toast.info('Item removed from cart');
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleWishlist = (productId) => {
    const isWishlisted = state.wishlist.includes(productId);
    dispatch({ type: 'TOGGLE_WISHLIST', payload: productId });
    toast(isWishlisted ? 'Removed from wishlist' : '❤️ Added to wishlist!');
  };

  const cartCount = state.cart.reduce((a, i) => a + i.quantity, 0);
  const isInWishlist = (id) => state.wishlist.includes(id);
  const isInCart = (id) => state.cart.some(i => i.productId === id);

  return (
    <CartContext.Provider value={{ ...state, addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist, cartCount, isInWishlist, isInCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
};
