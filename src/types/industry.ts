export interface Industry {
  title: string;
  icon: string;
  hoverImage: string;
  readMoreLink: string;
}

export interface IndustryContentApiResponse {
  description: string;
  contactUsLink: string;
  contactUsText: string;
  industry: Industry[];
} 