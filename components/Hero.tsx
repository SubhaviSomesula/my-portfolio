"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/data/content";

// The 3D scene is heavy and browser-only — load it lazily, client-side.
const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
  loading: () => null,
});

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D background */}
      <div className="absolute inset-0 -z-10">
        <Scene />
      </div>
      {/* Readability gradient over the scene */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-transparent to-background" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-5xl px-6 text-center"
      >
        <motion.h1
          variants={item}
          className="text-balance text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-4 font-mono text-sm text-accent-2"
        >
          {profile.location}
        </motion.p>
        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-balance text-2xl font-medium sm:text-3xl"
        >
          <span className="gradient-text">{profile.tagline}</span>
        </motion.p>
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-xl text-balance text-sm text-muted sm:text-base"
        >
          {profile.headline}
        </motion.p>
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="gradient-bg rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-4px_rgba(168,85,247,0.7)] transition-transform hover:scale-105"
          >
            View work
          </a>
          <a
            href="#contact"
            className="gradient-border rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105"
          >
            Contact
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="font-mono text-xs text-muted"
        >
          scroll ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
