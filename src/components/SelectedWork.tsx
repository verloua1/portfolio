import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { shipped } from "@/lib/data";
import SpeedRace from "./demo/SpeedRace";
import WildcardSearch from "./demo/WildcardSearch";
import Section from "./Section";

function VersionFlow() {
  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="grid flex-1 gap-2">
        <span className="rounded-md border border-dashed border-muted px-3 py-2.5 text-muted">
          Old record
        </span>
        <span className="rounded-md border border-muted px-3 py-2.5">New record</span>
      </div>
      <ArrowRight size={20} aria-label="both go to" className="flex-none text-muted" />
      <span className="flex-1 rounded-md bg-foreground px-3 py-4 text-center font-medium text-background">
        One service
      </span>
    </div>
  );
}

function ReportList() {
  const reports = ["Interest Jeopardy", "Interest Jeopardy Summary", "1340", "1340_NEW", "1341"];
  return (
    <ul className="text-sm">
      {reports.map((report) => (
        <li key={report} className="border-b border-line py-2 last:border-0">
          {report}
        </li>
      ))}
    </ul>
  );
}

/** The form engine isn't listed because it already opens the page. */
const tiles: { id: string; visual: ReactNode; wide?: boolean }[] = [
  { id: "harvest", visual: <SpeedRace />, wide: true },
  { id: "payloads", visual: <VersionFlow /> },
  { id: "reports", visual: <ReportList /> },
  { id: "erinv", visual: <WildcardSearch />, wide: true },
];

export default function SelectedWork() {
  return (
    <Section id="work" title="Selected work." detail="Try the parts you can.">
      <div className="grid gap-4 lg:grid-cols-5">
        {tiles.map(({ id, visual, wide }) => {
          const project = shipped.find((item) => item.id === id);
          if (!project) throw new Error(`No project with id "${id}" in data.ts`);

          return (
            <article
              key={id}
              className={`panel flex flex-col gap-8 p-6 sm:p-8 ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <div className="flex flex-1 flex-col justify-center">{visual}</div>
              <div>
                <h3 className="text-xl tracking-tight">{project.title}</h3>
                <p className="mt-1 text-muted">{project.metric}</p>
                <Link
                  href={`/experience#${id}`}
                  aria-label={`Read the case study: ${project.title}`}
                  className="text-link mt-3 inline-block py-1 text-sm"
                >
                  Read the case study
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
