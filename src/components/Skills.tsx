import { credentials, skills } from "@/lib/data";
import Section from "./Section";

const rows = [
  { label: "Clearance", value: credentials.clearance },
  ...skills.map((group) => ({ label: group.category, value: group.items.join(", ") })),
  { label: "Certifications", value: credentials.certifications.join(", ") },
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills and clearance">
      <dl>
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-x-12 gap-y-1 border-t border-line py-4 lg:grid-cols-[18rem_1fr]"
          >
            <dt className="font-semibold">{row.label}</dt>
            <dd className="max-w-2xl">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
