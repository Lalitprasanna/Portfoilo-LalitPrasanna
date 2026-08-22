import React from 'react';
import { AwardIcon, ArrowUpRightIcon } from 'lucide-react';
import { certifications, type Certification } from '../data/certifications';
import { externalLinkProps, isPlaceholder } from '../utils/links';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

const cardClass =
'glass group flex h-full items-start gap-4 rounded-xl p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/40';

function CardBody({ cert, linked }: {cert: Certification;linked: boolean;}) {
  return (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft transition-transform duration-200 ease-out group-hover:scale-105">
        <AwardIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] text-white/40">{cert.provider}</span>
        <span className="mt-1 block text-[15px] font-medium text-white">{cert.title}</span>
      </span>
      {linked &&
      <ArrowUpRightIcon
        className="h-4 w-4 shrink-0 text-white/25 transition-colors duration-150 ease-out group-hover:text-accent-soft"
        aria-hidden="true" />

      }
    </>);

}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28">
      
      <SectionHeading
        index="07"
        title="Certifications"
        description="Programs completed alongside my degree." />
      

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {certifications.map((cert, i) => {
          const linked = !isPlaceholder(cert.url);
          return (
            <Reveal as="li" key={cert.title} delay={i * 0.05} variant="scale">
              {linked ?
              <a {...externalLinkProps(cert.url)} className={cardClass}>
                  <CardBody cert={cert} linked />
                </a> :

              <div className={cardClass}>
                  <CardBody cert={cert} linked={false} />
                </div>
              }
            </Reveal>);

        })}
      </ul>
    </section>);

}