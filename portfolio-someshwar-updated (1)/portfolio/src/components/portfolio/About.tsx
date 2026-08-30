import { motion } from "motion/react";
import { SectionLabel, RevealHeading, EASE } from "./Section";

const PARAGRAPHS = [
  "I work at the intersection of artificial intelligence, data science and product engineering — turning messy data into systems that people can actually use.",
  "My work spans machine learning and deep learning, natural language processing, computer vision and OCR, and retrieval-augmented generation, backed by production-minded backend services.",
  "I care about the whole path: framing the problem, building the model, shipping the API, and shaping the product around it.",
];

const PANEL = [
  { k: "LOCATION", v: "KALLAKURICHI, TAMIL NADU, INDIA" },
  { k: "DISCIPLINE", v: "AI / DATA SCIENCE" },
  { k: "FOCUS", v: "INTELLIGENT SYSTEMS" },
];

export function About() {
  return (
    <section id="about" className="grain relative border-t border-border py-28 sm:py-40">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-[1fr_0.62fr] lg:gap-24">
        <div>
          <SectionLabel>01 / ABOUT</SectionLabel>
          <div className="mt-10">
            <RevealHeading lines={["I BUILD WITH", "DATA AND", "INTELLIGENCE."]} />
          </div>

          <div className="mt-12 max-w-2xl space-y-6">
            {PARAGRAPHS.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.1 * i, duration: 0.8, ease: EASE }}
                className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: EASE }}
          className="lg:pt-24"
        >
          <div className="glass-panel rounded-[24px] p-8">
            {PANEL.map((row, i) => (
              <motion.div
                key={row.k}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: EASE }}
                className="border-b border-border py-5 first:pt-0 last:border-0 last:pb-0"
              >
                <p className="meta-label">{row.k}</p>
                <p className="mt-2 text-sm tracking-tight text-foreground">{row.v}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6">
            <div className="rounded-[24px] border border-border p-8">
              <p className="meta-label">EDUCATION</p>
              <p className="mt-2 text-sm text-foreground">B.Tech</p>
              <p className="text-sm text-muted-foreground">
                Artificial Intelligence &amp; Data Science
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
