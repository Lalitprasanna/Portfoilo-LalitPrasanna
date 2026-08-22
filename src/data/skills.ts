export type Skill = {
  name: string;
  /** Where this technology appears in the resume-backed project experience. */
  context: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
{
  id: 'languages',
  title: 'Languages',
  skills: [
  { name: 'Java', context: 'Primary language for both full-stack projects, including all Spring Boot service and entity layers.' },
  { name: 'JavaScript', context: 'Used across the React frontend of the Employee Leave Management System.' },
  { name: 'Python', context: 'Studied through coursework and the NPTEL Joy of Computing Using Python certification.' },
  { name: 'SQL', context: 'Schema design and queries against the normalized MySQL databases in both projects.' },
  { name: 'C', context: 'Foundation language from Computer Science Engineering coursework.' }]

},
{
  id: 'backend',
  title: 'Backend',
  skills: [
  { name: 'Spring Boot', context: 'Application backbone for the Leave Management System and Kovira Heritage RMS.' },
  { name: 'Spring Security', context: 'JWT authentication and role-based authorization for Admin, Employee, Cashier and Buyer roles.' },
  { name: 'Spring Data JPA', context: 'Repository layer and database transaction handling in Kovira Heritage RMS.' },
  { name: 'Hibernate', context: 'ORM mapping between Java entities and the MySQL schema in the Leave Management System.' },
  { name: 'RESTful APIs', context: 'Leave application, approval, rejection and balance endpoints, tested with Postman.' }]

},
{
  id: 'frontend',
  title: 'Frontend',
  skills: [
  { name: 'React.js', context: 'Responsive frontend of the Employee Leave Management System, integrated with backend APIs.' },
  { name: 'HTML5', context: 'Semantic markup across both project interfaces.' },
  { name: 'CSS3', context: 'Layout and styling foundation used throughout project UIs.' },
  { name: 'Bootstrap', context: 'Component styling used in project interfaces.' },
  { name: 'Tailwind CSS', context: 'Utility-first styling — including this portfolio.' },
  { name: 'Thymeleaf', context: 'Server-rendered views for Kovira Heritage RMS.' }]

},
{
  id: 'database',
  title: 'Database',
  skills: [
  { name: 'MySQL', context: 'Normalized schema design and persistence layer for both full-stack projects.' }]

},
{
  id: 'tools',
  title: 'Tools',
  skills: [
  { name: 'Git', context: 'Version control and source management for project work.' },
  { name: 'GitHub', context: 'Repository hosting for both full-stack projects.' },
  { name: 'Maven', context: 'Build and dependency management for the Spring Boot projects.' },
  { name: 'Postman', context: 'API testing for the Leave Management System REST endpoints.' },
  { name: 'IntelliJ IDEA', context: 'Primary IDE for Java and Spring Boot development.' },
  { name: 'Eclipse', context: 'IDE used for Java and Spring Boot development.' },
  { name: 'VS Code', context: 'Editor used for frontend development.' }]

}];


export type CoreConcept = {
  name: string;
  short: string;
  description: string;
};

export const coreConcepts: CoreConcept[] = [
{
  name: 'Object-Oriented Programming',
  short: 'OOP',
  description: 'Encapsulation, inheritance and polymorphism applied through Java entity, service and controller layers.'
},
{
  name: 'Data Structures & Algorithms',
  short: 'DSA',
  description: 'Core problem-solving foundation from Computer Science Engineering coursework.'
},
{
  name: 'Database Management Systems',
  short: 'DBMS',
  description: 'Normalization and relational modelling applied to the MySQL schemas in both projects.'
},
{
  name: 'Operating Systems',
  short: 'OS',
  description: 'Processes, memory and concurrency fundamentals from coursework.'
},
{
  name: 'Computer Networks',
  short: 'Networks',
  description: 'Protocol and client-server fundamentals behind REST API communication.'
},
{
  name: 'Clean Code Principles',
  short: 'Clean Code',
  description: 'Readable naming, small focused methods and clear layer separation across project code.'
}];


export const stackLayers = [
{
  id: 'frontend',
  title: 'Frontend',
  note: 'Interface layer',
  items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Thymeleaf']
},
{
  id: 'backend',
  title: 'Backend',
  note: 'Application layer',
  items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'Hibernate/JPA']
},
{
  id: 'database',
  title: 'Database',
  note: 'Persistence layer',
  items: ['MySQL']
},
{
  id: 'tools',
  title: 'Development Tools',
  note: 'Workflow',
  items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code']
}];