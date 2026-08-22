import React from 'react';
import { ArrowUpRightIcon, GithubIcon } from 'lucide-react';
import type { Project } from '../data/projects';
import { externalLinkProps, isPlaceholder } from '../utils/links';
import { ArchitectureFlow } from './ArchitectureFlow';

type ProjectCardProps = {
  project: Project;
  onOpen: () => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const githubDisabled = isPlaceholder(project.github);

  return (
    <article className="glass group relative overflow-hidden rounded-2xl transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-accent/35">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(232,135,60,0.10),transparent_70%)] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />
      

      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent-soft">{project.index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="text-[12px] text-muted">Full-stack project</span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
            {project.name}
          </h3>
          {project.subtitle &&
          <p className="mt-1.5 text-[13.5px] text-muted">{project.subtitle}</p>
          }

          <p className="mt-5 text-[15px] leading-relaxed text-white/80">{project.overview}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) =>
            <li
              key={tech}
              className="rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/70">
              
                {tech}
              </li>
            )}
          </ul>

          <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.slice(0, 6).map((feature) =>
            <li key={feature} className="flex items-start gap-2 text-[13.5px] text-muted">
                <span
                className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                aria-hidden="true" />
              
                {feature}
              </li>
            )}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-[13.5px] text-white transition-colors duration-150 ease-out hover:bg-accent hover:text-ink">
              
              View Details
              <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              {...externalLinkProps(project.github)}
              aria-label={`${project.name} GitHub repository`}
              className={`inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13.5px] transition-colors duration-150 ease-out ${
              githubDisabled ?
              'cursor-not-allowed text-white/25' :
              'text-white/80 hover:border-line-strong hover:text-white'}`
              }>
              
              <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <div className="overflow-hidden rounded-xl border border-line bg-ink-800/80">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="ml-2 truncate rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-white/40">
                {project.mockRoutes[0]}
              </span>
            </div>
            <div className="grid-field p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                Architecture
              </p>
              <div className="mt-3">
                <ArchitectureFlow layers={project.architecture} compact />
              </div>
            </div>
          </div>

          {project.highlights &&
          <div className="mt-4 rounded-xl border border-line p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                Key engineering highlights
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.highlights.map((h) =>
              <li
                key={h}
                className="rounded-md bg-accent-dim px-2 py-1 text-[11px] text-accent-soft">
                
                    {h}
                  </li>
              )}
              </ul>
            </div>
          }
        </div>
      </div>
    </article>);

}