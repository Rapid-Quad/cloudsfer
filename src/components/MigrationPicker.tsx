"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getPlatformIcon } from "@/lib/platformIcons";

const SYSTEMS = [
  "Google Drive",
  "Dropbox",
  "OneDrive",
  "SharePoint Online",
  "Box",
  "Amazon S3",
  "Egnyte",
  "Azure Blob",
  "Procore",
  "FTP / WebDAV",
];

function PlatformIcon({ name }: { name: string }) {
  const { color, icon } = getPlatformIcon(name);
  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
      style={{ backgroundColor: `${color}1A`, color }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        {icon}
      </svg>
    </span>
  );
}

function PlatformSelect({
  label,
  value,
  onChange,
  options,
  open,
  onToggle,
  onClose,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <div ref={ref} className="relative">
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </label>
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3.5 text-left text-sm font-medium text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${
          open ? "border-indigo-400 ring-2 ring-indigo-100" : "border-slate-200"
        }`}
      >
        <span className="flex items-center gap-2.5">
          <PlatformIcon name={value} />
          {value}
        </span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className="shrink-0 text-slate-400"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="listbox"
            className="absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10"
          >
            {options.map((opt, i) => {
              const selected = opt === value;
              return (
                <motion.li
                  key={opt}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15, delay: i * 0.02 }}
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(opt);
                    onClose();
                  }}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    selected ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <PlatformIcon name={opt} />
                  <span className="flex-1">{opt}</span>
                  {selected && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MigrationPicker() {
  const [source, setSource] = useState(SYSTEMS[0]);
  const [target, setTarget] = useState(SYSTEMS[1]);
  const [openField, setOpenField] = useState<"source" | "target" | null>(null);
  const [swapCount, setSwapCount] = useState(0);

  const closeAll = () => setOpenField(null);

  const handleSwap = () => {
    setSource(target);
    setTarget(source);
    setSwapCount((c) => c + 1);
  };

  return (
    <section id="solutions" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Build your migration
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Pick your source and target — Cloudsfer handles the rest
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Over 20 supported cloud systems. Choose where your data lives
            today and where it needs to go.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm sm:p-10"
        >
          <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto_1fr]">
            <PlatformSelect
              label="Source"
              value={source}
              onChange={setSource}
              options={SYSTEMS}
              open={openField === "source"}
              onToggle={() => setOpenField((f) => (f === "source" ? null : "source"))}
              onClose={closeAll}
            />

            <motion.button
              type="button"
              onClick={handleSwap}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Swap source and target"
              title="Swap source and target"
              className="mx-auto hidden h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40 sm:flex"
            >
              <motion.svg
                animate={{ rotate: swapCount * 180 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M7 7h11l-3.5-3.5M17 17H6l3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.button>

            <PlatformSelect
              label="Target"
              value={target}
              onChange={setTarget}
              options={SYSTEMS}
              open={openField === "target"}
              onToggle={() => setOpenField((f) => (f === "target" ? null : "target"))}
              onClose={closeAll}
            />
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
            <p className="text-sm text-slate-600">
              Migrating from <span className="font-semibold text-slate-900">{source}</span> to{" "}
              <span className="font-semibold text-slate-900">{target}</span>? We keep
              permissions, metadata, and structure intact.
            </p>
            <a
              href="#trial"
              className="shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5"
            >
              Continue
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
