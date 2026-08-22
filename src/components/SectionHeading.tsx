import React from 'react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  index,
  title,
  description,
  align = 'left'
}: SectionHeadingProps) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        
        <span className="font-mono text-xs text-accent-soft">{index}</span>
        <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description &&
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>
      }
    </Reveal>);

}