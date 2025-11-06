import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-config';
import { NewsLatestApiResponse } from '@/types/news';

interface UseLatestNewsReturn {
  data: NewsLatestApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useLatestNews = (locale: string): UseLatestNewsReturn => {
  const {
    data,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['latestNews', locale],
    queryFn: async (): Promise<NewsLatestApiResponse> => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getLatestNews(locale);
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
    error: error ? (error instanceof Error ? error.message : 'Failed to fetch latest news') : null,
  };
};

