import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { PROFILE } from "@/lib/portfolio-data";
import { RevealHeading, EASE } from "./Section";

const FIELDS = [
  { name: "name", label: "NAME", type: "text" },
  { name: "email", label: "EMAIL", type: "email" },
] as const;

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lx = useSpring(mx, { stiffness: 60, damping: 20 });
  const ly = useSpring(my, { stiffness: 60, damping: 20 });
  const left = useTransform(lx, (v) => `${v}px`);
  const top = useTransform(ly, (v) => `${v}px`);
  const [sending, setSending] = useState(false);

  return (
    <section
      id="contact"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="grain relative overflow-hidden border-t border-border bg-[oklch(0.105_0_0)] py-28 sm:py-44"
    >
      <motion.div
        style={{ left, top }}
        className="pointer-events-none absolute hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/6 blur-[140px] md:block"
      />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-20 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <RevealHeading lines={["LET'S BUILD", "SOMETHING", "INTELLIGENT."]} variant="scale" />
          <p className="mt-10 max-w-md text-sm leading-relaxed text-muted-foreground">
            Open to meaningful opportunities, collaborations and ambitious technology projects.
          </p>

          <div className="mt-14 space-y-px overflow-hidden rounded-[22px] border border-border bg-border">
            {[
              { k: "EMAIL", v: PROFILE.email, href: `mailto:${PROFILE.email}` },
              { k: "LINKEDIN", v: "LINKEDIN PROFILE", href: PROFILE.linkedin },
              { k: "GITHUB", v: "GITHUB PROFILE", href: PROFILE.github },
            ].map((r) => (
              <a
                key={r.k}
                href={r.href}
                className="flex items-center justify-between bg-obsidian px-6 py-6 transition-colors hover:bg-graphite/60"
              >
                <span className="meta-label">{r.k}</span>
                <span className="text-[13px] tracking-tight text-foreground">{r.v}</span>
              </a>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          onSubmit={(e) => {
            e.preventDefault();
            setSending(true);
            const form = e.target as HTMLFormElement;
            const data = new FormData(form);
            const name = String(data.get("name") ?? "");
            const email = String(data.get("email") ?? "");
            const message = String(data.get("message") ?? "");
            const subject = `Portfolio inquiry from ${name}`;
            const body = `${message}\n\n— ${name} (${email})`;
            const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            setTimeout(() => {
              setSending(false);
              form.reset();
            }, 500);
          }}
          className="glass-panel rounded-[26px] p-8 sm:p-10"
        >
          {FIELDS.map((f) => (
            <label key={f.name} className="mb-8 block">
              <span className="meta-label">{f.label}</span>
              <input
                required
                name={f.name}
                type={f.type}
                className="mt-3 w-full border-b border-border bg-transparent pb-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-champagne"
                placeholder="—"
              />
            </label>
          ))}
          <label className="mb-10 block">
            <span className="meta-label">MESSAGE</span>
            <textarea
              required
              name="message"
              rows={4}
              className="mt-3 w-full resize-none border-b border-border bg-transparent pb-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-champagne"
              placeholder="—"
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="group relative w-full overflow-hidden rounded-full border border-border px-8 py-4 text-[11px] tracking-[0.24em] text-foreground transition-colors hover:border-champagne/60 disabled:opacity-50"
          >
            {sending ? "SENDING…" : "START A CONVERSATION"}
            <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
