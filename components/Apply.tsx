"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FormEvent, useState } from "react";
import { getFirebase } from "@/lib/firebase";
import { useLang } from "./LanguageProvider";
import { Magnetic } from "./Magnetic";

type Stage = "form" | "submitting" | "done" | "error";

export function Apply() {
  const { t } = useLang();
  const [stage, setStage] = useState<Stage>("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedHome, setSelectedHome] = useState<string>(t.apply.homeTypes[0]);

  const toggleConcern = (c: string) => {
    setSelectedConcerns((cur) =>
      cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]
    );
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStage("submitting");
    setErrorMsg(null);
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      address: String(form.get("address") || ""),
      yearBuilt: String(form.get("yearBuilt") || ""),
      message: String(form.get("message") || ""),
      homeType: selectedHome,
      concerns: selectedConcerns,
      submittedAt: new Date().toISOString(),
    };

    try {
      const { db } = getFirebase();
      if (db) {
        const { addDoc, collection } = await import("firebase/firestore");
        await addDoc(collection(db, "applications"), payload);
      } else {
        console.info("[Apply] Firebase not configured. Payload:", payload);
      }
      setStage("done");
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
      setStage("error");
    }
  }

  return (
    <section
      id="apply"
      className="relative px-6 md:px-10 py-24 md:py-36 bg-gradient-to-b from-cream to-butter/40 overflow-hidden"
    >
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-amber/20 blur-3xl pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
        >
          <div className="flex items-center gap-3 mb-6 text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
            <span className="w-8 h-px bg-coral" />
            <span>{t.apply.eyebrow}</span>
          </div>
          <h2 className="font-display font-medium text-5xl md:text-6xl leading-[0.95] tracking-tightest text-ink mb-8">
            {t.apply.title1}{" "}
            <span className="italic font-light bg-gradient-to-br from-coral to-amber bg-clip-text text-transparent">
              {t.apply.title2}
            </span>
          </h2>
          <p className="text-ink/80 leading-relaxed max-w-md mb-10 text-pretty">{t.apply.lead}</p>

          <ul className="space-y-4 text-sm text-ink/85">
            {t.apply.benefits.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3"
              >
                <span className="mt-1.5 w-5 h-5 rounded-full bg-coral/20 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/70">
            <div className="font-mono uppercase text-[10px] tracking-[0.2em] mb-2">{t.apply.direct}</div>
            <a
              href="tel:9145550182"
              className="font-display font-semibold text-3xl text-ink hover:text-coral transition-colors"
            >
              (914) 555 · 0182
            </a>
          </div>
        </motion.aside>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div className="relative bg-cream border border-ink/10 rounded-4xl p-8 md:p-12 shadow-soft">
            <AnimatePresence mode="wait">
              {stage !== "done" && (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field label={t.apply.fields.name} name="name" required placeholder={t.apply.placeholders.name} />
                    <Field
                      label={t.apply.fields.email}
                      name="email"
                      type="email"
                      required
                      placeholder={t.apply.placeholders.email}
                    />
                    <Field
                      label={t.apply.fields.phone}
                      name="phone"
                      type="tel"
                      placeholder={t.apply.placeholders.phone}
                    />
                    <Field
                      label={t.apply.fields.address}
                      name="address"
                      required
                      placeholder={t.apply.placeholders.address}
                    />
                  </div>

                  <fieldset>
                    <legend className="block text-[11px] font-mono uppercase tracking-[0.18em] text-ink/65 mb-3">
                      {t.apply.fields.homeType}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {t.apply.homeTypes.map((tp) => (
                        <button
                          key={tp}
                          type="button"
                          onClick={() => setSelectedHome(tp)}
                          className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                            selectedHome === tp
                              ? "bg-ink text-cream border-ink"
                              : "border-ink/15 text-ink/80 hover:border-coral/50"
                          }`}
                        >
                          {tp}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field
                      label={t.apply.fields.yearBuilt}
                      name="yearBuilt"
                      placeholder={t.apply.placeholders.yearBuilt}
                    />
                    <fieldset>
                      <legend className="block text-[11px] font-mono uppercase tracking-[0.18em] text-ink/65 mb-3">
                        {t.apply.fields.concerns}
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {t.apply.concerns.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleConcern(c)}
                            className={`px-3.5 py-1.5 text-xs rounded-full border transition-colors ${
                              selectedConcerns.includes(c)
                                ? "bg-coral text-cream border-coral"
                                : "border-ink/15 text-ink/80 hover:border-coral/60"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  <Field
                    label={t.apply.fields.message}
                    name="message"
                    as="textarea"
                    rows={4}
                    placeholder={t.apply.placeholders.message}
                  />

                  <div className="flex items-center justify-between flex-wrap gap-6 pt-2">
                    <p className="text-xs text-ink/60 max-w-xs">{t.apply.fields.privacy}</p>
                    <Magnetic as="button" type="submit" strength={0.3} disabled={stage === "submitting"}>
                      <span className="group relative inline-flex items-center gap-3 bg-ink text-cream pl-7 pr-2 py-2 rounded-full text-sm overflow-hidden font-medium disabled:opacity-70">
                        <span className="relative z-10">
                          {stage === "submitting" ? t.apply.fields.sending : t.apply.fields.send}
                        </span>
                        <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber text-ink transition-transform group-hover:rotate-45">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                        </span>
                      </span>
                    </Magnetic>
                  </div>

                  {stage === "error" && errorMsg && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-ember">
                      {errorMsg}
                    </motion.p>
                  )}
                </motion.form>
              )}

              {stage === "done" && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 18 }}
                    className="w-16 h-16 mx-auto mb-8 rounded-full bg-gradient-to-br from-amber to-coral text-ink flex items-center justify-center shadow-warm"
                  >
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <motion.path
                        d="M4 11l5 5 9-11"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                      />
                    </svg>
                  </motion.div>
                  <h3 className="font-display font-medium text-4xl md:text-5xl mb-4 tracking-kerned">
                    {t.apply.fields.successTitle}
                  </h3>
                  <p className="text-ink/80 max-w-md mx-auto text-pretty leading-relaxed">
                    {t.apply.fields.successBody}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  as?: "input" | "textarea";
  rows?: number;
};

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  as = "input",
  rows,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <label className="block">
      <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-ink/65 mb-3">
        {label} {required && <span className="text-coral">*</span>}
      </span>
      <div className="relative">
        {as === "input" ? (
          <input
            type={type}
            name={name}
            required={required}
            placeholder={placeholder}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-transparent border-0 border-b border-ink/20 pb-3 pt-1 text-base text-ink placeholder:text-ink/40 focus:outline-none focus:border-ink/40 transition-colors"
          />
        ) : (
          <textarea
            name={name}
            required={required}
            placeholder={placeholder}
            rows={rows}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-transparent border-0 border-b border-ink/20 pb-3 pt-1 text-base text-ink placeholder:text-ink/40 focus:outline-none focus:border-ink/40 transition-colors resize-none"
          />
        )}
        <motion.span
          aria-hidden
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="absolute bottom-0 left-0 right-0 h-px bg-coral"
        />
      </div>
    </label>
  );
}
