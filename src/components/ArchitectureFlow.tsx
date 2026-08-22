import React from 'react';
import { ChevronDownIcon } from 'lucide-react';

type ArchitectureFlowProps = {
  layers: string[];
  compact?: boolean;
};

/** Vertical request-flow diagram used inside project cards and modals. */
export function ArchitectureFlow({ layers, compact = false }: ArchitectureFlowProps) {
  return (
    <ol className="flex flex-col items-stretch" aria-label="Architecture flow">
      {layers.map((layer, i) =>
      <li key={layer}>
          <div
          className={`rounded-lg border border-line bg-white/[0.035] text-center font-mono text-white/80 ${
          compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2.5 text-[12.5px]'} ${
          i === 0 ? 'border-accent/40 text-accent-soft' : ''}`}>
          
            {layer}
          </div>
          {i < layers.length - 1 &&
        <div className="flex justify-center" aria-hidden="true">
              <ChevronDownIcon
            className={`text-white/25 ${compact ? 'h-3 w-3 my-0.5' : 'h-3.5 w-3.5 my-1'}`} />
          
            </div>
        }
        </li>
      )}
    </ol>);

}