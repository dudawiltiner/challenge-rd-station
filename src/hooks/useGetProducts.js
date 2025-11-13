import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../services/product.service';

export function useGetProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts(),
    refetchOnWindowFocus: false,
    retry: 2,
  });

  return {
    data,
    isLoading,
    error,
  };
}
