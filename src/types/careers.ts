import { SeoInfo } from './seo';

export interface CareersApiResponse {
  title: string;
  description: string;
  image: string;
  contactUsLink: string;
  contactUsText: string;
  secondBox: {
    title: string;
    subTitle: string;
    description: string;
    image: string;
    applyNowLink: string;
    applyNowText: string;
  };
  cooperativeTraining: {
    title: string;
    image: string;
    applyNowLink: string;
    applyNowText: string;
  };
  freshGraduate: {
    title: string;
    image: string;
    applyNowLink: string;
    applyNowText: string;
  };
  experienceProfessional: {
    title: string;
    image: string;
    applyNowLink: string;
    applyNowText: string;
  };
  seoInfo: SeoInfo;
} 