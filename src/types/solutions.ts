import { SeoInfo } from './seo';

export interface SolutionSlider {
  title: string;
  description: string;
  image: string;
}

export interface SolutionServe {
  title: string;
  icon: string;
}

export interface SolutionFeature {
  title: string;
  icon: string;
}

export interface Solution {
  title: string;
  subTitle: string;
  firstDescription: string;
  secondDescription: string;
  image: string;
  readMoreLink: string;
  readMoreText: string;
  contactLink: string;
  contactText: string;
  solutionServe: SolutionServe[];
  solutionFeature: SolutionFeature[];
}

export interface SolutionsApiResponse {
  solutionSliders: SolutionSlider[];
  circleText: string;
  solutions: Solution[];
  seoInfo: SeoInfo;
} 