import Section from "@/components/Section";
import { education } from "@/data/content";

export default function Education() {
  return (
    <Section id="education" title="Education" index="05">
      <div className="space-y-6">
        {education.map((ed) => (
          <div
            key={`${ed.school}-${ed.dates}`}
            className="glass rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-x-4">
              <h3 className="text-lg font-semibold">{ed.school}</h3>
              <div className="font-mono text-xs text-muted sm:text-right">
                <p>{ed.location}</p>
                <p className="mt-1">{ed.dates}</p>
              </div>
            </div>
            <p className="mt-1 text-accent-2">{ed.degree}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              <span className="font-medium text-foreground">
                Relevant coursework:
              </span>{" "}
              {ed.coursework}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
