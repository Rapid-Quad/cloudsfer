"use client";

import { motion } from "framer-motion";
import { getPlatformIcon } from "@/lib/platformIcons";

const PLATFORM_NAMES = [
  "Google Drive",
  "Dropbox",
  "OneDrive",
  "SharePoint",
  "Box",
  "Egnyte",
  "Amazon S3",
  "Azure Blob",
  "Procore",
  "BIM 360",
];

const PLATFORMS = PLATFORM_NAMES.map((name) => ({ name, ...getPlatformIcon(name) }));

export default function TrustBar() {
  const marqueePlatforms = [...PLATFORMS, ...PLATFORMS];

  return (
    <section id="trust" className="border-b border-slate-100 bg-slate-50 py-14">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-sm font-medium uppercase tracking-wide text-slate-500"
        >
          Integrates with the cloud platforms IT teams already use
        </motion.p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent" />
        <div className="flex w-max animate-marquee gap-4 px-6">
          {marqueePlatforms.map((platform, i) => (
            <motion.div
              key={`${platform.name}-${i}`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex h-14 min-w-[11rem] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 shadow-sm"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${platform.color}1A`, color: platform.color }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  {platform.icon}
                </svg>
              </span>
              {platform.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
