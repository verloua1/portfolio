import { Mail } from "lucide-react";
import { profile } from "@/lib/data";
import LinkedinIcon from "./icons/LinkedinIcon";

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto w-full max-w-6xl px-6 pt-16 pb-10 sm:px-10 sm:pt-24">
      <div className="border-t-2 border-foreground pt-8">
        <h2 className="section-title">Open to full-stack engineering roles.</h2>
        <p className="mt-3 text-muted">
          Reach out directly by email or LinkedIn — no forms, no gatekeeping.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="button">
            <Mail size={18} aria-hidden="true" />
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button">
            <LinkedinIcon size={18} />
            LinkedIn
          </a>
        </div>
        <p className="mt-16 text-small text-muted">
          © 2026 {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
