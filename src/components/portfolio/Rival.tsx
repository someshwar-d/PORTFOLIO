import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { EASE } from "./Section";

const METRICS = [
  { label: "STRUCTURE", a: "Structured criteria", b: "Free-form notes" },
  { label: "RATINGS", a: "Weighted scoring", b: "Single score" },
  { label: "DECISION", a: "Explained outcome", b: "Manual judgement" },
];

export function Rival() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      ref={ref}
      className="grain relative overflow-hidden border-t border-border py-28 sm:py-40"
    >
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <p className="meta-label flex items-center gap-4">
          <span className="inline-block h-px w-8 bg-champagne/60" /> FLAGSHIP / 02
        </p>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="overflow-hidden">
              <motion.h3
                initial={{ x: "-100%" }}
                animate={inView ? { x: "0%" } : {}}
                transition={{ duration: 0.9, ease: EASE }}
                className="display text-[clamp(2.6rem,7.5vw,6rem)]"
              >
                RIVAL
              </motion.h3>
            </div>
            <p className="display mt-3 text-[clamp(1rem,2.2vw,1.6rem)] text-muted-foreground">
              COMPARE. BATTLE. WIN.
            </p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            A product comparison and evaluation platform designed around structured comparison,
            ratings and intelligent decision-making.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: EASE }}
            className="rounded-[24px] border border-border bg-graphite/40 p-8"
          >
            <p className="meta-label">PRODUCT A</p>
            <p className="display mt-3 text-3xl">OPTION 01</p>
            <div className="mt-6 space-y-3">
              {METRICS.map((m) => (
                <div key={m.label} className="border-t border-border pt-3">
                  <p className="meta-label">{m.label}</p>
                  <p className="mt-1 text-[13px] text-foreground">{m.a}</p>
                </div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-2"
            >
              <Check className="h-3 w-3 text-emerald-300/80" />
              <span className="meta-label text-emerald-200/80">WINNER</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
            className="mx-auto hidden h-64 w-px bg-gradient-to-b from-transparent via-champagne to-transparent md:block"
          />

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: EASE }}
            className="rounded-[24px] border border-border bg-graphite/20 p-8"
          >
            <p className="meta-label">PRODUCT B</p>
            <p className="display mt-3 text-3xl text-muted-foreground">OPTION 02</p>
            <div className="mt-6 space-y-3">
              {METRICS.map((m) => (
                <div key={m.label} className="border-t border-border pt-3">
                  <p className="meta-label">{m.label}</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">{m.b}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-border bg-border sm:grid-cols-3"
        >
          {["ANALYSIS", "RATINGS", "WINNER"].map((s) => (
            <div key={s} className="bg-obsidian px-6 py-7">
              <p className="meta-label champagne-text">{s}</p>
            </div>
          ))}
        </motion.div>

        <a
          href="https://rival-ruby.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-champagne/40 px-7 py-3.5 text-[11px] tracking-[0.2em] text-foreground transition-colors hover:bg-champagne/10"
        >
          EXPLORE RIVAL
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
