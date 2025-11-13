import { useMemo } from 'react';
import { useGetProducts } from './useGetProducts';

const useProducts = () => {
  const { data: products = [], isLoading, error } = useGetProducts();

  const { preferences, features } = useMemo(() => {
    if (!products.length) {
      return { preferences: [], features: [] };
    }

    const allPreferences = new Set();
    const allFeatures = new Set();

    products.forEach((product) => {
      product.preferences?.forEach((preference) => {
        allPreferences.add(preference);
      });

      product.features?.forEach((feature) => {
        allFeatures.add(feature);
      });
    });

    return {
      preferences: Array.from(allPreferences),
      features: Array.from(allFeatures),
    };
  }, [products]);

  return {
    preferences,
    features,
    products,
    isLoading,
    error,
  };
};

export default useProducts;
