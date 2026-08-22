/**
 * Central configuration for all personal details.
 * Replace the placeholder URLs below with the real ones — nothing else needs to change.
 */
export const personal = {
  name: 'Lalit Prasanna G',
  title: 'Java Full Stack Developer | Software Engineer',
  summary:
  'Computer Science Engineering graduate with hands-on experience building full-stack applications using Java, Spring Boot, React, MySQL, Spring Security, Hibernate/JPA, and REST APIs.',
  tagline: 'Building secure, scalable and user-focused full-stack applications.',
  objective:
  'Seeking an entry-level Java Developer or Software Engineer role.',
  email: 'lalitprasanna17@gmail.com',
  phone: '+91 6383942499',
  linkedin: 'https://www.linkedin.com/in/lalitprasanna-gnanasekaran/',
  github: 'https://github.com/Lalitprasanna',
  resume: `${import.meta.env.BASE_URL}resume/Lalit-Prasanna-Resume.pdf`,
  location: 'Chennai, India',
  availability: {
    show: true,
    label: 'Open to opportunities'
  }
} as const;

export const seo = {
  title: 'Lalit Prasanna G | Java Full Stack Developer',
  description:
  'Portfolio of Lalit Prasanna G, a Computer Science Engineering graduate and Java Full Stack Developer skilled in Java, Spring Boot, React, MySQL, Spring Security, Hibernate/JPA and REST APIs.'
} as const;

export const navSections = [
{ id: 'home', label: 'Home' },
{ id: 'about', label: 'About' },
{ id: 'skills', label: 'Skills' },
{ id: 'projects', label: 'Projects' },
{ id: 'education', label: 'Education' },
{ id: 'certifications', label: 'Certifications' },
{ id: 'contact', label: 'Contact' }] as
const;