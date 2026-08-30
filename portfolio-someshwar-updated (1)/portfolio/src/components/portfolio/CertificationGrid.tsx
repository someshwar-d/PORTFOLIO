import { motion } from "motion/react";
import { CERTIFICATIONS } from "@/lib/portfolio-data";
import { SectionLabel, EASE } from "./Section";

export function CertificationGrid() {
  return (
    <section className="grain relative border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionLabel>05 / CERTIFICATIONS</SectionLabel>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: EASE }}
              className="group relative overflow-hidden rounded-[24px] border border-border bg-graphite/25 p-8 transition-colors hover:border-champagne/30"
            >
              <div className="arch-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="meta-label">CERTIFICATE</span>
                  <span className="meta-label champagne-text">0{i + 1}</span>
                </div>
                <h3 className="display mt-8 text-2xl leading-tight">{c.title}</h3>
                <div className="hairline my-6" />
                <p className="meta-label">ISSUER</p>
                <p className="mt-1.5 text-[13px] text-muted-foreground">{c.issuer}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
