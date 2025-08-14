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

export interface NewsDetailsApiResponse {
  title: string;
  description: string;
  image: string;
  publishedDate: string;
  otherNews: NewsDetailsOtherNewsSection;
} 