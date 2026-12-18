import Link from "next/link";
import { experience } from "@/lib/data";
import Section from "./Section";

export default function Experience({ condensed = false }: { condensed?: boolean }) {
  return (
    <Section
      id={condensed ? "highlights" : "experience"}
      title={condensed ? "Four IRS systems since 2024" : "Jobs"}
    >
      <ol>
        {experience.map((job) => {
          const bullets = condensed ? job.bullets.slice(0, 1) : job.bullets;
          const hiddenCount = job.bullets.length - bullets.length;

          return (
            <li
              key={job.id}
              id={job.id}
              className="grid gap-x-12 gap-y-3 border-t border-line py-6 sm:py-8 lg:grid-cols-[18rem_1fr]"
            >
              <div>
                <p className="font-semibold">{job.dates}</p>
                <p className="text-muted">{job.location}</p>
              </div>
              <div className="max-w-2xl">
                <h3 className="text-item">
                  {job.role}, {job.org}
                </h3>
                <p className="mt-1">{job.context}</p>
                {job.program && (
                  <p className="mt-3 text-small text-muted">
                    <span className="font-bold text-foreground">{job.program.amount}</span>{" "}
                    {job.program.note}
                  </p>
                )}
                <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-muted">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {hiddenCount > 0 && (
                  <p className="mt-4">
                    <Link href={`/experience#${job.id}`} className="text-link">
                      {hiddenCount} more from {job.org}
                    </Link>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {condensed ? (
        <Link href="/experience" className="button">
          View full experience
        </Link>
      ) : (
        <p className="text-small text-muted">
          Program and contract figures are public record (USAspending.gov, GovTribe).
        </p>
      )}
    </Section>
  );
}
