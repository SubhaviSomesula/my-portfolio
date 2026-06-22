"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** Small index label, e.g. "01" */
  index?: string;
  children: ReactNode;
}

// Scroll-revealed section with a consistent heading treatment.
export default function Section({ id, title, index, children }: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-28"
    >
      <div className="mb-10 flex items-baseline gap-4">
        {index && (
          <span className="gradient-text font-mono text-sm font-semibold">
            {index}
          </span>
        )}
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <span className="ml-2 h-px flex-1 bg-border" />
      </div>
      {children}
    </motion.section>
  );
}
