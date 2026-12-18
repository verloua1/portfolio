"use client";

import { useState } from "react";

const SPEEDUP = 30;
const OLD_SECONDS = 3;

export default function SpeedRace() {
  const [runs, setRuns] = useState(0);
  const racing = runs > 0 ? "racing" : "";

  return (
    <div>
      <div key={runs} className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
        <span className="text-muted">VBA</span>
        <div
          className={`h-9 rounded-md bg-muted/40 ${racing}`}
          style={{ animationDuration: `${OLD_SECONDS}s` }}
        />
        <span>Java</span>
        <div
          className={`h-9 rounded-md bg-foreground ${racing}`}
          style={{
            width: `${100 / SPEEDUP}%`,
            animationDuration: `${OLD_SECONDS / SPEEDUP}s`,
          }}
        />
      </div>
      <button type="button" onClick={() => setRuns((count) => count + 1)} className="button mt-6">
        Race them
      </button>
    </div>
  );
}
