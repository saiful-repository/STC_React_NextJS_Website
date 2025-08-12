export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface Solution {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  banner_image: string;
  features: Array<{
    id: number;
    title: string;
    description: string;
    icon: string;
  }>;
  benefits: Array<{
    id: number;
    title: string;
    description: string;
  }>;
  specifications: Array<{
    id: number;
    title: string;
    value: string;
  }>;
  faqs: FAQItem[];
}

export const solutionsData: Record<string, Solution> = {
  'business-critical-network': {
    id: 'business-critical-network',
    title: 'Business Critical Network by STC',
    subtitle: 'Comprehensive Coverage. Uninterrupted Communication',
    description: 'A robust infrastructure designed to support your critical operations through a dedicated network that performs even under the most demanding conditions.',
    banner_image: '/assets/img/solution/solution-img4.png',
    features: [
      {
        id: 1,
        title: 'High Availability',
        description: '99.99% uptime guarantee with redundant systems',
        icon: '/assets/img/s-icon1.png'
      },
      {
        id: 2,
        title: 'Secure Communication',
        description: 'End-to-end encryption for all communications',
        icon: '/assets/img/s-icon2.png'
      },
      {
        id: 3,
        title: 'Scalable Architecture',
        description: 'Grows with your business needs',
        icon: '/assets/img/s-icon3.png'
      }
    ],
    benefits: [
      {
        id: 1,
        title: 'Reduced Downtime',
        description: 'Minimize operational disruptions with our reliable network infrastructure'
      },
      {
        id: 2,
        title: 'Enhanced Security',
        description: 'Protect sensitive communications with military-grade encryption'
      },
      {
        id: 3,
        title: 'Cost Efficiency',
        description: 'Optimize your communication costs with our scalable solutions'
      }
    ],
    specifications: [
      {
        id: 1,
        title: 'Uptime',
        value: '99.99%'
      },
      {
        id: 2,
        title: 'Latency',
        value: '< 50ms'
      },
      {
        id: 3,
        title: 'Encryption',
        value: 'AES-256'
      }
    ],
    faqs: [
      {
        id: 1,
        question: 'What makes BCN different from regular internet connections?',
        answer: 'BCN operates on a completely separate, dedicated network infrastructure that provides guaranteed performance and enhanced security for critical operations.'
      },
      {
        id: 2,
        question: 'Can BCN handle high-volume data transmission?',
        answer: 'Yes, BCN is designed to handle large volumes of data with low latency and high reliability for mission-critical applications.'
      },
      {
        id: 3,
        question: 'How quickly can BCN be deployed?',
        answer: 'BCN deployment typically takes 2-4 weeks depending on the scope and requirements of your organization.'
      }
    ]
  },
  'event-management-platform': {
    id: 'event-management-platform',
    title: 'Event Management Platform EMP',
    subtitle: 'Comprehensive Overview.Full Control',
    description: 'A comprehensive digital platform for event and crisis management, enabling planning, supervision, and documentation of all operations from initiation to completion.',
    banner_image: '/assets/img/solution/solution-img3.png',
    features: [
      {
        id: 1,
        title: 'Real-time Coordination',
        description: 'Instant communication between all event staff',
        icon: '/assets/img/s-icon4.png'
      },
      {
        id: 2,
        title: 'Resource Management',
        description: 'Track and manage all event resources efficiently',
        icon: '/assets/img/s-icon5.png'
      },
      {
        id: 3,
        title: 'Emergency Response',
        description: 'Quick response protocols for any emergency situation',
        icon: '/assets/img/s-icon6.png'
      }
    ],
    benefits: [
      {
        id: 1,
        title: 'Improved Coordination',
        description: 'Streamline event operations with real-time communication'
      },
      {
        id: 2,
        title: 'Enhanced Safety',
        description: 'Ensure participant safety with emergency response systems'
      },
      {
        id: 3,
        title: 'Operational Efficiency',
        description: 'Reduce costs and improve event outcomes'
      }
    ],
    specifications: [
      {
        id: 1,
        title: 'Response Time',
        value: '< 30 seconds'
      },
      {
        id: 2,
        title: 'Coverage',
        value: 'Global'
      },
      {
        id: 3,
        title: 'Capacity',
        value: 'Unlimited users'
      }
    ],
    faqs: [
      {
        id: 1,
        question: 'What types of events can EMP manage?',
        answer: 'EMP can manage various events including conferences, festivals, sports events, emergency situations, and large-scale public gatherings.'
      },
      {
        id: 2,
        question: 'Does EMP integrate with existing security systems?',
        answer: 'Yes, EMP seamlessly integrates with various security systems, cameras, and emergency response tools.'
      },
      {
        id: 3,
        question: 'How does EMP handle emergency situations?',
        answer: 'EMP provides instant alert systems, evacuation protocols, and real-time coordination tools for emergency response teams.'
      }
    ]
  },
  'forun': {
    id: 'forun',
    title: 'Forun by stc',
    subtitle: 'Notify. Coordinate. Control.',
    description: 'A field response system that enables teams to send reports, pinpoint locations, and organize tasks in real time through a simple and secure interface.',
    banner_image: '/assets/img/solution/solution-img1.png',
    features: [
      {
        id: 1,
        title: 'Push-to-Talk',
        description: 'Instant voice communication with group channels',
        icon: '/assets/img/s-icon7.png'
      },
      {
        id: 2,
        title: 'Data Sharing',
        description: 'Secure file and data sharing capabilities',
        icon: '/assets/img/s-icon8.png'
      },
      {
        id: 3,
        title: 'Location Services',
        description: 'Real-time location tracking and mapping',
        icon: '/assets/img/s-icon9.png'
      }
    ],
    benefits: [
      {
        id: 1,
        title: 'Enhanced Communication',
        description: 'Improve team coordination with instant voice and data sharing'
      },
      {
        id: 2,
        title: 'Operational Visibility',
        description: 'Track team locations and activities in real-time'
      },
      {
        id: 3,
        title: 'Cost Savings',
        description: 'Reduce communication costs with integrated solutions'
      }
    ],
    specifications: [
      {
        id: 1,
        title: 'Voice Quality',
        value: 'HD Audio'
      },
      {
        id: 2,
        title: 'Data Transfer',
        value: 'Up to 100MB/s'
      },
      {
        id: 3,
        title: 'Battery Life',
        value: '24+ hours'
      }
    ],
    faqs: [
      {
        id: 1,
        question: 'What devices are compatible with Forun?',
        answer: 'Forun works on smartphones, tablets, rugged field devices, and specialized communication equipment.'
      },
      {
        id: 2,
        question: 'How secure is Forun communication?',
        answer: 'Forun uses end-to-end encryption and secure protocols to ensure all communications remain confidential and protected.'
      },
      {
        id: 3,
        question: 'Can Forun work offline?',
        answer: 'Forun has offline capabilities for critical functions and will sync data once connectivity is restored.'
      }
    ]
  },
  'push-to-talk-over-satellite': {
    id: 'push-to-talk-over-satellite',
    title: 'Push-to-Talk over Satellite',
    subtitle: 'Communication without coverage limits.',
    description: 'Push-to-Talk over Satellite is a field-ready solution that enables instant and secure communication in remote or out-of-coverage areas using specialized devices and advanced technologies without the need for any ground infrastructure.',
    banner_image: '/assets/img/solution/solution-img5.png',
    features: [
      {
        id: 1,
        title: 'Global Coverage',
        description: 'Communication anywhere on Earth',
        icon: '/assets/img/s-icon10.png'
      },
      {
        id: 2,
        title: 'Weather Resistant',
        description: 'Reliable operation in all weather conditions',
        icon: '/assets/img/s-icon11.png'
      },
      {
        id: 3,
        title: 'Emergency Ready',
        description: 'Critical communication during emergencies',
        icon: '/assets/img/s-icon12.png'
      }
    ],
    benefits: [
      {
        id: 1,
        title: 'Global Reach',
        description: 'Stay connected anywhere in the world'
      },
      {
        id: 2,
        title: 'Reliability',
        description: 'Dependable communication in any environment'
      },
      {
        id: 3,
        title: 'Emergency Support',
        description: 'Critical communication when it matters most'
      }
    ],
    specifications: [
      {
        id: 1,
        title: 'Coverage',
        value: 'Global'
      },
      {
        id: 2,
        title: 'Latency',
        value: '< 500ms'
      },
      {
        id: 3,
        title: 'Uptime',
        value: '99.9%'
      }
    ],
    faqs: [
      {
        id: 1,
        question: 'How does satellite communication work in remote areas?',
        answer: 'Our satellite system provides direct communication links bypassing terrestrial infrastructure, ensuring connectivity anywhere on Earth.'
      },
      {
        id: 2,
        question: 'What is the coverage area for satellite PTT?',
        answer: 'The service provides global coverage including oceans, deserts, mountains, and other remote locations.'
      },
      {
        id: 3,
        question: 'Are there any weather limitations?',
        answer: 'The satellite system is designed to operate in most weather conditions, with minimal impact from rain or storms.'
      }
    ]
  },
  'tetra': {
    id: 'tetra',
    title: 'TETRA',
    subtitle: 'Transparency. Security. Precision',
    description: 'A secure radio network for critical communications, dedicated to emergency and safety teams. Robust coverage, high reliability, and stable operation across all locations.',
    banner_image: '/assets/img/solution/solution-img2.png',
    features: [
      {
        id: 1,
        title: 'Digital Security',
        description: 'Advanced encryption and authentication',
        icon: '/assets/img/s-icon13.png'
      },
      {
        id: 2,
        title: 'Group Communication',
        description: 'Efficient group and individual calling',
        icon: '/assets/img/s-icon14.png'
      },
      {
        id: 3,
        title: 'Data Services',
        description: 'Text messaging and data transmission',
        icon: '/assets/img/s-icon15.png'
      }
    ],
    benefits: [
      {
        id: 1,
        title: 'Security',
        description: 'Military-grade encryption for sensitive communications'
      },
      {
        id: 2,
        title: 'Efficiency',
        description: 'Optimized for professional use cases'
      },
      {
        id: 3,
        title: 'Reliability',
        description: 'Proven technology for critical communications'
      }
    ],
    specifications: [
      {
        id: 1,
        title: 'Frequency',
        value: '380-400 MHz'
      },
      {
        id: 2,
        title: 'Encryption',
        value: 'AES-256'
      },
      {
        id: 3,
        title: 'Range',
        value: 'Up to 50km'
      }
    ],
    faqs: [
      {
        id: 1,
        question: 'What is the fundamental difference between "TETRA" and traditional communication services?',
        answer: '"TETRA" provides a closed operational network, disconnected from the internet, offering encrypted and secure communications ideal for sensitive field operations.'
      },
      {
        id: 2,
        question: 'Does the service operate in border or remote areas?',
        answer: 'Yes, "TETRA" is designed to cover vital facilities and areas not reached by commercial networks.'
      },
      {
        id: 3,
        question: 'Are the devices used in "TETRA" able to withstand harsh conditions?',
        answer: 'Certainly, the devices are resistant to shocks, water, dust, and operate efficiently in harsh environmental conditions.'
      },
      {
        id: 4,
        question: 'Can closed channels be dedicated to each team or task?',
        answer: 'Yes, encrypted channels can be set up for each entity to ensure communication privacy and fast coordination without interference.'
      },
      {
        id: 5,
        question: 'How is integration done with command and control rooms?',
        answer: 'Devices are connected to a centralized control system that enables team tracking and the sending of immediate orders from the operations room.'
      },
      {
        id: 6,
        question: 'Which sectors benefit from "TETRA"?',
        answer: 'Security, defense, oil, public safety, and airports sectors directly benefit from the advantages of "TETRA."'
      },
      {
        id: 7,
        question: 'How can one subscribe to "TETRA"?',
        answer: 'You can easily get started by contacting the Specialized by STC team, where the team will assess your facility\'s needs, provide customized consultation, then activate the service and deliver the appropriate operational solutions for you as quickly as possible.'
      }
    ]
  }
}; 