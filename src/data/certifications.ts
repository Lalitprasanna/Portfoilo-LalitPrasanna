/**
 * Add actual certificate URLs when available.
 * Cards remain non-clickable until a valid URL is provided.
 */

export const CERTIFICATE_URL_1 = 'CERTIFICATE_URL_1';
export const CERTIFICATE_URL_2 = 'CERTIFICATE_URL_2';
export const CERTIFICATE_URL_3 = 'CERTIFICATE_URL_3';
export const CERTIFICATE_URL_4 = 'CERTIFICATE_URL_4';
export const CERTIFICATE_URL_5 = 'CERTIFICATE_URL_5';

export type Certification = {
  provider: string;
  title: string;
  url: string;
};

export const certifications: Certification[] = [
  {
    provider: 'Wipro TalentNext',
    title: 'Java Full Stack',
    url: CERTIFICATE_URL_1
  },
  {
    provider: 'NPTEL',
    title: 'Joy of Computing Using Python',
    url: CERTIFICATE_URL_2
  },
  {
    provider: 'NPTEL',
    title: 'Reinforcement Learning',
    url: CERTIFICATE_URL_3
  },
  {
    provider: 'NPTEL',
    title: 'Internet of Things 4.0',
    url: CERTIFICATE_URL_4
  },
  {
    provider: 'NPTEL',
    title: 'Social Networks',
    url: CERTIFICATE_URL_5
  }
];

export const education = {
  degree: 'Bachelor of Engineering — Computer Science Engineering',
  institution: 'Rajalakshmi Engineering College, Chennai',
  duration: '2022 – 2026',
  cgpa: '7.4'
};

export const secondaryEducation = {
  degree: 'Higher Secondary Education',
  institution: "St. Joseph's Matriculation Higher Secondary School, Thanjavur",
  percentage: '78.33%'
};

/** A value is treated as a placeholder until replaced with a real URL. */
export const isPlaceholder = (value: string) =>
  !/^(https?:|mailto:|tel:|\/)/.test(value);
