import Section from "@/components/Section";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" index="02">
      <ol className="relative space-y-10 border-l border-border pl-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="relative">
            <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent-2 bg-background" />
            <div className="flex flex-wrap items-start justify-between gap-x-4">
              <h3 className="text-lg font-semibold">
                {job.role}{" "}
                <span className="text-muted">· {job.company}</span>
              </h3>
              <div className="font-mono text-xs text-muted sm:text-right">
                <p>{job.location}</p>
                <p className="mt-1">{job.dates}</p>
              </div>
            </div>
            <ul className="mt-3 space-y-2 text-muted">
              {job.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
