import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col">
          <dt className="order-2 mt-1 max-w-56 text-sm text-muted">{stat.label}</dt>
          <dd className="text-4xl font-medium tracking-[-0.04em] tabular-nums sm:text-5xl">
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
