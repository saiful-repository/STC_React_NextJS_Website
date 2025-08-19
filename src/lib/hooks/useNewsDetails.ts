import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { NewsDetailsApiResponse } from '@/types/news-details';

interface UseNewsDetailsReturn {
  data: NewsDetailsApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useNewsDetails = (urlTitle: string, locale: string): UseNewsDetailsReturn => {
  const {
    data,
    loading,
    error,
  } = useApiRequest<NewsDetailsApiResponse>(
    ['newsDetails', urlTitle, locale],
    async () => {
      if (!urlTitle) {
        throw new Error('URL title is required');
      }
      return api.getNewsDetails(urlTitle, locale);
    },
    {
      enabled: !!urlTitle, // Only run query if urlTitle exists
    }
  );

  return { data, loading, error };
}; 