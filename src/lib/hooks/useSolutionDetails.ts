import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { SolutionDetailsApiResponse } from '@/types/solution-details';

export const useSolutionDetails = (urlTitle: string, locale: string) => {
  const {
    data,
    loading,
    error,
    refetch,
    isRefetching,
  } = useApiRequest<SolutionDetailsApiResponse>(
    ['solutionDetails', urlTitle, locale],
    async () => {
      if (!urlTitle) {
        throw new Error('URL title is required');
      }
      return api.getSolutionDetails(urlTitle, locale);
    },
    {
      enabled: !!urlTitle, // Only run query if urlTitle exists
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