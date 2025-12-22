import { SolutionsApiResponse } from '@/types/solutions';
import { SolutionDetailsApiResponse } from '@/types/solution-details';
import { IndustryContentApiResponse } from '@/types/industry';
import { IndustryDetailsApiResponse } from '@/types/industry-details';
import { AboutApiResponse } from '@/types/about';
import { CareersApiResponse } from '@/types/careers';
import { BlogApiResponse, BlogLatestApiResponse } from '@/types/blog';
import { BlogDetailsApiResponse } from '@/types/blog-details';
import { NewsApiResponse, NewsLatestApiResponse } from '@/types/news';
import { NewsDetailsApiResponse } from '@/types/news-details';
import { HeaderApiResponse } from '@/types/header';
import { FooterApiResponse } from '@/types/footer';
import { handleApiError, logApiRequest, logApiResponse } from './api-utils';
import { getPreviewToken } from './preview-token';

// API Configuration
export const API_CONFIG = {
  // Base URL for all APIs
  BASE_URL: 'https://stcproxy.nexacmstest.com',
  
  // API Endpoints
  ENDPOINTS: {
    // Country and City APIs
    COUNTRIES: '/api/proxy/country/list',
    CITIES: '/api/proxy/city/list',
    
    // Career APIs
    CAREERS: '/api/proxy/careers',
    
    // Solutions API
    SOLUTIONS: '/api/proxy/solution/content',
    
    // Solution Details API
    SOLUTION_DETAILS: '/api/proxy/solution/details',
    
    // Industry Content API
    INDUSTRY_CONTENT: '/api/proxy/industry/content',
    
    // Industry Details API
    INDUSTRY_DETAILS: '/api/proxy/industry/details',
    
    // About Content API
    ABOUT_CONTENT: '/api/proxy/about/content',
    
    // News API
    NEWS_CONTENT: '/api/proxy/news/content',
    NEWS_DETAILS: '/api/proxy/news/details',
    
    // Header API
    HEADER_CONTENT: '/api/proxy/header/content',
    
    // Footer API
    FOOTER_CONTENT: '/api/proxy/footer/content',
    
    // Cookies Popup API
    COOKIES_POPUP: '/api/proxy/cookiespopup/content',
    
    // Add more endpoints here as needed
  },
  
  // API Headers
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Origin': 'https://stcproxy.nexacmstest.com',
    'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
  },
  
  // Timeout settings
  TIMEOUT: 30000, // 30 seconds
} as const;

// Helper function to build full API URL
export const buildApiUrl = (endpoint: string, params?: Record<string, string>, includeToken: boolean = true): string => {
  // Build full URL with base URL and endpoint
  const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
  }
  
  // Add preview token parameter for GET requests (except countries and cities)
  if (includeToken && typeof window !== 'undefined') {
    const token = getPreviewToken();
    url.searchParams.append('token', token || '');
  }
  
  return url.toString();
};

// Helper function to make API requests
export const apiRequest = async <T>(
  endpoint: string, 
  options: RequestInit = {},
  params?: Record<string, string>,
  includeToken: boolean = true
): Promise<T> => {
  // Exclude token from countries and cities endpoints
  const shouldIncludeToken = includeToken && 
    !endpoint.includes('/country/list') && 
    !endpoint.includes('/city/list');
  
  const url = buildApiUrl(endpoint, params, shouldIncludeToken);
  
  // Log the request in development
  logApiRequest(endpoint, params);
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
        ...options.headers,
      },
      signal: controller.signal,
      ...options,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      logApiResponse(endpoint, false, error);
      throw error;
    }
    
    const data = await response.json();
    logApiResponse(endpoint, true, data);
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    
    // Check if the error is due to abort
    if (error instanceof Error && error.name === 'AbortError') {
      const abortError = new Error('Request was cancelled due to timeout. Please try again.');
      logApiResponse(endpoint, false, abortError);
      throw abortError;
    }
    
    const handledError = handleApiError(error);
    logApiResponse(endpoint, false, handledError);
    throw new Error(handledError);
  }
};

