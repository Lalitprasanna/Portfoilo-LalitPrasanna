import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, XIcon, DownloadIcon } from 'lucide-react';
import { navSections, personal } from '../data/personal';

type NavbarProps = {
  active: string;
};

export function Navbar({ active }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled ?
        'border-b border-line bg-ink/70 backdrop-blur-xl' :
        'border-b border-transparent bg-transparent'}`
        }>
        
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-shell items-center justify-between gap-4 px-5 sm:px-8">
          
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-sm font-medium text-white">
            
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-ink-700 font-mono text-[11px] text-accent-soft">
              LP
            </span>
            <span className="hidden sm:inline">Lalit Prasanna G</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navSections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block rounded-full px-3 py-1.5 text-[13px] transition-colors duration-150 ease-out ${
                    isActive ? 'text-white' : 'text-muted hover:text-white'}`
                    }>
                    
                    {isActive &&
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-line bg-white/[0.06]"
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }} />

                    }
                    <span className="relative">{section.label}</span>
                  </a>
                </li>);

            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={personal.resume}
              download
              className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white transition-colors duration-150 ease-out hover:border-accent/50 hover:bg-accent-dim sm:inline-flex">
              
              <DownloadIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-white/[0.04] text-white transition-colors duration-150 ease-out hover:border-line-strong lg:hidden">
              
              {open ?
              <XIcon className="h-4 w-4" aria-hidden="true" /> :

              <MenuIcon className="h-4 w-4" aria-hidden="true" />
              }
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open &&
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="border-b border-line bg-ink/95 backdrop-blur-xl lg:hidden">
          
            <ul className="mx-auto max-w-shell px-5 py-3 sm:px-8">
              {navSections.map((section) =>
            <li key={section.id}>
                  <a
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === section.id ? 'true' : undefined}
                className={`flex items-center justify-between border-b border-line/60 py-3 text-sm transition-colors duration-150 ease-out last:border-0 ${
                active === section.id ? 'text-accent-soft' : 'text-muted'}`
                }>
                
                    {section.label}
                    <span className="font-mono text-[11px] text-white/25">
                      {String(navSections.indexOf(section) + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
            )}
              <li className="pt-3">
                <a
                href={personal.resume}
                download
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg border border-line bg-white/[0.05] py-2.5 text-sm text-white">
                
                  <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}