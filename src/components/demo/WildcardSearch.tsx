"use client";

import { useState } from "react";
import { matchesWildcard } from "@/lib/wildcard";

const SAMPLE_NUMBERS = ["48120", "48175", "48920", "51120", "51175", "63920"];

export default function WildcardSearch() {
  const [pattern, setPattern] = useState("48*");
  const matches = SAMPLE_NUMBERS.filter((number) => matchesWildcard(number, pattern));

  return (
    <div>
      <label htmlFor="wildcard" className="text-sm text-muted">
        Search made-up numbers. Use * for any digits.
      </label>
      <input
        id="wildcard"
        value={pattern}
        onChange={(event) => setPattern(event.target.value)}
        autoComplete="off"
        className="input mt-2 font-mono"
      />
      <ul className="mt-4 grid grid-cols-3 gap-2 font-mono text-sm">
        {SAMPLE_NUMBERS.map((number) => (
          <li
            key={number}
            className={`rounded-md py-2 text-center ${
              matches.includes(number) ? "bg-foreground text-background" : "text-muted"
            }`}
          >
            {number}
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {matches.length} matching: {matches.join(", ")}
      </p>
    </div>
  );
}
