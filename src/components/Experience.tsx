import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { experience, type ExperienceEntry } from "@/lib/data";
import Section from "./Section";

function JobDetail({ job }: { job: ExperienceEntry }) {
  return (
    <div className="max-w-2xl">
      <p>
        {job.context}. <span className="text-muted">{job.location}.</span>
      </p>
      {job.program && (
        <p className="mt-3 text-sm text-muted">
          <span className="font-medium text-foreground">{job.program.amount}</span>{" "}
          {job.program.note}
        </p>
      )}
      <ul className="mt-5 list-disc space-y-2.5 pl-5 text-muted">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function JobTitle({ job }: { job: ExperienceEntry }) {
  return (
    <h3 className="text-xl tracking-tight">
      {job.org} <span className="block text-muted">{job.role}</span>
    </h3>
  );
}

export function ExperienceSummary() {
  return (
    <Section id="highlights" title="Experience." detail="Open a role to see what I did there.">
      <div className="border-t border-line">
        {experience.map((job) => (
          <details key={job.id} className="border-b border-line">
            <summary className="flex items-center gap-4 py-5 sm:py-6">
              <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <JobTitle job={job} />
                <p className="text-sm text-muted tabular-nums">{job.dates}</p>
              </div>
              <ChevronDown
                size={20}
                aria-hidden="true"
                className="chevron flex-none text-muted transition-transform"
              />
            </summary>
            <div className="pb-8">
              <JobDetail job={job} />
            </div>
          </details>
        ))}
      </div>
      <Link href="/experience" className="button mt-8">
        View full experience
      </Link>
    </Section>
  );
}

export function ExperienceFull() {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
      <h2 className="sr-only">Roles</h2>
      {experience.map((job) => (
        <article
          key={job.id}
          id={job.id}
          className="grid gap-x-12 gap-y-4 border-t border-line py-10 lg:grid-cols-[20rem_1fr]"
        >
          <div className="lg:sticky lg:top-24 lg:self-start">
            <JobTitle job={job} />
            <p className="mt-1 text-sm text-muted">{job.dates}</p>
          </div>
          <JobDetail job={job} />
        </article>
      ))}
      <p className="text-sm text-muted">
        Program and contract figures are public record (USAspending.gov, GovTribe).
      </p>
    </section>
  );
}
