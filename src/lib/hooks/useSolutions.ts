import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { SolutionsApiResponse } from '@/types/solutions';

export const useSolutions = (locale: string) => {
  const [data, setData] = useState<SolutionsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSolutions = async () => {
      try {
        setLoading(true);
        setError(null);
        const solutionsData = await api.getSolutions(locale);
        setData(solutionsData);
      } catch (err) {
        console.error('Error fetching solutions data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch solutions data');
      } finally {
        setLoading(false);
      }
    };

    fetchSolutions();
  }, [locale]);

  return { data, loading, error };
}; 