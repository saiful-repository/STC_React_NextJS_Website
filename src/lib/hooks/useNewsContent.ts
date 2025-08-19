import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { NewsApiResponse } from '@/types/news';

export const useNewsContent = (locale: string) => {
  const {
    data,
    loading,
    error,
  } = useApiRequest<NewsApiResponse>(
    ['newsContent', locale],
    async () => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getNewsContent(locale);
    },
    {
      enabled: !!locale, // Only run query if locale exists
    }
  );

  return { data, loading, error };
}; 