import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { NewsDetailsApiResponse } from '@/types/news-details';

interface UseNewsDetailsReturn {
  data: NewsDetailsApiResponse | null;
  loading: boolean;
  error: string | null;
}

export const useNewsDetails = (urlTitle: string, locale: string): UseNewsDetailsReturn => {
  const [data, setData] = useState<NewsDetailsApiResponse | null>(null);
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
        
        const response = await api.getNewsDetails(urlTitle, locale);
        setData(response);
      } catch (err) {
        console.error('Error fetching news details:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch news details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [urlTitle, locale]);

  return { data, loading, error };
}; 