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
    const fetchFooterContent = async (retryCount = 0) => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Fetching footer content for locale:', locale, retryCount > 0 ? `(retry ${retryCount})` : '');
        const data = await api.getFooterContent(locale);
        console.log('Footer content fetched successfully:', data);
        setFooterData(data);
      } catch (err) {
        console.error('Error fetching footer content:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch footer content';
        console.error('Error details:', { 
          error: err, 
          message: errorMessage, 
          locale,
          retryCount,
          timestamp: new Date().toISOString()
        });
        
        // Retry once for timeout errors
        if (retryCount === 0 && errorMessage.includes('timeout')) {
          console.log('Retrying footer content fetch due to timeout...');
          setTimeout(() => fetchFooterContent(1), 1000);
          return;
        }
        
        setError(errorMessage);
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