import React from 'react';
import { coreConcepts } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function CoreConcepts() {
  return (
    <section className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        index="05"
        title="Core Computer Science"
        description="The fundamentals underneath the frameworks, from Computer Science Engineering coursework and applied project work." />
      

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreConcepts.map((concept, i) =>
        <Reveal as="li" key={concept.name} delay={i * 0.04} variant="scale">
            <div className="glass group relative h-full overflow-hidden rounded-xl p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/40">
              <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 font-mono text-[64px] font-semibold text-white/[0.03] transition-colors duration-300 ease-out group-hover:text-accent/[0.10]">
              
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="relative font-mono text-[11px] text-accent-soft">
                {concept.short}
              </p>
              <h3 className="relative mt-2 text-[15px] font-medium text-white">
                {concept.name}
              </h3>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-muted">
                {concept.description}
              </p>
            </div>
          </Reveal>
        )}
      </ul>
    </section>);

}