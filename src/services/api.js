import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';

const api = axios.create({ baseURL: BASE_URL });

// DummyJSON returns { products: [], total, skip, limit }
export const getProducts = async () => {
  const res = await api.get('/products?limit=100&select=id,title,price,description,category,thumbnail,rating,stock');
  // Normalize to match our data model: image -> thumbnail, rating -> { rate, count }
  res.data = res.data.products.map(normalizeProduct);
  return res;
};

export const getProduct = async (id) => {
  const res = await api.get(`/products/${id}`);
  res.data = normalizeProduct(res.data);
  return res;
};

export const getCategories = async () => {
  const res = await api.get('/products/categories');
  // DummyJSON returns array of { slug, name, url }
  res.data = ['all', ...res.data.map(c => c.slug)];
  return res;
};

export const getProductsByCategory = (category) => api.get(`/products/category/${category}`);

function normalizeProduct(p) {
  return {
    ...p,
    image: p.thumbnail || p.images?.[0] || '',
    rating: {
      rate: p.rating ?? 0,
      count: p.stock ?? 0,
    },
  };
}

export default api;
