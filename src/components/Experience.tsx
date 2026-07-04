import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent font-mono text-sm mb-3">Career</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
        <p className="text-muted mb-12 max-w-2xl">
          My professional journey so far.
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Timeline dot */}
                <div className="absolute left-3 top-1.5 w-3 h-3 rounded-full bg-accent border-4 border-background" />

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <span className="text-sm text-accent font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-2">{exp.company}</p>
                  <p className="text-sm text-muted mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted flex items-start gap-2"
                      >
                        <span className="text-accent mt-1.5 text-xs">&#9654;</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
