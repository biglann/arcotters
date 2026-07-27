import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { MINT_STATUS } from "@/lib/data";

const stats = [
  { label: "Collection Supply", value: MINT_STATUS.supply.toLocaleString() },
  { label: "Mint Price", value: MINT_STATUS.priceLabel },
  { label: "Mint Date", value: MINT_STATUS.dateLabel },
  { label: "Network", value: MINT_STATUS.network },
];

export default function MintPreview() {
  return (
    <section id="mint" className="py-28 sm:py-36">
      <Container>
        <SectionTitle
          eyebrow="Mint"
          title="The mint isn't open yet"
          description="Whitelist applications are the first step. Once mechanics are finalized, this section becomes the live mint page — same layout, real data."
        />

        <Card notch hover={false} className="mt-14">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-sand/45">
                  {stat.label}
                </div>
                <div className="mt-2 font-display text-2xl font-semibold text-sand sm:text-3xl">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 border-t border-sand/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Badge>Coming Soon</Badge>
            <Button size="lg" disabled title="Minting opens after whitelist">
              Mint an ArcOtter
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
