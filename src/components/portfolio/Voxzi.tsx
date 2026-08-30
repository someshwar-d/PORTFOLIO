import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "./Section";
import voxziLogo from "@/assets/voxzi-logo.png";

const META = [
  { k: "PRODUCT", v: "VOICE ASSISTANT" },
  { k: "ROLE", v: "FOUNDER / BUILDER" },
  { k: "FOCUS", v: "VOICE • AI • PRODUCT" },
];

export function Voxzi() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.5, 0.15]);

  return (
    <section ref={ref} className="grain relative overflow-hidden border-t border-border py-28 sm:py-40">
      <motion.div
        style={{ opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ambient/12 blur-[180px]"
      />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-20 px-6 sm:px-10 lg:grid-cols-2">
        <div>
          <p className="meta-label flex items-center gap-4">
            <span className="inline-block h-px w-8 bg-champagne/60" /> FLAGSHIP / 01
          </p>
          <motion.h3
            style={{ y: titleY }}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: EASE }}
            className="display shimmer-text mt-8 text-[clamp(2.6rem,8vw,6.5rem)]"
          >
            VOXZI
          </motion.h3>
          <p className="display mt-3 text-[clamp(1rem,2.2vw,1.6rem)] text-muted-foreground">
            MORE THAN AN ASSISTANT.
          </p>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
            VOXZI is a voice-first intelligent assistant project designed around a premium product
            experience and a broader technology ecosystem.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-border bg-border sm:grid-cols-3">
            {META.map((m, i) => (
              <motion.div
                key={m.k}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
                className="bg-obsidian p-6"
              >
                <p className="meta-label">{m.k}</p>
                <p className="mt-2 text-[12px] tracking-tight text-foreground">{m.v}</p>
              </motion.div>
            ))}
          </div>

          <a
            href="https://voxzi-official.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="group mt-10 inline-flex items-center gap-3 rounded-full border border-champagne/40 px-7 py-3.5 text-[11px] tracking-[0.2em] text-foreground transition-colors hover:bg-champagne/10"
          >
            EXPLORE VOXZI
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          {[1, 0.76, 0.52].map((s, i) => (
            <motion.div
              key={s}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 60 + i * 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 m-auto rounded-full border border-border"
              style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            >
              <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-champagne/80" />
            </motion.div>
          ))}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="group absolute inset-0 m-auto flex h-40 w-40 items-center justify-center"
          >
            <div className="relative flex h-32 w-32 items-center justify-center">
              <img
                src={voxziLogo}
                alt="VOXZI logo"
                className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute z-20 h-24 w-24 -translate-x-[220%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[220%] group-hover:opacity-100"
                style={{
                  maskImage: `url(${voxziLogo})`,
                  WebkitMaskImage: `url(${voxziLogo})`,
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }}
              />
            </div>
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-champagne/10 blur-2xl transition-all duration-500 group-hover:bg-champagne/25" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
