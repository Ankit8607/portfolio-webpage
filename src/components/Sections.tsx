"use client";

import { motion } from "framer-motion";

export function AboutAndServices() {
  return (
    <section className="grid md:grid-cols-2 gap-8 md:gap-12 mt-20">
      <motion.div className="card rounded-2xl p-6 md:p-8" initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <h2 className="text-2xl font-semibold mb-3">About</h2>
        <p className="text-[hsl(var(--muted))]">
          I craft reliable AI workflows and production‑grade web apps. I help businesses automate, move faster, and scale
        </p>
      </motion.div>
      <motion.div className="card rounded-2xl p-6 md:p-8" initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
        <h2 className="text-2xl font-semibold mb-3">AI Automation</h2>
        <p className="text-[hsl(var(--muted))]">
          From data ingestion to orchestration and evaluation, I design and build end‑to‑end automations using modern LLM tooling and robust backend services
        </p>
      </motion.div>
    </section>
  );
}
