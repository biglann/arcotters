import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import RoadmapItem from "@/components/roadmap/RoadmapItem";
import { ROADMAP } from "@/lib/data";

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-28 sm:py-36">
      <Container>
        <SectionTitle
          eyebrow="Roadmap"
          title="Where the riverbank is headed"
          description="Five phases, in order, with no step skipped ahead of the last."
        />

        <div className="mt-16 max-w-2xl">
          {ROADMAP.map((milestone, index) => (
            <RoadmapItem key={milestone.title} milestone={milestone} isLast={index === ROADMAP.length - 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
