import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { FreshGraduatesApiResponse } from '@/types/fresh-graduates';

export const useFreshGraduatesContent = (locale: string) => {
  const [data, setData] = useState<FreshGraduatesApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFreshGraduatesContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const freshGraduatesData = await api.getFreshGraduatesContent(locale);
        setData(freshGraduatesData);
      } catch (err) {
        console.error('Error fetching fresh graduates content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch fresh graduates content data');
      } finally {
        setLoading(false);
      }
    };

    fetchFreshGraduatesContent();
  }, [locale]);

  return { data, loading, error };
}; 