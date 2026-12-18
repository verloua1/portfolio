import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import SpeedRun from "./SpeedRun";

export default function Hero() {
  return (
    <section id="home" className="mx-auto w-full max-w-6xl px-6 pt-10 sm:px-10 sm:pt-14">
      <h1 className="headline max-w-5xl">I replace old IRS systems without breaking them.</h1>

      <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-semibold">{profile.roles.join(", ")}</p>
          <p className="mt-1 text-muted">{profile.status}</p>
        </div>
        <div className="flex flex-none flex-wrap gap-3">
          <a href={profile.resumeUrl} download className="button button-solid">
            <Download size={18} aria-hidden="true" />
            Download resume
          </a>
          <a href="#contact" className="button">
            Get in touch
          </a>
        </div>
      </div>

      <SpeedRun />
    </section>
  );
}
