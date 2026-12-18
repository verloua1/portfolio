import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import FormEngine from "./demo/FormEngine";

export default function Hero() {
  return (
    <div id="home" className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 sm:pt-24">
      <h1 className="headline max-w-5xl">
        {profile.name}. <span className="block text-muted">{profile.headline}</span>
      </h1>
      <div className="mt-8 mb-14 flex flex-col gap-7 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-lg text-muted">{profile.bio}</p>
        <div className="flex flex-none flex-wrap gap-3">
          <a href={profile.resumeUrl} download className="button button-solid">
            <Download size={17} aria-hidden="true" />
            Download resume
          </a>
          <a href="#contact" className="button">
            Get in touch
          </a>
        </div>
      </div>
      <FormEngine />
    </div>
  );
}
