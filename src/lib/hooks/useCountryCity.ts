import { useState, useEffect, useCallback } from 'react';
import { api } from '../api-config';

interface Country {
  name: string;
}

interface City {
  name: string;
}

interface UseCountryCityReturn {
  countries: Country[];
  cities: City[];
  loading: boolean;
  error: string | null;
  loadCountries: () => Promise<void>;
  loadCities: (countryName: string) => Promise<void>;
  resetCities: () => void;
}

export const useCountryCity = (): UseCountryCityReturn => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCountries = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await api.getCountries();
      
      // API returns array of strings, convert to Country objects
      const formattedCountries: Country[] = Array.isArray(data) 
        ? data.map((countryName: string) => ({ name: countryName }))
        : [];
      
      setCountries(formattedCountries);
    } catch (err) {
      console.error('Error loading countries:', err);
      setError('Failed to load countries');
      
      // Fallback countries in case API fails
      const fallbackCountries: Country[] = [
        { name: 'Saudi Arabia' },
        { name: 'Egypt' },
        { name: 'UAE' },
        { name: 'Kuwait' },
        { name: 'Bahrain' },
        { name: 'Oman' },
        { name: 'Qatar' },
      ];
      setCountries(fallbackCountries);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCities = useCallback(async (countryName: string) => {
    if (!countryName) {
      setCities([]);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const data = await api.getCities(countryName);
      
      // API returns array of strings, convert to City objects
      const formattedCities: City[] = Array.isArray(data) 
        ? data.map((cityName: string) => ({ name: cityName }))
        : [];
      
      setCities(formattedCities);
    } catch (err) {
      console.error('Error loading cities:', err);
      setError('Failed to load cities');
      setCities([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const resetCities = useCallback(() => {
    setCities([]);
  }, []);

  // Load countries on mount
  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  return {
    countries,
    cities,
    loading,
    error,
    loadCountries,
    loadCities,
    resetCities,
  };
}; 