export interface Industry {
  title: string;
  icon: string;
  hoverImage: string;
  readMoreLink: string;
}

import { SeoInfo } from './seo';

export interface IndustryContentApiResponse {
  description: string;
  contactUsLink: string;
  contactUsText: string;
  industry: Industry[];
  seoInfo: SeoInfo;
} 