"use client";

import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useLang } from "./LanguageProvider";

const cardColors = [
  "bg-butter",
  "bg-peach",
  "bg-sage/40",
  "bg-coral/30",
  "bg-amber/30",
];

export function Testimonials() {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const total = t.reviews.items.length;
  const current = t.reviews.items[index];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-8, 0, 8]);
  const opacity = useTransform(x, [-200, 0, 200], [0.6, 1, 0.6]);

  function paginate(dir: 1 | -1) {
    setIndex((i) => (i + dir + total) % total);
  }

  return (
    <section
      id="reviews"
      className="relative px-6 md:px-10 py-24 md:py-36 bg-gradient-to-b from-butter/60 to-cream overflow-hidden"
    >
      <div className="absolute top-20 right-1/3 w-40 h-40 rounded-full bg-coral/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 flex items-end justify-between flex-wrap gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
              <span className="w-8 h-px bg-coral" />
              <span>{t.reviews.eyebrow}</span>
            </div>
            <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest text-ink max-w-2xl">
              {t.reviews.title1}
              <br />
              <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
                {t.reviews.title2}
              </span>
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink/60 px-4 py-2 rounded-full bg-cream border border-ink/10">
            {t.reviews.rating}
          </div>
        </motion.div>

        <div className="relative h-[420px] md:h-[380px] flex items-center justify-center">
          {t.reviews.items.map((q, i) => {
            const offset = (i - index + total) % total;
            const visible = offset === 0;
            const behind = offset === 1 || offset === total - 1;
            const z = visible ? 30 : behind ? 20 : 10;
            const yOffset = visible ? 0 : behind ? 18 : 36;
            const scale = visible ? 1 : behind ? 0.94 : 0.88;
            const cardOpacity = visible ? 1 : behind ? 0.5 : 0;

            return (
              <motion.figure
                key={i}
                animate={{ y: yOffset, scale, opacity: cardOpacity, zIndex: z }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 max-w-2xl mx-auto"
                style={{ zIndex: z }}
              >
                <motion.div
                  drag={visible ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  style={visible ? { x, rotate, opacity } : undefined}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -100) paginate(1);
                    else if (info.offset.x > 100) paginate(-1);
                  }}
                  className={`h-full ${cardColors[i % cardColors.length]} border border-ink/10 rounded-4xl p-8 md:p-12 shadow-soft cursor-grab active:cursor-grabbing select-none`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <span className="font-display font-medium text-6xl text-coral leading-none">"</span>
                    <span className="text-amber text-sm tracking-widest mt-2">★★★★★</span>
                  </div>
                  <blockquote className="font-display font-medium text-xl md:text-2xl leading-snug text-ink/90 mb-8 text-pretty">
                    {q.body}
                  </blockquote>
                  <figcaption className="flex items-center justify-between gap-4 pt-6 border-t border-ink/10">
                    <div>
                      <div className="font-semibold text-sm">{q.author}</div>
                      <div className="text-xs text-ink/60 mt-0.5">{q.location}</div>
                    </div>
                    <span className="font-mono text-xs text-ink/50">
                      {i + 1} / {total}
                    </span>
                  </figcaption>
                </motion.div>
              </motion.figure>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => paginate(-1)}
            className="w-11 h-11 rounded-full border border-ink/15 hover:bg-ink hover:text-cream hover:border-ink transition-all flex items-center justify-center"
            aria-label="Previous"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            {t.reviews.items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-ink" : "w-2 bg-ink/25 hover:bg-ink/40"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => paginate(1)}
            className="w-11 h-11 rounded-full border border-ink/15 hover:bg-ink hover:text-cream hover:border-ink transition-all flex items-center justify-center"
            aria-label="Next"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
