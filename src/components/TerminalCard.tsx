"use client";

import { motion } from "framer-motion";

const typeColor: Record<string, string> = {
  feat: "text-accent-green",
  perf: "text-accent-orange",
  fix: "text-accent-pink",
};

const commits = [
  { hash: "a1c9e3f", type: "feat", scope: "era", msg: "ship schema-driven multi-form engine (20+ form types)" },
  { hash: "7fd21ab", type: "perf", scope: "harvest", msg: "30x speedup — vba → java migration" },
  { hash: "e03b8c1", type: "feat", scope: "irps", msg: "async batch reindexing via queue-driven pipeline" },
  { hash: "9b4a2de", type: "fix", scope: "era", msg: "zero-downtime payload versioning layer" },
];

export default function TerminalCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
    >
      <div
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(189,182,166,0.18) 0%, rgba(189,182,166,0.06) 45%, transparent 75%)",
        }}
      />

      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-2 font-mono text-xs text-muted">~/louis-vera</span>
      </div>

      <div className="space-y-1.5 px-5 py-6 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <div className="flex gap-2">
          <span className="text-accent-purple">$</span>
          <span className="text-foreground">git log --oneline -5</span>
        </div>

        {commits.map((c) => (
          <div key={c.hash} className="flex flex-wrap gap-x-1.5">
            <span className="text-accent-cyan">{c.hash}</span>
            <span className={typeColor[c.type]}>{c.type}</span>
            <span className="text-muted">({c.scope}):</span>
            <span className="text-foreground">{c.msg}</span>
          </div>
        ))}

        <div className="h-2" />

        <div className="flex gap-2">
          <span className="text-accent-purple">$</span>
          <span className="text-foreground">whoami</span>
        </div>
        <div className="text-accent-purple">
          Full Stack Engineer — Java · Spring Boot · React · Next.js
        </div>
      </div>
    </motion.div>
  );
}
