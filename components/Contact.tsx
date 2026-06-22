"use client";

import { motion } from "framer-motion";
import { contact, profile } from "@/data/content";

export default function Contact() {
  const firstName = profile.name.split(" ")[0];

  const links = [
    {
      label: "Email",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`,
      ariaLabel: `Email ${firstName} (opens Gmail in a new tab)`,
      external: true,
    },
    {
      label: "LinkedIn",
      href: contact.linkedin,
      ariaLabel: `${firstName} on LinkedIn (opens in a new tab)`,
      external: true,
    },
    {
      label: "GitHub",
      href: contact.github,
      ariaLabel: `${firstName} on GitHub (opens in a new tab)`,
      external: true,
    },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-5xl px-6 py-28 text-center"
    >
      <p className="font-mono text-sm text-accent-2">06 · Contact</p>
      <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
        Let&apos;s build something at the intersection.
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-muted">
        I am passionate about connecting with others who share an interest in
        artificial intelligence, cybersecurity and data analytics — or anyone
        who believes technology and economic thinking together create the most
        powerful solutions.
      </p>
      <a
        href={`mailto:${contact.email}`}
        aria-label={`Email ${firstName}`}
        className="gradient-bg mt-8 inline-flex min-h-[44px] items-center rounded-full px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-4px_rgba(168,85,247,0.7)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Say hello
      </a>
      <ul className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm text-muted sm:gap-4">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              aria-label={link.ariaLabel}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 transition-colors hover:bg-white/[0.04] hover:text-accent-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-16 font-mono text-xs text-muted">
        {profile.name}
      </p>
    </motion.section>
  );
}
