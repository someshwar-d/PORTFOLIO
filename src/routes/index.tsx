import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Preloader } from "@/components/portfolio/Preloader";
import { LuxuryNavbar } from "@/components/portfolio/LuxuryNavbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Capabilities } from "@/components/portfolio/Capabilities";
import { Voxzi } from "@/components/portfolio/Voxzi";
import { Rival } from "@/components/portfolio/Rival";
import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { CertificationGrid } from "@/components/portfolio/CertificationGrid";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const title = "Someshwar D — AI & Data Science Engineer";
const description =
  "Portfolio of Someshwar D, an AI & Data Science engineer building machine learning, NLP and intelligent product systems including VOXZI and RIVAL.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-obsidian text-foreground">
      <Preloader />
      <LuxuryNavbar />
      <Hero />
      <About />
      <Capabilities />
      <Voxzi />
      <Rival />
      <ProjectShowcase />
      <ExperienceTimeline />
      <CertificationGrid />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
