const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://stc.nexacmstest.com/api';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface HomeContent {
  title: string;
  subtitle: string;
  description: string;
  banner_image: string;
}

export interface PartnerContent {
  title: string;
  subtitle: string;
  partners: Array<{
    id: string;
    name: string;
    logo: string;
  }>;
}

export interface ContactSection {
  title: string;
  subtitle: string;
  description: string;
  contact_info: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface ContactPage {
  title: string;
  subtitle: string;
  description: string;
  form_fields: Array<{
    name: string;
    type: string;
    required: boolean;
    placeholder: string;
  }>;
}

export async function fetchApi<T>(
  endpoint: string,
  locale: string = 'en'
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}?lang=${locale}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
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