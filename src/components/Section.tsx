import type { ReactNode } from "react";

export default function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 pt-12 sm:px-10 sm:pt-24">
      <h2 className="section-title mb-5 sm:mb-8">{title}</h2>
      {children}
    </section>
  );
}
