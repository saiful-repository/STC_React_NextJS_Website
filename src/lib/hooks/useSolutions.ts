import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { SolutionsApiResponse } from '@/types/solutions';

export const useSolutions = (locale: string) => {
  const {
    data,
    loading,
    error,
    refetch,
    isRefetching,
  } = useApiRequest<SolutionsApiResponse>(
    ['solutions', locale],
    async () => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getSolutions(locale);
    },
    {
      enabled: !!locale, // Only run query if locale exists
    }
  );

  return {
    data,
    loading,
    error,
    refetch,
    isRefetching,
  };
}; 