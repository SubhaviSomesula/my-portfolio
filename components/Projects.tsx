"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { projects } from "@/data/content";

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export default function Projects() {
  return (
    <Section id="projects" title="Projects" index="03">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass group flex flex-col rounded-2xl p-6"
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                {project.subtitle && (
                  <p className="mt-0.5 text-sm text-accent-2">
                    {project.subtitle}
                  </p>
                )}
                {project.dates && (
                  <p className="mt-1 font-mono text-xs text-muted">
                    {project.dates}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-3 text-muted">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code (opens in a new tab)`}
                    className="transition-colors hover:text-foreground"
                  >
                    code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site (opens in a new tab)`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-accent-2"
                  >
                    live <ArrowIcon />
                  </a>
                )}
              </div>
            </div>
            {project.bullets ? (
              <ul className="flex-1 space-y-2 text-sm leading-relaxed text-muted">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            )}
            {project.tech && project.tech.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
