import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { IndustryContentApiResponse } from '@/types/industry';

interface UseIndustryContentReturn {
  data: IndustryContentApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useIndustryContent = (locale: string): UseIndustryContentReturn => {
  const [data, setData] = useState<IndustryContentApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await api.getIndustryContent(locale);
        setData(response);
      } catch (err) {
        console.error('Error fetching industry content:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch industry content');
      } finally {
        setLoading(false);
      }
    };

    if (locale) {
      fetchData();
    }
  }, [locale]);

  return { data, loading, error };
}; 