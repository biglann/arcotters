import Card from "@/components/ui/Card";
import { FeatureHighlight } from "@/types";

export default function FeatureCard({ title, description }: FeatureHighlight) {
  return (
    <Card>
      <span className="waypoint waypoint-glow" aria-hidden="true" />
      <h3 className="mt-4 font-display text-lg font-semibold text-sand">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-sand/65">{description}</p>
    </Card>
  );
}
