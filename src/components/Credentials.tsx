"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { credentials } from "@/lib/data";

export default function Credentials() {
  return (
    <section className="border-b border-border px-6 py-14 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-6xl flex-col gap-6 rounded-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="mt-0.5 flex-none text-accent-blue" />
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-muted">
              Clearance
            </p>
            <p className="mt-1 text-sm text-foreground sm:text-base">
              {credentials.clearance}
            </p>
            <div className="mt-2 flex gap-2">
              {credentials.badges.map((b) => (
                <span
                  key={b}
                  className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="sm:max-w-sm">
          <p className="font-mono text-xs uppercase tracking-wide text-muted">
            Certifications
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {credentials.certifications.map((c) => (
              <span
                key={c}
                className="rounded-md border border-border px-2.5 py-1 text-xs text-muted"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
