import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { NewsApiResponse } from '@/types/news';

export const useNewsContent = (locale: string) => {
  const [data, setData] = useState<NewsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNewsContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const newsData = await api.getNewsContent(locale);
        setData(newsData);
      } catch (err) {
        console.error('Error fetching news content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch news content data');
      } finally {
        setLoading(false);
      }
    };

    fetchNewsContent();
  }, [locale]);

  return { data, loading, error };
}; 