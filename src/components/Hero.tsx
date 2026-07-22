"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ROTATING_WORDS = [
  "Cloud Migration",
  "Server Migration",
  "Data Restoration",
  "Cloud Backup",
];

function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-4 top-4 h-40 w-40 animate-blob rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="animation-delay-2000 absolute bottom-0 right-4 h-40 w-40 animate-blob rounded-full bg-blue-400/25 blur-3xl" />
      </div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 480 380" className="w-full drop-shadow-2xl" fill="none">
          <defs>
            <linearGradient id="cloudGradA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="cloudGradB" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>

          {/* source cloud */}
          <path
            d="M95 190c-24 0-43-19-43-43 0-21 15-38 35-42C93 87 111 74 133 74c19 0 36 11 44 27 3-1 6-1 9-1 22 0 40 18 40 40 0 2 0 4 0 6 15 4 26 18 26 34 0 20-16 36-36 36H95z"
            fill="url(#cloudGradA)"
            opacity="0.95"
          />

          {/* target cloud */}
          <path
            d="M300 320c-20 0-37-16-37-37 0-18 13-33 30-36 3-17 18-30 37-30 16 0 31 10 37 24 3-1 5-1 8-1 19 0 34 15 34 34 0 2 0 3 0 5 13 3 22 15 22 29 0 17-14 31-31 31H300z"
            fill="url(#cloudGradB)"
            opacity="0.95"
          />

          {/* connecting flow path */}
          <motion.path
            d="M180 150 C 260 140, 260 260, 340 290"
            stroke="#c7d2fe"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -28] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />

          {/* moving data packets */}
          {[0, 0.7, 1.4].map((delay, i) => (
            <motion.circle
              key={i}
              r="5"
              fill="#eef2ff"
              animate={{
                cx: [180, 260, 340],
                cy: [150, 200, 290],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* file card near source cloud */}
          <motion.g
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="70" y="120" width="34" height="42" rx="6" fill="white" opacity="0.9" />
            <rect x="78" y="130" width="18" height="3" rx="1.5" fill="#4f46e5" />
            <rect x="78" y="138" width="18" height="3" rx="1.5" fill="#c7d2fe" />
            <rect x="78" y="146" width="12" height="3" rx="1.5" fill="#c7d2fe" />
          </motion.g>

          {/* file card near target cloud */}
          <motion.g
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          >
            <rect x="360" y="250" width="34" height="42" rx="6" fill="white" opacity="0.9" />
            <rect x="368" y="260" width="18" height="3" rx="1.5" fill="#2563eb" />
            <rect x="368" y="268" width="18" height="3" rx="1.5" fill="#bfdbfe" />
            <rect x="368" y="276" width="12" height="3" rx="1.5" fill="#bfdbfe" />
          </motion.g>

          {/* secure-transfer lock badge */}
          <motion.g
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "245px 210px" }}
          >
            <circle cx="245" cy="210" r="22" fill="#0b1024" opacity="0.85" />
            <path
              d="M238 206v-4a7 7 0 0 1 14 0v4"
              stroke="#818cf8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect x="235" y="206" width="20" height="15" rx="3" fill="#818cf8" />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden px-6 pb-28 pt-20 text-white"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, #141a35 0%, #0b1024 45%, #060a17 100%)",
      }}
    >
      {/* animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="animation-delay-2000 absolute right-0 top-32 h-80 w-80 animate-blob rounded-full bg-blue-500/20 blur-3xl" />
        <div className="animation-delay-4000 absolute bottom-0 left-1/3 h-72 w-72 animate-blob rounded-full bg-purple-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Trusted by 5,000+ businesses globally
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
          >
            Move your data between
            <br className="hidden sm:block" /> clouds. Without the risk.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 lg:mx-0"
          >
            Cloudsfer transfers, syncs, and backs up data across 20+ cloud
            storage providers — automated, secure, and supported 24/7 for IT
            teams who can&apos;t afford downtime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <a
              href="#trial"
              className="rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-indigo-500/50"
            >
              Start Your Free Trial
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Talk to an Expert
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 flex items-center justify-center gap-3 text-sm text-slate-400 lg:justify-start"
          >
            <span>Built for:</span>
            <div className="relative h-6 w-44 overflow-hidden text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[index]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 font-semibold text-indigo-300"
                >
                  {ROTATING_WORDS[index]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <HeroIllustration />
      </div>
    </section>
  );
}
