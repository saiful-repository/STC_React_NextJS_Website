import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { AboutApiResponse } from '@/types/about';

export const useAboutContent = (locale: string) => {
  const [data, setData] = useState<AboutApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const aboutData = await api.getAboutContent(locale);
        setData(aboutData);
      } catch (err) {
        console.error('Error fetching about content data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch about content data');
      } finally {
        setLoading(false);
      }
    };

    fetchAboutContent();
  }, [locale]);

  return { data, loading, error };
}; 