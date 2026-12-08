/**
 * Central configuration for all personal details.
 */
export const personal = {
  name: 'Lalit Prasanna G',

  title: 'Java Backend Developer | Software Engineer',

  summary:
    'Entry-level Java Backend Developer and Computer Science Engineering graduate with hands-on experience building microservices-based applications using Core Java, Spring Boot, Spring Cloud Gateway, Hibernate/JPA, RESTful APIs, MySQL and Docker. Proficient in OOP, Data Structures and Algorithms (DSA), JWT security and Git. Eager to build scalable backend systems.',

  tagline:
    'Building secure, scalable and reliable backend applications.',

  objective:
    'Seeking an entry-level Java Developer or Java Backend Developer role.',

  email: 'lalitprasanna17@gmail.com',

  phone: '+91 6383942499',

  linkedin: 'https://www.linkedin.com/in/lalitprasanna-gnanasekaran/',

  github: 'https://github.com/Lalitprasanna',

  resume: `${import.meta.env.BASE_URL}resume/Lalit-Prasanna-Resume.pdf`,

  location: 'Bengaluru, India',

  availability: {
    show: true,
    label: 'Open to opportunities'
  }
} as const;

export const seo = {
  title: 'Lalit Prasanna G | Java Backend Developer',

  description:
    'Portfolio of Lalit Prasanna G, Computer Science Engineering graduate and Java Backend Developer skilled in Core Java, Spring Boot, Microservices, Spring Security, Hibernate, REST APIs, MySQL and Docker.'
} as const;

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'problem-solving', label: 'Problem Solving' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
] as const;