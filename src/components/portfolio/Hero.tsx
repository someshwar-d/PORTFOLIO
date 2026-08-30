import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profile from "@/assets/profile.jpg";

const EASE = [0.16, 1, 0.3, 1] as const;
const BASE = 1.15;

const FLOAT = [
  { label: "DATA", cls: "-left-6 top-16", d: 0 },
  { label: "AI", cls: "-right-6 top-1/3", d: 0.6 },
  { label: "ML", cls: "-left-10 bottom-1/3", d: 1.2 },
  { label: "SYSTEMS", cls: "-right-4 bottom-16", d: 1.8 },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });
  const rY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  return (
    <section id="top" ref={ref} className="grain relative min-h-screen overflow-hidden">
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full bg-ambient/10 blur-[160px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-full bg-champagne/8 blur-[170px]" />

      <motion.div
        style={{ y, opacity: fade }}
        className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 pb-28 pt-36 sm:px-10 lg:min-h-screen lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-0 lg:pb-0 lg:pt-0"
      >
        <div className="min-w-0 lg:self-center lg:pr-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: BASE, duration: 0.7, ease: EASE }}
            className="meta-label mb-8 flex items-center gap-4"
          >
            <span className="inline-block h-px w-10 bg-champagne/60" />
            AI &amp; Data Science Engineer
          </motion.p>

          <h1 className="display flex flex-wrap items-baseline gap-x-4 text-[clamp(2.4rem,6.2vw,7.5rem)] sm:gap-x-5">
            {["SOMESHWAR", "D"].map((word, wi) => (
              <span key={word} className="inline-block overflow-hidden leading-[0.88]">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: BASE + 0.08 * wi, duration: 1, ease: EASE }}
                  className={`inline-block ${wi === 1 ? "champagne-text" : ""}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: BASE + 0.35, duration: 0.8, ease: EASE }}
            className="mt-10 max-w-xl"
          >
            <p className="text-[15px] leading-relaxed tracking-tight text-foreground/90 sm:text-base">
              Build systems.
              <br />
              Analyze intelligence.
              <br />
              Create products.
            </p>
            <div className="hairline my-7 max-w-sm" />
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              An AI &amp; Data Science engineer focused on transforming data, machine learning and
              intelligent systems into meaningful products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: BASE + 0.5, duration: 0.8, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full border border-border bg-graphite/60 px-7 py-3.5 text-[11px] font-medium tracking-[0.2em] text-foreground transition-all hover:border-champagne/50 hover:bg-graphite"
            >
              EXPLORE WORK
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: BASE + 0.2, duration: 1.2, ease: EASE }}
          className="relative mx-auto w-full max-w-[460px] min-w-0 lg:self-center"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              style={{ rotateX: rX, rotateY: rY, transformPerspective: 1200 }}
              className="group relative rounded-[26px] border border-border bg-graphite/50 p-3 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
            >
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-champagne/10 blur-3xl transition-all duration-500 group-hover:bg-champagne/20" />
              <div className="relative overflow-hidden rounded-[20px]">
                <img
                  src={profile}
                  alt="Portrait of Someshwar D, AI and Data Science engineer"
                  width={1122}
                  height={1402}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70" />
                <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-champagne/20" />
                <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 -translate-x-[420%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[520%] group-hover:opacity-100" />
              </div>
            </motion.div>
          </motion.div>

          {FLOAT.map((f) => (
            <motion.span
              key={f.label}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 7, delay: f.d, repeat: Infinity, ease: "easeInOut" }}
              className={`meta-label absolute hidden rounded-full border border-border bg-obsidian/70 px-3 py-1.5 backdrop-blur-md lg:block ${f.cls}`}
            >
              {f.label}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute inset-x-0 bottom-6 hidden items-center justify-center gap-3 lg:flex"
      >
        <span className="meta-label">SCROLL TO EXPLORE</span>
        <span className="relative h-10 w-px overflow-hidden bg-border">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-champagne"
          />
        </span>
        <ArrowDown className="h-3 w-3 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
