"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative px-6 md:px-10 pt-24 pb-10 bg-ink text-cream overflow-hidden">
      <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-gradient-to-br from-coral/30 via-amber/20 to-transparent blur-3xl pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-display font-medium text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tightest max-w-5xl text-pretty">
            {t.footer.headline1}{" "}
            <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
              {t.footer.headline2}
            </span>{" "}
            {t.footer.headline3}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-cream/15 text-sm">
          <Block label={t.footer.studio} lines={t.footer.address} />
          <Block label={t.footer.hours} lines={t.footer.hoursLines} />
          <Block
            label={t.footer.reach}
            lines={["(914) 555 · 0182", "juan@garzoninsulation.com"]}
            links
          />
          <Block label={t.footer.licenses} lines={["NY HIC #2034-A21", "BPI · EPA RRP"]} />
        </div>

        <div className="pt-8 flex items-center justify-between flex-wrap gap-4 text-xs text-cream/55 font-mono uppercase tracking-[0.18em]">
          <span>© {new Date().getFullYear()} Garzón Insulation, LLC.</span>
          <span>{t.footer.made}</span>
        </div>
      </div>
    </footer>
  );
}

function Block({
  label,
  lines,
  links,
}: {
  label: string;
  lines: readonly string[];
  links?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50 mb-3">{label}</div>
      <div className="text-cream/85 leading-relaxed">
        {lines.map((line, i) =>
          links ? (
            <div key={i}>
              <a
                href={i === 0 ? "tel:9145550182" : "mailto:juan@garzoninsulation.com"}
                className="hover:text-coral transition-colors"
              >
                {line}
              </a>
            </div>
          ) : (
            <div key={i}>{line}</div>
          )
        )}
      </div>
    </div>
  );
}
