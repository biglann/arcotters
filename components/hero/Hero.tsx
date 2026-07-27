import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="Pixel-art river and forest habitat"
          fill
          priority
          className="object-cover"
          style={{ imageRendering: "pixelated" }}
        />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-0 bg-radial-glow" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="max-w-2xl animate-fade-up">
            <Badge pulse>Launching on Arc</Badge>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-sand sm:text-6xl lg:text-7xl">
              Arc<span className="text-gradient-amber">Otters</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-sand/75 sm:text-xl">
              4,444 handcrafted pixel otters exploring the first riverbank on
              Arc. Built for collectors. Designed for community.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="#whitelist" size="lg">
                Join Whitelist
              </Button>

              <Button
                href="#collection"
                variant="secondary"
                size="lg"
              >
                Explore Collection
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-bold text-white">4,444</p>
                <p className="text-sm uppercase tracking-widest text-sand/60">
                  Supply
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold text-white">150+</p>
                <p className="text-sm uppercase tracking-widest text-sand/60">
                  Traits
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold text-white">Arc</p>
                <p className="text-sm uppercase tracking-widest text-sand/60">
                  Native
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex items-end justify-center">
  <Image
    src="/images/hero-otter.png"
    alt="ArcOtter"
    width={500}
    height={500}
    priority
    className="animate-float drop-shadow-[0_0_100px_rgba(255,190,90,0.45)]"
    style={{ imageRendering: "pixelated" }}
  />
</div>

        </div>
      </Container>

      <div
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-float text-sand/40 sm:block"
        aria-hidden="true"
      >
        <div className="h-8 w-px bg-gradient-to-b from-sand/40 to-transparent" />
      </div>
    </section>
  );
}