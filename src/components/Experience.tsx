"use client";

import { motion } from "framer-motion";
import { ChevronDown, Landmark } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience, type ExperienceEntry } from "@/lib/data";

function JobHeading({ job }: { job: ExperienceEntry }) {
  return (
    <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 className="text-lg font-semibold text-foreground sm:text-xl">
        {job.role} <span className="font-normal text-muted">· {job.org}</span>
      </h3>
      <span className="font-mono text-xs text-muted">{job.dates}</span>
    </div>
  );
}

function JobDetail({ job }: { job: ExperienceEntry }) {
  return (
    <>
      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent">
        {job.context} — {job.location}
      </p>

      {job.program && (
        <div className="mt-3 flex gap-3 rounded-md border-2 border-ink border-l-4 border-l-accent bg-surface px-3 py-2.5">
          <Landmark size={16} className="mt-0.5 flex-none text-accent" />
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-semibold text-foreground">{job.program.amount}</span>{" "}
            {job.program.note}
          </p>
        </div>
      )}

      <ul className="mt-4 flex flex-col gap-2">
        {job.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-muted" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Experience({
  condensed = false,
  index = "02",
}: {
  condensed?: boolean;
  index?: string;
}) {
  return (
    <section
      id={condensed ? "highlights" : "experience"}
      className="border-b border-border px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={index}
          eyebrow="Track record"
          title={condensed ? "Highlights" : "Experience"}
        />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]" />

          <ol className="flex flex-col gap-12">
            {experience.map((job, i) => (
              <motion.li
                key={job.role + job.org}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-8 sm:pl-10"
              >
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-background sm:h-[19px] sm:w-[19px]" />

                {condensed ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
                      <JobHeading job={job} />
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="flex-none text-muted transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <JobDetail job={job} />
                  </details>
                ) : (
                  <>
                    <JobHeading job={job} />
                    <JobDetail job={job} />
                  </>
                )}
              </motion.li>
            ))}
          </ol>
        </div>

        {condensed ? (
          <a
            href="/experience"
            className="mt-10 inline-flex items-center gap-2 font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            View full experience →
          </a>
        ) : (
          <p className="mt-10 font-mono text-xs text-muted">
            Program and contract figures are public record (USAspending.gov, GovTribe).
          </p>
        )}
      </div>
    </section>
  );
}
