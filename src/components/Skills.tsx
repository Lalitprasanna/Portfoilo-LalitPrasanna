import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function Skills() {
  const [groupId, setGroupId] = useState(skillGroups[0].id);
  const [selected, setSelected] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const group = skillGroups.find((g) => g.id === groupId) ?? skillGroups[0];
  const selectedSkill = group.skills.find((s) => s.name === selected);

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-shell px-5 py-20 sm:px-8 lg:py-28"
    >
      <SectionHeading
        index="02"
        title="Technical Skills"
        description="My technical skills across Java development, Spring Boot, Microservices, REST APIs, databases and full-stack technologies. Select a technology to explore how I use it in my projects."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
        <Reveal>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {skillGroups.map((g) => {
              const isActive = g.id === group.id;

              return (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  id={`tab-${g.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${g.id}`}
                  onClick={() => {
                    setGroupId(g.id);
                    setSelected(null);
                  }}
                  className={`relative shrink-0 rounded-lg px-3.5 py-2.5 text-left text-[13.5px] transition-colors duration-150 ease-out lg:w-full ${
                    isActive
                      ? 'text-white'
                      : 'text-muted hover:text-white/85'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-lg border border-line bg-white/[0.05]"
                      transition={{
                        duration: 0.22,
                        ease: [0.23, 1, 0.32, 1]
                      }}
                    />
                  )}

                  <span className="relative flex items-center justify-between gap-3">
                    {g.title}

                    <span className="font-mono text-[11px] text-white/30">
                      {String(g.skills.length).padStart(2, '0')}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id={`panel-${group.id}`}
          aria-labelledby={`tab-${group.id}`}
          className="min-w-0"
        >
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.skills.map((skill, i) => {
              const isSelected = selected === skill.name;

              return (
                <motion.li
                  key={skill.name}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: reduce ? 0 : i * 0.03,
                    ease: [0.23, 1, 0.32, 1]
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelected(isSelected ? null : skill.name)
                    }
                    aria-pressed={isSelected}
                    className={`glass group flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3.5 text-left text-[13.5px] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-accent/45 hover:shadow-glow ${
                      isSelected
                        ? 'border-accent/60 text-white shadow-glow'
                        : 'text-white/85'
                    }`}
                  >
                    <span className="truncate">{skill.name}</span>

                    <InfoIcon
                      className={`h-3.5 w-3.5 shrink-0 transition-[opacity,transform] duration-150 ease-out ${
                        isSelected
                          ? 'text-accent-soft'
                          : 'text-white/20 group-hover:scale-110 group-hover:text-accent-soft'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <AnimatePresence mode="wait" initial={false}>
            {selectedSkill && (
              <motion.div
                key={selectedSkill.name}
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{
                  duration: 0.2,
                  ease: [0.23, 1, 0.32, 1]
                }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-xl border border-line bg-white/[0.03] p-4">
                  <p className="font-mono text-[11px] text-accent-soft">
                    {selectedSkill.name}
                  </p>

                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    {selectedSkill.context}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
