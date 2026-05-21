"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useLang } from "./LanguageProvider";
import { Counter } from "./Counter";
import { Magnetic } from "./Magnetic";
import { getFirebase } from "@/lib/firebase";

type Answers = Record<string, string | string[]>;

const sizeMultiplier: Record<string, number> = {
  small: 0.7,
  medium: 1,
  large: 1.5,
  xlarge: 2.1,
};

const ageMultiplier: Record<string, number> = {
  pre1950: 1.4,
  "1950-1980": 1.25,
  "1980-2005": 1.05,
  post2005: 0.9,
};

const scopeBase: Record<string, [number, number]> = {
  attic: [1800, 3400],
  envelope: [4800, 9200],
  full: [9500, 18500],
  unsure: [3500, 11500],
};

const scopeSavings: Record<string, number> = {
  attic: 480,
  envelope: 1180,
  full: 1980,
  unsure: 1080,
};

function calcEstimate(answers: Answers) {
  const scope = (answers.scope as string) || "unsure";
  const size = (answers.size as string) || "medium";
  const age = (answers.age as string) || "1950-1980";
  const issues = (answers.issues as string[]) || [];

  const [lo, hi] = scopeBase[scope];
  const sm = sizeMultiplier[size] ?? 1;
  const am = ageMultiplier[age] ?? 1;
  const issueBoost = 1 + Math.min(issues.length, 5) * 0.04;

  const low = Math.round((lo * sm * am * issueBoost) / 50) * 50;
  const high = Math.round((hi * sm * am * issueBoost) / 50) * 50;

  const baseSavings = scopeSavings[scope] ?? 1080;
  const savings = Math.round((baseSavings * sm * (age === "pre1950" ? 1.35 : age === "post2005" ? 0.7 : 1)) / 10) * 10;

  const payback = Math.max(2.5, +(((low + high) / 2) / savings).toFixed(1));

  const rebates: string[] = [];
  if (age !== "post2005") rebates.push("$1,200 federal energy efficiency credit");
  if (scope === "full" || scope === "envelope") rebates.push("$2,000 NY State HEAP weatherization");
  if (issues.includes("bills")) rebates.push("$500 utility rebate (Con Ed / NYSEG)");
  if (rebates.length === 0) rebates.push("Up to $500 in available utility rebates");

  return { low, high, savings, payback, rebates };
}

