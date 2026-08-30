import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { TIMELINE } from "@/lib/portfolio-data";
import { SectionLabel, RevealHeading, EASE } from "./Section";

export function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="grain relative border-t border-border py-28 sm:py-40">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionLabel>04 / EXPERIENCE</SectionLabel>
        <div className="mt-10">
          <RevealHeading lines={["THE JOURNEY", "SO FAR."]} variant="left" />
        </div>

        <div ref={ref} className="relative mt-20 pl-8 sm:pl-14">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-border" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-champagne via-platinum to-transparent"
          />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title + i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative pb-20 last:pb-0"
            >
              <span className="absolute -left-[calc(2rem+4px)] top-2 h-2 w-2 rounded-full bg-champagne shadow-[0_0_16px_2px_rgba(184,164,122,0.5)] sm:-left-[calc(3.5rem+4px)]" />
              <p className="meta-label">{item.period}</p>
              <h3 className="display mt-4 text-[clamp(1.6rem,4vw,3rem)]">{item.title}</h3>
              <p className="mt-2 text-sm text-champagne">{item.org}</p>
              <p className="mt-5 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3.5 py-1.5 text-[10px] tracking-[0.14em] text-muted-foreground"
                  >
                    {t.toUpperCase()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
