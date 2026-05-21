"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "./LanguageProvider";
import { LangToggle } from "./LangToggle";
import { Magnetic } from "./Magnetic";

export function Nav() {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const padding = useTransform(scrollY, [0, 120], [20, 10]);
  const bgOpacity = useTransform(scrollY, [0, 120], [0.55, 0.92]);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ paddingTop: padding, paddingBottom: padding }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 flex items-center justify-between"
    >
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-cream/80 backdrop-blur-xl border-b border-ink/5 -z-10"
      />

      <a href="#" className="flex items-center gap-3 group">
        <motion.div
          whileHover={{ rotate: 12, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative w-10 h-10 rounded-2xl bg-ink text-cream flex items-center justify-center font-display text-base overflow-hidden"
        >
          <span className="relative z-10">JG</span>
          <span className="absolute inset-0 bg-gradient-to-br from-amber via-coral to-ember opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
        <div className="leading-tight">
          <div className="font-display font-semibold text-[15px] tracking-kerned">Juan Garzón</div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-smoke font-mono">
            Insulation · 2007
          </div>
        </div>
      </a>

      <ul className="hidden md:flex items-center gap-1 text-sm text-ink/75">
        {[
          { key: "work", id: "services" },
          { key: "house", id: "house" },
          { key: "quiz", id: "quiz" },
          { key: "process", id: "process" },
          { key: "reviews", id: "reviews" },
        ].map((item) => (
          <li key={item.key}>
            <a
              href={`#${item.id}`}
              className="relative px-4 py-2 rounded-full inline-block group/link hover:text-ink transition-colors"
            >
              <span className="relative z-10">
                {t.nav[item.key as keyof typeof t.nav]}
              </span>
              <span className="absolute inset-0 bg-butter/0 group-hover/link:bg-butter rounded-full transition-colors" />
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        <LangToggle />
        <Magnetic as="a" href="#apply" strength={0.25}>
          <span className="group relative inline-flex items-center gap-2 bg-ink text-cream px-5 py-2.5 rounded-full text-sm overflow-hidden font-medium">
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-coral via-amber to-coral"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.3, opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ borderRadius: "50%" }}
            />
            <span className="relative z-10">{t.nav.cta}</span>
            <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-amber group-hover:bg-cream transition-colors" />
          </span>
        </Magnetic>
      </div>
    </motion.nav>
  );
}
