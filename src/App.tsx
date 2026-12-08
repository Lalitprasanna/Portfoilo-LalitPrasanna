import React, { useEffect } from 'react';
import { ProblemSolving } from './components/ProblemSolving';
import { navSections, seo } from './data/personal';
import { useActiveSection } from './hooks/useActiveSection';

import { Background } from './components/Background';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';

import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';

import { StackVisualization } from './components/StackVisualization';
import { CoreConcepts } from './components/CoreConcepts';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const sectionIds = navSections.map((section) => section.id);

/** Sets document metadata for SEO / social sharing. */
function useDocumentMeta() {
  useEffect(() => {
    document.title = seo.title;

    const upsert = (
      attr: 'name' | 'property',
      key: string,
      content: string
    ) => {
      let tag = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`
      );

      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }

      tag.setAttribute('content', content);
    };

    upsert('name', 'description', seo.description);
    upsert('property', 'og:title', seo.title);
    upsert('property', 'og:description', seo.description);
    upsert('property', 'og:type', 'website');
    upsert('name', 'twitter:card', 'summary_large_image');
    upsert('name', 'twitter:title', seo.title);
    upsert('name', 'twitter:description', seo.description);
  }, []);
}

export function App() {
  const active = useActiveSection(sectionIds);
  useDocumentMeta();

  return (
    <div className="min-h-screen w-full bg-ink font-sans text-white antialiased">
      <Background />
      <ScrollProgress />
      <CustomCursor />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar active={active} />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <ProblemSolving />
        <StackVisualization />
        <CoreConcepts />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
