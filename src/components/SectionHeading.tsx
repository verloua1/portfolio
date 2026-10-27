export default function SectionHeading({
  index,
  title,
  eyebrow,
}: {
  index: string;
  title: string;
  eyebrow: string;
}) {
  return (
    <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
      <span className="font-mono text-sm text-accent">{index}</span>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
      </div>
    </div>
  );
}
