export interface Industry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  banner_image: string;
  about: string;
  about_title?: string;
  use_cases_description?: string;
  solutions: Array<{
    id: number;
    title: string;
    description: string;
    problem: string;
    image: string;
  }>;
  facts: Array<{
    id: number;
    title: string;
    icon: string;
  }>;
}

export const industriesData: Record<string, Industry> = {
  'hajj': {
    id: 'hajj',
    title: 'Hajj',
    subtitle: 'Crowd management... with precision and in seconds.',
    description: 'Hajj communication solutions designed to support the unique requirements of Hajj operations and pilgrim services.',
    banner_image: '/assets/img/industry/banner2.png',
    about: 'Hajj operations require specialized communication systems that can handle massive crowds, multiple languages, and critical safety requirements. Our solutions are designed specifically for these unique challenges.',
    about_title: 'Advanced solutions for crowd management and ensuring quick coordination during Hajj seasons.',
    use_cases_description: 'Hajj solutions that ensure safe and efficient crowd management for millions of pilgrims.',
    solutions: [
      {
        id: 1,
        title: 'Pilgrim Services',
        description: 'Communication for pilgrim support and guidance',
        problem: 'Poor coordination for millions of pilgrims',
        image: '/assets/img/industry/slide1.png'
      },
      {
        id: 2,
        title: 'Safety & Security',
        description: 'Emergency communication for Hajj security',
        problem: 'Inadequate emergency response for large crowds',
        image: '/assets/img/industry/slide2.png'
      },
      {
        id: 3,
        title: 'Logistics Management',
        description: 'Communication for Hajj logistics and operations',
        problem: 'Complex logistics coordination for massive events',
        image: '/assets/img/industry/slide3.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced pilgrim services and guidance',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved safety and security coordination',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Streamlined logistics management',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Multi-language support for international pilgrims',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'financial-and-banking-services': {
    id: 'financial-and-banking-services',
    title: 'Financial & Banking Services',
    subtitle: 'Data is protected. Transactions are secure.',
    description: 'Financial and banking communication solutions that ensure secure, reliable communication for critical financial operations.',
    banner_image: '/assets/img/industry/banner3-12.png',
    about: 'Financial institutions require the highest levels of security and reliability in their communication systems. Our solutions are designed to meet the stringent requirements of the financial sector.',
    about_title: 'Secure communications that support business continuity and data protection.',
    use_cases_description: 'Financial solutions that ensure secure transactions and reliable communication for banking operations.',
    solutions: [
      {
        id: 1,
        title: 'Banking Communication',
        description: 'Secure communication for banking operations',
        problem: 'Insecure communication for sensitive financial transactions',
        image: '/assets/img/industry/slide4.png'
      },
      {
        id: 2,
        title: 'Trading Systems',
        description: 'High-speed communication for trading operations',
        problem: 'Slow communication affecting trading performance',
        image: '/assets/img/industry/slide5.png'
      },
      {
        id: 3,
        title: 'Compliance & Security',
        description: 'Communication systems meeting regulatory requirements',
        problem: 'Non-compliance with financial regulations',
        image: '/assets/img/industry/slide6.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced banking security and compliance',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'High-speed trading communication',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Regulatory compliance assurance',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Secure financial transaction processing',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'public-services': {
    id: 'public-services',
    title: 'Public Services',
    subtitle: 'Infrastructure without interruption.',
    description: 'Public services communication solutions that support utilities, transportation, and other essential public services.',
    banner_image: '/assets/img/industry/banner3.png',
    about: 'Public services are essential to community well-being and require reliable communication systems that can support critical operations. Our solutions ensure these services remain operational under all conditions.',
    about_title: 'We connect the operations and maintenance teams through a reliable and encrypted network.',
    use_cases_description: 'Public services solutions that ensure reliable essential services for communities.',
    solutions: [
      {
        id: 1,
        title: 'Utility Communication',
        description: 'Communication for utility service operations',
        problem: 'Poor coordination between utility service teams',
        image: '/assets/img/industry/slide7.png'
      },
      {
        id: 2,
        title: 'Transportation Systems',
        description: 'Communication for transportation infrastructure',
        problem: 'Inefficient transportation system coordination',
        image: '/assets/img/industry/slide8.png'
      },
      {
        id: 3,
        title: 'Emergency Services',
        description: 'Communication for emergency service coordination',
        problem: 'Delayed emergency service response',
        image: '/assets/img/industry/slide9.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced utility service coordination',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved transportation system management',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Faster emergency service response',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Reliable public service operations',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'healthcare': {
    id: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Connected life. Faster response.',
    description: 'Healthcare communication solutions that ensure critical medical communications are always available, supporting patient care and emergency response.',
    banner_image: '/assets/img/industry/banner4.png',
    about: 'Our healthcare communication solutions are designed to support medical professionals in providing the best possible care. From emergency response to daily operations, our systems ensure reliable communication when it matters most.',
    about_title: 'We enable coordination between medical teams and healthcare centers.',
    use_cases_description: 'Healthcare solutions that enhance patient care and emergency response with reliable communication across all medical environments.',
    solutions: [
      {
        id: 1,
        title: 'Emergency Response Systems',
        description: 'Critical communication for emergency medical services',
        problem: 'Delayed response times in emergency medical situations',
        image: '/assets/img/industry/slide10.png'
      },
      {
        id: 2,
        title: 'Hospital Communication',
        description: 'Integrated communication for healthcare facilities',
        problem: 'Poor coordination between medical teams and departments',
        image: '/assets/img/industry/slide11.png'
      },
      {
        id: 3,
        title: 'Medical Device Connectivity',
        description: 'Secure connectivity for medical devices and equipment',
        problem: 'Insecure communication between medical devices',
        image: '/assets/img/industry/slide12.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced patient care coordination',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Faster emergency response times',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Secure medical device communication',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Real-time medical team coordination',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'public-safety': {
    id: 'public-safety',
    title: 'Public Safety',
    subtitle: 'Fast response. Constant security.',
    description: 'Public safety communication solutions that support law enforcement, fire departments, and emergency services in protecting communities.',
    banner_image: '/assets/img/industry/banner6.png',
    about: 'Our public safety solutions provide reliable communication infrastructure for law enforcement, fire departments, and emergency services. We understand the critical nature of public safety communications and design our systems accordingly.',
    about_title: 'We enhance the speed of coordination and response in emergencies.',
    use_cases_description: 'Public safety solutions that ensure rapid response and coordination for emergency services and law enforcement operations.',
    solutions: [
      {
        id: 1,
        title: 'Law Enforcement Communication',
        description: 'Secure communication for police and security forces',
        problem: 'Slow coordination between law enforcement units',
        image: '/assets/img/industry/slide13.png'
      },
      {
        id: 2,
        title: 'Fire & Rescue Systems',
        description: 'Emergency communication for fire departments',
        problem: 'Delayed emergency response coordination',
        image: '/assets/img/industry/slide14.png'
      },
      {
        id: 3,
        title: 'Emergency Management',
        description: 'Coordinated emergency response communication',
        problem: 'Poor coordination between emergency services',
        image: '/assets/img/industry/slide15.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced emergency response coordination',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Real-time law enforcement communication',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Improved fire and rescue operations',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Coordinated emergency management',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'real-estate': {
    id: 'real-estate',
    title: 'Real Estate',
    subtitle: 'Secure development. Smart communication.',
    description: 'Real estate communication solutions that support property management, security, and tenant services.',
    banner_image: '/assets/img/industry/banner7.png',
    about: 'Real estate operations require communication systems that can support property management, security, and tenant services. Our solutions provide the infrastructure needed for modern property management.',
    about_title: 'Field communication that simplifies the management of real estate projects and sites.',
    use_cases_description: 'Real estate solutions that enhance property management and tenant services.',
    solutions: [
      {
        id: 1,
        title: 'Property Management',
        description: 'Communication for property management operations',
        problem: 'Poor coordination between property management teams',
        image: '/assets/img/industry/slide16.png'
      },
      {
        id: 2,
        title: 'Security Systems',
        description: 'Communication for property security and access control',
        problem: 'Inadequate property security coordination',
        image: '/assets/img/industry/slide17.png'
      },
      {
        id: 3,
        title: 'Tenant Services',
        description: 'Communication platforms for tenant services',
        problem: 'Inefficient tenant service communication',
        image: '/assets/img/industry/slide18.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced property management coordination',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved property security systems',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Streamlined tenant services',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Smart real estate communication',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'defense': {
    id: 'defense',
    title: 'Defense',
    subtitle: 'Secure communication... for sensitive field operations.',
    description: 'Our defense solutions provide secure, reliable communication infrastructure for military operations, ensuring mission-critical communications are always available.',
    banner_image: '/assets/img/industry/banner14.png',
    about: 'The defense sector relies on continuous coordination between units and field command to ensure readiness and flexibility during operations and training across various locations. The nature of this sector demands maintaining information confidentiality and protecting operational data, while providing secure and reliable communication channels in all locations, including remote and desert areas. From securing field command to supporting logistical operations, real-time communication between teams and units is a fundamental pillar to ensure mission success and uphold the highest levels of safety and responsiveness.',
    about_title: 'Encrypted field communications for readiness in every mission.',
    use_cases_description: 'We provide advanced field communication infrastructure solutions that support the execution of military operations and training with the highest levels of security and operational efficiency across all environments.',
    solutions: [
      {
        id: 1,
        title: 'Secure Communication Networks',
        description: 'Smart communication systems equipped with advanced encryption to protect data.',
        problem: 'Protecting communications during the execution of sensitive operations.',
        image: '/assets/img/industry/slide27.png'
      },
      {
        id: 2,
        title: 'Push-to-Talk Devices',
        description: 'Push-to-Talk devices that are compatible with military operating environments.',
        problem: 'Weak or non-existent coverage in remote or desert locations.',
        image: '/assets/img/industry/slide28.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhancing readiness and response during sensitive field operations.',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Enhancing readiness and response during sensitive field operations.',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Tracking the movements of units during training and deployment.',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Direct coordination between patrols during the execution of military missions.',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'transportation-and-logistics': {
    id: 'transportation-and-logistics',
    title: 'Transportation & Logistics',
    subtitle: 'Your path is always connected.',
    description: 'Transportation and logistics communication solutions that support fleet management, supply chain operations, and transportation coordination.',
    banner_image: '/assets/img/industry/banner11.png',
    about: 'Transportation and logistics operations require reliable communication systems that can support fleet management, supply chain operations, and real-time coordination. Our solutions ensure efficient operations.',
    about_title: 'Direct communication between field teams and control centers.',
    use_cases_description: 'Transportation and logistics solutions that ensure efficient fleet management and supply chain operations.',
    solutions: [
      {
        id: 1,
        title: 'Fleet Management',
        description: 'Communication for fleet operations and tracking',
        problem: 'Poor fleet coordination and tracking',
        image: '/assets/img/industry/slide19.png'
      },
      {
        id: 2,
        title: 'Supply Chain',
        description: 'Communication for supply chain operations',
        problem: 'Inefficient supply chain coordination',
        image: '/assets/img/industry/slide20.png'
      },
      {
        id: 3,
        title: 'Transportation Coordination',
        description: 'Communication for transportation coordination',
        problem: 'Complex transportation coordination',
        image: '/assets/img/industry/slide21.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced fleet management and tracking',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved supply chain coordination',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Streamlined transportation coordination',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Real-time logistics operations',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'oil-and-gas': {
    id: 'oil-and-gas',
    title: 'Oil & Gas',
    subtitle: 'Continuous operation. Immediate control.',
    description: 'Oil and gas communication solutions designed for harsh environments and remote locations, ensuring reliable operations in challenging conditions.',
    banner_image: '/assets/img/industry/banner11-12.png',
    about: 'The oil and gas industry operates in some of the most challenging environments on Earth. Our communication solutions are designed to withstand extreme conditions while providing reliable connectivity for critical operations.',
    about_title: 'Secure and stable connectivity in industrial and remote locations.',
    use_cases_description: 'Oil and gas solutions that ensure reliable communication in harsh environments and remote locations for critical operations.',
    solutions: [
      {
        id: 1,
        title: 'Offshore Communication',
        description: 'Reliable communication for offshore operations',
        problem: 'Poor connectivity in remote offshore locations',
        image: '/assets/img/industry/slide22.png'
      },
      {
        id: 2,
        title: 'Pipeline Monitoring',
        description: 'Communication systems for pipeline infrastructure',
        problem: 'Lack of real-time monitoring in remote pipeline locations',
        image: '/assets/img/industry/slide23.png'
      },
      {
        id: 3,
        title: 'Refinery Operations',
        description: 'Industrial communication for refinery facilities',
        problem: 'Inadequate communication in harsh industrial environments',
        image: '/assets/img/industry/slide24.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced offshore communication reliability',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Real-time pipeline monitoring capabilities',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Robust refinery operations communication',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Harsh environment communication solutions',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'retail': {
    id: 'retail',
    title: 'Retail',
    subtitle: 'Your operations are protected... Moment by moment.',
    description: 'Retail communication solutions that support store operations, customer service, and retail management.',
    banner_image: '/assets/img/industry/banner14.png',
    about: 'Retail operations require communication systems that can support store operations, customer service, and management functions. Our solutions are designed to enhance retail efficiency and customer experience.',
    about_title: 'Instant connectivity that ensures store security and operational continuity.',
    use_cases_description: 'Retail solutions that enhance store operations and customer service efficiency.',
    solutions: [
      {
        id: 1,
        title: 'Store Operations',
        description: 'Communication for retail store operations',
        problem: 'Poor coordination between store staff and management',
        image: '/assets/img/industry/slide25.png'
      },
      {
        id: 2,
        title: 'Customer Service',
        description: 'Communication for customer service operations',
        problem: 'Inefficient customer service coordination',
        image: '/assets/img/industry/slide26.png'
      },
      {
        id: 3,
        title: 'Retail Management',
        description: 'Communication for retail management and coordination',
        problem: 'Inadequate retail management communication',
        image: '/assets/img/industry/slide27.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced store operations coordination',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved customer service efficiency',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Streamlined retail management',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Secure retail operations',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'entertainment-and-tourism': {
    id: 'entertainment-and-tourism',
    title: 'Entertainment & Tourism',
    subtitle: 'Seamless organization... to ensure an unforgettable experience',
    description: 'Entertainment and tourism communication solutions that support hospitality operations, events, tourist services, and destination management.',
    banner_image: '/assets/img/industry/banner16.png',
    about: 'Entertainment and tourism industries require communication systems that can support diverse operations, from hotels to tourist attractions and entertainment venues. Our solutions enhance guest experience and operational efficiency.',
    about_title: 'Comprehensive technical support that meets the demands of events, tourist destinations, and entertainment venues.',
    use_cases_description: 'Entertainment and tourism solutions that enhance guest experience and operational efficiency.',
    solutions: [
      {
        id: 1,
        title: 'Hospitality Communication',
        description: 'Communication for hotel and resort operations',
        problem: 'Poor coordination between hospitality staff',
        image: '/assets/img/industry/slide28.png'
      },
      {
        id: 2,
        title: 'Event & Entertainment',
        description: 'Communication for entertainment venues and events',
        problem: 'Inefficient event and entertainment coordination',
        image: '/assets/img/industry/slide29.png'
      },
      {
        id: 3,
        title: 'Destination Management',
        description: 'Communication for destination management and coordination',
        problem: 'Complex destination management coordination',
        image: '/assets/img/industry/slide30.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced hospitality operations',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved event and entertainment coordination',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Streamlined destination management',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Multi-language tourist support',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  },
  'industrial': {
    id: 'industrial',
    title: 'Industrial',
    subtitle: 'Your industrial operations are protected... Every moment, around the clock.',
    description: 'Industrial communication solutions designed for manufacturing, logistics, and industrial environments.',
    banner_image: '/assets/img/industry/banner15.png',
    about: 'Industrial environments require communication systems that can withstand harsh conditions while providing reliable connectivity for critical operations. Our solutions are built for industrial durability.',
    about_title: 'Instant communication that ensures the security of industrial facilities and the continuity of operations at all times.',
    use_cases_description: 'Industrial solutions that ensure reliable communication in harsh environments for critical operations.',
    solutions: [
      {
        id: 1,
        title: 'Manufacturing Communication',
        description: 'Communication systems for manufacturing operations',
        problem: 'Poor communication in noisy industrial environments',
        image: '/assets/img/industry/slide31.png'
      },
      {
        id: 2,
        title: 'Logistics Management',
        description: 'Communication for supply chain and logistics',
        problem: 'Inefficient logistics coordination in industrial settings',
        image: '/assets/img/industry/slide32.png'
      },
      {
        id: 3,
        title: 'Industrial IoT',
        description: 'Connectivity for industrial IoT applications',
        problem: 'Inadequate connectivity for industrial IoT devices',
        image: '/assets/img/industry/slide33.png'
      }
    ],
    facts: [
      {
        id: 1,
        title: 'Enhanced manufacturing communication',
        icon: '/assets/img/industry/icon56.png'
      },
      {
        id: 2,
        title: 'Improved logistics coordination',
        icon: '/assets/img/industry/icon57.png'
      },
      {
        id: 3,
        title: 'Robust industrial IoT connectivity',
        icon: '/assets/img/industry/icon58.png'
      },
      {
        id: 4,
        title: 'Harsh environment communication reliability',
        icon: '/assets/img/industry/icon59.png'
      }
    ]
  }
}; 