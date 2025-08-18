export interface HeaderMenuInfo {
  image: string;
  title: string;
  contactUsLink: string;
  contactUsText: string;
}

export interface HeaderAboutUsDropdown {
  heading: string;
  aboutMenuText: string;
  aboutMenuLink: string;
  executiveLeadershipMenuText: string;
  executiveLeadershipMenuLink: string;
  boardOfDirectorMenuText: string;
  boardOfDirectorMenuLink: string;
  careerMenuText: string;
  careerMenuLink: string;
  aboutMenuInfo: HeaderMenuInfo;
  careerMenuInfo: HeaderMenuInfo;
}

export interface HeaderAboutUsMenu {
  menuText: string;
  menuLink: string;
  dropdownMenu: HeaderAboutUsDropdown;
}

export interface HeaderSolutionItem {
  title: string;
  introduction: string;
  image: string;
  subTitle: string;
  readMoreLink: string;
  contactUsLink: string;
  contactUsText: string;
}

export interface HeaderSolutionDropdown {
  heading: string;
  data: HeaderSolutionItem[];
}

export interface HeaderSolutionMenu {
  menuText: string;
  menuLink: string;
  dropdownMenu: HeaderSolutionDropdown;
}

export interface HeaderIndustryItem {
  title: string;
  introduction: string;
  image: string;
  subTitle: string;
  readMoreLink: string;
  contactUsLink: string;
  contactUsText: string;
}

export interface HeaderIndustryDropdown {
  heading: string;
  data: HeaderIndustryItem[];
}

export interface HeaderIndustryMenu {
  menuText: string;
  menuLink: string;
  dropdownMenu: HeaderIndustryDropdown;
}

export interface HeaderMediaCenterItem {
  title: string;
  introduction: string | null;
  image: string;
  subTitle: string | null;
  exploreLink: string;
  exploreText: string;
}

export interface HeaderMediaCenterDropdown {
  heading: string;
  newsMenu: HeaderMediaCenterItem;
  blogMenu: HeaderMediaCenterItem;
}

export interface HeaderMediaCenterMenu {
  menuText: string;
  dropdownMenu: HeaderMediaCenterDropdown;
}

export interface HeaderHomeMenu {
  menuText: string;
  menuLink: string;
}

export interface HeaderApiResponse {
  lightLogo: string;
  darkLogo: string;
  homeMenu: HeaderHomeMenu;
  aboutUsMenu: HeaderAboutUsMenu;
  solutionMenu: HeaderSolutionMenu;
  industryMenu: HeaderIndustryMenu;
  mediaCenterMenu: HeaderMediaCenterMenu;
  contactUsLink: string;
  contactUsText: string;
} 