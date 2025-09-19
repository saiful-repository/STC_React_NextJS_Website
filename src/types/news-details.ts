export interface NewsDetailsOtherNews {
  title: string;
  image: string;
  publishedDate: string;
  readNowText: string;
  readNowLink: string;
}

export interface NewsDetailsOtherNewsSection {
  heading: string;
  data: NewsDetailsOtherNews[];
}

import { SeoInfo } from './seo';

export interface NewsDetailsApiResponse {
  title: string;
  description: string;
  image: string;
  publishedDate: string;
  otherNews: NewsDetailsOtherNewsSection;
  seoInfo: SeoInfo;
} 