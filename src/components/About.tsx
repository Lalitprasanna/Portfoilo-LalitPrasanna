import React from 'react';
import {
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  ShieldCheckIcon
} from 'lucide-react';

import { personal } from '../data/personal';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const focusAreas = [
  {
    icon: CodeIcon,
    title: 'Java & Spring Boot',
    body: 'Building backend applications using Core Java, Spring Boot, layered architecture, controllers, services and repositories.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Spring Security & JWT',
    body: 'Implementing JWT authentication, role-based authorization and secure access for different application users.'
  },
  {
    icon: LayersIcon,
    title: 'Microservices & REST APIs',
    body: 'Developing RESTful services, working with Spring Cloud Gateway and OpenFeign, and integrating frontend applications with backend APIs.'
  },
  {
    icon: DatabaseIcon,
    title: 'MySQL & Hibernate/JPA',
    body: 'Designing relational database structures and managing application data using MySQL, Hibernate and Spring Data JPA.'
  }
];

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        index="01"
        title="About"
        description="A Computer Science Engineering graduate focused on Java backend development, building secure and scalable applications using Spring Boot, Microservices and REST APIs."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal className="flex flex-col gap-6">
          <p className="text-[15px] leading-relaxed text-white/80">
            I&apos;m {personal.name}, a Java Backend Developer with hands-on
            experience building applications using Java, Spring Boot,
            Microservices, Spring Security and MySQL. I enjoy designing
            REST APIs, implementing authentication and authorization,
            managing databases and developing reliable backend services.
            I also have experience integrating backend applications with
            React-based frontends.
          </p>

          <div className="glass rounded-xl p-5">
            <span className="font-mono text-[11px] text-accent-soft">
              Career objective
            </span>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              {personal.objective}
            </p>
          </div>

          <div className="rounded-xl border border-line p-5">
            <span className="font-mono text-[11px] text-white/40">
              Developer philosophy
            </span>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70">
              Write clean, maintainable and secure code. Focus on
              well-structured backend architecture, efficient database
              operations and reliable API integrations while continuously
              learning and improving development skills.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area, i) => (
            <Reveal
              as="li"
              key={area.title}
              delay={i * 0.05}
              variant="scale"
            >
              <div className="glass group flex h-full flex-col rounded-xl p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/40">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                  <area.icon className="h-4 w-4" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-[15px] font-medium text-white">
                  {area.title}
                </h3>

                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {area.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
