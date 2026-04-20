import { useState, useEffect, useCallback } from 'react';
import { getProducts, getProduct, getCategories } from '../services/api';

// useDebounce
export const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
};

// useProducts
export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [prodRes, catRes] = await Promise.all([getProducts(), getCategories()]);
      setProducts(prodRes.data);
      setCategories(catRes.data); // 'all' already prepended in api.js
    } catch (e) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  return { products, categories, loading, error, refetch: fetchAll };
};

// useProduct (single)
export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getProduct(id)
      .then(res => setProduct(res.data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { product, loading, error };
};

// useCart (thin wrapper, real state lives in context)
export { useCartContext as useCart } from '../context/CartContext';

// useWishlist
export const useWishlist = (products) => {
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const { wishlist } = useCartContext_internal();

  useEffect(() => {
    setWishlistProducts(products.filter(p => wishlist.includes(p.id)));
  }, [products, wishlist]);

  return wishlistProducts;
};

// internal helper used above
import { useCartContext as useCartContext_internal } from '../context/CartContext';
