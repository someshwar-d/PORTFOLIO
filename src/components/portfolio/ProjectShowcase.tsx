import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/portfolio-data";
import { SectionLabel, RevealHeading, EASE } from "./Section";

type Project = (typeof PROJECTS)[number];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [3, -3]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 150, damping: 20 });
  const spotX = useTransform(mx, (v) => `${v * 100}%`);
  const spotY = useTransform(my, (v) => `${v * 100}%`);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      className="group relative mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border border-border bg-graphite/30 p-10 transition-colors hover:border-champagne/30 sm:p-14"
    >
      <motion.div
        style={{ left: spotX, top: spotY }}
        className="pointer-events-none absolute h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/8 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="meta-label champagne-text">{project.kind}</span>
          <span className="meta-label">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="display mt-6 text-[clamp(1.8rem,4vw,3.2rem)] transition-transform duration-500 group-hover:-translate-y-0.5">
          {project.title}
        </h3>
        <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            ["PROBLEM", project.problem],
            ["APPROACH", project.approach],
            ["MODEL", project.model],
            ["RESULT", project.result],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-border pt-4">
              <dt className="meta-label">{k}</dt>
              <dd className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3.5 py-1.5 text-[10px] tracking-[0.14em] text-muted-foreground"
            >
              {t.toUpperCase()}
            </span>
          ))}
        </div>
        {"link" in project && project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="group/link mt-10 inline-flex items-center gap-3 rounded-full border border-champagne/40 px-7 py-3.5 text-[11px] tracking-[0.2em] text-foreground transition-colors hover:bg-champagne/10"
          >
            VIEW ON GITHUB
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function ProjectShowcase() {
  return (
    <section id="work" className="grain relative border-t border-border py-28 sm:py-40">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionLabel>03 / PROJECTS</SectionLabel>
        <div className="mt-10">
          <RevealHeading lines={["SELECTED", "WORKS."]} variant="right" />
        </div>
        <div className="mt-16 space-y-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
