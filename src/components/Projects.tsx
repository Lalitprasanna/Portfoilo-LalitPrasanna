import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects, type Project } from '../data/projects';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        index="03"
        title="Projects"
        description="Three software projects showcasing Java, Spring Boot, microservices, REST APIs, database design and full-stack development."
      />

      <div className="mt-12 space-y-8">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.06}>
            <ProjectCard
              project={project}
              onOpen={() => setOpenProject(project)}
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {openProject && (
          <ProjectModal
            project={openProject}
            onClose={() => setOpenProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
