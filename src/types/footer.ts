export interface FooterLink {
  title: string;
  link: string;
}

export interface FooterSection {
  heading: string;
  data: FooterLink[];
}

export interface FooterPlatform {
  title: string;
  icon: string;
  link: string;
}

export interface FooterContact {
  title: string;
  icon: string;
}

export interface FooterContactInfo {
  title: string;
  ourPlatform: {
    heading: string;
    data: FooterPlatform[];
  };
  contactUs: {
    heading: string;
    data: FooterContact[];
  };
}

export interface FooterApiResponse {
  pages: FooterSection;
  aboutUs: FooterSection;
  ourSolutions: FooterSection;
  industries: FooterSection;
  mediaCenter: FooterSection;
  legal: FooterSection;
  contactInfo: FooterContactInfo;
  lightLogo: string;
  darkLogo: string;
  copyRightText: string;
} 