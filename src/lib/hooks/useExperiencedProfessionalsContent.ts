import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { ExperiencedProfessionalsApiResponse } from '@/types/experienced-professionals';

export const useExperiencedProfessionalsContent = (locale: string) => {
  const [data, setData] = useState<ExperiencedProfessionalsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperiencedProfessionalsContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const experiencedProfessionalsData = await api.getExperiencedProfessionalsContent(locale);
        setData(experiencedProfessionalsData);
      } catch (err) {
        console.error('Error fetching experienced professionals content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch experienced professionals content data');
      } finally {
        setLoading(false);
      }
    };

    fetchExperiencedProfessionalsContent();
  }, [locale]);

  return { data, loading, error };
}; 