"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLang } from "./LanguageProvider";

const romans = ["I", "II", "III", "IV"];

export function Process() {
  const { t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);
  const decorY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative px-6 md:px-10 py-24 md:py-36 bg-midnight text-cream overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={{ y: decorY }}
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-coral/30 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden
        style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-amber/30 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-cream/60">
            <span className="w-8 h-px bg-coral" />
            <span>{t.process.eyebrow}</span>
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest max-w-3xl">
            {t.process.title1}{" "}
            <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
              {t.process.title2}
            </span>
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-12 gap-6">
          <div className="hidden md:block absolute left-[8.333%] top-0 bottom-0 w-px bg-cream/15">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-coral via-amber to-coral origin-top"
            />
          </div>

          {t.process.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-12 md:col-span-10 md:col-start-3 grid grid-cols-12 gap-6 py-10 md:py-14 border-b border-cream/10 last:border-0"
            >
              <div className="col-span-2 md:col-span-1 -ml-2 md:-ml-12 relative">
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.05 }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber to-coral text-ink flex items-center justify-center font-display font-bold text-lg shadow-warm"
                >
                  {romans[i]}
                </motion.div>
              </div>
              <div className="col-span-10 md:col-span-7">
                <h3 className="font-display font-medium text-3xl md:text-4xl mb-4 tracking-kerned">
                  {step.title}
                </h3>
                <p className="text-cream/80 leading-relaxed max-w-xl text-pretty">
                  {step.detail}
                </p>
              </div>
              <div className="col-span-12 md:col-span-4 md:text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50 mb-1">
                  {t.process.steps[0] === step ? "duration" : "duration"}
                </div>
                <div className="font-display italic font-light text-2xl bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
                  {step.duration}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
