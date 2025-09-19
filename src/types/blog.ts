export interface BlogItem {
  title: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  readNowText: string;
  readNowLink: string;
}

export interface BlogLatest {
  heading: string;
  data: BlogItem[];
}

import { SeoInfo } from './seo';

export interface BlogApiResponse {
  title: string;
  image: string;
  publishedDate: string;
  readingTime: string;
  readNowText: string;
  readNowLink: string;
  latest: BlogLatest;
  browseMoreText: string;
  browseMoreLink: string;
  seoInfo: SeoInfo;
}

export interface BlogLatestApiResponse {
  heading: string;
  data: BlogItem[];
} 