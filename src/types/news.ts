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
} 