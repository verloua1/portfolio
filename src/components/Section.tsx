import type { ReactNode } from "react";

type SectionProps = { id?: string; title: string; detail?: string; children: ReactNode };

export default function Section({ id, title, detail, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 pt-20 sm:px-8 sm:pt-32">
      <h2 className="section-title mb-8 max-w-3xl sm:mb-12">
        {title} {detail && <span className="text-muted">{detail}</span>}
      </h2>
      {children}
    </section>
  );
}
