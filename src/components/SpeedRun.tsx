import Link from "next/link";

const SPEEDUP = 30;

export default function SpeedRun() {
  return (
    <figure className="mt-10 border-t border-line pt-6">
      <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[9rem_1fr]">
        <p className="text-muted">Old tool, in VBA</p>
        <div aria-hidden="true" className="run-bar bg-muted" />
        <p className="mt-2 font-semibold sm:mt-0">My Java version</p>
        <div
          aria-hidden="true"
          className="run-bar run-bar-new bg-foreground"
          style={{ width: `${100 / SPEEDUP}%` }}
        />
      </div>
      <figcaption className="mt-5 sm:pl-[10.5rem]">
        <span className="proof">{SPEEDUP}× faster, with every function matching</span>
        <span className="mt-3 block max-w-2xl text-muted">
          Run time for HARVEST, an internal tool 120+ engineers use, drawn to scale.{" "}
          <Link href="/experience#harvest" className="text-link text-foreground">
            How I did it
          </Link>
        </span>
      </figcaption>
    </figure>
  );
}
