import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import OtterCard from "@/components/cards/OtterCard";
import { OTTER_PREVIEW } from "@/lib/data";

// This grid intentionally reads straight from OTTER_PREVIEW in lib/data —
// once mint metadata exists, swap that array for a fetch and this component
// (and the OtterCard it renders) need no changes.
export default function CollectionPreview() {
  return (
    <section id="collection" className="py-28 sm:py-36">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="The collection"
            title="A few faces from the riverbank"
            description="Every otter is generated from its own combination of fur, expression, and gear — spanning common sightings to a small handful of true rarities."
          />
          <Button href="#collection" variant="secondary" className="shrink-0" disabled title="Full explorer coming soon">
            View full collection
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {OTTER_PREVIEW.map((otter) => (
            <OtterCard key={otter.id} otter={otter} />
          ))}
        </div>
      </Container>
    </section>
  );
}
