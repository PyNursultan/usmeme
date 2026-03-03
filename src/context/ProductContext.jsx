import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

export const ProductContext = createContext({
  products: [],
  loading: false,
  error: '',
  fetchProducts: () => {},
});

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://dummyjson.com/products?limit=100');

      if (!response.ok) {
        throw new Error('Failed to fetch products from API.');
      }

      const data = await response.json();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : 'An error occurred while loading products.';

      setError(message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const contextValue = useMemo(
    () => ({
      products,
      loading,
      error,
      fetchProducts,
    }),
    [products, loading, error, fetchProducts]
  );

  return <ProductContext.Provider value={contextValue}>{children}</ProductContext.Provider>;
}
