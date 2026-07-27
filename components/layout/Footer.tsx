import Link from "next/link";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/data";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-sand/10 bg-ink-800/60">
      <Container className="flex flex-col gap-10 py-14 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5 font-display text-lg font-semibold text-sand">
            <span className="waypoint" aria-hidden="true" />
            ArcOtters
          </div>
          <p className="mt-3 text-sm leading-relaxed text-sand/60">
            4,444 pixel otters building the home of pixel collectibles on Arc.
          </p>
        </div>

        <div className="flex flex-wrap gap-10 sm:gap-16">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-sand/40">Site</div>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-sand/70 hover:text-sand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-sand/40">Community</div>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer" className="text-sm text-sand/70 hover:text-sand">
                  X
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.discord} target="_blank" rel="noopener noreferrer" className="text-sm text-sand/70 hover:text-sand">
                  Discord
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-sm text-sand/70 hover:text-sand">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-sand/10 py-6 text-xs text-sand/40 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} ArcOtters. All rights reserved.</span>
        <span className="font-mono">Built for the Arc ecosystem.</span>
      </Container>
    </footer>
  );
}
