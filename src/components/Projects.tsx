"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { TabletMockup, MobileMockup } from "./DeviceMockup";

export default function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  const prev = () => setActive((i) => (i === 0 ? projects.length - 1 : i - 1));
  const next = () => setActive((i) => (i === projects.length - 1 ? 0 : i + 1));

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent font-mono text-sm mb-3">Portfolio</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">My Projects</h2>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-14 z-20 w-10 h-10 rounded-full border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 transition-colors"
            aria-label="Previous project"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-14 z-20 w-10 h-10 rounded-full border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 transition-colors"
            aria-label="Next project"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Device mockups */}
          <div className="flex items-end justify-center gap-4 sm:gap-6 md:gap-10 px-8 sm:px-12 md:px-20">
            {/* Tablet — takes most of the space */}
            <div className="flex-1 max-w-[700px] flex justify-end">
              <TabletMockup image={project.webImage} title={project.title} />
            </div>

            {/* Mobile — overlaps the tablet on the right */}
            <div className="hidden sm:block shrink-0 -ml-12 md:-ml-16 mt-8 md:mt-12 z-10">
              <MobileMockup image={project.mobileImage} title={project.title} />
            </div>
          </div>

          {/* Project info */}
          <div className="mt-10 text-center">
            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-muted text-sm leading-relaxed max-w-xl mx-auto mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono text-muted bg-card rounded border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-accent text-accent rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live
                </Link>
              )}
              {project.githubUrl && (
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-card transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Code
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2.5 mt-10">
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "bg-accent w-6"
                  : "bg-border hover:bg-muted"
              }`}
              aria-label={`View ${p.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
