"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

export default function ResumeCTA({ index = "04" }: { index?: string }) {
  return (
    <section id="resume" className="border-b border-border px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index={index} eyebrow="Full detail" title="Resume" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-6 brutal p-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Everything above, plus certifications and education, in one PDF.
          </p>

          <a
            href={profile.resumeUrl}
            download
            className="btn btn-primary px-5 py-3 text-sm"
          >
            <Download size={16} />
            Download resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
