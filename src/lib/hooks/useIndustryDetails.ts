import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { IndustryDetailsApiResponse } from '@/types/industry-details';

interface UseIndustryDetailsReturn {
  data: IndustryDetailsApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useIndustryDetails = (urlTitle: string, locale: string): UseIndustryDetailsReturn => {
  const {
    data,
    loading,
    error,
  } = useApiRequest<IndustryDetailsApiResponse>(
    ['industryDetails', urlTitle, locale],
    async () => {
      if (!urlTitle) {
        throw new Error('URL title is required');
      }
      return api.getIndustryDetails(urlTitle, locale);
    },
    {
      enabled: !!urlTitle, // Only run query if urlTitle exists
    }
  );

  return { data, loading, error };
}; 