import React from 'react';
import { timeline } from '../data/projects';
import { Reveal } from './Reveal';

export function Timeline() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-4 sm:px-8">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/40">
            Development timeline
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </div>
      </Reveal>

      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {timeline.map((entry, i) =>
        <Reveal as="li" key={entry.title} delay={i * 0.06}>
            <div className="relative h-full pt-6">
              <span
              aria-hidden="true"
              className="absolute left-0 top-[9px] h-px w-full bg-line" />
            
              <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 h-2 w-2 rounded-full ${
              i === timeline.length - 1 ? 'bg-accent' : 'bg-white/25'}`
              } />
            
              <p className="font-mono text-[11px] text-accent-soft">
                {entry.year || '·'}
              </p>
              <h3 className="mt-1.5 text-[15px] font-medium text-white">{entry.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                {entry.detail}
              </p>
            </div>
          </Reveal>
        )}
      </ol>
    </div>);

}