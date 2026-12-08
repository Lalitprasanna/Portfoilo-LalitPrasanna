import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  ExternalLink,
  Trophy,
  Brain,
  Target,
  Terminal,
  ArrowUpRight
} from 'lucide-react';

const codingProfiles = [
  {
    name: 'LeetCode',
    username: 'lalit_178',
    description: 'Practising data structures and algorithms through coding challenges.',
    url: 'https://leetcode.com/u/lalit_178/',
    accent: 'text-amber-400',
    icon: Trophy
  },
  {
    name: 'GeeksforGeeks',
    username: 'user_xuqlal1yq8q',
    description: 'Strengthening programming fundamentals and algorithmic problem-solving.',
    url: 'https://www.geeksforgeeks.org/user/user_xuqlal1yq8q/',
    accent: 'text-green-400',
    icon: Code2
  }
];

const topics = [
  'Arrays',
  'Strings',
  'Searching',
  'Sorting',
  'Hashing',
  'Recursion',
  'Linked Lists',
  'Stack & Queue',
  'Binary Search',
  'Trees',
  'Graphs',
  'Dynamic Programming'
];

export function ProblemSolving() {
  return (
    <section
      id="problem-solving"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
            <span className="h-px w-8 bg-accent" />
            Coding Journey
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Problem Solving
            <span className="text-accent-soft"> & DSA</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Continuously improving my problem-solving skills through
            coding challenges, algorithmic thinking and practical
            programming exercises.
          </p>
        </motion.div>

        {/* Coding Profiles */}
        <div className="grid gap-5 md:grid-cols-2">

          {codingProfiles.map((profile, index) => {
            const Icon = profile.icon;

            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-line bg-white/[0.025] p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.045] sm:p-8"
              >
                <div className="flex items-start justify-between">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white/[0.04] ${profile.accent}`}>
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {profile.name}
                </h3>

                <p className="mt-1 font-mono text-xs text-accent-soft">
                  @{profile.username}
                </p>

                <p className="mt-4 text-sm leading-6 text-muted">
                  {profile.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-white">
                  Visit Profile
                  <ExternalLink size={14} />
                </div>

              </motion.a>
            );
          })}

        </div>

        {/* Problem Solving Approach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-2xl border border-line bg-white/[0.025] p-6 sm:p-8"
        >

          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-dim text-accent-soft">
              <Brain size={21} />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Data Structures & Algorithms
              </h3>
              <p className="mt-1 text-xs text-muted">
                Concepts and topics I practise
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {topics.map((topic, index) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-full border border-line bg-white/[0.035] px-4 py-2 text-xs text-muted transition-colors hover:border-accent/50 hover:text-white sm:text-sm"
              >
                {topic}
              </motion.span>
            ))}
          </div>

        </motion.div>

        {/* Programming Language */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">

          <div className="flex items-center gap-4 rounded-xl border border-line bg-white/[0.025] p-5">
            <Terminal className="text-accent-soft" size={25} />

            <div>
              <p className="text-xs text-muted">Primary Language</p>
              <h4 className="mt-1 font-semibold text-white">Java</h4>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-line bg-white/[0.025] p-5">
            <Target className="text-accent-soft" size={25} />

            <div>
              <p className="text-xs text-muted">Focus</p>
              <h4 className="mt-1 font-semibold text-white">
                Problem Solving & Algorithms
              </h4>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}