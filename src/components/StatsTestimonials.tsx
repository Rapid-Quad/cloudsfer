"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const STATS = [
  { value: 16, suffix: "+", label: "Years in data migration" },
  { value: 20, suffix: "M+", label: "Users migrated" },
  { value: 5000, suffix: "+", label: "Businesses served" },
  { value: 20, suffix: "+", label: "Cloud platforms supported" },
];

const TESTIMONIALS = [
  {
    quote:
      "Cloudsfer handled our entire backup process seamlessly. Simple to set up, reliable, and gives us total peace of mind.",
    name: "Brent Cothill",
    role: "Paterson & Cooke Engineering Consultancy",
  },
  {
    quote:
      "Your support team was very helpful in the process and the data transfer overall was great using Cloudsfer.",
    name: "Manish Dhakal",
    role: "IT Manager, Robinson & Henry, P.C.",
  },
  {
    quote:
      "We were under a tight deadline due to unwelcome surprises with the previous tool. The team understood our time requirements and worked hard to help us meet our goals.",
    name: "Mike Trogolo",
    role: "Director, IS Infrastructure & Operations, Cynosure",
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(value);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref} className="text-4xl font-bold text-white sm:text-5xl">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsTestimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="px-6 py-24 text-white"
      style={{
        background: "linear-gradient(135deg, #0b1024 0%, #141a35 60%, #1c1f45 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 pb-16 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-2 text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl text-center">
          <div className="relative min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-xl font-medium leading-relaxed text-slate-100 sm:text-2xl">
                  &ldquo;{TESTIMONIALS[active].quote}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold text-white">
                  {TESTIMONIALS[active].name}
                </p>
                <p className="text-sm text-slate-400">{TESTIMONIALS[active].role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-8 bg-indigo-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
