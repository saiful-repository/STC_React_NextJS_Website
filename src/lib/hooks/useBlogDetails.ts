import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-config';
import { BlogDetailsApiResponse } from '@/types/blog-details';

interface UseBlogDetailsReturn {
  data: BlogDetailsApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useBlogDetails = (urlTitle: string, locale: string): UseBlogDetailsReturn => {
  const {
    data,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['blogDetails', urlTitle, locale],
    queryFn: async (): Promise<BlogDetailsApiResponse> => {
      if (!urlTitle) {
        throw new Error('URL title is required');
      }
      return api.getBlogDetails(urlTitle, locale);
    },
    enabled: !!urlTitle, // Only run query if urlTitle exists
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    retry: 3, // Retry failed requests 3 times
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
  });

  return {
    data: data || null,
    loading,
    error: error ? (error instanceof Error ? error.message : 'Failed to fetch blog details') : null,
  };
}; 