import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** Decorative only — this is not real project source code. */
const lines: {indent: number;parts: {text: string;tone: string;}[];}[] = [
{
  indent: 0,
  parts: [
  { text: '@SpringBootApplication', tone: 'text-accent-soft' }]

},
{
  indent: 0,
  parts: [
  { text: 'stack', tone: 'text-white/45' },
  { text: ' = ', tone: 'text-white/30' },
  { text: '{', tone: 'text-white/30' }]

},
{ indent: 1, parts: [{ text: '"Java"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"Spring Boot"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"Spring Security"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"Hibernate/JPA"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"React"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"REST API"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"JWT"', tone: 'text-white/80' }, { text: ',', tone: 'text-white/30' }] },
{ indent: 1, parts: [{ text: '"SQL"', tone: 'text-white/80' }] },
{ indent: 0, parts: [{ text: '};', tone: 'text-white/30' }] }];


export function HeroPanel() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle_at_30%_20%,rgba(232,135,60,0.16),transparent_65%)] blur-2xl" />
      
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
        className="glass relative overflow-hidden rounded-2xl shadow-glass">
        
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-2 font-mono text-[11px] text-white/40">DeveloperProfile.java</span>
        </div>

        <div className="grid-field absolute inset-0 opacity-40" aria-hidden="true" />

        <pre
          aria-hidden="true"
          className="relative overflow-x-auto px-4 py-5 font-mono text-[12.5px] leading-[1.9] sm:px-6 sm:text-[13px]">
          
          <code>
            {lines.map((line, i) =>
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.24,
                delay: 0.2 + i * 0.035,
                ease: [0.23, 1, 0.32, 1]
              }}
              className="flex gap-4">
              
                <span className="w-4 shrink-0 select-none text-right text-white/20">
                  {i + 1}
                </span>
                <span style={{ paddingLeft: line.indent * 18 }}>
                  {line.parts.map((part, j) =>
                <span key={j} className={part.tone}>
                      {part.text}
                    </span>
                )}
                </span>
              </motion.div>
            )}
          </code>
        </pre>

        <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-3 font-mono text-[11px] text-white/40 sm:px-6">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            build: passing
          </span>
          <span>maven</span>
          <span>postman</span>
          <span>git</span>
        </div>
      </motion.div>
    </div>);

}