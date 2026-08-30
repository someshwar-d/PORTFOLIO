import type { ReactNode } from "react";
import { motion } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="meta-label flex items-center gap-4"
    >
      <span className="inline-block h-px w-8 bg-champagne/60" />
      {children}
    </motion.p>
  );
}

type RevealVariant = "up" | "down" | "left" | "right" | "fade" | "scale";

const VARIANTS: Record<RevealVariant, { hidden: Record<string, unknown>; visible: Record<string, unknown> }> = {
  up: { hidden: { y: "110%" }, visible: { y: "0%" } },
  down: { hidden: { y: "-110%" }, visible: { y: "0%" } },
  left: { hidden: { x: "-100%" }, visible: { x: "0%" } },
  right: { hidden: { x: "100%" }, visible: { x: "0%" } },
  fade: { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.86 }, visible: { opacity: 1, scale: 1 } },
};

export function RevealHeading({
  lines,
  className = "",
  variant = "up",
}: {
  lines: string[];
  className?: string;
  variant?: RevealVariant;
}) {
  const v = VARIANTS[variant];
  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`display text-[clamp(1.9rem,4.6vw,3.8rem)] ${className}`}
    >
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden">
          <motion.span
            variants={v}
            transition={{ delay: i * 0.08, duration: 0.9, ease: EASE }}
            className="block"
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

