"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonial } from "@/lib/data";

export default function Testimonial() {
  return (
    <section className="border-b border-border px-6 py-20 sm:px-10 sm:py-28">
      <motion.figure
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-3xl flex-col items-start gap-6"
      >
        <Quote size={32} className="text-accent" />
        <blockquote className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="font-mono text-sm text-muted">
          {testimonial.author} <span className="text-border">·</span> {testimonial.role}
        </figcaption>
      </motion.figure>
    </section>
  );
}
