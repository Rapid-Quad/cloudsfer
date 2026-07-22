"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "What is cloud-to-cloud transfer, and how does Cloudsfer handle it?",
    a: "Cloud-to-cloud transfer moves data directly between two cloud storage services, eliminating the need to bulk download and re-upload files. Cloudsfer makes this automatic, safe, and scalable across Google Drive, Dropbox, OneDrive, Box, and 30+ other cloud services.",
  },
  {
    q: "How does Cloudsfer ensure the security of my data during a transfer?",
    a: "Cloudsfer never stores, sees, or passes your data through its own servers. Files stay within your own cloud environment at all times, fully encrypted with protocols like TLS, and token-based authentication keeps credentials safe.",
  },
  {
    q: "Is cloud-to-cloud transfer on Cloudsfer free?",
    a: "Cloudsfer offers a free trial so you can test features before committing. After the trial, pricing is usage-based, with flexible packages for individuals and enterprises.",
  },
  {
    q: "Can I schedule or automate cloud-to-cloud transfers?",
    a: "Yes. You can schedule transfers daily, weekly, or monthly, configure rules for different migration scenarios, and run migrations outside office hours with full visibility into detailed reports.",
  },
  {
    q: "How long does a cloud data transfer take?",
    a: "Transfer time depends on data volume and source/target systems. Cloudsfer is built for high-speed migrations with parallel transfers to reduce downtime.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            All you need to know
          </h2>
        </motion.div>

        <div className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