// Specific API functions
export const api = {
  // Get countries list (no token)
  getCountries: () => apiRequest<string[]>(API_CONFIG.ENDPOINTS.COUNTRIES, {}, undefined, false),
  
  // Get cities by country (no token)
  getCities: (country: string) => apiRequest<string[]>(
    API_CONFIG.ENDPOINTS.CITIES, 
    {}, 
    { country },
    false
  ),
  
  // Get solutions data
  getSolutions: (lang: string = 'en') => apiRequest<SolutionsApiResponse>(
    API_CONFIG.ENDPOINTS.SOLUTIONS,
    {},
    { lang }
  ),
  
  // Get solution details
  getSolutionDetails: (urlTitle: string, lang: string = 'en') => apiRequest<SolutionDetailsApiResponse>(
    API_CONFIG.ENDPOINTS.SOLUTION_DETAILS,
    {},
    { urlTitle, lang }
  ),
  
  // Get industry content
  getIndustryContent: (lang: string = 'en') => apiRequest<IndustryContentApiResponse>(
    API_CONFIG.ENDPOINTS.INDUSTRY_CONTENT,
    {},
    { lang }
  ),
  
  // Get industry details
  getIndustryDetails: (urlTitle: string, lang: string = 'en') => apiRequest<IndustryDetailsApiResponse>(
    API_CONFIG.ENDPOINTS.INDUSTRY_DETAILS,
    {},
    { urlTitle, lang }
  ),
  
  // Get about content
  getAboutContent: (lang: string = 'en') => apiRequest<AboutApiResponse>(
    API_CONFIG.ENDPOINTS.ABOUT_CONTENT,
    {},
    { lang }
  ),
  
  // Get news content
  getNewsContent: (lang: string = 'en') => apiRequest<NewsApiResponse>(
    API_CONFIG.ENDPOINTS.NEWS_CONTENT,
    {},
    { lang }
  ),
  
  // Get news details
  getNewsDetails: (urlTitle: string, lang: string = 'en') => apiRequest<NewsDetailsApiResponse>(
    API_CONFIG.ENDPOINTS.NEWS_DETAILS,
    {},
    { urlTitle, lang }
  ),
  
  // Get blog content
  getBlogContent: async (lang: string = 'en'): Promise<BlogApiResponse> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/blog/content?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },
  
  // Get blog details
  getBlogDetails: async (urlTitle: string, lang: string = 'en'): Promise<BlogDetailsApiResponse> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/blog/details?urlTitle=${encodeURIComponent(urlTitle)}&lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },
  
  // Get latest blogs
  getLatestBlogs: async (lang: string = 'en'): Promise<BlogLatestApiResponse> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/blog/latest?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },
  
  // Get latest news
  getLatestNews: async (lang: string = 'en'): Promise<NewsLatestApiResponse> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/news/latest?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },
  
  // Submit career application
  submitCareerApplication: (formData: FormData) => 
    fetch(`${API_CONFIG.BASE_URL}/api/proxy/career/submit`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
      body: formData,
    }),
    
  // Get careers content
  getCareersContent: async (lang: string = 'en'): Promise<CareersApiResponse> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/career/content?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },
  
  // Get cooperative training content
  getCooperativeTrainingContent: async (lang: string = 'en'): Promise<any> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/career/cooperativetraining?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },

  // Get fresh graduates content
  getFreshGraduatesContent: async (lang: string = 'en'): Promise<any> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/career/freshgraduates?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },

  // Get experienced professionals content
  getExperiencedProfessionalsContent: async (lang: string = 'en'): Promise<any> => {
    const token = typeof window !== 'undefined' ? getPreviewToken() : '';
    const url = `${API_CONFIG.BASE_URL}/api/proxy/career/experiencedprofessionals?lang=${lang}&token=${encodeURIComponent(token || '')}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Origin': 'https://stcproxy.nexacmstest.com',
        'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    return response.json();
  },

  // Get header content
  getHeaderContent: (lang: string = 'en') => apiRequest<HeaderApiResponse>(
    API_CONFIG.ENDPOINTS.HEADER_CONTENT,
    {},
    { lang }
  ),
  
  // Get footer content
  getFooterContent: (lang: string = 'en') => apiRequest<FooterApiResponse>(
    API_CONFIG.ENDPOINTS.FOOTER_CONTENT,
    {},
    { lang }
  ),
}; 