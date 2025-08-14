import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-config';
import { BlogLatestApiResponse } from '@/types/blog';

interface UseLatestBlogsReturn {
  data: BlogLatestApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useLatestBlogs = (locale: string): UseLatestBlogsReturn => {
  const {
    data,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['latestBlogs', locale],
    queryFn: async (): Promise<BlogLatestApiResponse> => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getLatestBlogs(locale);
    },
    enabled: !!locale, // Only run query if locale exists
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    retry: 3, // Retry failed requests 3 times
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
  });

  return {
    data: data || null,
    loading,
    error: error ? (error instanceof Error ? error.message : 'Failed to fetch latest blogs') : null,
  };
}; 