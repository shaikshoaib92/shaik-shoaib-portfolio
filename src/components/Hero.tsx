import Link from "next/link";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-accent font-mono text-sm mb-4">Hello, I&apos;m</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4">
          {personalInfo.name}
        </h1>
        <p className="text-2xl sm:text-3xl text-muted font-medium mb-6">
          {personalInfo.role}
        </p>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10">
          {personalInfo.tagline}
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="#projects"
            className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            View Projects
          </Link>
          <Link
            href="#contact"
            className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-card transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
