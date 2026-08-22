import React from 'react';
import { GraduationCapIcon, MapPinIcon } from 'lucide-react';
import { education, secondaryEducation } from '../data/certifications';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { Timeline } from './Timeline';

export function Education() {
  return (
    <section id="education" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading index="06" title="Education" />

        <Reveal className="mt-12">
          <article className="glass overflow-hidden rounded-2xl">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_220px] lg:items-center">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                  <GraduationCapIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {education.institution}
                  </span>
                  <span className="h-3.5 w-px bg-line-strong" aria-hidden="true" />
                  <span className="font-mono text-[12.5px]">{education.duration}</span>
                </p>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent-dim p-5 text-center">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                  CGPA
                </p>
                <p className="mt-1 text-4xl font-semibold tracking-tight text-white">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <div className="mt-16">
        <Timeline />
      </div>

      <div className="mx-auto mt-16 max-w-shell px-5 sm:px-8">
        <Reveal>
          <article className="glass overflow-hidden rounded-2xl">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_220px] lg:items-center">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                  <GraduationCapIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {secondaryEducation.degree}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-[14px] text-muted">
                  <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {secondaryEducation.institution}
                </p>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent-dim p-5 text-center">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                  Percentage
                </p>
                <p className="mt-1 text-4xl font-semibold tracking-tight text-white">
                  {secondaryEducation.percentage}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>);

}