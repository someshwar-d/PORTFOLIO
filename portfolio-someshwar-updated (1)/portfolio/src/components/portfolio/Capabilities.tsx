import { motion } from "motion/react";
import { CAPABILITIES } from "@/lib/portfolio-data";
import { SectionLabel, RevealHeading, EASE } from "./Section";

export function Capabilities() {
  return (
    <section id="capabilities" className="grain relative border-t border-border py-28 sm:py-40">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionLabel>02 / CAPABILITIES</SectionLabel>
        <div className="mt-10 max-w-4xl">
          <RevealHeading lines={["FROM RAW DATA", "TO INTELLIGENT", "SYSTEMS."]} variant="fade" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c, i) => (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}
              className="group relative overflow-hidden rounded-[24px] border border-border bg-graphite/25 p-8 transition-colors hover:border-champagne/30"
            >
              <div className="arch-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="meta-label">CAPABILITY</span>
                  <span className="meta-label champagne-text">{c.id}</span>
                </div>
                <h3 className="display mt-8 text-2xl leading-tight text-foreground">{c.title}</h3>
                <div className="hairline my-6" />
                <div className="flex flex-wrap gap-2">
                  {c.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-graphite/50 px-3.5 py-1.5 text-[11px] tracking-[0.1em] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
