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
}

export interface BlogLatestApiResponse {
  heading: string;
  data: BlogItem[];
} 