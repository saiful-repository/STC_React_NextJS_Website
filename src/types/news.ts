export interface NewsItem {
  title: string;
  image: string;
  publishedDate: string;
  readNowText: string;
  readNowLink: string;
}

export interface NewsLatest {
  heading: string;
  data: NewsItem[];
}

import { SeoInfo } from './seo';

export interface NewsApiResponse {
  title: string;
  image: string;
  publishedDate: string;
  readNowText: string;
  readNowLink: string;
  latest: NewsLatest;
  browseMoreText: string;
  browseMoreLink: string;
  latestNewsHeading: string;
  seoInfo: SeoInfo;
}

export interface NewsLatestApiResponse {
  heading: string;
  data: NewsItem[];
} 