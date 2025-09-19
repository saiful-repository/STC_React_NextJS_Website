export interface ProblemSolution {
  problemTitle: string;
  problemDescription: string;
  solutionTitle: string;
  solutionDescription: string;
  image: string;
}

export interface RealWorldUseCase {
  title: string;
  icon: string;
}

export interface WhatDoWeFace {
  description: string;
  data: ProblemSolution[];
}

export interface RealWorldUseCaseSection {
  description: string;
  data: RealWorldUseCase[];
}

import { SeoInfo } from './seo';

export interface IndustryDetailsApiResponse {
  title: string;
  description: string;
  bannerImage: string;
  contactUsLink: string;
  contactUsText: string;
  aboutSectorFirstDescription: string;
  aboutSectorSecondDescription: string;
  whatDoWeFace: WhatDoWeFace;
  realWorldUseCase: RealWorldUseCaseSection;
  seoInfo: SeoInfo;
} 