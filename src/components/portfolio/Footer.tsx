import { PROFILE } from "@/lib/portfolio-data";
import sdLogo from "@/assets/sd-logo.png";

export function Footer() {
  return (
    <footer className="grain relative border-t border-border px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <img src={sdLogo} alt="SD logo" className="h-[clamp(3.5rem,10vw,6rem)] w-auto" />
            <p className="mt-6 text-[13px] tracking-[0.3em] text-foreground">SOMESHWAR D</p>
            <p className="meta-label mt-2">AI &amp; DATA SCIENCE ENGINEER</p>
          </div>
          <nav className="flex gap-8">
            <a href={PROFILE.github} className="meta-label hover:text-foreground">
              GITHUB
            </a>
            <a href={PROFILE.linkedin} className="meta-label hover:text-foreground">
              LINKEDIN
            </a>
            <a href={`mailto:${PROFILE.email}`} className="meta-label hover:text-foreground">
              EMAIL
            </a>
          </nav>
        </div>
        <div className="hairline my-10" />
        <p className="meta-label">© 2026 Someshwar D. All rights reserved.</p>
      </div>
    </footer>
  );
}
