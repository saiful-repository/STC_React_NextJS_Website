import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { CooperativeTrainingApiResponse } from '@/types/cooperative-training';

export const useCooperativeTrainingContent = (locale: string) => {
  const [data, setData] = useState<CooperativeTrainingApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCooperativeTrainingContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const cooperativeTrainingData = await api.getCooperativeTrainingContent(locale);
        setData(cooperativeTrainingData);
      } catch (err) {
        console.error('Error fetching cooperative training content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch cooperative training content data');
      } finally {
        setLoading(false);
      }
    };

    fetchCooperativeTrainingContent();
  }, [locale]);

  return { data, loading, error };
}; 