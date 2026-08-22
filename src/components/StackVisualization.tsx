import React, { useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { stackLayers } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function StackVisualization() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        index="04"
        title="My Development Stack"
        description="How a request travels through the applications I build — from the interface down to the database, with the tools that support it." />
      

      <div className="mt-12">
        {stackLayers.map((layer, i) => {
          const isActive = hovered === layer.id;
          return (
            <Reveal key={layer.id} delay={i * 0.05}>
              <div
                onMouseEnter={() => setHovered(layer.id)}
                onMouseLeave={() => setHovered(null)}
                className={`glass rounded-xl p-5 transition-[border-color,background-color] duration-200 ease-out sm:p-6 ${
                isActive ? 'border-accent/40' : ''}`
                }>
                
                <div className="grid gap-4 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6">
                  <div>
                    <h3 className="text-[15px] font-medium text-white">{layer.title}</h3>
                    <p className="mt-0.5 font-mono text-[11px] text-white/35">{layer.note}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {layer.items.map((item) =>
                    <li
                      key={item}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-[11.5px] transition-colors duration-200 ease-out ${
                      isActive ?
                      'border-accent/40 bg-accent-dim text-accent-soft' :
                      'border-line bg-white/[0.03] text-white/70'}`
                      }>
                      
                        {item}
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {i < stackLayers.length - 1 &&
              <div className="flex justify-center py-2" aria-hidden="true">
                  <span className="flex h-8 w-px items-end justify-center bg-gradient-to-b from-transparent to-line-strong">
                    <ChevronDownIcon className="h-3.5 w-3.5 translate-y-1 text-white/25" />
                  </span>
                </div>
              }
            </Reveal>);

        })}
      </div>
    </section>);

}