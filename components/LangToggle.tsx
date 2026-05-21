"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";

export function LangToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className={`relative inline-flex items-center bg-cream/80 backdrop-blur-md border border-ink/10 rounded-full p-1 text-xs font-semibold ${className}`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
        className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-ink shadow-lg shadow-amber/20"
        style={{ left: locale === "en" ? 4 : "calc(50% + 0px)" }}
      />
      {(["en", "es"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`relative z-10 px-3 py-1.5 rounded-full uppercase tracking-[0.18em] transition-colors ${
            locale === code ? "text-cream" : "text-ink/60 hover:text-ink"
          }`}
          aria-pressed={locale === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
