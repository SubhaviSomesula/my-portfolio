import Section from "@/components/Section";
import { about } from "@/data/content";

export default function About() {
  const [exploringLabel, ...exploringRest] =
    about.currentlyExploring.split(/:\s*/);
  const exploringText = exploringRest.join(": ");

  return (
    <Section id="about" title="About" index="01">
      <div className="mx-auto max-w-3xl space-y-5 text-center text-lg leading-relaxed text-muted">
        {about.bio.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm italic leading-relaxed text-muted/70">
        <span className="font-medium not-italic text-accent-2">
          {exploringLabel}:
        </span>{" "}
        {exploringText}
      </p>
    </Section>
  );
}
