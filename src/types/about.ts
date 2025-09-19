import { SeoInfo } from './seo';

export interface AboutApiResponse {
  title: string;
  description: string;
  image: string;
  contactUsLink: string;
  contactUsText: string;
  leadership: {
    heading: string;
    name: string;
    designation: string;
    description: string;
    image: string;
  };
  executeLeadership: {
    heading: string;
    data: Array<{
      name: string;
      designation: string;
      description: string;
      image: string;
    }>;
  };
  boardOfDirector: {
    heading: string;
    data: Array<{
      name: string;
      designation: string;
      image: string;
    }>;
  };
  statistics: {
    title: string;
    description: string;
    image: string;
    data: Array<{
      title: string;
      description: string;
      number: string;
      sybmol: string | null;
    }>;
  };
  ourMission: {
    title: string;
    description: string;
    image: string;
  };
  ourVision: {
    title: string;
    description: string;
    image: string;
  };
  ourCoreValues: {
    heading: string;
    data: Array<{
      title: string;
      description: string;
      image: string;
      features: string;
    }>;
  };
  seoInfo: SeoInfo;
} 