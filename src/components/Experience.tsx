import React from 'react';
import { BriefcaseBusinessIcon, CodeIcon } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const experiences = [
  {
    company: 'FITA Academy',
    role: 'Trainee',
    duration: 'November 2025 – July 2026',
    icon: BriefcaseBusinessIcon,
    description:
      'Gained practical development experience and worked on full-stack application development.',
    responsibilities: [
      'Worked with Java and Spring Boot for backend application development.',
      'Developed and tested application features using Hibernate and MySQL.',
      'Worked with React to build and integrate frontend components.',
      'Practiced REST API development and database integration.'
    ],
    technologies: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React']
  },
  {
    company: 'Wipro TalentNext',
    role: 'Java Full Stack Trainee Developer',
    duration: 'July 2025 – October 2025',
    icon: CodeIcon,
    description:
      'Completed Java Full Stack development training through the Wipro TalentNext program.',
    responsibilities: [
      'Learned Java programming and object-oriented programming concepts.',
      'Practiced backend development and database connectivity.',
      'Worked with full-stack development technologies.',
      'Strengthened problem-solving and application development skills.'
    ],
    technologies: ['Java', 'SQL', 'Spring Boot', 'Hibernate', 'React']
  }
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        index="03"
        title="Experience"
        description="My professional training journey and practical experience in Java and full-stack application development."
      />

      <div className="mt-12 space-y-6">
        {experiences.map((experience, index) => {
          const Icon = experience.icon;

          return (
            <Reveal key={experience.company} delay={index * 0.08}>
              <div className="glass rounded-xl border border-line p-6 transition-colors duration-200 hover:border-accent/40 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {experience.company}
                      </h3>

                      <p className="mt-1 text-sm text-accent-soft">
                        {experience.role}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-white/45">
                    {experience.duration}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted">
                  {experience.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-white/70"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-xs text-white/65"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
