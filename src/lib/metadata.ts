import { Metadata } from 'next';

export interface PageMetadata {
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
}

export interface LocaleMetadata {
  en: PageMetadata;
  ar: PageMetadata;
}

// Metadata configuration for all pages
export const pageMetadata: Record<string, LocaleMetadata> = {
  // Home page
  home: {
    en: {
      title: "Specialized by STC - Critical Communication Solutions",
      description: "Specialized by STC provides cutting-edge communication solutions designed specifically for defense, military, and critical operations. Discover our advanced technologies including Business Critical Network, Forun, TETRA, and Event Management Platform.",
      keywords: "STC, communication solutions, defense, military, critical operations, Business Critical Network, Forun, TETRA, Event Management Platform, specialized communications",
      ogTitle: "Specialized by STC - Critical Communication Solutions",
      ogDescription: "Advanced communication solutions for defense and critical operations. Discover STC's specialized technologies.",
      ogImage: "/assets/img/Logo-light.png",
      canonical: "/en"
    },
    ar: {
      title: "متخصصون من stc - حلول الاتصالات الحرجة",
      description: "يوفر متخصصون من stc حلول اتصالات متقدمة مصممة خصيصاً للدفاع والعسكرية والعمليات الحرجة. اكتشف تقنياتنا المتطورة بما في ذلك شبكة الأعمال الحرجة وفوراً وتترا ومنصة إدارة الأحداث.",
      keywords: "stc, حلول الاتصالات, الدفاع, العسكرية, العمليات الحرجة, شبكة الأعمال الحرجة, فوراً, تترا, منصة إدارة الأحداث, الاتصالات المتخصصة",
      ogTitle: "متخصصون من stc - حلول الاتصالات الحرجة",
      ogDescription: "حلول اتصالات متقدمة للدفاع والعمليات الحرجة. اكتشف تقنيات stc المتخصصة.",
      ogImage: "/assets/img/Logo-light.png",
      canonical: "/ar"
    }
  },

  // About page
  about: {
    en: {
      title: "About Us - Specialized by STC",
      description: "Learn about Specialized by STC's mission to provide cutting-edge communication solutions for critical operations. Meet our leadership team and discover our commitment to innovation and excellence.",
      keywords: "about STC, STC leadership, STC mission, communication solutions, critical operations, STC team",
      ogTitle: "About Us - Specialized by STC",
      ogDescription: "Discover STC's mission and leadership team dedicated to critical communication solutions.",
      ogImage: "/assets/img/about-banner.png",
      canonical: "/en/about"
    },
    ar: {
      title: "من نحن - متخصصون من stc",
      description: "تعرف على مهمة متخصصون من stc في توفير حلول اتصالات متقدمة للعمليات الحرجة. قابل فريق قيادتنا واكتشف التزامنا بالابتكار والتميز.",
      keywords: "عن stc, قيادة stc, مهمة stc, حلول الاتصالات, العمليات الحرجة, فريق stc",
      ogTitle: "من نحن - متخصصون من stc",
      ogDescription: "اكتشف مهمة stc وفريق القيادة المكرس لحلول الاتصالات الحرجة.",
      ogImage: "/assets/img/about-banner.png",
      canonical: "/ar/about"
    }
  },

  // Solutions page
  solutions: {
    en: {
      title: "Our Solutions - Specialized by STC",
      description: "Explore STC's comprehensive communication solutions including Business Critical Network, Forun instant messaging, TETRA secure radio, and Event Management Platform. Designed for critical operations.",
      keywords: "STC solutions, Business Critical Network, Forun, TETRA, Event Management Platform, communication solutions, critical operations",
      ogTitle: "Our Solutions - Specialized by STC",
      ogDescription: "Comprehensive communication solutions for critical operations. Explore STC's advanced technologies.",
      ogImage: "/assets/img/solution/banner1.png",
      canonical: "/en/solutions"
    },
    ar: {
      title: "حلولنا - متخصصون من stc",
      description: "استكشف حلول الاتصالات الشاملة من stc بما في ذلك شبكة الأعمال الحرجة وفوراً للرسائل الفورية وتترا للراديو الآمن ومنصة إدارة الأحداث. مصممة للعمليات الحرجة.",
      keywords: "حلول stc, شبكة الأعمال الحرجة, فوراً, تترا, منصة إدارة الأحداث, حلول الاتصالات, العمليات الحرجة",
      ogTitle: "حلولنا - متخصصون من stc",
      ogDescription: "حلول اتصالات شاملة للعمليات الحرجة. استكشف تقنيات stc المتقدمة.",
      ogImage: "/assets/img/solution/banner1.png",
      canonical: "/ar/solutions"
    }
  },

  // Industries page
  industries: {
    en: {
      title: "Industries We Serve - Specialized by STC",
      description: "STC provides specialized communication solutions across multiple industries including defense, healthcare, transportation, oil & gas, public safety, and more. Tailored solutions for each sector.",
      keywords: "STC industries, defense communications, healthcare communications, transportation communications, oil gas communications, public safety communications",
      ogTitle: "Industries We Serve - Specialized by STC",
      ogDescription: "Specialized communication solutions for defense, healthcare, transportation, and more industries.",
      ogImage: "/assets/img/industry/banner1.png",
      canonical: "/en/industries"
    },
    ar: {
      title: "القطاعات التي نخدمها - متخصصون من stc",
      description: "يوفر stc حلول اتصالات متخصصة عبر قطاعات متعددة تشمل الدفاع والرعاية الصحية والنقل والنفط والغاز والسلامة العامة والمزيد. حلول مصممة لكل قطاع.",
      keywords: "قطاعات stc, اتصالات الدفاع, اتصالات الرعاية الصحية, اتصالات النقل, اتصالات النفط والغاز, اتصالات السلامة العامة",
      ogTitle: "القطاعات التي نخدمها - متخصصون من stc",
      ogDescription: "حلول اتصالات متخصصة للدفاع والرعاية الصحية والنقل والمزيد من القطاعات.",
      ogImage: "/assets/img/industry/banner1.png",
      canonical: "/ar/industries"
    }
  },

  // Contact page
  contact: {
    en: {
      title: "Contact Us - Specialized by STC",
      description: "Get in touch with STC's specialized communication team. Contact us for inquiries about our critical communication solutions, technical support, or partnership opportunities.",
      keywords: "contact STC, STC support, STC inquiry, communication solutions contact, technical support",
      ogTitle: "Contact Us - Specialized by STC",
      ogDescription: "Contact STC's specialized communication team for support and inquiries.",
      ogImage: "/assets/img/contact-inner-banner.png",
      canonical: "/en/contact"
    },
    ar: {
      title: "تواصل معنا - متخصصون من stc",
      description: "تواصل مع فريق الاتصالات المتخصص من stc. اتصل بنا للاستفسارات حول حلول الاتصالات الحرجة أو الدعم الفني أو فرص الشراكة.",
      keywords: "تواصل مع stc, دعم stc, استفسار stc, تواصل حلول الاتصالات, الدعم الفني",
      ogTitle: "تواصل معنا - متخصصون من stc",
      ogDescription: "تواصل مع فريق الاتصالات المتخصص من stc للحصول على الدعم والاستفسارات.",
      ogImage: "/assets/img/contact-inner-banner.png",
      canonical: "/ar/contact"
    }
  },

  // Careers page
  careers: {
    en: {
      title: "Careers - Specialized by STC",
      description: "Join STC's specialized communication team. Explore career opportunities in critical communications, technology innovation, and defense solutions. Build your future with us.",
      keywords: "STC careers, communication jobs, technology careers, defense jobs, STC employment",
      ogTitle: "Careers - Specialized by STC",
      ogDescription: "Join STC's team and build your career in critical communications.",
      ogImage: "/assets/img/careers/banner.png",
      canonical: "/en/careers"
    },
    ar: {
      title: "الوظائف - متخصصون من stc",
      description: "انضم إلى فريق الاتصالات المتخصص من stc. استكشف فرص العمل في الاتصالات الحرجة والابتكار التقني وحلول الدفاع. ابنِ مستقبلك معنا.",
      keywords: "وظائف stc, وظائف الاتصالات, وظائف التقنية, وظائف الدفاع, توظيف stc",
      ogTitle: "الوظائف - متخصصون من stc",
      ogDescription: "انضم إلى فريق stc وابنِ مسيرتك المهنية في الاتصالات الحرجة.",
      ogImage: "/assets/img/careers/banner.png",
      canonical: "/ar/careers"
    }
  },

  // News page
  news: {
    en: {
      title: "News - Specialized by STC",
      description: "Stay updated with the latest news and developments from Specialized by STC. Read about our latest innovations, partnerships, and achievements in critical communications.",
      keywords: "STC news, communication news, technology news, STC updates, critical communications news",
      ogTitle: "News - Specialized by STC",
      ogDescription: "Latest news and updates from STC's specialized communication solutions.",
      ogImage: "/assets/img/news-image.png",
      canonical: "/en/news"
    },
    ar: {
      title: "الأخبار - متخصصون من stc",
      description: "ابق على اطلاع بأحدث الأخبار والتطورات من متخصصون من stc. اقرأ عن أحدث ابتكاراتنا وشراكاتنا وإنجازاتنا في الاتصالات الحرجة.",
      keywords: "أخبار stc, أخبار الاتصالات, أخبار التقنية, تحديثات stc, أخبار الاتصالات الحرجة",
      ogTitle: "الأخبار - متخصصون من stc",
      ogDescription: "أحدث الأخبار والتحديثات من حلول الاتصالات المتخصصة من stc.",
      ogImage: "/assets/img/news-image.png",
      canonical: "/ar/news"
    }
  },

  // Blog page
  blog: {
    en: {
      title: "Blog - Specialized by STC",
      description: "Explore insights and expertise from STC's communication specialists. Read about industry trends, technology innovations, and best practices in critical communications.",
      keywords: "STC blog, communication insights, technology blog, critical communications blog, STC expertise",
      ogTitle: "Blog - Specialized by STC",
      ogDescription: "Insights and expertise from STC's communication specialists.",
      ogImage: "/assets/img/blog1.png",
      canonical: "/en/blog"
    },
    ar: {
      title: "المدونة - متخصصون من stc",
      description: "استكشف الرؤى والخبرة من متخصصي الاتصالات في stc. اقرأ عن اتجاهات الصناعة وابتكارات التقنية وأفضل الممارسات في الاتصالات الحرجة.",
      keywords: "مدونة stc, رؤى الاتصالات, مدونة التقنية, مدونة الاتصالات الحرجة, خبرة stc",
      ogTitle: "المدونة - متخصصون من stc",
      ogDescription: "رؤى وخبرة من متخصصي الاتصالات في stc.",
      ogImage: "/assets/img/blog1.png",
      canonical: "/ar/blog"
    }
  },

  // Blogs page (plural)
  blogs: {
    en: {
      title: "Blogs - Specialized by STC",
      description: "Explore insights and expertise from STC's communication specialists. Read about industry trends, technology innovations, and best practices in critical communications.",
      keywords: "STC blogs, communication insights, technology blog, critical communications blog, STC expertise",
      ogTitle: "Blogs - Specialized by STC",
      ogDescription: "Insights and expertise from STC's communication specialists.",
      ogImage: "/assets/img/blog1.png",
      canonical: "/en/blogs"
    },
    ar: {
      title: "المدونات - متخصصون من stc",
      description: "استكشف الرؤى والخبرة من متخصصي الاتصالات في stc. اقرأ عن اتجاهات الصناعة وابتكارات التقنية وأفضل الممارسات في الاتصالات الحرجة.",
      keywords: "مدونات stc, رؤى الاتصالات, مدونة التقنية, مدونة الاتصالات الحرجة, خبرة stc",
      ogTitle: "المدونات - متخصصون من stc",
      ogDescription: "رؤى وخبرة من متخصصي الاتصالات في stc.",
      ogImage: "/assets/img/blog1.png",
      canonical: "/ar/blogs"
    }
  },

  // Fresh Graduates page
  'fresh-graduates': {
    en: {
      title: "Fresh Graduates - Careers at STC",
      description: "Start your career journey with STC's specialized communication team. Join our fresh graduates program and develop your skills in critical communications and technology innovation.",
      keywords: "STC fresh graduates, graduate jobs, entry level positions, communication careers, STC employment",
      ogTitle: "Fresh Graduates - Careers at STC",
      ogDescription: "Start your career with STC's specialized communication team.",
      ogImage: "/assets/img/careers/bg3.png",
      canonical: "/en/careers/fresh-graduates"
    },
    ar: {
      title: "الخريجون الجدد - الوظائف في stc",
      description: "ابدأ رحلتك المهنية مع فريق الاتصالات المتخصص من stc. انضم إلى برنامج الخريجين الجدد وطور مهاراتك في الاتصالات الحرجة والابتكار التقني.",
      keywords: "خريجون جدد stc, وظائف الخريجين, مناصب المبتدئين, وظائف الاتصالات, توظيف stc",
      ogTitle: "الخريجون الجدد - الوظائف في stc",
      ogDescription: "ابدأ مسيرتك المهنية مع فريق الاتصالات المتخصص من stc.",
      ogImage: "/assets/img/careers/bg3.png",
      canonical: "/ar/careers/fresh-graduates"
    }
  },

  // Experienced Professionals page
  'experienced-professionals': {
    en: {
      title: "Experienced Professionals - Careers at STC",
      description: "Join STC's specialized communication team as an experienced professional. Leverage your expertise in critical communications, technology innovation, and defense solutions.",
      keywords: "STC experienced professionals, senior positions, communication careers, technology jobs, STC employment",
      ogTitle: "Experienced Professionals - Careers at STC",
      ogDescription: "Join STC's team as an experienced professional in critical communications.",
      ogImage: "/assets/img/careers/bg1.png",
      canonical: "/en/careers/experienced-professionals"
    },
    ar: {
      title: "المهنيون ذوو الخبرة - الوظائف في stc",
      description: "انضم إلى فريق الاتصالات المتخصص من stc كمتخصص ذو خبرة. استفد من خبرتك في الاتصالات الحرجة والابتكار التقني وحلول الدفاع.",
      keywords: "متخصصون ذوو خبرة stc, مناصب عليا, وظائف الاتصالات, وظائف التقنية, توظيف stc",
      ogTitle: "المهنيون ذوو الخبرة - الوظائف في stc",
      ogDescription: "انضم إلى فريق stc كمتخصص ذو خبرة في الاتصالات الحرجة.",
      ogImage: "/assets/img/careers/bg1.png",
      canonical: "/ar/careers/experienced-professionals"
    }
  },

  // Cooperative Training page
  'cooperative-training': {
    en: {
      title: "Cooperative Training - Careers at STC",
      description: "Gain real-world experience through STC's cooperative training program. Bridge academic knowledge with practical application in specialized communications.",
      keywords: "STC cooperative training, internship, student training, communication training, STC education",
      ogTitle: "Cooperative Training - Careers at STC",
      ogDescription: "Gain real-world experience through STC's cooperative training program.",
      ogImage: "/assets/img/careers/bg2.png",
      canonical: "/en/careers/cooperative-training"
    },
    ar: {
      title: "التدريب التعاوني - الوظائف في stc",
      description: "احصل على خبرة عملية من خلال برنامج التدريب التعاوني من stc. اربط المعرفة الأكاديمية بالتطبيق العملي في الاتصالات المتخصصة.",
      keywords: "التدريب التعاوني stc, التدريب العملي, تدريب الطلاب, تدريب الاتصالات, تعليم stc",
      ogTitle: "التدريب التعاوني - الوظائف في stc",
      ogDescription: "احصل على خبرة عملية من خلال برنامج التدريب التعاوني من stc.",
      ogImage: "/assets/img/careers/bg2.png",
      canonical: "/ar/careers/cooperative-training"
    }
  },

  // Privacy Policy page
  privacy: {
    en: {
      title: "Privacy Policy - Specialized by STC",
      description: "Read STC's privacy policy to understand how we collect, use, and protect your personal information. Learn about our commitment to data security and privacy.",
      keywords: "STC privacy policy, data protection, privacy, STC data security, personal information",
      ogTitle: "Privacy Policy - Specialized by STC",
      ogDescription: "Learn about STC's commitment to data security and privacy protection.",
      canonical: "/en/privacy-policy"
    },
    ar: {
      title: "سياسة الخصوصية - متخصصون من stc",
      description: "اقرأ سياسة الخصوصية لـ stc لفهم كيفية جمع واستخدام وحماية معلوماتك الشخصية. تعرف على التزامنا بأمان البيانات والخصوصية.",
      keywords: "سياسة خصوصية stc, حماية البيانات, الخصوصية, أمان بيانات stc, المعلومات الشخصية",
      ogTitle: "سياسة الخصوصية - متخصصون من stc",
      ogDescription: "تعرف على التزام stc بأمان البيانات وحماية الخصوصية.",
      canonical: "/ar/privacy-policy"
    }
  },

  // Terms and Conditions page
  terms: {
    en: {
      title: "Terms and Conditions - Specialized by STC",
      description: "Review STC's terms and conditions for using our specialized communication services. Understand your rights and responsibilities when using our solutions.",
      keywords: "STC terms conditions, service terms, legal terms, STC agreement, terms of service",
      ogTitle: "Terms and Conditions - Specialized by STC",
      ogDescription: "Review STC's terms and conditions for using our communication services.",
      canonical: "/en/terms-and-conditions"
    },
    ar: {
      title: "الشروط والأحكام - متخصصون من stc",
      description: "راجع شروط وأحكام stc لاستخدام خدمات الاتصالات المتخصصة. فهم حقوقك ومسؤولياتك عند استخدام حلولنا.",
      keywords: "شروط وأحكام stc, شروط الخدمة, الشروط القانونية, اتفاقية stc, شروط الاستخدام",
      ogTitle: "الشروط والأحكام - متخصصون من stc",
      ogDescription: "راجع شروط وأحكام stc لاستخدام خدمات الاتصالات.",
      canonical: "/ar/terms-and-conditions"
    }
  }
};

