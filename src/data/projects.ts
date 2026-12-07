export const PROJECT_1_GITHUB_URL =
  'https://github.com/Lalitprasanna/food-ordering-system';

export const PROJECT_2_GITHUB_URL =
  'https://github.com/Lalitprasanna/EmployeeLeaveManagementSystem';

export const PROJECT_3_GITHUB_URL =
  'https://github.com/Lalitprasanna/Kovira_RMS';

export type Project = {
  id: string;
  index: string;
  name: string;
  subtitle?: string;
  stack: string[];
  overview: string;
  features: string[];
  implementation: string[];
  architecture: string[];
  highlights?: string[];
  github: string;
  mockRoutes: string[];
};

export const projects: Project[] = [
  {
    id: 'bitebox',
    index: '01',
    name: 'BiteBox',
    subtitle: 'Multi-Vendor Food Ordering Platform | Microservices Architecture',

    stack: [
      'Java',
      'Spring Boot',
      'Microservices',
      'Spring Cloud Gateway',
      'OpenFeign',
      'JWT',
      'MySQL',
      'Docker',
      'React Native',
      'TypeScript'
    ],

    overview:
      'Built a microservices-based multi-vendor food ordering platform with separate authentication, restaurant, order and payment services. Developed customer and restaurant manager applications.',

    features: [
      'Customer authentication',
      'Restaurant management',
      'Restaurant manager authentication',
      'Menu management',
      'Food ordering',
      'Order status management',
      'JWT authentication',
      'Role-based authorization',
      'Seller-specific data access',
      'Microservices architecture',
      'Stripe payment integration',
      'Cash on Delivery',
      'React Native customer application',
      'Restaurant manager application'
    ],

    implementation: [
      'Designed separate authentication, restaurant, order and payment microservices behind Spring Cloud API Gateway.',
      'Implemented JWT authentication with role-based and scope-based authorization.',
      'Integrated backend services using OpenFeign with timeouts and global exception handling.',
      'Implemented server-side order price validation and order status management.',
      'Integrated Stripe checkout with webhook-verified payments and Cash on Delivery.',
      'Containerized services using Docker Compose with MySQL.',
      'Built customer and seller applications using React Native Expo and TypeScript.'
    ],

    architecture: [
      'Customer / Restaurant Manager',
      'React Native',
      'Spring Cloud API Gateway',
      'Authentication Service',
      'Restaurant Service',
      'Order Service',
      'Payment Service',
      'OpenFeign',
      'MySQL',
      'Docker Compose'
    ],

    highlights: [
      'Microservices Architecture',
      'JWT Authentication',
      'Role-Based Authorization',
      'OpenFeign Communication',
      'Stripe Payment Integration',
      'Docker Containerization'
    ],

    github: PROJECT_1_GITHUB_URL,

    mockRoutes: [
      '/auth/login',
      '/restaurants',
      '/orders',
      '/payments'
    ]
  },

  {
    id: 'leave-management',
    index: '02',
    name: 'Employee Leave Management System',
    subtitle: 'Full-stack leave workflow with JWT-secured role separation',

    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Hibernate/JPA',
      'MySQL',
      'React.js',
      'Bootstrap',
      'REST API',
      'Maven',
      'Git',
      'Postman'
    ],

    overview:
      'Developed a full-stack Employee Leave Management System using Spring Boot and React, automating leave applications, approval workflows and leave balance management.',

    features: [
      'Employee leave applications',
      'Leave approval',
      'Leave rejection',
      'Leave balance management',
      'JWT-based authentication',
      'Role-based authorization',
      'Admin and Employee roles',
      'RESTful APIs',
      'Automatic leave balance updates',
      'Normalized MySQL database',
      'Hibernate/JPA integration',
      'Responsive React frontend'
    ],

    implementation: [
      'Developed RESTful APIs for leave application, approval and rejection.',
      'Implemented JWT authentication and role-based authorization using Spring Security.',
      'Used BCrypt password encryption for application security.',
      'Designed a normalized MySQL schema using Hibernate JPA.',
      'Integrated React frontend with backend APIs using Axios.',
      'Tested and debugged REST API endpoints using Postman.'
    ],

    architecture: [
      'React.js',
      'Axios',
      'REST APIs',
      'Spring Boot',
      'Spring Security + JWT',
      'Hibernate/JPA',
      'MySQL'
    ],

    highlights: [
      'JWT Authentication',
      'Role-Based Authorization',
      'Leave Workflow Automation',
      'Database Normalization',
      'REST API Integration',
      'Responsive UI'
    ],

    github: PROJECT_2_GITHUB_URL,

    mockRoutes: [
      '/dashboard',
      '/leaves/apply',
      '/admin/approvals'
    ]
  },

  {
    id: 'kovira-rms',
    index: '03',
    name: 'Kovira Heritage RMS',
    subtitle: 'Resource Management System with role-based access and inventory protection',

    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Thymeleaf',
      'MySQL',
      'Maven',
      'Tailwind CSS'
    ],

    overview:
      'Developed a Resource Management System with multiple user roles, inventory management, shopping cart functionality and multi-address checkout.',

    features: [
      'Admin role',
      'Cashier role',
      'Buyer role',
      'Role-based access control',
      'Spring Security',
      'Database transaction validation',
      'Inventory protection',
      'Out-of-stock prevention',
      'Shopping cart',
      'Multi-address checkout',
      'Automated low-inventory email notifications',
      'JavaMailSender integration'
    ],

    implementation: [
      'Implemented multi-role access control using Spring Security.',
      'Configured atomic database transaction validations to prevent out-of-stock issues.',
      'Developed asynchronous JavaMailSender handlers to alert administrators when inventory reaches three units or fewer.',
      'Built shopping cart services and multi-address checkout flows using Spring Data JPA repositories.',
      'Used MySQL for relational data persistence.'
    ],

    architecture: [
      'Thymeleaf',
      'Spring Boot',
      'Spring Security',
      'Business Logic',
      'Spring Data JPA',
      'MySQL'
    ],

    highlights: [
      'Role-Based Security',
      'Transaction Validation',
      'Inventory Management',
      'Shopping Cart',
      'Multi-Address Checkout',
      'Automated Notifications'
    ],

    github: PROJECT_3_GITHUB_URL,

    mockRoutes: [
      '/admin/inventory',
      '/cart',
      '/checkout'
    ]
  }
];

export type TimelineEntry = {
  year: string;
  title: string;
  detail: string;
};

export const timeline: TimelineEntry[] = [
  {
    year: '2022',
    title: 'Started Bachelor of Engineering',
    detail:
      'Computer Science Engineering at Rajalakshmi Engineering College, Chennai.'
  },
  {
    year: '2025',
    title: 'Java Full Stack Development',
    detail:
      'Completed Java Full Stack training through Wipro TalentNext.'
  },
  {
    year: '2025–2026',
    title: 'Software Development Training',
    detail:
      'Trainee at FITA Academy, focusing on software development.'
  },
  {
    year: '2026',
    title: 'Backend & Microservices Projects',
    detail:
      'Built BiteBox, Employee Leave Management System and Kovira Heritage RMS using Java and Spring Boot.'
  },
  {
    year: '2026',
    title: 'Computer Science Engineering Graduate',
    detail:
      'Completed B.E. in Computer Science Engineering with a CGPA of 7.4.'
  }
];
