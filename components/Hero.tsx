"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLang } from "./LanguageProvider";
import { Magnetic } from "./Magnetic";
import { Counter } from "./Counter";

const wordVariants = {
  hidden: { y: "110%", opacity: 0, rotate: 3 },
  visible: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const { t, locale } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const rotateSun = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={ref}
      className="relative pt-32 md:pt-36 pb-20 px-6 md:px-10 overflow-hidden grain"
    >
      <motion.div
        aria-hidden
        style={{ rotate: rotateSun, y: y2 }}
        className="absolute -top-32 -right-32 w-[560px] h-[560px] sunburst opacity-50 pointer-events-none"
      />
      <motion.div
        aria-hidden
        style={{ y: y1 }}
        className="absolute top-40 left-10 w-32 h-32 rounded-full bg-coral/40 blur-2xl pointer-events-none"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cream pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          key={`eyebrow-${locale}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex items-center gap-3 mb-10 text-xs font-mono uppercase tracking-[0.2em] text-ink/65"
        >
          <span className="flex items-center gap-1.5">
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-coral"
            />
            <span className="w-2 h-2 rounded-full bg-amber" />
            <span className="w-2 h-2 rounded-full bg-sage" />
          </span>
          <span>{t.hero.eyebrow}</span>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8">
            <motion.h1
              key={`title-${locale}`}
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              className="font-display font-medium text-[clamp(3.5rem,10.5vw,10.5rem)] leading-[0.92] tracking-tightest text-ink"
            >
              <span className="block overflow-hidden pb-2">
                <motion.span variants={wordVariants} className="inline-block">
                  {t.hero.title1}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={wordVariants}
                  className="inline-block italic font-light bg-gradient-to-br from-coral via-amber to-ember bg-clip-text text-transparent pr-3"
                >
                  {t.hero.title2}
                </motion.span>
                <motion.span
                  variants={wordVariants}
                  className="inline-block w-12 h-3 align-middle squiggle mb-3 mx-2"
                  aria-hidden
                />
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span variants={wordVariants} className="inline-block">
                  {t.hero.title3}
                </motion.span>
              </span>
            </motion.h1>
          </div>

          <motion.div
            key={`lead-${locale}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="col-span-12 lg:col-span-4 lg:pt-8"
          >
            <p className="text-pretty text-[15px] leading-relaxed text-ink/85 max-w-md mb-8">
              {t.hero.lead}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic as="a" href="#apply" strength={0.3}>
                <span className="group relative inline-flex items-center gap-3 bg-ink text-cream pl-7 pr-2 py-2 rounded-full text-sm overflow-hidden font-medium">
                  <span className="relative z-10">{t.hero.ctaPrimary}</span>
                  <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </span>
              </Magnetic>
              <Magnetic as="a" href="#process" strength={0.2}>
                <span className="group inline-flex items-center gap-2 text-sm text-ink/80 hover:text-ink transition-colors px-4 py-2.5">
                  <span className="w-7 h-7 rounded-full border border-ink/30 flex items-center justify-center group-hover:bg-ink group-hover:text-cream group-hover:border-ink transition-all">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 1l5 4-5 4" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                  {t.hero.ctaSecondary}
                </span>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5"
        >
          {[
            {
              value: 1284,
              suffix: "+",
              label: t.stats.homes,
              color: "bg-butter",
              span: "md:col-span-1",
            },
            {
              value: 32,
              suffix: "%",
              label: t.stats.savings,
              color: "bg-peach",
              span: "md:col-span-1",
            },
            {
              value: 18,
              suffix: locale === "es" ? " años" : " yrs",
              label: t.stats.years,
              color: "bg-sage/40",
              span: "md:col-span-1",
            },
            {
              value: 4.97,
              suffix: " ★",
              label: t.stats.rating,
              color: "bg-coral/30",
              span: "md:col-span-1",
              format: (n: number) => n.toFixed(2),
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 1.5 + i * 0.1,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -1 : 1 }}
              className={`${stat.color} ${stat.span} p-6 md:p-7 rounded-3xl border border-ink/8 shadow-soft cursor-default`}
            >
              <div className="font-display font-medium text-4xl md:text-5xl text-ink mb-2 tabular-nums tracking-tighter">
                <Counter
                  to={stat.value}
                  suffix={stat.suffix}
                  format={stat.format}
                  duration={2}
                />
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink/65 font-mono leading-snug">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 right-6 md:right-10 hidden lg:flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-ink/60"
      >
        <span>{t.hero.scroll}</span>
        <span className="w-px h-10 bg-ink/40" />
      </motion.div>
    </section>
  );
}
