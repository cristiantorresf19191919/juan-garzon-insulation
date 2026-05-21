"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";

const colors = [
  { bg: "bg-peach", hover: "bg-coral" },
  { bg: "bg-butter", hover: "bg-amber" },
  { bg: "bg-sage/40", hover: "bg-forest" },
  { bg: "bg-coral/25", hover: "bg-ember" },
];

export function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="px-6 md:px-10 py-24 md:py-36 relative">
      <div className="absolute top-32 right-10 w-32 h-32 rounded-full bg-amber/20 blur-3xl pointer-events-none" />
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between gap-8 mb-16 md:mb-24 flex-wrap"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
              <span className="w-8 h-px bg-coral" />
              <span>{t.services.eyebrow}</span>
            </div>
            <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest text-ink">
              {t.services.title1}{" "}
              <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
                {t.services.title2}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/75 leading-relaxed">{t.services.lead}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {t.services.items.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={`group relative ${colors[i].bg} p-8 md:p-12 rounded-4xl border border-ink/8 shadow-soft cursor-default overflow-hidden`}
            >
              <motion.div
                aria-hidden
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 4, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute -top-20 -right-20 w-48 h-48 rounded-full ${colors[i].hover}`}
                style={{ transformOrigin: "center" }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-10">
                  <span className="font-mono text-xs text-ink/55">
                    0{i + 1} / 04
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-ink/5 text-ink/70">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-3xl md:text-4xl mb-5 tracking-kerned">
                  {s.title}
                </h3>
                <p className="text-pretty leading-relaxed text-ink/80 max-w-md">
                  {s.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
