import React from 'react';
import {
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon } from
'lucide-react';
import { personal } from '../data/personal';
import { externalLinkProps, isPlaceholder } from '../utils/links';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function Contact() {
  const channels = [
  {
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: MailIcon,
    external: false
  },
  {
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
    icon: PhoneIcon,
    external: false
  },
  {
    label: 'LinkedIn',
    value: isPlaceholder(personal.linkedin) ? 'Link coming soon' : personal.linkedin,
    href: personal.linkedin,
    icon: LinkedinIcon,
    external: true
  },
  {
    label: 'GitHub',
    value: isPlaceholder(personal.github) ? 'Link coming soon' : personal.github,
    href: personal.github,
    icon: GithubIcon,
    external: true
  }];


  return (
    <section id="contact" className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28">
      <div className="glass relative overflow-hidden rounded-2xl px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-32 h-64 bg-[radial-gradient(ellipse_at_center,rgba(232,135,60,0.14),transparent_70%)]" />
        
        <div className="relative">
          <SectionHeading
            index="08"
            title="Let's Build Something Meaningful"
            description={`Open to opportunities as an entry-level Java Developer or Software Engineer.`}
            align="center" />
          

          <Reveal delay={0.06} className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {channels.map(({ label, value, href, icon: Icon, external }) => {
              const disabled = external && isPlaceholder(href);
              const props = external ?
              externalLinkProps(href) :
              { href };
              return (
                <a
                  key={label}
                  {...props}
                  className={`flex items-center gap-3.5 rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 text-left transition-[transform,border-color] duration-150 ease-out ${
                  disabled ?
                  'cursor-not-allowed opacity-55' :
                  'hover:-translate-y-0.5 hover:border-accent/45'}`
                  }>
                  
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-accent-soft">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-white/40">{label}</span>
                    <span className="block truncate text-[14px] text-white/85">{value}</span>
                  </span>
                </a>);

            })}
          </Reveal>

          <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-glow">
              
              <MailIcon className="h-4 w-4" aria-hidden="true" />
              Send an Email
            </a>
            <a
              href={personal.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-5 py-2.5 text-sm text-white transition-colors duration-150 ease-out hover:border-line-strong hover:bg-white/[0.08]">
              
              <DownloadIcon className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </Reveal>
        </div>
      </div>
    </section>);

}