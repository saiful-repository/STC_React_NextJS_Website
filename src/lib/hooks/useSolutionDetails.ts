import { useState, useEffect } from 'react';
import { api } from '@/lib/api-config';
import { SolutionDetailsApiResponse } from '@/types/solution-details';

export const useSolutionDetails = (urlTitle: string, locale: string) => {
  const [data, setData] = useState<SolutionDetailsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSolutionDetails = async () => {
      if (!urlTitle) {
        setError('URL title is required');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const solutionDetails = await api.getSolutionDetails(urlTitle, locale);
        setData(solutionDetails);
      } catch (err) {
        console.error('Error fetching solution details:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch solution details');
      } finally {
        setLoading(false);
      }
    };

    fetchSolutionDetails();
  }, [urlTitle, locale]);

  return { data, loading, error };
}; 