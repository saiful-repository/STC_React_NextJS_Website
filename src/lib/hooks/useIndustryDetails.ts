import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { IndustryDetailsApiResponse } from '@/types/industry-details';

interface UseIndustryDetailsReturn {
  data: IndustryDetailsApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useIndustryDetails = (urlTitle: string, locale: string): UseIndustryDetailsReturn => {
  const [data, setData] = useState<IndustryDetailsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!urlTitle) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const response = await api.getIndustryDetails(urlTitle, locale);
        setData(response);
      } catch (err) {
        console.error('Error fetching industry details:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch industry details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [urlTitle, locale]);

  return { data, loading, error };
}; 