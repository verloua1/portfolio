"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonial() {
  return (
    <section className="border-b border-border px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.author}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-6"
          >
            <Quote size={28} className="text-accent" />
            <blockquote className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-auto font-mono text-xs text-muted sm:text-sm">
              {t.author} <span className="text-border">·</span> {t.role}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
