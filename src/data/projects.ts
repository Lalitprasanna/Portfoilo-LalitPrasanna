export const PROJECT_1_GITHUB_URL = 'https://github.com/Lalitprasanna/EmployeeLeaveManagementSystem';
export const PROJECT_2_GITHUB_URL = 'https://github.com/Lalitprasanna/Kovira_RMS';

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
  /** Decorative browser-mockup route labels */
  mockRoutes: string[];
};

export const projects: Project[] = [
{
  id: 'leave-management',
  index: '01',
  name: 'Employee Leave Management System',
  subtitle: 'Full-stack leave workflow with JWT-secured role separation',
  stack: [
  'Java',
  'Spring Boot',
  'React.js',
  'Spring Security',
  'JWT',
  'MySQL',
  'Hibernate/JPA'],

  overview:
  'Developed a full-stack application for managing employee leave applications, approvals, rejections, and leave balances.',
  features: [
  'Employee leave applications',
  'Leave approval',
  'Leave rejection',
  'Leave balance management',
  'JWT-based authentication',
  'Role-based authorization',
  'Admin and Employee roles',
  'RESTful APIs',
  'Automatic leave balance management',
  'Normalized MySQL database',
  'Hibernate/JPA integration',
  'Responsive React frontend'],

  implementation: [
  'Backend API integration between the React frontend and Spring Boot services',
  'Postman API testing across leave application, approval and rejection endpoints',
  'Git and GitHub source management',
  'Normalized MySQL schema mapped through Hibernate/JPA'],

  architecture: [
  'React.js',
  'REST APIs',
  'Spring Boot',
  'Spring Security + JWT',
  'Hibernate/JPA',
  'MySQL'],

  github: PROJECT_1_GITHUB_URL,
  mockRoutes: ['/dashboard', '/leaves/apply', '/admin/approvals']
},
{
  id: 'kovira-rms',
  index: '02',
  name: 'Kovira Heritage RMS',
  subtitle: 'Resource Management System with role-based access and inventory protection',
  stack: [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Spring Data JPA',
  'MySQL',
  'Thymeleaf'],

  overview:
  'Developed a resource management application with multiple user roles including Admin, Cashier, and Buyer.',
  features: [
  'Admin role',
  'Cashier role',
  'Buyer role',
  'Role-based access control',
  'Spring Security',
  'Database transaction validation',
  'Inventory protection',
  'Out-of-stock prevention',
  'Dynamic shopping cart',
  'Multi-address checkout',
  'Automated low-inventory email notifications',
  'JavaMailSender'],

  implementation: [
  'Role-based access control implemented with Spring Security',
  'Database transaction validation to prevent inventory and out-of-stock issues',
  'Automated low-inventory email notifications using JavaMailSender',
  'Spring Data JPA and MySQL for database management'],

  architecture: [
  'Users',
  'Spring Security',
  'Role-Based Access',
  'Business Logic',
  'Spring Data JPA',
  'MySQL'],

  highlights: [
  'Role-Based Security',
  'Transaction Validation',
  'Inventory Management',
  'Shopping Cart',
  'Multi-Address Checkout',
  'Automated Notifications'],

  github: PROJECT_2_GITHUB_URL,
  mockRoutes: ['/admin/inventory', '/cart', '/checkout']
}];


export type TimelineEntry = {
  year: string;
  title: string;
  detail: string;
};

export const timeline: TimelineEntry[] = [
{
  year: '2022',
  title: 'Started Bachelor of Engineering',
  detail: 'Computer Science Engineering at Rajalakshmi Engineering College, Chennai.'
},
{
  year: '',
  title: 'Java Full Stack Development',
  detail: 'Focused on Java, Spring Boot, Spring Security, Hibernate/JPA, React and MySQL.'
},
{
  year: '',
  title: 'Full-Stack Projects',
  detail: 'Built the Employee Leave Management System and Kovira Heritage RMS.'
},
{
  year: '2026',
  title: 'Computer Science Engineering Graduate',
  detail: 'Seeking a Java Developer / Software Engineer opportunity.'
}];