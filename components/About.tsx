import Section from "@/components/Section";
import { about } from "@/data/content";

export default function About() {
  return (
    <Section id="about" title="About" index="01">
      <div className="mx-auto max-w-3xl space-y-5 text-center text-lg leading-relaxed text-muted">
        {about.bio.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