// Function to generate metadata for a specific page and locale
export function generatePageMetadata(pageKey: string, locale: string): Metadata {
  const pageData = pageMetadata[pageKey];
  if (!pageData) {
    // Fallback to home page metadata
    return generatePageMetadata('home', locale);
  }

  const metadata = locale === 'ar' ? pageData.ar : pageData.en;

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    authors: [{ name: "STC" }],
    viewport: "width=device-width, initial-scale=1",
    robots: "index, follow",
    openGraph: {
      title: metadata.ogTitle || metadata.title,
      description: metadata.ogDescription || metadata.description,
      type: "website",
      locale: locale === 'ar' ? "ar_SA" : "en_US",
      images: metadata.ogImage ? [
        {
          url: metadata.ogImage,
          width: 1200,
          height: 630,
          alt: metadata.title,
        }
      ] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.ogTitle || metadata.title,
      description: metadata.ogDescription || metadata.description,
      images: metadata.ogImage ? [metadata.ogImage] : undefined,
    },
    alternates: {
      canonical: metadata.canonical,
    },
    icons: {
      icon: '/favicon.ico',
    },
  };
}

// Function to get page metadata for client components
export function getPageMetadata(pageKey: string, locale: string): PageMetadata {
  const pageData = pageMetadata[pageKey];
  if (!pageData) {
    return locale === 'ar' ? pageMetadata.home.ar : pageMetadata.home.en;
  }
  return locale === 'ar' ? pageData.ar : pageData.en;
} 