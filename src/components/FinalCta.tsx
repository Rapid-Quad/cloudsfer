"use client";

import { motion } from "framer-motion";

export default function FinalCta() {
  return (
    <section id="pricing" className="relative overflow-hidden px-6 py-24 text-white" style={{
      background: "linear-gradient(135deg, #4338ca 0%, #4f46e5 50%, #2563eb 100%)",
    }}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 -top-10 h-64 w-64 animate-blob rounded-full bg-white/10 blur-3xl" />
        <div className="animation-delay-2000 absolute -bottom-10 -right-10 h-64 w-64 animate-blob rounded-full bg-white/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s start a new project together
        </h2>
        <p className="mt-4 text-indigo-100">
          Create your free Cloudsfer account and start migrating your data
          within seconds.
        </p>
        <a
          href="#trial"
          className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-indigo-700 shadow-xl transition hover:-translate-y-0.5"
        >
          Claim Your Free Trial Now
        </a>
      </motion.div>
    </section>
  );
}
