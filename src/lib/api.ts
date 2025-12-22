import { getPreviewToken } from './preview-token';
import { SeoInfo } from '@/types/seo';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://stcproxy.nexacmstest.com/api/proxy';

// Global request cache to prevent duplicate API calls
const requestCache = new Map<string, Promise<any>>();

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// New HomeContent interface matching the API structure
export interface HomeContent {
  topSlider: Array<{
    title: string;
    description: string;
    image: string;
    readMoreLink: string;
    readMoreText: string;
  }>;
  videoInfo: {
    title: string;
    description: string;
    video: string;
    readMoreLink: string;
    readMoreText: string;
  };
  solutionHeading?: string;
  solutions: Array<{
    title: string;
    description: string;
    image: string;
    hoverImage: string;
    readMoreLink: string;
    readMoreText: string;
    startServiceLink: string;
    startServiceText: string;
  }>;
  industry: {
    title: string;
    description: string;
    readMoreLink: string;
    readMoreText: string;
    industries: Array<{
      title: string;
      shortImage: string;
      longImage: string;
      readMoreLink: string;
    }>;
  };
  faq: {
    description: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
  };
  seoInfo: SeoInfo;
}

export interface PartnerContent {
  partnerLogo: {
    description: string;
    logos: Array<{
      title: string;
      logo: string;
    }>;
  };
}

export interface ContactSection {
  contactDescription: string;
  contactInfo: Array<{
    title: string;
    icon: string;
  }>;
  image: string;
  city: string[];
  requiredService: string[];
  requestType: string[];
  staticLabels: Array<{
    originalLabel: string;
    displayLabel: string;
  }>;
  seoInfo: SeoInfo;
}

export interface ContactPage {
  contactDescription: string;
  contactInfo: Array<{
    title: string;
    icon: string;
  }> | null;
  image: string;
  city: string[];
  requiredService: string[];
  requestType: string[];
  staticLabels: Array<{
    originalLabel: string;
    displayLabel: string;
  }>;
  seoInfo: SeoInfo;
}

export interface PrivacyPolicyContent {
  description: string;
  seoInfo: SeoInfo;
}

export interface TermsAndConditionsContent {
  description: string;
  seoInfo: SeoInfo;
}

export async function fetchApi<T>(
  endpoint: string,
  locale: string = 'en'
): Promise<ApiResponse<T>> {
  const cacheKey = `${endpoint}-${locale}`;
  
  // Check if we already have a pending request for this endpoint and locale
  if (requestCache.has(cacheKey)) {
    return requestCache.get(cacheKey) as Promise<ApiResponse<T>>;
  }

  const requestPromise = (async () => {
    try {
      const token = typeof window !== 'undefined' ? getPreviewToken() : '';
      const url = `${API_BASE_URL}${endpoint}?lang=${locale}&token=${encodeURIComponent(token || '')}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Origin': 'https://stcproxy.nexacmstest.com',
          'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Check if the response has the expected ApiResponse structure
      if (data && typeof data === 'object' && 'success' in data && 'data' in data) {
        return data as ApiResponse<T>;
      } else {
        // If the API returns data directly without wrapper, wrap it
        return {
          data: data as T,
          success: true,
          message: 'Success'
        };
      }
    } catch (error) {
      console.error('API fetch error:', error);
      throw error;
    } finally {
      // Remove from cache after completion
      requestCache.delete(cacheKey);
    }
  })();

  // Store the promise in cache
  requestCache.set(cacheKey, requestPromise);
  
  return requestPromise;
}

export async function getHomeContent(locale: string = 'en'): Promise<ApiResponse<HomeContent>> {
  return fetchApi<HomeContent>('/home/content', locale);
}

export async function getPartnerContent(locale: string = 'en'): Promise<ApiResponse<PartnerContent>> {
  return fetchApi<PartnerContent>('/partner/content', locale);
}

export async function getContactSection(locale: string = 'en'): Promise<ApiResponse<ContactSection>> {
  return fetchApi<ContactSection>('/contactsection/content', locale);
}

export async function getContactPage(locale: string = 'en'): Promise<ApiResponse<ContactPage>> {
  return fetchApi<ContactPage>('/contact/content', locale);
}

export async function getPrivacyPolicyContent(locale: string = 'en'): Promise<ApiResponse<PrivacyPolicyContent>> {
  return fetchApi<PrivacyPolicyContent>('/privacypolicy/content', locale);
}

export async function getTermsAndConditionsContent(locale: string = 'en'): Promise<ApiResponse<TermsAndConditionsContent>> {
  return fetchApi<TermsAndConditionsContent>('/termscondition/content', locale);
} 