import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/cards/FeatureCard";
import { FEATURE_HIGHLIGHTS } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <Container>
        <SectionTitle
          eyebrow="About the collection"
          title="A riverbank built for the long term"
          description="ArcOtters started with a simple idea: a pixel-art collection that takes its own world seriously — the art, the ecosystem it lives in, and the people who show up early. 4,444 otters, one habitat, no shortcuts."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_HIGHLIGHTS.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
