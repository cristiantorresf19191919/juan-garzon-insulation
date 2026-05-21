"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "./LanguageProvider";

type SpotKey = "attic" | "walls" | "windows" | "floors" | "crawl";

const spots: Array<{ key: SpotKey; x: number; y: number }> = [
  { key: "attic", x: 50, y: 22 },
  { key: "walls", x: 22, y: 55 },
  { key: "windows", x: 70, y: 50 },
  { key: "floors", x: 50, y: 78 },
  { key: "crawl", x: 28, y: 88 },
];

export function HouseDiagram() {
  const { t } = useLang();
  const [active, setActive] = useState<SpotKey>("attic");

  return (
    <section
      id="house"
      className="relative px-6 md:px-10 py-24 md:py-36 bg-gradient-to-b from-cream to-butter/60 overflow-hidden"
    >
      <div className="absolute inset-0 grid-paper opacity-60 pointer-events-none" />
      <div className="absolute -top-20 -left-10 w-72 h-72 rounded-full bg-coral/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-10 w-72 h-72 rounded-full bg-sage/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-20 max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
            <span className="w-8 h-px bg-coral" />
            <span>{t.house.eyebrow}</span>
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest text-ink">
            {t.house.title1}{" "}
            <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
              {t.house.title2}
            </span>
          </h2>
          <p className="mt-6 text-ink/75 max-w-xl text-pretty leading-relaxed">
            {t.house.lead}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[5/4] w-full max-w-[640px] mx-auto">
              <svg viewBox="0 0 500 400" className="w-full h-full">
                <defs>
                  <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6B4A" />
                    <stop offset="100%" stopColor="#E8533A" />
                  </linearGradient>
                  <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FAF3E3" />
                    <stop offset="100%" stopColor="#F6E7C1" />
                  </linearGradient>
                  <pattern id="insulation" patternUnits="userSpaceOnUse" width="14" height="14">
                    <path d="M0 7 Q 3.5 0, 7 7 T 14 7" stroke="#F4A93C" strokeWidth="1.4" fill="none" />
                  </pattern>
                </defs>

                <motion.g
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                >
                  <rect x="200" y="340" width="300" height="3" fill="#0F172A" opacity="0.15" />
                </motion.g>

                <motion.g
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                >
                  <polygon points="80,160 250,60 420,160" fill="url(#roofGrad)" />
                  <polygon points="80,160 250,60 420,160" fill="url(#insulation)" opacity="0.18" />
                  <line x1="80" y1="160" x2="420" y2="160" stroke="#0F172A" strokeWidth="2" />
                </motion.g>

                <motion.g
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.7 }}
                  style={{ transformOrigin: "center bottom" }}
                >
                  <rect x="105" y="160" width="290" height="180" fill="url(#wallGrad)" stroke="#0F172A" strokeWidth="2" />
                </motion.g>

                <motion.g
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <rect x="135" y="200" width="60" height="60" rx="3" fill="#7FA98B" opacity="0.35" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="165" y1="200" x2="165" y2="260" stroke="#0F172A" strokeWidth="1" />
                  <line x1="135" y1="230" x2="195" y2="230" stroke="#0F172A" strokeWidth="1" />

                  <rect x="305" y="200" width="60" height="60" rx="3" fill="#7FA98B" opacity="0.35" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="335" y1="200" x2="335" y2="260" stroke="#0F172A" strokeWidth="1" />
                  <line x1="305" y1="230" x2="365" y2="230" stroke="#0F172A" strokeWidth="1" />
                </motion.g>

                <motion.g
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.85, duration: 0.5 }}
                >
                  <rect x="225" y="270" width="50" height="70" rx="2" fill="#1F4A3D" stroke="#0F172A" strokeWidth="1.5" />
                  <circle cx="267" cy="305" r="2.5" fill="#F4A93C" />
                </motion.g>

                <motion.g
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  <motion.path
                    d="M340 90 Q 345 75, 340 60 Q 335 50, 340 35"
                    stroke="#F4A93C"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    animate={{ d: [
                      "M340 90 Q 345 75, 340 60 Q 335 50, 340 35",
                      "M340 90 Q 335 75, 340 60 Q 345 50, 340 35",
                      "M340 90 Q 345 75, 340 60 Q 335 50, 340 35",
                    ]}}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.g>
              </svg>

              {spots.map((s) => (
                <Hotspot
                  key={s.key}
                  spotKey={s.key}
                  x={s.x}
                  y={s.y}
                  active={active === s.key}
                  onClick={() => setActive(s.key)}
                />
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative bg-cream border border-ink/10 rounded-3xl p-8 md:p-10 shadow-soft"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-coral">
                    {spots.findIndex((x) => x.key === active) + 1} / {spots.length}
                  </span>
                  <span className="h-px flex-1 bg-ink/10" />
                </div>
                <h3 className="font-display font-medium text-3xl md:text-4xl mb-4 tracking-kerned">
                  {t.house.spots[active].title}
                </h3>
                <p className="text-ink/80 leading-relaxed text-pretty">
                  {t.house.spots[active].detail}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {spots.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setActive(s.key)}
                      className={`px-3.5 py-1.5 text-xs rounded-full border transition-colors ${
                        active === s.key
                          ? "bg-ink text-cream border-ink"
                          : "border-ink/15 text-ink/70 hover:border-coral/60 hover:text-ink"
                      }`}
                    >
                      {t.house.spots[s.key].title}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hotspot({
  spotKey,
  x,
  y,
  active,
  onClick,
}: {
  spotKey: string;
  x: number;
  y: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={spotKey}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
    >
      <span className="relative flex items-center justify-center">
        <motion.span
          animate={{ scale: active ? [1, 1.6, 1] : 1, opacity: active ? [0.8, 0, 0.8] : 0.4 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          className="absolute w-12 h-12 rounded-full bg-coral"
        />
        <motion.span
          whileHover={{ scale: 1.15 }}
          className={`relative w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono font-bold border-2 transition-colors ${
            active
              ? "bg-coral text-cream border-coral"
              : "bg-cream text-ink border-ink/70 group-hover:bg-amber group-hover:border-amber"
          }`}
        >
          +
        </motion.span>
      </span>
    </button>
  );
}
