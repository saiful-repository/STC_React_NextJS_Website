import { useApiRequest } from './useApiRequest';
import { api } from '@/lib/api-config';
import { HeaderApiResponse } from '@/types/header';

interface UseHeaderContentReturn {
  data: HeaderApiResponse | null;
  loading: boolean;
  error: string | null;
}

export function useHeaderContent(locale: string): UseHeaderContentReturn {
  const {
    data,
    loading,
    error,
  } = useApiRequest<HeaderApiResponse>(
    ['headerContent', locale],
    async () => {
      if (!locale) {
        throw new Error('Locale is required');
      }
      return api.getHeaderContent(locale);
    },
    {
      enabled: !!locale, // Only run query if locale exists
    }
  );

  return { data, loading, error };
} 