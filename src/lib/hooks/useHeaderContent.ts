import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { HeaderApiResponse } from '@/types/header';

interface UseHeaderContentReturn {
  data: HeaderApiResponse | null;
  loading: boolean;
  error: string | null;
}

export function useHeaderContent(locale: string): UseHeaderContentReturn {
  const [data, setData] = useState<HeaderApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchHeaderContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const headerData = await api.getHeaderContent(locale);
        
        if (isMounted) {
          setData(headerData);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error fetching header content:', err);
          setError(err instanceof Error ? err.message : 'Failed to fetch header content');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (locale) {
      fetchHeaderContent();
    }

    return () => {
      isMounted = false;
    };
  }, [locale]);

  return { data, loading, error };
} 