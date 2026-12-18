import { Download, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import LinkedinIcon from "./icons/LinkedinIcon";

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto w-full max-w-6xl px-5 pt-24 pb-10 sm:px-8 sm:pt-40">
      <h2 className="headline max-w-4xl">Open to full-stack engineering roles.</h2>
      <p className="mt-6 text-lg text-muted">
        Reach out directly by email or LinkedIn — no forms, no gatekeeping.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}`} className="button button-solid">
          <Mail size={17} aria-hidden="true" />
          {profile.email}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button">
          <LinkedinIcon size={17} />
          LinkedIn
        </a>
        <a id="resume" href={profile.resumeUrl} download className="button">
          <Download size={17} aria-hidden="true" />
          Download resume
        </a>
      </div>
      <p className="mt-24 border-t border-line pt-6 text-sm text-muted">
        © 2026 {profile.name}. Built with Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}
