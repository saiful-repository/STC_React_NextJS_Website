export interface StaticLabel {
  originalLabel: string;
  displayLabel: string;
}

import { SeoInfo } from './seo';

export interface ExperiencedProfessionalsApiResponse {
  title: string;
  subTitle: string;
  description: string;
  image: string;
  termsConditionLink: string;
  staticLabels: StaticLabel[];
  gpa: string[] | null;
  yearsOfExperience: string[] | null;
  seoInfo: SeoInfo;
} 