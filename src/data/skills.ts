export type Skill = {
  name: string;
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
    title: 'Programming Languages',
    skills: [
      { name: 'Java', context: 'Primary programming language used for backend development, microservices, business logic and application development.' },
      { name: 'JavaScript', context: 'Used for React.js frontend development and integrating frontend applications with REST APIs.' },
      { name: 'SQL', context: 'Used for database queries, relational data management and schema operations.' },
      { name: 'Python', context: 'Knowledge of Python programming, problem-solving and Data Structures and Algorithms.' },
      { name: 'C', context: 'Programming fundamentals and problem-solving.' },
      { name: 'PHP', context: 'Additional programming language included in technical skill set.' }
    ]
  },
  {
    id: 'core-java',
    title: 'Core Java & Fundamentals',
    skills: [
      { name: 'Object-Oriented Programming', context: 'Encapsulation, inheritance, polymorphism and abstraction.' },
      { name: 'Collections Framework', context: 'Working with Java collections for efficient data management.' },
      { name: 'Exception Handling', context: 'Managing application errors and implementing exception-handling mechanisms.' },
      { name: 'Multithreading', context: 'Understanding concurrent execution and Java thread management.' },
      { name: 'Data Structures & Algorithms', context: 'Problem-solving, algorithmic thinking and coding practice.' },
      { name: 'JDBC', context: 'Java database connectivity and relational database operations.' },
      { name: 'Java 8+', context: 'Modern Java programming features and language fundamentals.' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Spring Framework', context: 'Java application development using the Spring ecosystem.' },
      { name: 'Spring Boot', context: 'Built backend applications and REST APIs for multiple projects.' },
      { name: 'Spring Security', context: 'Implemented JWT authentication and role-based authorization.' },
      { name: 'Spring Data JPA', context: 'Database persistence and repository management.' },
      { name: 'Hibernate ORM', context: 'Object-relational mapping between Java entities and relational databases.' },
      { name: 'Microservices', context: 'Designed a multi-service food ordering platform with separate authentication, restaurant, order and payment services.' },
      { name: 'Spring Cloud Gateway', context: 'API Gateway implementation for routing requests across microservices.' },
      { name: 'OpenFeign', context: 'Inter-service communication between backend microservices.' },
      { name: 'RESTful APIs', context: 'Designed and integrated REST APIs for application functionality.' },
      { name: 'JWT Authentication', context: 'Token-based authentication and authorization for customer and manager roles.' }
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', context: 'Developed frontend interfaces and integrated them with Spring Boot backend APIs.' },
      { name: 'HTML5', context: 'Semantic markup and frontend application structure.' },
      { name: 'CSS3', context: 'Responsive layouts and frontend styling.' },
      { name: 'Tailwind CSS', context: 'Utility-first CSS styling for web interfaces.' },
      { name: 'Bootstrap', context: 'Responsive UI components and frontend layouts.' },
      { name: 'Thymeleaf', context: 'Server-side rendering for Java web applications.' }
    ]
  },
  {
    id: 'database',
    title: 'Databases',
    skills: [
      { name: 'MySQL', context: 'Database design, relational queries and persistence for Spring Boot applications.' },
      { name: 'PostgreSQL', context: 'Relational database technology included in technical skill set.' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    skills: [
      { name: 'Docker', context: 'Containerized microservices and application services using Docker Compose.' },
      { name: 'Maven', context: 'Build automation and dependency management for Java applications.' },
      { name: 'Git', context: 'Version control and source code management.' },
      { name: 'GitHub', context: 'Source code hosting and project version management.' },
      { name: 'Postman', context: 'Testing and debugging REST API endpoints.' },
      { name: 'IntelliJ IDEA', context: 'Java and Spring Boot application development.' },
      { name: 'VS Code', context: 'Frontend development and code editing.' }
    ]
  }
];

export type CoreConcept = {
  name: string;
  short: string;
  description: string;
};

export const coreConcepts: CoreConcept[] = [
  {
    name: 'Object-Oriented Programming',
    short: 'OOP',
    description: 'Encapsulation, inheritance, polymorphism and abstraction applied in Java application development.'
  },
  {
    name: 'Data Structures & Algorithms',
    short: 'DSA',
    description: 'Problem-solving, algorithmic thinking and efficient data organization.'
  },
  {
    name: 'Database Management Systems',
    short: 'DBMS',
    description: 'Relational database design, normalization, SQL queries and data persistence.'
  },
  {
    name: 'Operating Systems',
    short: 'OS',
    description: 'Understanding operating system fundamentals, processes, memory and concurrency.'
  },
  {
    name: 'Computer Networks',
    short: 'Networks',
    description: 'Client-server communication, networking fundamentals and REST API communication.'
  },
  {
    name: 'Microservices Architecture',
    short: 'Microservices',
    description: 'Building independent backend services and integrating them through API Gateway and inter-service communication.'
  }
];

export const stackLayers = [
  {
    id: 'frontend',
    title: 'Frontend',
    note: 'User interface layer',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS']
  },
  {
    id: 'backend',
    title: 'Backend',
    note: 'Application and business logic',
    items: ['Java', 'Spring Boot', 'Spring Security', 'Microservices', 'REST APIs', 'Hibernate/JPA', 'OpenFeign']
  },
  {
    id: 'database',
    title: 'Database',
    note: 'Data persistence layer',
    items: ['MySQL', 'PostgreSQL']
  },
  {
    id: 'tools',
    title: 'Development & Deployment',
    note: 'Development workflow',
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code']
  }
];
