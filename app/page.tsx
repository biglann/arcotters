import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import CollectionPreview from "@/components/collection/CollectionPreview";
import Whitelist from "@/components/whitelist/Whitelist";
import MintPreview from "@/components/mint/MintPreview";
import MarketplacePreview from "@/components/marketplace/MarketplacePreview";
import Roadmap from "@/components/roadmap/Roadmap";
import FAQ from "@/components/faq/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CollectionPreview />
      <Whitelist />
      <MintPreview />
      <MarketplacePreview />
      <Roadmap />
      <FAQ />
    </>
  );
}
