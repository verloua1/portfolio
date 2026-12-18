import { credentials, skills } from "@/lib/data";
import Section from "./Section";

const rows = [
  ...skills.map((group) => ({ label: group.category, value: group.items.join(", ") })),
  { label: "Certifications", value: credentials.certifications.join(", ") },
  { label: "Clearance", value: credentials.clearance },
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills." detail="What I work with, front to back.">
      <dl className="grid gap-x-16 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="font-medium">{row.label}</dt>
            <dd className="mt-1 text-muted">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
