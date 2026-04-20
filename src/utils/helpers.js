export const formatPrice = (price) => `₹${Number(price * 83).toFixed(0)}`;

export const truncate = (str, n) => str?.length > n ? str.slice(0, n) + '…' : str;

export const calcCartTotal = (items) =>
  items.reduce((acc, item) => acc + item.price * item.quantity, 0);

export const calcTax = (subtotal, rate = 0.08) => subtotal * rate;

export const starArray = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
};
