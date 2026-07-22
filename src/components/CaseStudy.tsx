"use client";

import { motion } from "framer-motion";

export default function CaseStudy() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        {/* text column — slides in from the left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Customer Success
          </span>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Why IT teams trust Cloudsfer to protect their data
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg italic leading-relaxed text-slate-600 lg:mx-0">
            &ldquo;Cloudsfer handled our entire backup process seamlessly.
            Simple to set up, reliable, and gives us total peace of
            mind.&rdquo;
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Brent Cothill, Paterson &amp; Cooke Engineering Consultancy
          </p>

          <div className="mt-4 flex justify-center gap-1 lg:justify-start">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.svg
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#fbbf24"
              >
                <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8L6 21l1.6-7L2.2 9.2l7.1-.6L12 2Z" />
              </motion.svg>
            ))}
          </div>
        </motion.div>

        {/* video column — slides in from the right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <span className="mb-4 block text-center text-sm font-semibold uppercase tracking-wide text-indigo-600 lg:text-left">
            Client Testimonial Video
          </span>

          <a
            href="#case-study"
            className="group relative block overflow-hidden rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/10"
          >
            <div
              className="relative aspect-video w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(160deg, #1e293b 0%, #334155 45%, #0f172a 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 14px)",
                }}
              />

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 text-xs font-bold">
                  C
                </span>
                <span className="text-xs font-medium text-white">
                  Case Study — Enterprise Cloud Backup
                </span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  className="absolute h-16 w-16 rounded-full bg-white/30"
                />
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-lg shadow-indigo-500/40 transition"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7L8 5Z" />
                  </svg>
                </motion.span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition group-hover:bg-black/70">
                Watch case study
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </a>

          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500 lg:justify-start">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Trusted by 5,000+ businesses globally
          </p>
        </motion.div>
      </div>
    </section>
  );
}
