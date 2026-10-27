"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { shipped } from "@/lib/data";

export default function Shipped({ index = "03" }: { index?: string }) {
  return (
    <section id="shipped" className="border-b border-border px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index={index} eyebrow="Shipped to" title="PRODUCTION" />

        <div className="grid gap-6 lg:grid-cols-3">
          {shipped.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.tagline}</p>
              </div>

              <p className="inline-block w-fit rounded border border-accent/30 bg-accent/10 px-2 py-1 font-mono text-xs text-accent">
                {item.metric}
              </p>

              <ul className="flex flex-col gap-2">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-muted" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border px-2 py-1 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
