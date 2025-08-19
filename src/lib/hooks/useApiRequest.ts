import { useQuery, UseQueryOptions } from '@tanstack/react-query';

interface UseApiRequestOptions<T> extends Omit<UseQueryOptions<T, Error, T>, 'queryKey' | 'queryFn'> {
  enabled?: boolean;
}

export const useApiRequest = <T>(
  queryKey: string[],
  queryFn: () => Promise<T>,
  options: UseApiRequestOptions<T> = {}
) => {
  const {
    data,
    isLoading: loading,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey,
    queryFn,
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    retry: 3, // Retry failed requests 3 times
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
    refetchOnWindowFocus: false, // Don't refetch on window focus
    refetchOnReconnect: true, // Refetch on reconnect
    ...options,
  });

  return {
    data: data || null,
    loading,
    error: error ? (error instanceof Error ? error.message : 'An error occurred') : null,
    refetch,
    isRefetching,
  };
};
