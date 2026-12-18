import Link from "next/link";
import { shipped, type ShippedEntry } from "@/lib/data";
import Section from "./Section";

function Comparison({ before, after }: NonNullable<ShippedEntry["replaced"]>) {
  return (
    <dl className="grid sm:grid-cols-2">
      <div className="pb-4 sm:pr-8">
        <dt className="text-small text-muted">Before</dt>
        <dd className="text-muted">{before}</dd>
      </div>
      <div className="border-l-2 border-foreground pb-4 pl-4 sm:pl-8">
        <dt className="text-small text-muted">After</dt>
        <dd className="font-semibold">{after}</dd>
      </div>
    </dl>
  );
}

function Detail({ item }: { item: ShippedEntry }) {
  return (
    <>
      <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5 marker:text-muted">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <p className="mt-4 text-small text-muted">Built with {item.tech.join(", ")}</p>
    </>
  );
}

/** The home page leads with HARVEST above this list, so `summary` leaves it out. */
export default function Replacements({ summary = false }: { summary?: boolean }) {
  const items = summary ? shipped.filter((item) => item.id !== "harvest") : shipped;

  return (
    <Section
      id={summary ? "work" : "shipped"}
      title={summary ? "More work in production" : "Case studies"}
    >
      {items.map((item) => (
        <article
          key={item.id}
          id={item.id}
          className="grid gap-x-12 gap-y-5 border-t border-line py-6 sm:py-8 lg:grid-cols-[18rem_1fr]"
        >
          <div>
            <h3 className="text-item">
              {summary ? (
                <Link href={`/experience#${item.id}`} className="text-link">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-2 text-muted">{item.tagline}</p>
          </div>
          <div>
            {item.replaced && <Comparison {...item.replaced} />}
            <p className={item.replaced ? "mt-1" : undefined}>
              <span className="proof">{item.metric}</span>
            </p>
            {!summary && <Detail item={item} />}
          </div>
        </article>
      ))}
    </Section>
  );
}
