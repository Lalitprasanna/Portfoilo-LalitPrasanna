import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpIcon, DownloadIcon } from 'lucide-react';
import { personal } from '../data/personal';
import { externalLinkProps, isPlaceholder } from '../utils/links';

const links = [
{ label: 'GitHub', icon: GithubIcon, url: personal.github, external: true },
{ label: 'LinkedIn', icon: LinkedinIcon, url: personal.linkedin, external: true },
{ label: 'Email', icon: MailIcon, url: `mailto:${personal.email}`, external: false }];


export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-shell flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[15px] font-medium text-white">{personal.name}</p>
          <p className="mt-1 text-[13px] text-muted">{personal.title}</p>
          <a
            href={personal.resume}
            download
            className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-accent-soft transition-colors hover:text-white"
          >
            <DownloadIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <ul className="flex items-center gap-2">
          {links.map(({ label, icon: Icon, url, external }) => {
            const disabled = external && isPlaceholder(url);
            const props = external ? externalLinkProps(url) : { href: url };
            return (
              <li key={label}>
                <a
                  {...props}
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors duration-150 ease-out ${
                  disabled ?
                  'cursor-not-allowed text-white/25' :
                  'text-muted hover:border-accent/50 hover:text-accent-soft'}`
                  }>
                  
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>);

          })}
          <li>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors duration-150 ease-out hover:border-line-strong hover:text-white">
              
              <ArrowUpIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <div className="border-t border-line/60">
        <p className="mx-auto max-w-shell px-5 py-5 text-center font-mono text-[11px] text-white/30 sm:px-8">
          © 2026 {personal.name}. Built with React.
        </p>
      </div>
    </footer>);

}