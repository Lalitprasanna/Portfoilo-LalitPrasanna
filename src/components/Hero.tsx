import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon
} from 'lucide-react';

import { personal } from '../data/personal';
import { externalLinkProps, isPlaceholder } from '../utils/links';
import { HeroPanel } from './HeroPanel';

const socials = [
  { label: 'LinkedIn', icon: LinkedinIcon, url: personal.linkedin },
  { label: 'GitHub', icon: GithubIcon, url: personal.github },
  { label: 'Email', icon: MailIcon, url: `mailto:${personal.email}` }
];

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.32,
      delay,
      ease: [0.23, 1, 0.32, 1] as const
    }
  });

  return (
    <section
      id="home"
      className="relative mx-auto max-w-shell px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          {personal.availability.show && (
            <motion.div
              {...fade(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/70"
            >
              <span className="relative flex h-1.5 w-1.5">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {personal.availability.label}
            </motion.div>
          )}

          <motion.h1
            {...fade(0.05)}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]"
          >
            Lalit
            <br />
            Prasanna G
          </motion.h1>

          <motion.p
            {...fade(0.1)}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-white/80 sm:text-lg"
          >
            <span>Java Backend Developer</span>
            <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
            <span>Software Engineer</span>
          </motion.p>

          <motion.p
            {...fade(0.14)}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted"
          >
            {personal.summary}
          </motion.p>

          <motion.p
            {...fade(0.18)}
            className="mt-3 max-w-xl border-l-2 border-accent/60 pl-4 text-[15px] leading-relaxed text-white/75"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            {...fade(0.22)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-glow"
            >
              View Projects
              <ArrowRightIcon
                className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={personal.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-5 py-2.5 text-sm text-white transition-colors duration-150 ease-out hover:border-line-strong hover:bg-white/[0.08]"
            >
              <DownloadIcon className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-muted transition-colors duration-150 ease-out hover:text-white"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.ul
            {...fade(0.26)}
            className="mt-10 flex items-center gap-2"
          >
            {socials.map(({ label, icon: Icon, url }) => {
              const disabled = isPlaceholder(url);

              return (
                <li key={label}>
                  <a
                    {...externalLinkProps(url)}
                    aria-label={label}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-line transition-[color,border-color,transform] duration-150 ease-out ${
                      disabled
                        ? 'cursor-not-allowed text-white/25'
                        : 'text-muted hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-soft'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}

            <li className="ml-2 hidden font-mono text-[11px] text-white/30 sm:block">
              {personal.location}
            </li>
          </motion.ul>
        </div>

        <HeroPanel />
      </div>
    </section>
  );
}
