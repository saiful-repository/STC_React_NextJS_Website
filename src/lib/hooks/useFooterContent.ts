import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { FooterApiResponse } from '@/types/footer';

interface UseFooterContentReturn {
  footerData: FooterApiResponse | null;
  loading: boolean;
  error: string | null;
}

export function useFooterContent(locale: string): UseFooterContentReturn {
  const [footerData, setFooterData] = useState<FooterApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFooterContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await api.getFooterContent(locale);
        setFooterData(data);
      } catch (err) {
        console.error('Error fetching footer content:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch footer content');
      } finally {
        setLoading(false);
      }
    };

    if (locale) {
      fetchFooterContent();
    }
  }, [locale]);

  return { footerData, loading, error };
} 