import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GithubIcon, XIcon } from 'lucide-react';
import type { Project } from '../data/projects';
import { externalLinkProps, isPlaceholder } from '../utils/links';
import { ArchitectureFlow } from './ArchitectureFlow';

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        onClick={onClose}
        aria-hidden="true" />
      

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        className="glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-ink-900/95 shadow-glass sm:rounded-2xl">
        
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-900/90 px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="min-w-0">
            <span className="font-mono text-[11px] text-accent-soft">{project.index}</span>
            <h3
              id="project-modal-title"
              className="mt-1 truncate text-lg font-semibold text-white sm:text-xl">
              
              {project.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-150 ease-out hover:border-line-strong hover:text-white">
            
            <XIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 px-5 py-6 sm:px-7 sm:py-8">
          <section>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/40">
              Overview
            </h4>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">
              {project.overview}
            </p>
          </section>

          <section>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/40">
              Technologies
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) =>
              <li
                key={tech}
                className="rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/75">
                
                  {tech}
                </li>
              )}
            </ul>
          </section>

          <div className="grid gap-8 sm:grid-cols-[1fr_200px]">
            <section>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                Features
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) =>
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[13.5px] text-muted">
                  
                    <span
                    className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                    aria-hidden="true" />
                  
                    {feature}
                  </li>
                )}
              </ul>
            </section>

            <section>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                Architecture
              </h4>
              <div className="mt-3">
                <ArchitectureFlow layers={project.architecture} compact />
              </div>
            </section>
          </div>

          <section>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/40">
              Technical implementation
            </h4>
            <ul className="mt-3 space-y-2">
              {project.implementation.map((item) =>
              <li key={item} className="flex items-start gap-2 text-[13.5px] text-muted">
                  <span
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/30"
                  aria-hidden="true" />
                
                  {item}
                </li>
              )}
            </ul>
          </section>

          <a
            {...externalLinkProps(project.github)}
            className={`inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13.5px] transition-colors duration-150 ease-out ${
            isPlaceholder(project.github) ?
            'cursor-not-allowed text-white/25' :
            'text-white hover:border-accent/50 hover:bg-accent-dim'}`
            }>
            
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            View Repository
          </a>
        </div>
      </motion.div>
    </div>);

}