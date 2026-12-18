import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import Section from "./Section";

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="flex flex-col items-start gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p>Everything above, plus certifications and education, in one PDF.</p>
        <a href={profile.resumeUrl} download className="button button-solid flex-none">
          <Download size={18} aria-hidden="true" />
          Download resume
        </a>
      </div>
    </Section>
  );
}
