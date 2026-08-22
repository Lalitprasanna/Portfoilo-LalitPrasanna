import React from 'react';
import { CodeIcon, DatabaseIcon, LayersIcon, ShieldCheckIcon } from 'lucide-react';
import { personal } from '../data/personal';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const focusAreas = [
{
  icon: CodeIcon,
  title: 'Java & Spring Boot',
  body: 'Service, repository and controller layers built with Java and Spring Boot across both full-stack projects.'
},
{
  icon: ShieldCheckIcon,
  title: 'Spring Security',
  body: 'JWT authentication and role-based authorization separating Admin, Employee, Cashier and Buyer access.'
},
{
  icon: LayersIcon,
  title: 'React & REST APIs',
  body: 'A responsive React frontend integrated with Spring Boot REST endpoints, verified through Postman.'
},
{
  icon: DatabaseIcon,
  title: 'MySQL & Hibernate/JPA',
  body: 'Normalized relational schemas mapped through Hibernate and Spring Data JPA.'
}];


export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        index="01"
        title="About"
        description="A Computer Science Engineering graduate building full-stack applications end to end — from the relational schema up to the interface." />
      

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal className="flex flex-col gap-6">
          <p className="text-[15px] leading-relaxed text-white/80">
            I&apos;m {personal.name}, a Java Full Stack Developer. My work so far has been
            building complete applications: designing the MySQL schema, writing the Spring
            Boot services and REST APIs, securing them with Spring Security, and connecting
            them to a frontend people can actually use.
          </p>

          <div className="glass rounded-xl p-5">
            <span className="font-mono text-[11px] text-accent-soft">Career objective</span>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              {personal.objective}
            </p>
          </div>

          <div className="rounded-xl border border-line p-5">
            <span className="font-mono text-[11px] text-white/40">Developer philosophy</span>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70">
              Keep layers separated, keep names honest, and keep the code readable enough
              that the next person — including me in six months — can extend it without
              guessing.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area, i) =>
          <Reveal as="li" key={area.title} delay={i * 0.05} variant="scale">
              <div className="glass group flex h-full flex-col rounded-xl p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/40">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                  <area.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[15px] font-medium text-white">{area.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{area.body}</p>
              </div>
            </Reveal>
          )}
        </ul>
      </div>
    </section>);

}