export function Quiz() {
  const { t, locale } = useLang();
  const questions = t.quiz.questions;
  const [stepIndex, setStepIndex] = useState(-1);
  const [answers, setAnswers] = useState<Answers>({});
  const total = questions.length;
  const isStart = stepIndex === -1;
  const isResult = stepIndex === total;
  const current = !isStart && !isResult ? questions[stepIndex] : null;
  const estimate = useMemo(() => (isResult ? calcEstimate(answers) : null), [isResult, answers]);

  function select(qid: string, value: string, multi?: boolean) {
    setAnswers((cur) => {
      if (!multi) return { ...cur, [qid]: value };
      const arr = (cur[qid] as string[]) || [];
      return {
        ...cur,
        [qid]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value],
      };
    });
  }

  function isMulti(q: { id: string }) {
    return "multi" in q && (q as { multi?: boolean }).multi === true;
  }

  function canAdvance() {
    if (!current) return true;
    const a = answers[current.id];
    if (isMulti(current)) return Array.isArray(a) && a.length > 0;
    return typeof a === "string" && a.length > 0;
  }

  async function finish() {
    setStepIndex(total);
    try {
      const { db } = getFirebase();
      if (db) {
        const { addDoc, collection } = await import("firebase/firestore");
        await addDoc(collection(db, "quiz_estimates"), {
          answers,
          estimate: calcEstimate(answers),
          locale,
          submittedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.warn("[Quiz] failed to log estimate", err);
    }
  }

  return (
    <section id="quiz" className="relative px-6 md:px-10 py-24 md:py-36 bg-cream overflow-hidden">
      <div className="absolute top-1/3 left-10 w-40 h-40 rounded-full bg-sage/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-56 h-56 rounded-full bg-coral/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
            <span className="w-8 h-px bg-coral" />
            <span>{t.quiz.eyebrow}</span>
            <span className="w-8 h-px bg-coral" />
          </div>
          <h2 className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest text-ink">
            {t.quiz.title1}{" "}
            <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
              {t.quiz.title2}
            </span>
          </h2>
          <p className="mt-6 text-ink/75 max-w-2xl mx-auto text-pretty leading-relaxed">{t.quiz.lead}</p>
          <div className="mt-6 flex items-center justify-center gap-4 flex-wrap text-xs font-mono uppercase tracking-[0.18em] text-ink/65">
            {t.quiz.perks.map((p) => (
              <span key={p} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-coral" />
                {p}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-butter via-cream to-peach/60 rounded-5xl border border-ink/10 shadow-soft overflow-hidden min-h-[520px] grain"
        >
          {!isStart && !isResult && (
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-ink/8">
              <motion.div
                key={stepIndex}
                initial={{ width: 0 }}
                animate={{ width: `${((stepIndex + 1) / total) * 100}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-coral to-amber"
              />
            </div>
          )}

          <div className="p-8 md:p-14">
            <AnimatePresence mode="wait">
              {isStart && (
                <motion.div
                  key="start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="py-12 md:py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.1 }}
                    className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-coral to-amber flex items-center justify-center shadow-warm"
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <path
                        d="M8 18l5 5L24 10"
                        stroke="#0F172A"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55 mb-3">
                    {t.quiz.step} 1 {t.quiz.of} {total}
                  </p>
                  <h3 className="font-display font-medium text-3xl md:text-5xl mb-8 tracking-kerned max-w-xl mx-auto text-balance">
                    {questions[0].title}
                  </h3>
                  <Magnetic as="button" onClick={() => setStepIndex(0)} strength={0.3}>
                    <span className="group relative inline-flex items-center gap-3 bg-ink text-cream pl-7 pr-2 py-2 rounded-full text-sm font-medium overflow-hidden">
                      <span className="relative z-10">{t.quiz.start}</span>
                      <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </span>
                    </span>
                  </Magnetic>
                </motion.div>
              )}

              {current && (
                <motion.div
                  key={`q-${stepIndex}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/55">
                    <span>
                      {t.quiz.step} {stepIndex + 1} {t.quiz.of} {total}
                    </span>
                    <span className="hidden md:block">{current.id}</span>
                  </div>
                  <h3 className="font-display font-medium text-3xl md:text-5xl mb-3 tracking-kerned text-balance">
                    {current.title}
                  </h3>
                  <p className="text-ink/70 mb-10 max-w-xl">{current.help}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {current.options.map((opt) => {
                      const multi = isMulti(current);
                      const selected = multi
                        ? ((answers[current.id] as string[]) || []).includes(opt.value)
                        : answers[current.id] === opt.value;
                      return (
                        <motion.button
                          key={opt.value}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => select(current.id, opt.value, multi)}
                          className={`relative text-left p-5 rounded-3xl border-2 transition-all overflow-hidden ${
                            selected
                              ? "bg-ink text-cream border-ink"
                              : "bg-cream/60 border-ink/10 hover:border-coral/50"
                          }`}
                        >
                          <span className="flex items-center justify-between gap-4">
                            <span className="font-medium">{opt.label}</span>
                            <motion.span
                              animate={{ scale: selected ? 1 : 0.85, opacity: selected ? 1 : 0.4 }}
                              className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                selected ? "bg-amber border-amber text-ink" : "border-ink/30"
                              }`}
                            >
                              {selected && (
                                <motion.svg
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  width="14"
                                  height="14"
                                  viewBox="0 0 14 14"
                                  fill="none"
                                >
                                  <path
                                    d="M3 7l3 3 5-6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </motion.svg>
                              )}
                            </motion.span>
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <button
                      onClick={() => setStepIndex((i) => Math.max(-1, i - 1))}
                      className="inline-flex items-center gap-2 text-sm text-ink/70 hover:text-ink transition-colors"
                    >
                      <span className="w-8 h-8 rounded-full border border-ink/15 flex items-center justify-center">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M8 1L3 5l5 4" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </span>
                      {t.quiz.back}
                    </button>

                    {stepIndex < total - 1 ? (
                      <Magnetic as="button" onClick={() => canAdvance() && setStepIndex(stepIndex + 1)} strength={0.25} disabled={!canAdvance()}>
                        <span
                          className={`relative inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full text-sm font-medium transition-colors ${
                            canAdvance() ? "bg-ink text-cream" : "bg-ink/20 text-ink/50 cursor-not-allowed"
                          }`}
                        >
                          <span>{t.quiz.next}</span>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                          </span>
                        </span>
                      </Magnetic>
                    ) : (
                      <Magnetic as="button" onClick={() => canAdvance() && finish()} strength={0.25} disabled={!canAdvance()}>
                        <span
                          className={`relative inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full text-sm font-medium transition-colors ${
                            canAdvance() ? "bg-coral text-cream" : "bg-ink/20 text-ink/50 cursor-not-allowed"
                          }`}
                        >
                          <span>{t.quiz.seeResult}</span>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                          </span>
                        </span>
                      </Magnetic>
                    )}
                  </div>
                </motion.div>
              )}

              {isResult && estimate && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.15 }}
                    className="w-16 h-16 mb-8 rounded-3xl bg-gradient-to-br from-coral via-ember to-amber flex items-center justify-center shadow-warm"
                  >
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                      <path
                        d="M13 3l2.5 6.5L22 11l-5 4.5 1.5 7L13 19l-5.5 3.5L9 15.5 4 11l6.5-1.5L13 3z"
                        fill="#0F172A"
                      />
                    </svg>
                  </motion.div>

                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55 mb-3">
                    {t.quiz.result.title}
                  </p>

                  <div className="font-display font-medium text-5xl md:text-7xl leading-[0.95] tracking-tightest text-ink mb-2 tabular-nums">
                    $
                    <Counter to={estimate.low} duration={1.6} />
                    <span className="text-ink/40 mx-2">—</span>$
                    <Counter to={estimate.high} duration={1.6} />
                  </div>
                  <p className="text-ink/65 text-sm">{t.quiz.result.rangeLabel}</p>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-2xl bg-sage/30 border border-ink/8 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/65 mb-2">
                        {t.quiz.result.savingsLabel}
                      </div>
                      <div className="font-display font-medium text-3xl text-ink tabular-nums">
                        $<Counter to={estimate.savings} duration={1.6} />
                        <span className="text-base text-ink/50">/yr</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-peach border border-ink/8 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/65 mb-2">
                        {t.quiz.result.paybackLabel}
                      </div>
                      <div className="font-display font-medium text-3xl text-ink tabular-nums">
                        <Counter to={estimate.payback} duration={1.6} format={(n) => n.toFixed(1)} />
                        <span className="text-base text-ink/50"> {t.quiz.result.years}</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-butter border border-ink/8 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/65 mb-2">
                        {t.quiz.result.scopeLabel}
                      </div>
                      <div className="font-display font-medium text-xl text-ink">
                        {questions[4].options.find((o) => o.value === (answers.scope as string))?.label ?? "—"}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 rounded-2xl border border-ink/10 p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/65 mb-3">
                      {t.quiz.result.rebatesLabel}
                    </div>
                    <ul className="space-y-2 text-sm text-ink/85">
                      {estimate.rebates.map((r, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-coral shrink-0" />
                          {r}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 text-xs text-ink/55 leading-relaxed max-w-2xl">{t.quiz.result.disclaimer}</p>

                  <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
                    <button
                      onClick={() => {
                        setAnswers({});
                        setStepIndex(-1);
                      }}
                      className="text-sm text-ink/70 hover:text-ink underline underline-offset-4"
                    >
                      {t.quiz.restart}
                    </button>
                    <Magnetic as="a" href="#apply" strength={0.3}>
                      <span className="group relative inline-flex items-center gap-3 bg-ink text-cream pl-7 pr-2 py-2 rounded-full text-sm font-medium overflow-hidden">
                        <span className="relative z-10">{t.quiz.bookVisit}</span>
                        <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                        </span>
                      </span>
                    </Magnetic>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
