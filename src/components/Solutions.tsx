"use client";

import { motion } from "framer-motion";

const SOLUTIONS = [
  {
    title: "Backup",
    desc: "Automatic cloud backups from any integration. Protect on-premise data by archiving it to any cloud of your choice.",
    href: "#backup",
  },
  {
    title: "Migration",
    desc: "Move multiple users between cloud storage while preserving permissions, security, and metadata — in a few quick steps.",
    href: "#migration",
  },
  {
    title: "Transfer",
    desc: "Fast, secure file transfer between clouds — Dropbox to Google Drive, SharePoint to OneDrive, and everything between.",
    href: "#transfer",
  },
];

export default function Solutions() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Our Solutions
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How can Cloudsfer help you?
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <motion.a
              key={s.title}
              href={s.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-shadow hover:shadow-xl"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-indigo-200 to-blue-200 opacity-0 blur-2xl transition-opacity group-hover:opacity-60" />
              <h3 className="relative text-xl font-semibold text-slate-900">{s.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
                Read more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
