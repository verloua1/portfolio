"use client";

import { motion } from "framer-motion";

const typeColor: Record<string, string> = {
  feat: "text-[#8be4b6]",
  perf: "text-[#fab775]",
  fix: "text-[#faaccf]",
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
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-md border-2 border-ink bg-[#1b1b1a] text-[#dcd8cf] shadow-[4px_4px_0_var(--shadow)]"
    >

      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-xs text-[#b8b3aa]">~/louis-vera</span>
      </div>

      <div className="space-y-1.5 px-5 py-6 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <div className="flex gap-2">
          <span className="text-[#c9bcf5]">$</span>
          <span className="text-[#dcd8cf]">git log --oneline -5</span>
        </div>

        {commits.map((c) => (
          <div key={c.hash} className="flex flex-wrap gap-x-1.5">
            <span className="text-[#8ea2ff]">{c.hash}</span>
            <span className={typeColor[c.type]}>{c.type}</span>
            <span className="text-[#b8b3aa]">({c.scope}):</span>
            <span className="text-[#dcd8cf]">{c.msg}</span>
          </div>
        ))}

        <div className="h-2" />

        <div className="flex gap-2">
          <span className="text-[#c9bcf5]">$</span>
          <span className="text-[#dcd8cf]">whoami</span>
        </div>
        <div className="text-[#c9bcf5]">
          Full Stack Engineer — Java · Spring Boot · React · Next.js
        </div>
      </div>
    </motion.div>
  );
}
