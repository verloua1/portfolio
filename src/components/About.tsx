import { profile, stats } from "@/lib/data";
import Section from "./Section";

export default function About() {
  return (
    <Section title="How I work">
      <div className="grid gap-10 border-t border-line pt-8 lg:grid-cols-2 lg:gap-16">
        <p className="max-w-xl">{profile.bio}</p>
        <dl>
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4 pb-3">
              <dt className="order-2">{stat.label}</dt>
              <dd className="w-20 flex-none text-right text-item font-bold tabular-nums">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
