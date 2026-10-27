"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import LinkedinIcon from "./icons/LinkedinIcon";
import GithubIcon from "./icons/GithubIcon";
import { profile } from "@/lib/data";

const links = [
  { href: `mailto:${profile.email}`, label: profile.email, icon: Mail },
  { href: profile.github, label: "GitHub", icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
];

export default function Footer() {
  return (
    <footer id="contact" className="px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Let&apos;s talk
          </p>
          <h2 className="mt-2 max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Open to full-stack engineering roles — and independent consulting engagements.
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Reach out directly by email or LinkedIn — no forms, no gatekeeping.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-4">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-accent/40"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>

        <div className="w-full border-t border-border pt-6 text-xs text-muted">
          © 2026 {profile.name}. Built with Next.js, Tailwind CSS & Framer Motion.
        </div>
      </div>
    </footer>
  );
}
