export interface WhyNeedServiceItem {
  title: string;
  description: string;
  image: string;
}

export interface WhyNeedService {
  heading: string;
  data: WhyNeedServiceItem[];
}

export interface HowWorksItem {
  title: string;
  description: string;
  image: string;
}

export interface HowWorks {
  heading: string;
  data: HowWorksItem[];
}

export interface RealLifeScenarioItem {
  title: string;
  image: string;
}

export interface RealLifeScenario {
  heading: string;
  data: RealLifeScenarioItem[];
}

export interface UseCaseItem {
  title: string;
  image: string;
}

export interface UseCase {
  heading: string;
  data: UseCaseItem[];
}

export interface TechnicalFeatureItem {
  title: string;
  image: string;
}

export interface TechnicalFeature {
  heading: string;
  data: TechnicalFeatureItem[];
}

export interface OperationalBenefitItem {
  title: string;
  image: string;
}

export interface OperationalBenefit {
  heading: string;
  data: OperationalBenefitItem[];
}

export interface CompatibleDeviceItem {
  title: string;
  image: string;
}

export interface CompatibleDevice {
  heading: string;
  data: CompatibleDeviceItem[];
}

export interface IntegrationSystemItem {
  title: string;
  image: string;
}

export interface IntegrationSystem {
  heading: string;
  data: IntegrationSystemItem[];
}

export interface SectorWeServeItem {
  title: string;
  image: string;
  readMoreLink: string;
}

export interface SectorWeServe {
  heading: string;
  data: SectorWeServeItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQ {
  heading: string;
  data: FAQItem[];
}

import { SeoInfo } from './seo';

export interface SolutionDetailsApiResponse {
  title: string;
  description: string;
  image: string;
  contactUsLink: string;
  contactUsText: string;
  whyNeedService: WhyNeedService;
  howWorks: HowWorks;
  realLifScenario: RealLifeScenario;
  useCase: UseCase;
  technicalFeature: TechnicalFeature;
  operationalBenefit: OperationalBenefit;
  integrationHeading: string;
  compatibleDevice: CompatibleDevice;
  integrationSystem: IntegrationSystem;
  sectorWeServe: SectorWeServe;
  faq: FAQ;
  seoInfo: SeoInfo;
} 