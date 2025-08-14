import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { CareersApiResponse } from '@/types/careers';

export const useCareersContent = (locale: string) => {
  const [data, setData] = useState<CareersApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCareersContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const careersData = await api.getCareersContent(locale);
        setData(careersData);
      } catch (err) {
        console.error('Error fetching careers content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch careers content data');
      } finally {
        setLoading(false);
      }
    };

    fetchCareersContent();
  }, [locale]);

  return { data, loading, error };
}; 