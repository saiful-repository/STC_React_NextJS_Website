export interface StaticLabel {
  originalLabel: string;
  displayLabel: string;
}

import { SeoInfo } from './seo';

export interface CooperativeTrainingApiResponse {
  title: string;
  subTitle: string;
  description: string;
  image: string;
  termsConditionLink: string;
  staticLabels: StaticLabel[];
  gpa: string[];
  yearsOfExperience: string[] | null;
  seoInfo: SeoInfo;
} 