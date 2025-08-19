import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { IndustryContentApiResponse } from '@/types/industry';

interface UseIndustryContentReturn {
  data: IndustryContentApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useIndustryContent = (locale: string): UseIndustryContentReturn => {
  const {
    data,
    loading,
    error,
  } = useApiRequest<IndustryContentApiResponse>(
    ['industryContent', locale],
    async () => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getIndustryContent(locale);
    },
    {
      enabled: !!locale, // Only run query if locale exists
    }
  );

  return { data, loading, error };
}; 