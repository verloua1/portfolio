import { shipped } from "@/lib/data";
import Section from "./Section";

export default function CaseStudies() {
  return (
    <Section id="shipped" title="Case studies." detail="What I built, and how it turned out.">
      {shipped.map((item) => (
        <article
          key={item.id}
          id={item.id}
          className="grid gap-x-12 gap-y-6 border-t border-line py-10 lg:grid-cols-[20rem_1fr]"
        >
          <div>
            <h3 className="text-xl tracking-tight">{item.title}</h3>
            <p className="mt-2 text-muted">{item.tagline}</p>
          </div>
          <div className="max-w-2xl">
            <p className="text-xl tracking-tight">{item.metric}</p>
            {item.replaced && (
              <dl className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-8">
                <div>
                  <dt className="text-sm text-muted">Before</dt>
                  <dd>{item.replaced.before}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">After</dt>
                  <dd>{item.replaced.after}</dd>
                </div>
              </dl>
            )}
            <ul className="mt-6 list-disc space-y-2.5 pl-5 text-muted">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">Built with {item.tech.join(", ")}</p>
          </div>
        </article>
      ))}
    </Section>
  );
}
